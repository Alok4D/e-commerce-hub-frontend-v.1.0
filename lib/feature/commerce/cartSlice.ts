import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { logOut } from "@/lib/feature/auth/authSlice";
import type { BackendProduct } from "@/lib/feature/catalog/catalogApi";
import type { BackendCartItem } from "@/lib/feature/commerce/commerceApi";

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_RATE = 15;

export interface LocalCartItem {
  id: number;
  backendProductId?: string;
  slug?: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  href: string;
  quantity: number;
  moq: number;
  stock?: number;
  selectedColor?: string;
  selectedStorage?: string;
}

export interface LocalWishlistItem {
  id: number;
  backendProductId?: string;
  slug?: string;
  title: string;
  category: string;
  price: string;
  numericPrice: number;
  originalPrice?: string;
  discountBadge?: string;
  outOfStock?: boolean;
  stock?: number;
  frontImage: string;
  backImage: string;
  href: string;
  moq?: number;
  rating?: number;
  reviews?: number;
}

export interface AppliedCouponState {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
}

interface CartState {
  items: LocalCartItem[];
  wishlist: LocalWishlistItem[];
  appliedCoupon: AppliedCouponState | null;
  isHydrated: boolean;
}

const CART_STORAGE_KEY = "electro_cart_v1";
const WISHLIST_STORAGE_KEY = "electro_wishlist_v1";
const COUPON_STORAGE_KEY = "electro_coupon_v1";

