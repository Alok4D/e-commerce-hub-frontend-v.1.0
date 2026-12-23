"use client";

import React, { createContext, useContext } from "react";
import {
  useGetStorefrontHomeQuery,
  type ProductCardVariantOption,
} from "@/lib/feature/catalog/catalogApi";

const StorefrontVariantContext = createContext<ProductCardVariantOption | null>(
  null
);

export function StorefrontVariantProvider({
  productCardVariant,
  children,
}: {
  productCardVariant: ProductCardVariantOption;
  children: React.ReactNode;
}) {
  return (
    <StorefrontVariantContext.Provider value={productCardVariant}>
      {children}
    </StorefrontVariantContext.Provider>
  );
}

export function useProductCardVariant(): ProductCardVariantOption {
  const ctx = useContext(StorefrontVariantContext);
  const { data } = useGetStorefrontHomeQuery(undefined, {
    skip: ctx !== null,
  });
  if (ctx !== null) return ctx;
  return data?.data?.settings?.productCardVariant ?? "elehaus";
}
