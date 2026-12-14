"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { store } from "@/lib/redux/store";
import { hydrateAuth } from "@/lib/feature/auth/authSlice";
import {
  hydrateCart,
  mapBackendCartItemsToLocal,
  mapBackendWishlistToLocal,
  setCartFromBackend,
  setWishlistFromBackend,
} from "@/lib/feature/commerce/cartSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  useGetMyCartQuery,
  useGetMyWishlistQuery,
  useUpsertCartItemMutation,
} from "@/lib/feature/commerce/commerceApi";

function StoreHydrator({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, isHydrated: authHydrated } = useAppSelector(
    (s) => s.auth
  );
  const { items: localCartItems, isHydrated: cartHydrated } = useAppSelector(
    (s) => s.cart
  );

  const mergedUserRef = useRef<string | null>(null);
  const isMergingRef = useRef(false);

  const [upsertCartItem] = useUpsertCartItemMutation();

  const { data: cartRes, refetch: refetchCart } = useGetMyCartQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { data: wishlistRes } = useGetMyWishlistQuery(undefined, {
    skip: !isAuthenticated,
  });

  useEffect(() => {
    store.dispatch(hydrateAuth());
    store.dispatch(hydrateCart());
  }, []);

  // Merge guest local cart items into MongoDB cart on login once per user session
  useEffect(() => {
    if (!authHydrated || !cartHydrated || !isAuthenticated || !user?._id) {
      if (!isAuthenticated) {
        mergedUserRef.current = null;
      }
      return;
    }

    if (mergedUserRef.current === user._id || isMergingRef.current) return;

    const guestSyncable = localCartItems.filter((item) => item.backendProductId);
    mergedUserRef.current = user._id;

    if (guestSyncable.length > 0) {
      isMergingRef.current = true;
      Promise.all(
        guestSyncable.map((item) =>
          upsertCartItem({
            productId: item.backendProductId!,
            quantity: item.quantity,
            selectedColor: item.selectedColor,
            selectedStorage: item.selectedStorage,
          })
            .unwrap()
            .catch(() => null)
        )
      ).finally(() => {
        isMergingRef.current = false;
        refetchCart();
      });
    }
  }, [
    authHydrated,
    cartHydrated,
    isAuthenticated,
    user?._id,
    localCartItems,
    upsertCartItem,
    refetchCart,
  ]);

  // Keep Redux cart synced from backend cart when authenticated
  useEffect(() => {
    if (!isAuthenticated || isMergingRef.current) return;
    if (cartRes?.success && cartRes.data?.items) {
      const mapped = mapBackendCartItemsToLocal(cartRes.data.items);
      dispatch(setCartFromBackend(mapped));
    }
  }, [isAuthenticated, cartRes, dispatch]);

  // Keep Redux wishlist synced from backend wishlist when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    if (wishlistRes?.success && wishlistRes.data?.products) {
      const mapped = mapBackendWishlistToLocal(wishlistRes.data.products);
      dispatch(setWishlistFromBackend(mapped));
    }
  }, [isAuthenticated, wishlistRes, dispatch]);

  return <>{children}</>;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <StoreHydrator>{children}</StoreHydrator>
    </Provider>
  );
}

export default StoreProvider;
