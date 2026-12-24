"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl();

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with Gard Electro-Mech on WhatsApp"
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-[0_10px_24px_-8px_rgba(21,128,61,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] sm:h-13 sm:w-13"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#111827] opacity-0 shadow-sm transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex"
        >
          WhatsApp Enquiry
        </span>
        <MessageCircle className="h-6 w-6" strokeWidth={2} />
      </a>
    </div>
  );
}
