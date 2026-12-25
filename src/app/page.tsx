import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { HeroSection } from "@/components/HeroSection";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { IndustriesInteractive } from "@/components/IndustriesInteractive";
import { EnquiryProcess } from "@/components/EnquiryProcess";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { CompanyPhotoInteractive } from "@/components/CompanyPhotoInteractive";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* ================================================================
          HERO — Minimalist Architectural Split + Interactive Category Deck
          ================================================================ */}
      <HeroSection />

      {/* ================================================================
          PRODUCTS CATALOGUE
          ================================================================ */}
      <section id="products" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1220] sm:text-[2.75rem] sm:leading-[1.08]">
                  Manufactured Electronics &amp;{" "}
                  <span className="text-[#4A5C73]">Electrical Products</span>
                </h2>
                <p className="mt-3 text-base text-slate-500">
                  Switch between grid and list views, filter by category, preview details, or
                  shortlist multiple items for one combined quote.
                </p>
              </div>
              <Link
                href="/products"
                className="link-underline group w-fit pb-1 text-sm font-semibold text-[#111827]"
              >
                <span>Open Full Catalogue</span>
                <ArrowUpRight className="h-4 w-4 text-[#1E324B]" />
              </Link>
            </div>
          </Reveal>

          <ProductCatalogue />
        </div>
      </section>

      {/* ================================================================
          ABOUT US — Real Company Entrance Photo + Clean Editorial Copy
          ================================================================ */}
      <section id="about" className="border-y border-slate-200/80 bg-[#F7F8FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <CompanyPhotoInteractive showLocationCard />
            </Reveal>

            <Reveal delayMs={80} className="pt-4 lg:col-span-6 lg:pt-0">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-[2.75rem] sm:leading-[1.08]">
                {siteConfig.aboutCopy.heading}
              </h2>

              <div className="mt-4 h-[1.5px] w-12 bg-[#9E7D32]" />

              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                {siteConfig.aboutCopy.description}
              </p>

              <ul className="mt-7 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm text-[#111827]">
                {[
                  "B2B & B2C manufacturing and direct product enquiries",
                  "Four core product categories plus allied electronic components",
                  "Direct coordination from Sector 25, GIDC Rd, Gandhinagar",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3 py-3.5">
                    <Check className="h-4 w-4 shrink-0 text-[#1E324B]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E324B]"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="link-underline text-sm font-semibold text-[#111827]"
                >
                  <span>Talk to Our Team</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1E324B]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY CHOOSE US — Hairline 4-Column Architectural Strip
          ================================================================ */}
      <WhyChooseUsSection />

      {/* ================================================================
          INDUSTRIES / APPLICATIONS — Interactive Split Explorer
          ================================================================ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1220] sm:text-[2.75rem] sm:leading-[1.08]">
                  Where Our Products{" "}
                  <span className="text-[#4A5C73]">Are Applied</span>
                </h2>
                <p className="mt-3 text-base text-slate-500">
                  Select an application sector to explore typical use cases and relevant
                  product categories.
                </p>
              </div>
              <Link
                href="/industries"
                className="link-underline w-fit pb-1 text-sm font-semibold text-[#111827]"
              >
                <span>View All Applications</span>
                <ArrowUpRight className="h-4 w-4 text-[#1E324B]" />
              </Link>
            </div>
          </Reveal>

          <IndustriesInteractive />
        </div>
      </section>

      {/* ================================================================
          HOW PRODUCT ENQUIRIES WORK (Minimalist Stepper)
          ================================================================ */}
      <EnquiryProcess />

      {/* ================================================================
          FREQUENTLY ASKED QUESTIONS (Clean Hairline Accordion)
          ================================================================ */}
      <FaqAccordion />

      {/* ================================================================
          CONTACT & BUSINESS ENQUIRY
          ================================================================ */}
      <div className="border-t border-slate-200/80 bg-[#F7F8FA]">
        <ContactSection compact />
      </div>
    </div>
  );
}
