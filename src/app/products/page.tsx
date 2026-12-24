import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Products Catalogue",
  description:
    "Browse electronic and electrical products manufactured by Gard Electro-Mech in Gandhinagar: PCBs, electronic buzzers, hooters, coils, water saver alarms, float sensors, and LED lights.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;

  return (
    <div className="bg-white">
      {/* Page Header — Pure Minimalist Architectural */}
      <section className="border-b border-slate-200/80 bg-[#FAFAFB]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-5xl">
                Our Product Catalogue
              </h1>
              <div className="mt-4 h-[2px] w-12 bg-[#B88D1D]" />
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Browse all five core categories manufactured by Gard Electro-Mech. Select any
                item to view details or submit a direct B2B/B2C enquiry.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-sheen inline-flex w-fit items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#861B49]"
            >
              Request a Bulk Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogue
            initialCategory={category}
            showSearch
            showCategoryCards
          />

          {/* Expandable custom component notice — clean flat hairline band */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-slate-200 pt-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111827] sm:text-3xl">
                Looking for a Specific Component or Variant?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Send us your required component name, quantity, or enquiry note and our
                Gandhinagar team will respond with availability details.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact?product=Other%20Electronic%20%2F%20Electrical%20Components"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#861B49]"
              >
                Send Custom Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
