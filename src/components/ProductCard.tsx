"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Box, Check, Eye, Plus } from "lucide-react";
import { getCategoryById, type Product } from "@/data/products";
import { useQuote } from "@/components/QuoteContext";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const category = getCategoryById(product.categoryId);
  const { addItem, hasItem } = useQuote();
  const inQuote = hasItem(product.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-card-hover">
      {/* Studio product image frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F5F7]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle 3D View indicator badge opening directly in interactive 3D */}
        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Inspect ${product.name} in 3D`}
            className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#111827] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#861B49] hover:text-[#861B49]"
          >
            <Box className="h-3 w-3 text-[#861B49]" />
            <span>3D</span>
          </button>
        ) : (
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name} in 3D`}
            className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#111827] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#861B49] hover:text-[#861B49]"
          >
            <Box className="h-3 w-3 text-[#861B49]" />
            <span>3D</span>
          </Link>
        )}

        {/* Minimal Quick View control gliding softly up on hover/focus */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#111827] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#861B49] hover:text-[#861B49] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
          >
            <Eye className="h-3 w-3" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 font-sans text-[10.5px] uppercase tracking-[0.12em]">
          <span className="font-semibold text-[#861B49]">
            {category?.shortName ?? "Component"}
          </span>
          <span className="text-slate-400">{product.sku}</span>
        </div>

        <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-[#111827] transition-colors group-hover:text-[#861B49]">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-500">
          {product.shortDescription}
        </p>

        {/* Calm hairline-separated footer actions */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="link-underline text-[13px] font-semibold text-[#111827]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-[#861B49]" />
          </Link>

          <button
            type="button"
            onClick={() => addItem(product.slug, 1)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-[0.97] ${
              inQuote
                ? "bg-[#111827] text-white hover:bg-[#1F2937]"
                : "border border-slate-200 bg-white text-[#111827] hover:border-[#861B49] hover:bg-[#861B49] hover:text-white"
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
                <span>Add to Quote</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