export function parseMoney(price?: string | number): number {
  if (typeof price === "number") return Number.isFinite(price) ? price : 0;
  if (!price) return 0;
  const match = String(price).match(/[\d,]+(?:\.\d+)?/);
  if (!match) return 0;
  const num = parseFloat(match[0].replace(/,/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

export function formatMoney(amount: number): string {
  return `$${Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function computeShippingCost(
  subtotal: number,
  method: "free" | "flat" | "pickup" | string
): number {
  if (subtotal <= 0) return 0;
  if (method === "pickup") return 0;
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return STANDARD_SHIPPING_RATE;
}

export function getCartItemKey(item: {
  id: number;
  backendProductId?: string;
  slug?: string;
  selectedColor?: string;
  selectedStorage?: string;
}): string {
  const base = item.backendProductId || item.slug || String(item.id);
  const suffix = [item.selectedColor, item.selectedStorage]
    .filter(Boolean)
    .join("::");
  return suffix ? `${base}::${suffix}` : base;
}

function hashIdToNumber(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) || 1;
}

export function mapBackendCartItemsToLocal(
  backendItems: BackendCartItem[]
): LocalCartItem[] {
  return backendItems
    .filter((item) => item && item.product)
    .map((item) => {
      const p = item.product;
      const eff = Number(p.effectivePrice ?? p.regularPrice ?? 0);
      const reg = Number(p.regularPrice ?? eff);
      const img =
        p.frontImage ||
        (Array.isArray(p.images) && p.images[0]) ||
        "/images/shop/cat-accessories.jpg";

      return {
        id: hashIdToNumber(p._id),
        backendProductId: p._id,
        slug: p.slug,
        title: p.title,
        price: eff,
        originalPrice: p.salePrice && reg > eff ? reg : undefined,
        image: img,
        href: `/product/${p.slug}`,
        quantity: Math.max(p.moq ?? 1, item.quantity || 1),
        moq: p.moq ?? 1,
        stock: p.stock ?? 0,
        selectedColor: item.selectedColor,
        selectedStorage: item.selectedStorage,
      };
    });
}

export function mapBackendWishlistToLocal(
  products: BackendProduct[]
): LocalWishlistItem[] {
  return (products || []).map((p) => {
    const eff = Number(p.effectivePrice ?? p.regularPrice ?? 0);
    const reg = Number(p.regularPrice ?? eff);
    const img =
      p.frontImage ||
      (Array.isArray(p.images) && p.images[0]) ||
      "/images/shop/cat-accessories.jpg";

    return {
      id: hashIdToNumber(p._id),
      backendProductId: p._id,
      slug: p.slug,
      title: p.title,
      category:
        typeof p.category === "string" || !p.category
          ? "Electronics"
          : p.category.name || "Electronics",
      price: p.priceRangeText || formatMoney(eff),
      numericPrice: eff,
      originalPrice:
        p.salePrice && reg > eff ? formatMoney(reg) : undefined,
      discountBadge: p.discountBadge || undefined,
      outOfStock: Boolean(p.outOfStock || (p.stock ?? 0) <= 0),
      stock: p.stock ?? 0,
      frontImage: img,
      backImage: p.backImage || img,
      href: `/product/${p.slug}`,
      moq: p.moq ?? 1,
      rating: p.rating ?? 0,
      reviews: p.reviewsCount ?? 0,
    };
  });
}

function persistCart(items: LocalCartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

function persistWishlist(items: LocalWishlistItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

function persistCoupon(coupon: AppliedCouponState | null) {
  if (typeof window === "undefined") return;
  try {
    if (coupon) {
      localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
    } else {
      localStorage.removeItem(COUPON_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

const initialState: CartState = {
  items: [],
  wishlist: [],
  appliedCoupon: null,
  isHydrated: false,
};

function clampQty(qty: number, moq: number, stock?: number): number {
  const minQty = Math.max(1, moq || 1);
  let next = Math.max(minQty, Math.floor(qty || minQty));
  if (typeof stock === "number" && stock > 0) {
    next = Math.min(next, stock);
  }
  return next;
}

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state) => {
      if (typeof window === "undefined") {
        state.isHydrated = true;
        return;
      }
      try {
        const rawCart = localStorage.getItem(CART_STORAGE_KEY);
        if (rawCart) {
          const parsed = JSON.parse(rawCart);
          if (Array.isArray(parsed)) state.items = parsed;
        }
        const rawWish = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (rawWish) {
          const parsed = JSON.parse(rawWish);
          if (Array.isArray(parsed)) state.wishlist = parsed;
        }
        const rawCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
        if (rawCoupon) {
          state.appliedCoupon = JSON.parse(rawCoupon);
        }
      } catch {
        // ignore corrupted storage
      }
      state.isHydrated = true;
    },

    addToCartLocal: (
      state,
      action: PayloadAction<
        Omit<LocalCartItem, "quantity"> & { quantity?: number }
      >
    ) => {
      const payload = action.payload;
      const incomingKey = getCartItemKey(payload);
      const existing = state.items.find(
        (item) => getCartItemKey(item) === incomingKey
      );
      const minQty = Math.max(1, payload.moq || 1);
      const addQty = Math.max(minQty, payload.quantity ?? minQty);

      if (existing) {
        const mergedStock = payload.stock ?? existing.stock;
        existing.quantity = clampQty(
          existing.quantity + (payload.quantity ?? minQty),
          existing.moq || minQty,
          mergedStock
        );
        existing.price = payload.price;
        existing.originalPrice = payload.originalPrice;
        existing.stock = mergedStock;
      } else {
        state.items.push({
          ...payload,
          moq: minQty,
          quantity: clampQty(addQty, minQty, payload.stock),
        });
      }
      persistCart(state.items);
    },

    updateCartQtyLocal: (
      state,
      action: PayloadAction<{ key: string; quantity: number }>
    ) => {
      const target = state.items.find(
        (item) =>
          getCartItemKey(item) === action.payload.key ||
          item.backendProductId === action.payload.key ||
          item.slug === action.payload.key ||
          String(item.id) === action.payload.key
      );
      if (!target) return;
      target.quantity = clampQty(
        action.payload.quantity,
        target.moq || 1,
        target.stock
      );
      persistCart(state.items);
    },

    removeCartItemLocal: (state, action: PayloadAction<string>) => {
      const key = action.payload;
      state.items = state.items.filter(
        (item) =>
          getCartItemKey(item) !== key &&
          item.backendProductId !== key &&
          item.slug !== key &&
          String(item.id) !== key
      );
      persistCart(state.items);
    },

    clearCartLocal: (state) => {
      state.items = [];
      state.appliedCoupon = null;
      persistCart([]);
      persistCoupon(null);
    },

    setCartFromBackend: (state, action: PayloadAction<LocalCartItem[]>) => {
      state.items = action.payload;
      persistCart(state.items);
    },

    toggleWishlistLocal: (state, action: PayloadAction<LocalWishlistItem>) => {
      const incoming = action.payload;
      const existsIndex = state.wishlist.findIndex(
        (w) =>
          (incoming.backendProductId &&
            w.backendProductId === incoming.backendProductId) ||
          (incoming.slug && w.slug === incoming.slug) ||
          w.id === incoming.id ||
          w.href === incoming.href
      );
      if (existsIndex >= 0) {
        state.wishlist.splice(existsIndex, 1);
      } else {
        state.wishlist.unshift(incoming);
      }
      persistWishlist(state.wishlist);
    },

    removeWishlistLocal: (state, action: PayloadAction<string>) => {
      const key = action.payload;
      state.wishlist = state.wishlist.filter(
        (w) =>
          w.backendProductId !== key &&
          w.slug !== key &&
          String(w.id) !== key &&
          w.href !== key
      );
      persistWishlist(state.wishlist);
    },

    setWishlistFromBackend: (
      state,
      action: PayloadAction<LocalWishlistItem[]>
    ) => {
      state.wishlist = action.payload;
      persistWishlist(state.wishlist);
    },

    setAppliedCoupon: (
      state,
      action: PayloadAction<AppliedCouponState | null>
    ) => {
      state.appliedCoupon = action.payload;
      persistCoupon(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logOut, (state) => {
      state.items = [];
      state.wishlist = [];
      state.appliedCoupon = null;
      persistCart([]);
      persistWishlist([]);
      persistCoupon(null);
    });
  },
});

export const {
  hydrateCart,
  addToCartLocal,
  updateCartQtyLocal,
  removeCartItemLocal,
  clearCartLocal,
  setCartFromBackend,
  toggleWishlistLocal,
  removeWishlistLocal,
  setWishlistFromBackend,
  setAppliedCoupon,
} = cartSlice.actions;

export default cartSlice.reducer;
