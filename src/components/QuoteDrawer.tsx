"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuote } from "@/components/QuoteContext";

export function QuoteDrawer() {
  const {
    items,
    isOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearItems,
    buildWhatsAppSummary,
  } = useQuote();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppSummary());

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Quote shortlist drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/35 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF0F4] text-[#8E1C4D]">
              <ClipboardList className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Quote List ({items.length})
              </h2>
              <p className="text-xs text-slate-500">
                Shortlist items for a combined enquiry
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close quote list"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                Your quote list is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Click &ldquo;Add to Quote&rdquo; on any product card to prepare a combined
                enquiry for Gard Electro-Mech.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8E1C4D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#70143B]"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const product = getProductBySlug(item.slug);
                if (!product) return null;
                return (
                  <li
                    key={item.slug}
                    className="flex gap-3.5 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeDrawer}
                            className="line-clamp-1 text-sm font-bold text-[#0F172A] hover:text-[#8E1C4D]"
                          >
                            {product.name}
                          </Link>
                          <p className="font-mono text-[10px] text-slate-500">
                            {product.sku}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          aria-label={`Remove ${product.name}`}
                          className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[11px] font-medium text-slate-500">Qty:</span>
                        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${product.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-l-full text-slate-600 hover:bg-slate-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={99999}
                            value={item.quantity}
                            onChange={(e) => {
                              const parsed = parseInt(e.target.value, 10);
                              if (!Number.isNaN(parsed) && parsed > 0) {
                                updateQuantity(item.slug, parsed);
                              }
                            }}
                            aria-label={`Quantity for ${product.name}`}
                            className="w-12 border-x border-slate-200 bg-transparent text-center text-xs font-semibold text-[#0F172A] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                            aria-label={`Increase quantity for ${product.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-r-full text-slate-600 hover:bg-slate-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer actions */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-white px-6 py-5 space-y-2.5">
            <Link
              href="/contact?from=quote-list"
              onClick={closeDrawer}
              className="btn-sheen flex w-full items-center justify-center gap-2 rounded-full bg-[#8E1C4D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#70143B]"
            >
              <span>Proceed to Enquiry Form</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send List on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={clearItems}
              className="w-full pt-1 text-center text-xs font-medium text-slate-500 hover:text-red-600"
            >
              Clear quote list
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
