"use client";

import React from "react";
import { Check, Plus } from "lucide-react";
import { useQuote } from "@/components/QuoteContext";

interface AddToQuoteButtonProps {
  slug: string;
  className?: string;
}

export function AddToQuoteButton({ slug, className = "" }: AddToQuoteButtonProps) {
  const { addItem, hasItem } = useQuote();
  const inQuote = hasItem(slug);

  return (
    <button
      type="button"
      onClick={() => addItem(slug, 1)}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
        inQuote
          ? "border-[#0F172A] bg-[#0F172A] text-white hover:bg-[#1E293B]"
          : "border-slate-300 bg-white text-[#0F172A] hover:border-[#1E324B] hover:text-[#1E324B]"
      } ${className}`}
    >
      {inQuote ? (
        <>
          <Check className="h-4 w-4" />
          <span>In Quote List (+1)</span>
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" />
          <span>Add to Quote List</span>
        </>
      )}
    </button>
  );
}
