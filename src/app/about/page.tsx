import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { productCategories } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { EnquiryProcess } from "@/components/EnquiryProcess";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { CompanyPhotoInteractive } from "@/components/CompanyPhotoInteractive";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gard Electro-Mech, an electronics and electrical components manufacturer based at GIDC Electronics Estate, Sector-25, Gandhinagar, Gujarat, established in 2015.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Header — Pure Minimalist Architectural */}
      <section className="border-b border-slate-200/80 bg-[#F7F8FA]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-5xl">
              {siteConfig.aboutCopy.heading}
            </h1>
            <div className="mt-4 h-[2px] w-12 bg-[#9E7D32]" />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.aboutCopy.description}
            </p>
          </div>
        </div>
      </section>

      {/* Story + Facility Photo */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <CompanyPhotoInteractive />
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#111827]">
                Precision Manufacturing in Gandhinagar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Operating from GIDC Electronics Estate in Sector-25, Gandhinagar, Gujarat,
                Gard Electro-Mech serves both B2B business buyers and individual B2C product
                enquiries directly from the manufacturer.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Rather than limiting enquiries to a single item, we manufacture a versatile
                catalogue spanning Printed Circuit Boards, electronic buzzers and hooters,
                electronic coils, water saver alarm systems, LED lights, and allied electrical
                components.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F7F8FA] px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#1E324B] hover:text-[#1E324B]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E324B]" />
                    <span>{cat.shortName}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-500"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Interactive Enquiry Process */}
      <EnquiryProcess />

      {/* Interactive FAQ Accordion */}
      <FaqAccordion />

      {/* Quick Location Card */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-8 sm:p-10 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8F6F1] text-[#9E7D32]">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold uppercase text-navy-900">
                  {siteConfig.businessName} — Gandhinagar
                </h2>
                <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600">
                  <p>{siteConfig.address.full}</p>
                  <p className="font-sans text-xs text-slate-500">
                    GST No.: {siteConfig.gstNumber} · Phone: {siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-electric-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
