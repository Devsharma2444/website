"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Eye, LayoutGrid, List, Plus, Search, X } from "lucide-react";
import {
  getCategoryById,
  productCategories,
  products,
  type Product,
  type ProductCategoryId,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useQuote } from "@/components/QuoteContext";

interface ProductCatalogueProps {
  initialCategory?: string;
  showSearch?: boolean;
  showCategoryCards?: boolean;
}

export function ProductCatalogue({
  initialCategory = "all",
  showSearch = false,
  showCategoryCards = false,
}: ProductCatalogueProps) {
  const validInitial =
    initialCategory === "all" ||
    productCategories.some((c) => c.id === initialCategory)
      ? initialCategory
      : "all";

  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { addItem, hasItem } = useQuote();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === (selectedCategory as ProductCategoryId);
      if (!matchesCategory) return false;
      if (!q) return true;
      const category = productCategories.find((c) => c.id === product.categoryId);
      return (
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        (category?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryObj = productCategories.find((c) => c.id === selectedCategory);

  return (
    <div>
      {/* Optional minimal hairline category selector strip for /products */}
      {showCategoryCards && (
        <div className="mb-10 grid grid-cols-1 border-y border-slate-200 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {productCategories.map((category) => {
            const count = products.filter((p) => p.categoryId === category.id).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(active ? "all" : category.id)}
                className={`group relative flex flex-col items-start p-5 text-left transition-colors ${
                  active ? "bg-[#F8F9FA]" : "bg-white hover:bg-[#FAFAFB]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 top-0 h-[2px] transition-colors ${
                    active ? "bg-[#861B49]" : "bg-transparent group-hover:bg-slate-200"
                  }`}
                />
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  {count} {count === 1 ? "Item" : "Items"}
                </span>
                <span
                  className={`mt-1.5 font-display text-base font-semibold tracking-[-0.01em] ${
                    active ? "text-[#861B49]" : "text-[#111827]"
                  }`}
                >
                  {category.shortName}
                </span>
                <span className="mt-1 text-xs leading-snug text-slate-500">
                  {category.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Minimalist Underline Filter Bar + Search + Grid/List Toggle */}
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-0 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex items-center gap-6 overflow-x-auto"
          role="tablist"
          aria-label="Filter products by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`relative shrink-0 pb-3.5 text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "text-[#111827] font-semibold"
                : "text-slate-500 hover:text-[#111827]"
            }`}
          >
            All ({products.length})
            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#861B49] transition-transform duration-300 origin-left ${
                selectedCategory === "all" ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>

          {productCategories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative shrink-0 pb-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#111827] font-semibold"
                    : "text-slate-500 hover:text-[#111827]"
                }`}
              >
                {category.shortName}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#861B49] transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Controls: optional search + view toggle */}
        <div className="flex items-center justify-between gap-3 pb-3 lg:justify-end">
          {showSearch && (
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products or SKU..."
                aria-label="Search products"
                className="w-full rounded-full border border-slate-200 bg-[#F8F9FA] py-1.5 pl-9 pr-8 text-xs text-[#111827] placeholder:text-slate-400 transition-colors focus:border-[#861B49] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-[#111827]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Grid / List Toggle */}
          <div
            className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-[#F8F9FA] p-0.5"
            role="group"
            aria-label="Catalogue view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              title="Grid view"
              className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === "grid"
                  ? "bg-white text-[#111827] shadow-xs"
                  : "text-slate-500 hover:text-[#111827]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              title="List view"
              className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === "list"
                  ? "bg-white text-[#111827] shadow-xs"
                  : "text-slate-500 hover:text-[#111827]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle category description line */}
      {activeCategoryObj && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-[#111827]">{activeCategoryObj.name}</span>
            {" — "}
            {activeCategoryObj.description}
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className="link-underline text-xs font-semibold text-[#861B49]"
          >
            Show all
          </button>
        </div>
      )}

      {/* Results: Grid OR Minimalist Procurement List */}
      {filteredProducts.length > 0 ? (
        viewMode === "grid" ? (
          <div className="animate-panel-in grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        ) : (
          <div className="animate-panel-in divide-y divide-slate-200 border-y border-slate-200">
            {filteredProducts.map((product) => {
              const cat = getCategoryById(product.categoryId);
              const inQuote = hasItem(product.slug);
              return (
                <div
                  key={product.slug}
                  className="group flex flex-col gap-4 py-5 transition-colors hover:bg-[#FAFAFB] sm:flex-row sm:items-center sm:px-3"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F4F5F7]"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-sans text-[10.5px] uppercase tracking-[0.1em]">
                      <span className="font-semibold text-[#861B49]">
                        {cat?.shortName ?? "Component"}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-400">{product.sku}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#111827] group-hover:text-[#861B49]">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-sm text-slate-500">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 sm:pl-4">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#861B49] hover:text-[#861B49]"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#111827]"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => addItem(product.slug, 1)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        inQuote
                          ? "bg-[#111827] text-white hover:bg-[#1F2937]"
                          : "bg-[#861B49] text-white hover:bg-[#6B143A]"
                      }`}
                    >
                      {inQuote ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>In Quote</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8F9FA] px-6 py-16 text-center">
          <p className="font-display text-xl font-semibold text-[#111827]">
            No matching products found
          </p>
          <p className="mt-1.5 text-sm text-slate-500">
            Clear your search or choose another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-5 rounded-full bg-[#111827] px-5 py-2 text-xs font-semibold text-white hover:bg-[#861B49]"
          >
            Reset Filters
          </button>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
