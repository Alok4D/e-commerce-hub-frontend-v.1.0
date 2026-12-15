"use client";

import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  addToCartLocal,
  clearCartLocal,
  getCartItemKey,
  parseMoney,
  removeCartItemLocal,
  toggleWishlistLocal,
  updateCartQtyLocal,
  type LocalCartItem,
  type LocalWishlistItem,
} from "./cartSlice";
import {
  useClearCartMutation,
  useRemoveCartItemMutation,
  useToggleWishlistMutation,
  useUpsertCartItemMutation,
} from "./commerceApi";
import type { DigicDealProduct } from "@/app/(home)/_components/digic-deals/digicDealsData";

export function useCartActions() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  const { items, wishlist, appliedCoupon, isHydrated } = useAppSelector(
    (s) => s.cart
  );

  const [upsertCartApi] = useUpsertCartItemMutation();
  const [removeCartApi] = useRemoveCartItemMutation();
  const [clearCartApi] = useClearCartMutation();
  const [toggleWishlistApi] = useToggleWishlistMutation();

  const addProductToCart = useCallback(
    async (
      product: Pick<
        DigicDealProduct,
        | "id"
        | "backendId"
        | "slug"
        | "title"
        | "price"
        | "numericPrice"
        | "originalPrice"
        | "originalNumericPrice"
        | "frontImage"
        | "href"
        | "moq"
        | "stock"
      >,
      options?: {
        quantity?: number;
        selectedColor?: string;
        selectedStorage?: string;
      }
    ) => {
      const slug =
        product.slug || product.href.split("/").filter(Boolean).pop() || "";
      const unitPrice = product.numericPrice ?? parseMoney(product.price);
      const regPrice = product.originalNumericPrice
        ? product.originalNumericPrice
        : product.originalPrice
          ? parseMoney(product.originalPrice)
          : undefined;
      const moq = Math.max(1, product.moq ?? 1);
      const quantity = Math.max(moq, options?.quantity ?? moq);

      const localPayload: Omit<LocalCartItem, "quantity"> & { quantity?: number } = {
        id: product.id,
        backendProductId: product.backendId,
        slug,
        title: product.title,
        price: unitPrice,
        originalPrice: regPrice && regPrice > unitPrice ? regPrice : undefined,
        image: product.frontImage,
        href: product.href,
        moq,
        stock: product.stock,
        selectedColor: options?.selectedColor,
        selectedStorage: options?.selectedStorage,
        quantity,
      };

      dispatch(addToCartLocal(localPayload));

      if (isAuthenticated && product.backendId) {
        const key = getCartItemKey(localPayload);
        const existing = items.find((i) => getCartItemKey(i) === key);
        const rawNextQty = existing ? existing.quantity + quantity : quantity;
        const nextQty =
          product.stock && product.stock > 0
            ? Math.min(Math.max(moq, rawNextQty), product.stock)
            : Math.max(moq, rawNextQty);
        try {
          await upsertCartApi({
            productId: product.backendId,
            quantity: nextQty,
            selectedColor: options?.selectedColor,
            selectedStorage: options?.selectedStorage,
          }).unwrap();
        } catch {
          // Keep optimistic local state if network temporarily fails
        }
      }
    },
    [dispatch, isAuthenticated, items, upsertCartApi]
  );

  const updateCartItemQuantity = useCallback(
    async (item: LocalCartItem, nextQuantity: number) => {
      const minQty = Math.max(1, item.moq || 1);
      const clamped =
        item.stock && item.stock > 0
          ? Math.min(Math.max(minQty, nextQuantity), item.stock)
          : Math.max(minQty, nextQuantity);
      const key = getCartItemKey(item);
      dispatch(updateCartQtyLocal({ key, quantity: clamped }));

      if (isAuthenticated && item.backendProductId) {
        try {
          await upsertCartApi({
            productId: item.backendProductId,
            quantity: clamped,
            selectedColor: item.selectedColor,
            selectedStorage: item.selectedStorage,
          }).unwrap();
        } catch {
          // Ignore transient failure
        }
      }
    },
    [dispatch, isAuthenticated, upsertCartApi]
  );

  const removeCartItem = useCallback(
    async (item: LocalCartItem) => {
      const key = getCartItemKey(item);
      dispatch(removeCartItemLocal(key));

      if (isAuthenticated && item.backendProductId) {
        try {
          await removeCartApi(item.backendProductId).unwrap();
        } catch {
          // Ignore transient failure
        }
      }
    },
    [dispatch, isAuthenticated, removeCartApi]
  );

  const clearCart = useCallback(async () => {
    dispatch(clearCartLocal());
    if (isAuthenticated) {
      try {
        await clearCartApi().unwrap();
      } catch {
        // Ignore transient failure
      }
    }
  }, [dispatch, isAuthenticated, clearCartApi]);

  const toggleProductWishlist = useCallback(
    async (
      product: Pick<
        DigicDealProduct,
        | "id"
        | "backendId"
        | "slug"
        | "title"
        | "category"
        | "price"
        | "numericPrice"
        | "originalPrice"
        | "discountBadge"
        | "outOfStock"
        | "stock"
        | "frontImage"
        | "backImage"
        | "href"
        | "moq"
        | "rating"
        | "reviews"
      >
    ) => {
      const slug =
        product.slug || product.href.split("/").filter(Boolean).pop() || "";
      const item: LocalWishlistItem = {
        id: product.id,
        backendProductId: product.backendId,
        slug,
        title: product.title,
        category: product.category,
        price: product.price,
        numericPrice: product.numericPrice ?? parseMoney(product.price),
        originalPrice: product.originalPrice,
        discountBadge: product.discountBadge,
        outOfStock: product.outOfStock,
        stock: product.stock,
        frontImage: product.frontImage,
        backImage: product.backImage,
        href: product.href,
        moq: product.moq,
        rating: product.rating,
        reviews: product.reviews,
      };
      dispatch(toggleWishlistLocal(item));

      if (isAuthenticated && product.backendId) {
        try {
          await toggleWishlistApi(product.backendId).unwrap();
        } catch {
          // Ignore transient failure
        }
      }
    },
    [dispatch, isAuthenticated, toggleWishlistApi]
  );

  const isWishlisted = useCallback(
    (product: { id: number; backendId?: string; slug?: string; href?: string }) =>
      wishlist.some(
        (w) =>
          (product.backendId && w.backendProductId === product.backendId) ||
          (product.slug && w.slug === product.slug) ||
          w.id === product.id ||
          (product.href && w.href === product.href)
      ),
    [wishlist]
  );

  return {
    items,
    wishlist,
    appliedCoupon,
    isHydrated,
    addProductToCart,
    updateCartItemQuantity,
    removeCartItem,
    clearCart,
    toggleProductWishlist,
    isWishlisted,
  };
}
