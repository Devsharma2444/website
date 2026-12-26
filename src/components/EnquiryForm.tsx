"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useQuote } from "@/components/QuoteContext";

interface EnquiryFormProps {
  /** Optional product slug passed from URL query or product detail page */
  initialProductSlug?: string;
  /** Optional heading override */
  heading?: string;
  /** Compact padding variant for homepage embedded card */
  compact?: boolean;
}

interface SelectedItem {
  key: string;
  slug?: string;
  name: string;
  sku?: string;
  image?: string;
  quantity: number;
}

const CUSTOM_OPTION_VALUE = "__custom__";
const QTY_PRESETS = [10, 50, 100, 500];

export function EnquiryForm({
  initialProductSlug,
  heading = "Send a Direct Enquiry",
  compact = false,
}: EnquiryFormProps) {
  const { items: quoteItems, clearItems } = useQuote();

  // Draft selector controls
  const [pickerSlug, setPickerSlug] = useState<string>(
    initialProductSlug && getProductBySlug(initialProductSlug)
      ? initialProductSlug
      : products[0]?.slug ?? CUSTOM_OPTION_VALUE
  );
  const [customProductName, setCustomProductName] = useState("");
  const [pickerQty, setPickerQty] = useState<number>(50);

  // Confirmed list of products & quantities
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>(() => {
    if (initialProductSlug) {
      const matched = getProductBySlug(initialProductSlug);
      if (matched) {
        return [
          {
            key: matched.slug,
            slug: matched.slug,
            name: matched.name,
            sku: matched.sku,
            image: matched.image,
            quantity: 50,
          },
        ];
      }
    }
    return [];
  });

  // Customer contact fields
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // UI state
  const [errorMsg, setErrorMsg] = useState("");
  const [sentChannel, setSentChannel] = useState<"whatsapp" | "email" | null>(null);
  const [sentText, setSentText] = useState("");
  const [sentSubject, setSentSubject] = useState("");
  const [copied, setCopied] = useState(false);

  // Auto-load items from the Quote List drawer if the customer shortlisted products earlier
  useEffect(() => {
    if (quoteItems.length === 0) return;
    setSelectedItems((prev) => {
      if (prev.length > 0 && !initialProductSlug) return prev;
      const merged: SelectedItem[] = [];
      for (const qi of quoteItems) {
        const p = getProductBySlug(qi.slug);
        if (!p) continue;
        merged.push({
          key: p.slug,
          slug: p.slug,
          name: p.name,
          sku: p.sku,
          image: p.image,
          quantity: qi.quantity,
        });
      }
      return merged.length > 0 ? merged : prev;
    });
  }, [quoteItems, initialProductSlug]);

  const activeDraftProduct = useMemo(
    () =>
      pickerSlug !== CUSTOM_OPTION_VALUE
        ? getProductBySlug(pickerSlug)
        : undefined,
    [pickerSlug]
  );

  const handleAddItem = () => {
    setErrorMsg("");
    const safeQty = Math.max(1, Math.min(99999, Math.floor(pickerQty || 1)));

    if (pickerSlug === CUSTOM_OPTION_VALUE) {
      const trimmed = customProductName.trim();
      if (!trimmed) {
        setErrorMsg("Please enter the product name you need before adding.");
        return;
      }
      const key = `custom-${trimmed.toLowerCase()}`;
      setSelectedItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + safeQty } : i
          );
        }
        return [
          ...prev,
          { key, name: trimmed, sku: "Custom", quantity: safeQty },
        ];
      });
      setCustomProductName("");
      setPickerQty(50);
      return;
    }

    const prod = getProductBySlug(pickerSlug);
    if (!prod) return;

    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.key === prod.slug);
      if (existing) {
        return prev.map((i) =>
          i.key === prod.slug ? { ...i, quantity: safeQty } : i
        );
      }
      return [
        ...prev,
        {
          key: prod.slug,
          slug: prod.slug,
          name: prod.name,
          sku: prod.sku,
          image: prod.image,
          quantity: safeQty,
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setSelectedItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setSelectedItems((prev) =>
      prev.map((i) =>
        i.key === key
          ? { ...i, quantity: Math.min(99999, Math.floor(nextQty)) }
          : i
      )
    );
  };

  const handleRemoveItem = (key: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.key !== key));
  };

  // Resolve final items list: if customer picked a product in the dropdown and forgot to click "Add",
  // automatically include it seamlessly so one-click WhatsApp enquiries always work!
  const effectiveItems = useMemo<SelectedItem[]>(() => {
    if (selectedItems.length > 0) return selectedItems;
    if (pickerSlug === CUSTOM_OPTION_VALUE) {
      const trimmed = customProductName.trim();
      if (!trimmed) return [];
      return [
        {
          key: `custom-${trimmed.toLowerCase()}`,
          name: trimmed,
          sku: "Custom",
          quantity: Math.max(1, Math.floor(pickerQty || 1)),
        },
      ];
    }
    const prod = getProductBySlug(pickerSlug);
    if (!prod) return [];
    return [
      {
        key: prod.slug,
        slug: prod.slug,
        name: prod.name,
        sku: prod.sku,
        image: prod.image,
        quantity: Math.max(1, Math.floor(pickerQty || 1)),
      },
    ];
  }, [selectedItems, pickerSlug, customProductName, pickerQty]);

  const totalUnits = useMemo(
    () => effectiveItems.reduce((sum, item) => sum + item.quantity, 0),
    [effectiveItems]
  );

  const buildStructuredMessage = (itemsToSend: SelectedItem[]) => {
    const productLines = itemsToSend
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.sku ? ` (${item.sku})` : ""} — Qty: ${item.quantity} pcs`
      )
      .join("\n");

    const lines = [
      `Hello Gard Electro-Mech,`,
      `I would like to enquire about the following product(s):`,
      ``,
      productLines,
      ``,
      `Total Quantity: ${itemsToSend.reduce((s, i) => s + i.quantity, 0)} pcs`,
      `Customer Name: ${customerName.trim() || "Not provided"}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      phoneNumber.trim() ? `Phone: ${phoneNumber.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      message.trim() ? `\nAdditional Notes:\n${message.trim()}` : null,
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const buildEmailSubject = (itemsToSend: SelectedItem[]) => {
    const leadProduct =
      itemsToSend.length === 1
        ? `${itemsToSend[0].name} (Qty: ${itemsToSend[0].quantity})`
        : `${itemsToSend.length} Products (${itemsToSend.reduce((s, i) => s + i.quantity, 0)} total pcs)`;
    const who = companyName.trim() || customerName.trim();
    return `Product Enquiry: ${leadProduct}${who ? ` — ${who}` : ""}`;
  };

  const validateBeforeSend = (channel: "whatsapp" | "email"): SelectedItem[] | null => {
    setErrorMsg("");

    if (effectiveItems.length === 0) {
      setErrorMsg("Please select a product and enter the required quantity.");
      return null;
    }
    if (!customerName.trim()) {
      setErrorMsg("Please enter your name so our team knows how to address you.");
      return null;
    }
    if (channel === "whatsapp" && phoneNumber.trim().length > 0 && phoneNumber.replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid phone number.");
      return null;
    }
    if (channel === "email" && email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return null;
    }
    return effectiveItems;
  };

  const handleSendWhatsApp = () => {
    const itemsToSend = validateBeforeSend("whatsapp");
    if (!itemsToSend) return;

    const text = buildStructuredMessage(itemsToSend);
    const subject = buildEmailSubject(itemsToSend);
    const url = buildWhatsAppUrl(text);

    setSentText(text);
    setSentSubject(subject);
    setSentChannel("whatsapp");
    window.open(url, "_blank", "noopener,noreferrer");
    if (quoteItems.length > 0) {
      clearItems();
    }
  };

  const handleSendEmail = () => {
    const itemsToSend = validateBeforeSend("email");
    if (!itemsToSend) return;

    const text = buildStructuredMessage(itemsToSend);
    const subject = buildEmailSubject(itemsToSend);
    const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(text)}`;

    setSentText(text);
    setSentSubject(subject);
    setSentChannel("email");
    window.location.href = mailto;
    if (quoteItems.length > 0) {
      clearItems();
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(sentText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleReset = () => {
    setSentChannel(null);
    setErrorMsg("");
    setSelectedItems([]);
    setCustomerName("");
    setCompanyName("");
    setPhoneNumber("");
    setEmail("");
    setMessage("");
    setPickerQty(50);
  };

  const waReplayUrl = buildWhatsAppUrl(sentText);
  const mailReplayUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    sentSubject
  )}&body=${encodeURIComponent(sentText)}`;

  if (sentChannel) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-2xl border border-emerald-200 bg-white ${
          compact ? "p-6 sm:p-8" : "p-8 sm:p-10"
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#15803D]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0B1220] sm:text-3xl">
          {sentChannel === "whatsapp"
            ? "Opening WhatsApp Enquiry"
            : "Opening Email Enquiry"}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {sentChannel === "whatsapp"
            ? `Your product selection and confirmed quantity are ready to send directly to Gard Electro-Mech on WhatsApp (${siteConfig.contact.phoneDisplay}).`
            : `Your product selection and confirmed quantity are pre-filled for ${siteConfig.contact.email}.`}
        </p>

        <pre className="mt-5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-[#F7F8FA] p-4 font-sans text-xs leading-relaxed text-slate-700 sm:text-[13px]">
          {sentText}
        </pre>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={waReplayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Open WhatsApp</span>
          </a>
          <a
            href={mailReplayUrl}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#1E324B] hover:text-[#1E324B]"
          >
            <Mail className="h-4 w-4" />
            <span>Open Email</span>
          </a>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F8FA] px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#15803D]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Message</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 text-xs font-semibold text-slate-500 underline-offset-4 hover:text-[#0B1220] hover:underline"
          >
            Start New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSendWhatsApp();
      }}
      noValidate
      className={`rounded-2xl border border-slate-200 bg-white ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-9"
      }`}
    >
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0B1220]">
            {heading}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Select your product &amp; quantity, then send directly via WhatsApp or Email.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-[#15803D]">
          <MessageCircle className="h-3 w-3" />
          <span>Direct WhatsApp Reply</span>
        </span>
      </div>

      {/* Inline error notice */}
      {errorMsg && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* ================================================================
          STEP 1: Product & Confirmed Quantity Picker
          ================================================================ */}
      <div className="rounded-xl border border-slate-200/90 bg-[#F7F8FA] p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E324B]">
          1. Select Product &amp; Confirm Quantity
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
          {/* Product dropdown */}
          <div className="sm:col-span-7">
            <label
              htmlFor="picker-product"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Product
            </label>
            <select
              id="picker-product"
              value={pickerSlug}
              onChange={(e) => setPickerSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1220] transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            >
              {products.map((prod) => (
                <option key={prod.slug} value={prod.slug}>
                  {prod.name} ({prod.sku})
                </option>
              ))}
              <option value={CUSTOM_OPTION_VALUE}>
                Other / Custom Component Requirement
              </option>
            </select>
          </div>

          {/* Quantity stepper */}
          <div className="sm:col-span-5">
            <label
              htmlFor="picker-qty"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Quantity (pcs)
            </label>
            <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setPickerQty((q) => Math.max(1, q - (q > 100 ? 50 : q > 10 ? 10 : 1)))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                id="picker-qty"
                type="number"
                min={1}
                max={99999}
                value={pickerQty}
                onChange={(e) =>
                  setPickerQty(Math.max(1, Math.min(99999, Number(e.target.value) || 1)))
                }
                className="w-full bg-transparent text-center text-sm font-semibold text-[#0B1220] tabular-nums focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPickerQty((q) => Math.min(99999, q + (q >= 100 ? 50 : 10)))}
                aria-label="Increase quantity"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Custom product input when "Other" is picked */}
        {pickerSlug === CUSTOM_OPTION_VALUE && (
          <div className="mt-3">
            <input
              type="text"
              value={customProductName}
              onChange={(e) => setCustomProductName(e.target.value)}
              placeholder="Describe the product or component you need..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>
        )}

        {/* Quick presets + Add Item button */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] text-slate-400">Quick qty:</span>
            {QTY_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setPickerQty(preset)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                  pickerQty === preset
                    ? "border-[#1E324B] bg-[#1E324B] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddItem}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E324B] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E324B] transition-colors hover:bg-[#1E324B] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>
              {activeDraftProduct && selectedItems.some((i) => i.key === activeDraftProduct.slug)
                ? "Update Quantity"
                : "Add Another Product"}
            </span>
          </button>
        </div>

        {/* Confirmed selected items list */}
        {selectedItems.length > 0 && (
          <div className="mt-4 divide-y divide-slate-200/80 rounded-xl border border-slate-200 bg-white">
            {selectedItems.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.image ? (
                    <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[10px] font-semibold uppercase text-[#1E324B]">
                      Custom
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0B1220]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {item.sku ?? "Custom item"}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <div className="flex items-center rounded-full border border-slate-200 bg-[#F7F8FA] p-0.5">
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.key, item.quantity - (item.quantity > 100 ? 50 : item.quantity > 10 ? 10 : 1))}
                      aria-label={`Decrease quantity for ${item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-slate-600 hover:bg-white"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[44px] text-center text-xs font-semibold tabular-nums text-[#0B1220]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.key, item.quantity + (item.quantity >= 100 ? 50 : 10))}
                      aria-label={`Increase quantity for ${item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-slate-600 hover:bg-white"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================================================================
          STEP 2: Your Contact Details
          ================================================================ */}
      <div className="mt-6">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E324B]">
          2. Your Contact Details
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="customerName"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              required
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Your full name"
              autoComplete="name"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>

          <div>
            <label
              htmlFor="phoneNumber"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Phone Number{" "}
              <span className="font-normal normal-case text-slate-400">(Optional)</span>
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="+91 98XXX XXXXX"
              autoComplete="tel"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Company Name{" "}
              <span className="font-normal normal-case text-slate-400">(Optional)</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Business or organisation"
              autoComplete="organization"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Email Address{" "}
              <span className="font-normal normal-case text-slate-400">(Optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="you@company.com"
              autoComplete="email"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="message"
              className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Notes / Requirement Details{" "}
              <span className="font-normal normal-case text-slate-400">(Optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Delivery city, preferred timeline, voltage or custom notes..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1220] placeholder:text-slate-400 transition-colors focus:border-[#1E324B] focus:outline-none focus:ring-2 focus:ring-[#1E324B]/10"
            />
          </div>
        </div>
      </div>

      {/* ================================================================
          STEP 3: Direct Send Buttons (WhatsApp Primary + Email Secondary)
          ================================================================ */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        {effectiveItems.length > 0 && (
          <p className="mb-3 text-xs text-slate-500">
            Ready to send:{" "}
            <strong className="font-semibold text-[#0B1220]">
              {effectiveItems.length}{" "}
              {effectiveItems.length === 1 ? "product" : "products"}
            </strong>{" "}
            ·{" "}
            <strong className="font-semibold text-[#0B1220] tabular-nums">
              {totalUnits} pcs
            </strong>{" "}
            directly to{" "}
            <span className="font-medium text-[#1E324B]">Gard Electro-Mech</span>
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#166534] active:scale-[0.985]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Enquiry on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={handleSendEmail}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#1E324B] hover:bg-[#F7F8FA] hover:text-[#1E324B] active:scale-[0.985]"
          >
            <Mail className="h-4 w-4" />
            <span>Send via Email</span>
          </button>
        </div>

        <p className="mt-3 text-center text-[11px] text-slate-400 sm:text-left">
          Opens WhatsApp ({siteConfig.contact.phoneDisplay}) or your email app ({siteConfig.contact.email}) with all details pre-filled.
        </p>
      </div>
    </form>
  );
}
