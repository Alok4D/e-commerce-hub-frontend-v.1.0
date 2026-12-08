"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  digicDealsProducts,
  DigicDealProduct,
} from "@/app/(home)/_components/digic-deals/digicDealsData";
import CompareModal from "./CompareModal";

const STORAGE_KEY = "digic_compare_items";
const MAX_COMPARE_ITEMS = 4;

interface CompareContextValue {
  items: DigicDealProduct[];
  modalOpen: boolean;
  addToCompare: (product: DigicDealProduct) => void;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void;
  isInCompare: (id: number) => boolean;
  openModal: () => void;
  closeModal: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<DigicDealProduct[]>(() =>
    digicDealsProducts.slice(0, 3),
  );
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  const addToCompare = useCallback((product: DigicDealProduct) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev;
      return [product, ...prev].slice(0, MAX_COMPARE_ITEMS);
    });
    setModalOpen(true);
  }, []);

  const removeFromCompare = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setItems([]);
  }, []);

  const isInCompare = useCallback(
    (id: number) => items.some((item) => item.id === id),
    [items],
  );

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <CompareContext.Provider
      value={{
        items,
        modalOpen,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        openModal,
        closeModal,
      }}
    >
      {children}
      <CompareModal
        open={modalOpen}
        items={items}
        onClose={closeModal}
        onRemove={removeFromCompare}
        onClear={clearCompare}
      />
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return ctx;
}
