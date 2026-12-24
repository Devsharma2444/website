import React from "react";
import type { Metadata } from "next";
import { IndustriesInteractive } from "@/components/IndustriesInteractive";
import { EnquiryProcess } from "@/components/EnquiryProcess";

export const metadata: Metadata = {
  title: "Industries & Applications",
  description:
    "Typical application areas for Gard Electro-Mech products including PCBs, electronic buzzers, coils, water saver alarms, and LED lighting solutions.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-white">
      {/* Page Header — Pure Minimalist Architectural */}
      <section className="border-b border-slate-200/80 bg-[#FAFAFB]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-5xl">
              Industries &amp; Applications
            </h1>
            <div className="mt-4 h-[2px] w-12 bg-[#B88D1D]" />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore common B2B and B2C application areas for Printed Circuit Boards,
              electronic buzzers, coils, water saver alarms, and LED lighting products.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Split Explorer */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <IndustriesInteractive />
        </div>
      </section>

      {/* Direct enquiry stepper */}
      <EnquiryProcess />
    </div>
  );
}
