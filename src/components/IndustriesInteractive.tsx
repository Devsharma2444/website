"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cpu,
  Droplets,
  Gauge,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { industriesAndApplications } from "@/data/siteConfig";
import { productCategories } from "@/data/products";

const iconMap = {
  building: Building2,
  droplets: Droplets,
  cpu: Cpu,
  gauge: Gauge,
  lightbulb: Lightbulb,
  wrench: Wrench,
};

const categoryToIdMap: Record<string, string> = Object.fromEntries(
  productCategories.flatMap((c) => [
    [c.shortName.toLowerCase(), c.id],
    [c.name.toLowerCase(), c.id],
    [c.id.toLowerCase(), c.id],
    [c.shortName === "Water Alarms" ? "water saver alarm" : "", c.id],
    [c.shortName === "Buzzers" ? "electronic buzzers" : "", c.id],
    [c.shortName === "Coils" ? "electronic coils" : "", c.id],
  ]).filter(([key]) => Boolean(key))
);

/**
 * Minimalist interactive split-explorer for Industries & Applications.
 * Replaces 6 repeating cards with a calm hairline list + dynamic detail pane.
 */
export function IndustriesInteractive() {
  const [activeId, setActiveId] = useState<string>(industriesAndApplications[0].id);
  const active =
    industriesAndApplications.find((item) => item.id === activeId) ??
    industriesAndApplications[0];
  const ActiveIcon = iconMap[active.icon];

  return (
    <div className="grid grid-cols-1 border-y border-slate-200 lg:grid-cols-12">
      {/* Left interactive index list */}
      <div
        role="tablist"
        aria-label="Industries and applications"
        className="divide-y divide-slate-200/80 border-b border-slate-200 lg:col-span-5 lg:border-b-0 lg:border-r"
      >
        {industriesAndApplications.map((item, idx) => {
          const isActive = item.id === active.id;
          const indexLabel = String(idx + 1).padStart(2, "0");
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`group relative flex w-full items-center justify-between gap-4 py-5 pl-5 pr-6 text-left transition-colors ${
                isActive
                  ? "bg-[#F8F9FA] text-[#111827]"
                  : "bg-white text-slate-600 hover:bg-[#F7F8FA] hover:text-[#111827]"
              }`}
            >
              {/* Left accent hairline indicator */}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 top-0 w-[2px] transition-all duration-300 ${
                  isActive ? "bg-[#1E324B]" : "bg-transparent group-hover:bg-slate-300"
                }`}
              />
              <span className="flex min-w-0 items-center gap-4">
                <span
                  className={`font-sans text-xs font-medium tabular-nums transition-colors ${
                    isActive ? "text-[#9E7D32]" : "text-slate-400"
                  }`}
                >
                  {indexLabel}
                </span>
                <span className="truncate font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl">
                  {item.title}
                </span>
              </span>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-[#1E324B]"
                    : "-translate-x-1 text-slate-300 group-hover:translate-x-0 group-hover:text-slate-500"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right dynamic detail canvas */}
      <div
        role="tabpanel"
        key={active.id}
        className="animate-panel-in flex flex-col justify-between bg-white p-8 sm:p-10 lg:col-span-7 lg:p-12"
      >
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-[#F8F9FA] text-[#1E324B]">
              <ActiveIcon className="h-5 w-5" />
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
              Application Scope
            </span>
          </div>

          <h3 className="mt-7 font-display text-2xl font-bold tracking-[-0.02em] text-[#111827] sm:text-3xl">
            {active.title}
          </h3>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            {active.description}
          </p>

          {/* Clean hairline use-cases list */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
              Typical Use Cases
            </p>
            <ul className="mt-4 divide-y divide-slate-100">
              {active.typicalUseCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-3 py-3 text-sm text-[#111827]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E7D32]"
                  />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row: related category links + enquiry */}
        <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
            {active.relevantCategories.map((label) => {
              const catId = categoryToIdMap[label.toLowerCase()];
              return catId ? (
                <Link
                  key={label}
                  href={`/products?category=${catId}`}
                  className="link-underline text-[#1E324B]"
                >
                  <span>{label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              ) : (
                <span key={label} className="text-slate-600">
                  {label}
                </span>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="link-underline shrink-0 text-sm font-semibold text-[#111827]"
          >
            <span>Discuss requirement</span>
            <ArrowRight className="h-4 w-4 text-[#1E324B]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
