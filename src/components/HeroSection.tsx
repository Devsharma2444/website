"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { productCategories, products } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GearFrame } from "@/components/GearFrame";
import { Reveal } from "@/components/Reveal";

const highlightLinks = ["#about", "#products", "#contact", "/about"];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCategory = productCategories[activeIdx];
  const categoryCount = products.filter(
    (p) => p.categoryId === activeCategory.id
  ).length;
  const whatsappUrl = buildWhatsAppUrl();

  const handlePrev = () => {
    setActiveIdx((prev) =>
      prev === 0 ? productCategories.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % productCategories.length);
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Whisper-subtle radial architectural grid for depth (no heavy box/fill) */}
      <div
        aria-hidden="true"
        className="pcb-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Main balanced split — side-by-side starting at md (768px) to avoid tall empty stacking */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          {/* Left column: Headline + Interactive Category Switcher + Executive CTAs */}
          <div className="text-center md:col-span-7 md:text-left">
            <h1 className="font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.035em] text-[#0B1220] sm:text-5xl lg:text-[4.15rem] lg:leading-[1.04]">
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
              className="hero-rule mx-auto mt-5 h-[1.5px] w-14 rounded-full bg-gradient-to-r from-[#1E324B] to-[#9E7D32] md:mx-0"
            />

            <p
              className="hero-fade-up mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base lg:text-lg md:mx-0"
              style={{ "--hero-delay": "0.58s" } as React.CSSProperties}
            >
              Dependable electronic and electrical components, manufactured directly from Sector-25, Gandhinagar.
            </p>

            {/* Interactive Category Selector Tabs (drives the live preview card on the right) */}
            <div
              className="hero-fade-up mt-6"
              style={{ "--hero-delay": "0.68s" } as React.CSSProperties}
            >
              <p className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Explore Manufactured Categories
              </p>
              <div
                role="tablist"
                aria-label="Preview manufactured product categories"
                className="flex flex-wrap items-center justify-center gap-2 md:justify-start"
              >
                {productCategories.map((category, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                        isActive
                          ? "border-[#1E324B] bg-[#1E324B] text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-[#0B1220]"
                      }`}
                    >
                      <span
                        className={`text-[10px] tabular-nums ${
                          isActive ? "text-[#E5C982]" : "text-slate-400"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{category.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual Executive CTAs */}
            <div
              className="hero-fade-up mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-6 md:justify-start"
              style={{ "--hero-delay": "0.78s" } as React.CSSProperties}
            >
              <Link
                href="/products"
                className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1220] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1E324B] active:scale-[0.985] sm:w-auto"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#contact"
                className="link-underline group py-1.5 text-sm font-semibold text-[#0B1220]"
              >
                <span>Get a Business Enquiry</span>
                <ArrowUpRight className="h-4 w-4 text-[#1E324B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Quiet direct contact utility strip */}
            <div
              className="hero-fade-up mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-5 text-xs text-slate-500 md:justify-start"
              style={{ "--hero-delay": "0.86s" } as React.CSSProperties}
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                <User className="h-3.5 w-3.5 text-[#9E7D32]" />
                <span>{siteConfig.contact.contactPerson}</span>
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-slate-200 sm:inline-block" />
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#111827] transition-colors hover:text-[#1E324B]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9E7D32]" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden h-3 w-px bg-slate-200 sm:inline-block" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" />
                <span>Direct WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right column: Static Highlighted GEM Plaque + Interactive Studio Product Preview */}
          <div className="mx-auto flex w-full max-w-[440px] flex-col gap-4 md:col-span-5 md:max-w-none">
            {/* Static Official Brand Plaque */}
            <GearFrame className="max-w-[460px]" />

            {/* Interactive Live Product Preview Card */}
            <div
              role="tabpanel"
              aria-label={`${activeCategory.name} preview`}
              className="group mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_38px_-22px_rgba(11,18,32,0.2)] transition-colors hover:border-slate-300"
            >
              <div className="flex items-center gap-3.5 p-3 sm:gap-4 sm:p-3.5">
                {/* Real studio product thumbnail */}
                <Link
                  href={`/products?category=${activeCategory.id}`}
                  className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F2F4F7] sm:h-[88px] sm:w-28"
                >
                  <Image
                    key={activeCategory.featuredImage}
                    src={activeCategory.featuredImage}
                    alt={activeCategory.name}
                    fill
                    sizes="120px"
                    className="animate-panel-in object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                {/* Preview metadata */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E7D32] tabular-nums">
                      {String(activeIdx + 1).padStart(2, "0")} /{" "}
                      {String(productCategories.length).padStart(2, "0")} ·{" "}
                      {categoryCount} {categoryCount === 1 ? "Product" : "Products"}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous product category"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-[#1E324B] hover:text-[#1E324B]"
                      >
                        <ChevronLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next product category"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-[#1E324B] hover:text-[#1E324B]"
                      >
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-1 truncate font-display text-sm font-semibold text-[#0B1220] sm:text-[15px]">
                    {activeCategory.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {activeCategory.description}
                  </p>

                  <Link
                    href={`/products?category=${activeCategory.id}`}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1E324B] transition-colors hover:text-[#0B1220]"
                  >
                    <span>View {activeCategory.shortName}</span>
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Whisper-thin progress indicator across the categories */}
              <div className="grid grid-cols-4 gap-px bg-slate-100">
                {productCategories.map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    aria-label={`Select ${cat.shortName}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-[2px] w-full transition-colors duration-300 ${
                      idx === activeIdx ? "bg-[#1E324B]" : "bg-transparent hover:bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Key Highlights — Interactive Hairline Architectural Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:mt-14 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteConfig.heroHighlights.map((item, idx) => {
            const href = highlightLinks[idx] ?? "#products";
            return (
              <Reveal key={item.title} delayMs={idx * 55}>
                <Link
                  href={href}
                  className="group relative flex h-full flex-col py-6 transition-colors hover:bg-[#F7F8FA] sm:px-6 lg:first:pl-2 lg:last:pr-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#1E324B] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] tabular-nums text-[#9E7D32]">
                      {String(idx + 1).padStart(2, "0")} · {item.badge}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 translate-y-1 text-[#1E324B] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                  </div>
                  <h2 className="mt-2 font-display text-[17px] font-semibold tracking-[-0.015em] text-[#0B1220] transition-colors group-hover:text-[#1E324B]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
