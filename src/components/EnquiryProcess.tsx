"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, MessageSquare, PackageCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Browse or Shortlist",
    short: "Pick items from our catalogue",
    detail:
      "Explore PCBs, electronic buzzers, hooters, coils, water saver alarms, float sensors, and LED bulbs. Use \"Add to Quote\" to collect multiple items into one shortlist.",
    icon: ClipboardList,
    actionLabel: "Open Catalogue",
    actionHref: "/products",
  },
  {
    number: "02",
    title: "Share Your Requirement",
    short: "Form, WhatsApp, or call",
    detail:
      "Submit your shortlisted items through our enquiry form or send the pre-filled list directly on WhatsApp (+91 88498 95029) with your approximate quantity.",
    icon: MessageSquare,
    actionLabel: "Go to Enquiry Form",
    actionHref: "/contact",
  },
  {
    number: "03",
    title: "Confirm Details & Quote",
    short: "Direct manufacturer reply",
    detail:
      "Connect directly with Gard Electro-Mech to confirm available product variants, technical specifications, packaging, minimum order quantity, and pricing.",
    icon: CheckCircle2,
    actionLabel: "About Our Team",
    actionHref: "/about",
  },
  {
    number: "04",
    title: "Order Coordination",
    short: "From Sector 25, GIDC Rd",
    detail:
      "Once requirements are confirmed, order fulfilment and dispatch are coordinated directly from our unit at 1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar, Gujarat 382016.",
    icon: PackageCheck,
    actionLabel: "View Location Map",
    actionHref: "/contact",
  },
];

export function EnquiryProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const progressPct = ((activeIndex + 1) / steps.length) * 100;

  return (
    <section className="border-y border-slate-200/80 bg-[#F7F8FA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1220] sm:text-4xl">
            How Product Enquiries <span className="text-[#4A5C73]">Work</span>
          </h2>
          <p className="mt-3 text-base text-slate-500">
            Select any step to see how direct enquiries flow from shortlist to dispatch.
          </p>
        </div>

        {/* Hairline Horizontal Stepper */}
        <div className="mt-10 grid grid-cols-1 border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const active = idx === activeIndex;
            const passed = idx <= activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative flex flex-col items-start py-6 pr-6 text-left transition-colors"
              >
                {/* Sliding active top indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 top-[-1px] h-[2px] transition-all duration-300 ${
                    active
                      ? "bg-[#1E324B]"
                      : passed
                      ? "bg-[#9E7D32]/70"
                      : "bg-transparent group-hover:bg-slate-300"
                  }`}
                />
                <div className="flex w-full items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      active
                        ? "border-[#1E324B] bg-[#1E324B] text-white"
                        : "border-slate-200 bg-white text-slate-600 group-hover:border-slate-300 group-hover:text-[#111827]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`font-sans text-xs font-medium tabular-nums ${
                      active ? "text-[#1E324B]" : "text-slate-400"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>
                <span
                  className={`mt-4 font-display text-base font-semibold ${
                    active ? "text-[#111827]" : "text-slate-600 group-hover:text-[#111827]"
                  }`}
                >
                  {step.title}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">{step.short}</span>
              </button>
            );
          })}
        </div>

        {/* Hairline Progress Track */}
        <div className="h-px w-full bg-slate-200">
          <div
            className="h-[2px] -translate-y-[0.5px] bg-[#1E324B] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Clean Detail Panel */}
        <div
          key={activeStep.number}
          className="animate-panel-in mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
        >
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E7D32]">
              Step {activeStep.number} / 04
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#111827]">
              {activeStep.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {activeStep.detail}
            </p>
          </div>
          <Link
            href={activeStep.actionHref}
            className="btn-sheen shrink-0 inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E324B]"
          >
            <span>{activeStep.actionLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
