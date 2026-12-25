"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ClipboardList,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Search,
  X,
} from "lucide-react";
import { products, productCategories } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuote } from "@/components/QuoteContext";

interface CommandItem {
  id: string;
  group: "Products" | "Pages" | "Quick Actions";
  title: string;
  subtitle: string;
  keywords: string;
  icon: "product" | "page" | "copy" | "phone" | "mail" | "map" | "whatsapp" | "quote";
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { openDrawer, totalItems } = useQuote();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIdx(0);
    setToast(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(ta);
      }
    }
    setToast(`${label} copied`);
    window.setTimeout(() => {
      setToast(null);
      onClose();
    }, 650);
  };

  const allItems = useMemo<CommandItem[]>(() => {
    const productItems: CommandItem[] = products.map((product) => {
      const cat = productCategories.find((c) => c.id === product.categoryId);
      return {
        id: `product-${product.slug}`,
        group: "Products",
        title: product.name,
        subtitle: `${cat?.shortName ?? "Component"} · ${product.sku}`,
        keywords: `${product.name} ${product.sku} ${cat?.name ?? ""} ${product.shortDescription}`,
        icon: "product",
        onSelect: () => {
          onClose();
          router.push(`/products/${product.slug}`);
        },
      };
    });

    const pageItems: CommandItem[] = siteConfig.navLinks.map((link) => ({
      id: `page-${link.href}`,
      group: "Pages",
      title: link.label,
      subtitle: link.href === "/" ? "Overview" : link.href,
      keywords: `${link.label} ${link.href} navigate`,
      icon: "page",
      onSelect: () => {
        onClose();
        router.push(link.href);
      },
    }));

    const quickItems: CommandItem[] = [
      {
        id: "action-quote",
        group: "Quick Actions",
        title: `Open Quote List (${totalItems} ${totalItems === 1 ? "item" : "items"})`,
        subtitle: "Review shortlisted products & send combined enquiry",
        keywords: "quote shortlist cart list enquiry",
        icon: "quote",
        onSelect: () => {
          onClose();
          openDrawer();
        },
      },
      {
        id: "action-gst",
        group: "Quick Actions",
        title: `Copy GST Number (${siteConfig.gstNumber})`,
        subtitle: "For B2B invoicing & verification",
        keywords: "gst tax number copy invoice",
        icon: "copy",
        onSelect: () => void copyValue(siteConfig.gstNumber, "GST number"),
      },
      {
        id: "action-phone",
        group: "Quick Actions",
        title: `Copy Phone (${siteConfig.contact.phoneDisplay})`,
        subtitle: "Direct contact line",
        keywords: "phone call number mobile contact copy",
        icon: "phone",
        onSelect: () => void copyValue(siteConfig.contact.phoneDisplay, "Phone number"),
      },
      {
        id: "action-email",
        group: "Quick Actions",
        title: `Copy Email (${siteConfig.contact.email})`,
        subtitle: "Send direct business email",
        keywords: "email mail gmail contact copy",
        icon: "mail",
        onSelect: () => void copyValue(siteConfig.contact.email, "Email address"),
      },
      {
        id: "action-whatsapp",
        group: "Quick Actions",
        title: "Open WhatsApp Enquiry",
        subtitle: siteConfig.contact.phoneDisplay,
        keywords: "whatsapp chat message enquiry",
        icon: "whatsapp",
        onSelect: () => {
          window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-maps",
        group: "Quick Actions",
        title: "Open Facility in Google Maps",
        subtitle: siteConfig.address.short,
        keywords: "map directions address location sector 25 gema",
        icon: "map",
        onSelect: () => {
          window.open(siteConfig.maps.directionsUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...productItems, ...pageItems, ...quickItems];
  }, [onClose, openDrawer, router, totalItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  if (!mounted || !open) return null;

  const grouped: Array<{ group: CommandItem["group"]; entries: Array<CommandItem & { flatIndex: number }> }> = [];
  let cursor = 0;
  for (const group of ["Products", "Pages", "Quick Actions"] as const) {
    const matches = filtered.filter((item) => item.group === group);
    if (matches.length > 0) {
      grouped.push({
        group,
        entries: matches.map((entry) => ({ ...entry, flatIndex: cursor++ })),
      });
    }
  }

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "product":
        return <Package className="h-4 w-4" />;
      case "page":
        return <FileText className="h-4 w-4" />;
      case "copy":
        return <Copy className="h-4 w-4" />;
      case "phone":
        return <Phone className="h-4 w-4" />;
      case "mail":
        return <Mail className="h-4 w-4" />;
      case "map":
        return <MapPin className="h-4 w-4" />;
      case "whatsapp":
        return <MessageCircle className="h-4 w-4" />;
      case "quote":
        return <ClipboardList className="h-4 w-4" />;
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search and navigation"
    >
      <div
        className="fixed inset-0 bg-[#111827]/35 backdrop-blur-[3px]"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, SKU, pages, or quick actions..."
            className="w-full bg-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
          />
          {toast ? (
            <span className="shrink-0 font-sans text-[11px] font-semibold text-emerald-700">
              {toast}
            </span>
          ) : (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="shrink-0 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto px-2 py-2">
          {grouped.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-semibold text-[#111827]">No matching results</p>
              <p className="mt-1 text-xs text-slate-500">
                Try &ldquo;Buzzer&rdquo;, &ldquo;Coils&rdquo;, &ldquo;GST&rdquo;, or &ldquo;WhatsApp&rdquo;.
              </p>
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group} className="mb-2 last:mb-0">
                <p className="px-3 pb-1 pt-2 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {section.group}
                </p>
                <ul>
                  {section.entries.map((item) => {
                    const selected = item.flatIndex === activeIdx;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(item.flatIndex)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            selected
                              ? "bg-[#F8F9FA] text-[#111827]"
                              : "text-slate-700 hover:bg-[#F8F9FA]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                selected
                                  ? "border-[#1E324B]/25 bg-[#F1F5F9] text-[#1E324B]"
                                  : "border-slate-200 bg-white text-slate-500"
                              }`}
                            >
                              {renderIcon(item.icon)}
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold text-[#111827]">
                                {item.title}
                              </span>
                              <span className="block truncate text-xs text-slate-500">
                                {item.subtitle}
                              </span>
                            </span>
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-all ${
                              selected
                                ? "translate-x-0 text-[#1E324B] opacity-100"
                                : "-translate-x-1 opacity-0"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-[#F7F8FA] px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] text-slate-600">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] text-slate-600">
                ↵
              </kbd>{" "}
              select
            </span>
          </div>
          <span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] text-slate-600">
              esc
            </kbd>{" "}
            close
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
