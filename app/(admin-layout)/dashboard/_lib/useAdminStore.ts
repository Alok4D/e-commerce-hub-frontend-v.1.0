"use client";

import { useCallback, useEffect, useState } from "react";
import { INITIAL_ADMIN_STORE_DATA } from "./adminSeedData";
import type { AdminStoreData } from "./adminTypes";

const ADMIN_STORE_KEY = "electro_admin_static_store_v2";

export function useAdminStore() {
  const [data, setData] = useState<AdminStoreData>(INITIAL_ADMIN_STORE_DATA);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ADMIN_STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AdminStoreData>;
        setData({
          categories: parsed.categories ?? INITIAL_ADMIN_STORE_DATA.categories,
          brands: parsed.brands ?? INITIAL_ADMIN_STORE_DATA.brands,
          products: parsed.products ?? INITIAL_ADMIN_STORE_DATA.products,
          orders: parsed.orders ?? INITIAL_ADMIN_STORE_DATA.orders,
          users: parsed.users ?? INITIAL_ADMIN_STORE_DATA.users,
          coupons: parsed.coupons ?? INITIAL_ADMIN_STORE_DATA.coupons,
          reviews: parsed.reviews ?? INITIAL_ADMIN_STORE_DATA.reviews,
          messages: parsed.messages ?? INITIAL_ADMIN_STORE_DATA.messages,
        });
      }
    } catch {
      // Fallback to initial seed data if storage is unavailable
    } finally {
      setHydrated(true);
    }
  }, []);

  const updateStore = useCallback(
    (updater: (prev: AdminStoreData) => AdminStoreData) => {
      setData((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(ADMIN_STORE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    setData(INITIAL_ADMIN_STORE_DATA);
    try {
      localStorage.setItem(
        ADMIN_STORE_KEY,
        JSON.stringify(INITIAL_ADMIN_STORE_DATA)
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  return { data, hydrated, updateStore, resetDemoData };
}
