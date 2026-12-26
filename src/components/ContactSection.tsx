import React from "react";
import {
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CopyButton } from "@/components/CopyButton";

interface ContactSectionProps {
  initialProductSlug?: string;
  compact?: boolean;
  showHeading?: boolean;
}

export function ContactSection({
  initialProductSlug,
  compact = false,
  showHeading = true,
}: ContactSectionProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="contact" className={compact ? "py-16 sm:py-24" : "py-12 sm:py-16"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1220] sm:text-[2.75rem] sm:leading-[1.08]">
                Connect with{" "}
                <span className="whitespace-nowrap text-[#4A5C73]">Gard Electro-Mech</span>
              </h2>
              <p className="mt-3 text-base text-slate-500">
                Reach out directly for B2B wholesale enquiries, custom component requests,
                or individual product information from our Gandhinagar unit.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
            >
              <MessageCircle className="h-4 w-4 text-[#15803D]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Crisp hairline contact card + map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-[#111827]">
                {siteConfig.businessName}
              </h3>

              <div className="mt-5 divide-y divide-slate-100 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3 pb-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7D32]" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-[#111827]">
                        {siteConfig.address.label}
                      </p>
                      <CopyButton value={siteConfig.address.full} label="address" />
                    </div>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {siteConfig.address.full}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <a
                        href={siteConfig.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E324B] hover:underline"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <span className="font-sans text-[11px] text-slate-400">
                        {siteConfig.address.plusCode}
                      </span>
                    </div>
                  </div>
                </div>

                {/* GST Number */}
                <div className="flex items-start gap-3 py-4">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#111827]">GST Number</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <p className="font-sans text-sm font-medium text-slate-700">
                        {siteConfig.gstNumber}
                      </p>
                      <CopyButton value={siteConfig.gstNumber} label="GST number" />
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 py-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#111827]">
                      Phone Number{" "}
                      <span className="font-normal text-slate-400">
                        · {siteConfig.contact.contactPerson}
                      </span>
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`tel:${siteConfig.contact.phoneHref}`}
                        className="font-medium text-slate-700 hover:text-[#1E324B]"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <CopyButton value={siteConfig.contact.phoneDisplay} label="phone number" />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 pt-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#111827]">Email Address</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all font-medium text-slate-700 hover:text-[#1E324B]"
                      >
                        {siteConfig.contact.email}
                      </a>
                      <CopyButton value={siteConfig.contact.email} label="email" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Minimalist Google Maps Frame */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-500">
                  Location Map · GEMA F-10, Sector 25
                </span>
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E324B] hover:underline"
                >
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="relative h-64 w-full bg-[#F4F5F7] sm:h-72">
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-6 w-6 text-[#1E324B]/60" />
                  <p className="mt-2 text-xs font-semibold text-[#111827]">
                    GARD Electro-Mech · Sector 25, Gandhinagar
                  </p>
                  <p className="mt-1 max-w-xs text-[11px] text-slate-500">
                    1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar, Gujarat 382016
                  </p>
                </div>
                <iframe
                  title="GARD Electro-Mech Location Map — 1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar"
                  src={siteConfig.maps.embedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-10 h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right column: Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm initialProductSlug={initialProductSlug} compact={compact} />
          </div>
        </div>
      </div>
    </section>
  );
}
