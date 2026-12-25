"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { getEnquiryDropdownOptions, getProductBySlug } from "@/data/products";
import { enquirySchema, type EnquiryInput, type EnquiryResponse } from "@/lib/enquirySchema";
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

const initialValues: EnquiryInput = {
  customerName: "",
  companyName: "",
  phoneNumber: "",
  email: "",
  productInterested: "",
  requiredQuantity: "",
  message: "",
  website: "",
};

const DROPDOWN_OPTIONS = getEnquiryDropdownOptions();

export function EnquiryForm({
  initialProductSlug,
  heading = "Send a Business Enquiry",
  compact = false,
}: EnquiryFormProps) {
  const options = DROPDOWN_OPTIONS;
  const { items: quoteItems, buildEnquirySummary, clearItems } = useQuote();
  const [formData, setFormData] = useState<EnquiryInput>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof EnquiryInput, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [submittedSnapshot, setSubmittedSnapshot] = useState<EnquiryInput | null>(null);

  useEffect(() => {
    if (initialProductSlug) {
      const matched = getProductBySlug(initialProductSlug);
      if (matched) {
        setFormData((prev) => ({
          ...prev,
          productInterested: matched.enquiryLabel,
        }));
        return;
      }
      const labelMatch = options.find(
        (opt) => opt.toLowerCase() === initialProductSlug.toLowerCase()
      );
      if (labelMatch) {
        setFormData((prev) => ({ ...prev, productInterested: labelMatch }));
        return;
      }
    }

    // Auto-populate shortlisted items from the Quote Drawer when present
    if (quoteItems.length > 0) {
      const summary = buildEnquirySummary();
      const firstProd = getProductBySlug(quoteItems[0].slug);
      setFormData((prev) => {
        if (prev.message.trim().length > 0) return prev;
        return {
          ...prev,
          productInterested:
            quoteItems.length === 1 && firstProd
              ? firstProd.enquiryLabel
              : "Multiple Categories / Bulk Enquiry",
          requiredQuantity:
            quoteItems.length === 1
              ? `${quoteItems[0].quantity} units`
              : `${quoteItems.length} shortlisted items`,
          message: `I would like to enquire about the following products:\n${summary}`,
        };
      });
    }
  }, [initialProductSlug, options, quoteItems, buildEnquirySummary]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof EnquiryInput;
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setServerMessage("");

    const validation = enquirySchema.safeParse(formData);
    if (!validation.success) {
      const nextErrors: Partial<Record<keyof EnquiryInput, string>> = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] as keyof EnquiryInput | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const result: EnquiryResponse = await response.json();

      if (!response.ok || !result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setStatus("error");
        setServerMessage(
          result.message || "Something went wrong while sending your enquiry. Please try again."
        );
        return;
      }

      setSubmittedSnapshot(validation.data);
      setReferenceId(result.referenceId ?? "");
      setServerMessage(result.message);
      setStatus("success");
      setFormData(initialValues);
      if (quoteItems.length > 0) {
        clearItems();
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the server right now. Please check your connection or message us on WhatsApp."
      );
    }
  };

  if (status === "success") {
    const waText = submittedSnapshot
      ? `Hello Gard Electro-Mech, I just submitted enquiry ${referenceId || ""} for ${
          submittedSnapshot.productInterested
        }${
          submittedSnapshot.requiredQuantity
            ? ` (Qty: ${submittedSnapshot.requiredQuantity})`
            : ""
        }. Name: ${submittedSnapshot.customerName}${
          submittedSnapshot.companyName ? `, Company: ${submittedSnapshot.companyName}` : ""
        }.`
      : undefined;

    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-3xl border border-emerald-200 bg-white shadow-card ${
          compact ? "p-6 sm:p-8" : "p-8 sm:p-10"
        }`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-wide text-navy-900">
          Enquiry Received
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {serverMessage}
        </p>

        {referenceId && (
          <p className="mt-5 font-sans text-xs font-semibold text-navy-900">
            <span className="text-slate-500">Reference ID:</span>{" "}
            <span className="text-[#8E1C4D]">{referenceId}</span>
          </p>
        )}

        {submittedSnapshot && (
          <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-100 bg-surface p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Customer Name
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {submittedSnapshot.customerName}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Company
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {submittedSnapshot.companyName || "Individual / B2C Enquiry"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Product Interested In
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {submittedSnapshot.productInterested}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Required Quantity
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {submittedSnapshot.requiredQuantity || "To be discussed"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Contact Details
              </dt>
              <dd className="mt-0.5 text-slate-700">
                {submittedSnapshot.phoneNumber} · {submittedSnapshot.email}
              </dd>
            </div>
          </dl>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" />
            Share on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmittedSnapshot(null);
              setReferenceId("");
              setServerMessage("");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-xl border bg-[#FAFAFB] px-4 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2";
  const fieldClass = (hasError: boolean) =>
    `${inputBase} ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-slate-200 focus:border-[#861B49] focus:ring-[#861B49]/10"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-slate-200 bg-white ${
        compact ? "p-6 sm:p-8" : "p-7 sm:p-9"
      }`}
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111827] sm:text-3xl">
          {heading}
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Tell us the product and approximate quantity you need — our team will get back to you.
        </p>
      </div>

      {/* Hidden spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Customer Name */}
        <div>
          <label
            htmlFor="customerName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Customer Name <span className="text-accent-orange">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={formData.customerName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.customerName)}
            aria-describedby={fieldErrors.customerName ? "customerName-error" : undefined}
            className={fieldClass(Boolean(fieldErrors.customerName))}
          />
          {fieldErrors.customerName && (
            <p id="customerName-error" className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.customerName}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Company Name <span className="text-slate-400 font-normal normal-case">(Optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Business or organisation"
            value={formData.companyName}
            onChange={handleChange}
            className={fieldClass(Boolean(fieldErrors.companyName))}
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.companyName}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Phone Number <span className="text-accent-orange">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={formData.phoneNumber}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.phoneNumber)}
            aria-describedby={fieldErrors.phoneNumber ? "phoneNumber-error" : undefined}
            className={fieldClass(Boolean(fieldErrors.phoneNumber))}
          />
          {fieldErrors.phoneNumber && (
            <p id="phoneNumber-error" className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.phoneNumber}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Email Address <span className="text-accent-orange">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={fieldClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Product Interested In */}
        <div>
          <label
            htmlFor="productInterested"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Product Interested In <span className="text-accent-orange">*</span>
          </label>
          <select
            id="productInterested"
            name="productInterested"
            required
            value={formData.productInterested}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.productInterested)}
            aria-describedby={fieldErrors.productInterested ? "productInterested-error" : undefined}
            className={fieldClass(Boolean(fieldErrors.productInterested))}
          >
            <option value="">Select a product category...</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.productInterested && (
            <p id="productInterested-error" className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.productInterested}
            </p>
          )}
        </div>

        {/* Required Quantity */}
        <div>
          <label
            htmlFor="requiredQuantity"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Required Quantity <span className="text-slate-400 font-normal normal-case">(Optional)</span>
          </label>
          <input
            id="requiredQuantity"
            name="requiredQuantity"
            type="text"
            placeholder="e.g. 100 units / sample enquiry"
            value={formData.requiredQuantity}
            onChange={handleChange}
            className={fieldClass(Boolean(fieldErrors.requiredQuantity))}
          />
          {fieldErrors.requiredQuantity && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.requiredQuantity}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mt-4">
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
        >
          Message <span className="text-accent-orange">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Share product specifications, preferred delivery timeline, or any questions for our manufacturing team..."
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          className={`${fieldClass(Boolean(fieldErrors.message))} resize-y`}
        />
        {fieldErrors.message && (
          <p id="message-error" className="mt-1 text-xs font-medium text-red-600">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-[#861B49] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Business Enquiry</span>
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          Direct enquiry to {siteConfigLabel()} in Gandhinagar.
        </p>
      </div>
    </form>
  );
}

function siteConfigLabel() {
  return "Gard Electro-Mech";
}
