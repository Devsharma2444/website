"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  ImageIcon,
  MessageCircle,
  Plus,
  X,
} from "lucide-react";
import { getCategoryById, type Product } from "@/data/products";
import { buildProductWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuote } from "@/components/QuoteContext";

const Product3DViewer = dynamic(
  () => import("@/components/Product3DViewer").then((m) => m.Product3DViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5F7]">
        <div className="flex flex-col items-center gap-2 text-slate-400">
          <Box className="h-6 w-6 animate-pulse text-[#861B49]" />
          <span className="text-xs font-medium">Loading 3D View...</span>
        </div>
      </div>
    ),
  }
);

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem, hasItem } = useQuote();
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");

  // Always open newly selected products right in interactive 3D view
  useEffect(() => {
    if (product) setViewMode("3d");
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const category = getCategoryById(product.categoryId);
  const inQuote = hasItem(product.slug);
  const whatsappUrl = buildWhatsAppUrl(
    buildProductWhatsAppMessage(product.name, product.sku)
  );

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-[3px]"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Interactive 3D / Photo side */}
        <div className="relative aspect-[4/3] bg-surface-card md:col-span-6 md:aspect-auto md:min-h-[440px]">
          {viewMode === "3d" ? (
            <Product3DViewer
              slug={product.slug}
              name={product.name}
              fallbackSrc={product.image}
            />
          ) : (
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover"
            />
          )}

          {/* Crisp mode switcher */}
          <div
            className="absolute left-3.5 top-3.5 z-10 inline-flex rounded-full border border-slate-200/90 bg-white/95 p-0.5 shadow-sm backdrop-blur-sm"
            role="tablist"
            aria-label="Quick view media mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "3d"}
              onClick={() => setViewMode("3d")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                viewMode === "3d"
                  ? "bg-[#111827] text-white"
                  : "text-slate-600 hover:text-[#111827]"
              }`}
            >
              <Box className="h-3 w-3" />
              <span>3D</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "photo"}
              onClick={() => setViewMode("photo")}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                viewMode === "photo"
                  ? "bg-[#111827] text-white"
                  : "text-slate-600 hover:text-[#111827]"
              }`}
            >
              <ImageIcon className="h-3 w-3" />
              <span>Photo</span>
            </button>
          </div>
        </div>

        {/* Details side */}
        <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
          <div className="flex items-center gap-2 pr-10 font-sans text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span className="text-[#8E1C4D]">{category?.shortName ?? "Component"}</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">{product.sku}</span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl">
            {product.name}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {product.overview}
          </p>

          <ul className="mt-5 space-y-2 text-sm text-[#0F172A]">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1C4D]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6 space-y-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                addItem(product.slug, 1);
                onClose();
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                inQuote
                  ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  : "btn-sheen bg-[#8E1C4D] text-white hover:bg-[#70143B]"
              }`}
            >
              {inQuote ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Add Another to Quote List</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Add to Quote List</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
              >
                <span>Full Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
