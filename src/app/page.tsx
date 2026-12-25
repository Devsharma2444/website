import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { GearFrame } from "@/components/GearFrame";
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
          HERO — Minimalist Architectural Split on Pure White Canvas
          ================================================================ */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[#0B1220] sm:text-5xl lg:text-[4.25rem] lg:leading-[1.06]">
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                  <span
                    className="hero-word inline-block"
                    style={{ "--hero-delay": "0.06s" } as React.CSSProperties}
                  >
                    Precision
                  </span>{" "}
                  <span
                    className="hero-word inline-block"
                    style={{ "--hero-delay": "0.18s" } as React.CSSProperties}
                  >
                    Electronics.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                  <span
                    className="hero-word-accent inline-block"
                    style={{ "--hero-delay": "0.32s" } as React.CSSProperties}
                  >
                    Reliable
                  </span>{" "}
                  <span
                    className="hero-word-accent inline-block"
                    style={{ "--hero-delay": "0.44s" } as React.CSSProperties}
                  >
                    Manufacturing.
                  </span>
                </span>
              </h1>

              <div
                aria-hidden="true"
                className="hero-rule mx-auto mt-6 h-[1.5px] w-14 rounded-full bg-gradient-to-r from-[#1E324B] to-[#9E7D32] lg:mx-0"
              />

              <p
                className="hero-fade-up mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
                style={{ "--hero-delay": "0.62s" } as React.CSSProperties}
              >
                Your Trusted Electronics Manufacturing Partner in Gandhinagar, Gujarat.
              </p>

              <p
                className="hero-fade-up mx-auto mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.04em] text-slate-400 sm:text-[13px] lg:mx-0 lg:justify-start"
                style={{ "--hero-delay": "0.74s" } as React.CSSProperties}
              >
                <span>PCBs</span>
                <span aria-hidden="true">·</span>
                <span>Electronic Buzzers</span>
                <span aria-hidden="true">·</span>
                <span>Coils</span>
                <span aria-hidden="true">·</span>
                <span>Water Saver Alarms</span>
                <span aria-hidden="true">·</span>
                <span>LED Lights</span>
              </p>

              {/* Calm dual CTAs: 1 solid primary + 1 quiet link CTA */}
              <div
                className="hero-fade-up mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start"
                style={{ "--hero-delay": "0.86s" } as React.CSSProperties}
              >
                <Link
                  href="/products"
                  className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1E324B] active:scale-[0.985] sm:w-auto"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/#contact"
                  className="link-underline group py-2 text-sm font-semibold text-[#111827]"
                >
                  <span>Get a Business Enquiry</span>
                  <ArrowUpRight className="h-4 w-4 text-[#1E324B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right column: Official Static Gard Electro-Mech Plaque (single clean frame) */}
            <div className="lg:col-span-5">
              <GearFrame className="max-w-[480px]" />
            </div>
          </div>

          {/* 4 Key Highlights — Clean Hairline Architectural Strip */}
          <div className="mt-16 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:mt-20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {siteConfig.heroHighlights.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 55}>
                <div className="group relative h-full py-7 transition-colors hover:bg-[#F7F8FA] sm:px-6 lg:first:pl-2 lg:last:pr-2">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#1E324B] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] tabular-nums text-[#9E7D32]">
                    {String(idx + 1).padStart(2, "0")} · {item.badge}
                  </span>
                  <h2 className="mt-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-[#111827]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
                  "Five core product categories plus allied electronic components",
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
