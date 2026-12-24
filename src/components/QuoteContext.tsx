"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductBySlug } from "@/data/products";

export interface QuoteItem {
  slug: string;
  quantity: number;
}

interface QuoteContextValue {
  items: QuoteItem[];
  isOpen: boolean;
  totalItems: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (slug: string, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearItems: () => void;
  hasItem: (slug: string) => boolean;
  buildWhatsAppSummary: () => string;
  buildEnquirySummary: () => string;
}

const STORAGE_KEY = "gem_quote_shortlist_v1";

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage safely after mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (entry): entry is QuoteItem =>
              typeof entry === "object" &&
              entry !== null &&
              typeof entry.slug === "string" &&
              typeof entry.quantity === "number" &&
              entry.quantity > 0 &&
              Boolean(getProductBySlug(entry.slug))
          );
          setItems(valid);
        }
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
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

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((slug: string, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { slug, quantity }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: Math.min(99999, quantity) } : i))
    );
  }, []);

  const clearItems = useCallback(() => setItems([]), []);

  const hasItem = useCallback(
    (slug: string) => items.some((i) => i.slug === slug),
    [items]
  );

  const totalItems = useMemo(() => items.length, [items]);

  const buildEnquirySummary = useCallback(() => {
    if (items.length === 0) return "";
    return items
      .map((item) => {
        const product = getProductBySlug(item.slug);
        if (!product) return null;
        return `- ${product.name} (${product.sku}) — Qty: ${item.quantity}`;
      })
      .filter(Boolean)
      .join("\n");
  }, [items]);

  const buildWhatsAppSummary = useCallback(() => {
    const summary = buildEnquirySummary();
    if (!summary) {
      return "Hello Gard Electro-Mech, I visited your website and would like to enquire about your products.";
    }
    return `Hello Gard Electro-Mech, I would like a quote for the following items:\n${summary}`;
  }, [buildEnquirySummary]);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      isOpen,
      totalItems,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      clearItems,
      hasItem,
      buildWhatsAppSummary,
      buildEnquirySummary,
    }),
    [
      items,
      isOpen,
      totalItems,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      clearItems,
      hasItem,
      buildWhatsAppSummary,
      buildEnquirySummary,
    ]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside QuoteProvider");
  }
  return ctx;
}
