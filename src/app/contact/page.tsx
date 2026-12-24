import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us & Business Enquiry",
  description:
    "Contact Gard Electro-Mech at GIDC Electronics Estate, Sector-25, Gandhinagar, Gujarat – 382016. Submit a B2B or B2C product enquiry or connect directly via WhatsApp.",
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product } = await searchParams;

  return (
    <div className="bg-surface/40">
      {/* Page Header — Pure Minimalist Architectural */}
      <section className="border-b border-slate-200/80 bg-[#FAFAFB]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-5xl">
              Contact Us &amp; Get a Quote
            </h1>
            <div className="mt-4 h-[2px] w-12 bg-[#B88D1D]" />
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Send your business enquiry, product question, or quantity requirement directly
              to Gard Electro-Mech.
            </p>
          </div>
        </div>
      </section>

      <ContactSection initialProductSlug={product} showHeading={false} />
    </div>
  );
}
