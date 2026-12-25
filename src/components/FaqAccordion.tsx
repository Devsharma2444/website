"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    question: "How can I enquire about bulk B2B orders or individual purchases?",
    answer:
      "You can shortlist one or more items using \"Add to Quote\" on any product card, submit the business enquiry form on our Contact page, or send your requirement directly on WhatsApp (+91 88498 95029).",
  },
  {
    question: "Which electronic and electrical product categories do you manufacture?",
    answer:
      "Gard Electro-Mech manufactures Printed Circuit Boards (PCBs), Electronic Buzzers & Hooters, Electronic Coils, Water Saver Alarm Systems (including float sensor assemblies), LED Lights, and allied electronic components.",
  },
  {
    question: "How do I confirm exact product specifications and pricing?",
    answer:
      "Because requirements vary by project and order quantity, exact voltage options, dimensions, packaging, minimum order quantities, and pricing are confirmed directly upon enquiry via phone, email, or WhatsApp.",
  },
  {
    question: "Where is Gard Electro-Mech located?",
    answer:
      "Our facility is located at 1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar, Gujarat 382016. You can open Google Maps directly from our Contact page.",
  },
  {
    question: "Can I copy your GST number for business invoicing or verification?",
    answer:
      "Yes — our GST number (24APPPS9890C1Z9) is listed in the Contact card and Footer with a one-click copy button for convenient B2B onboarding.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1220] sm:text-4xl">
            Frequently Asked <span className="text-[#4A5C73]">Questions</span>
          </h2>
          <p className="mt-2.5 text-base text-slate-500">
            Quick answers for B2B buyers, dealers, and individual product enquiries.
          </p>
        </div>

        {/* Open hairline accordion sitting directly on white canvas */}
        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 text-left"
                >
                  <span
                    className={`font-display text-base font-semibold transition-colors sm:text-lg ${
                      isOpen
                        ? "text-[#1E324B]"
                        : "text-[#111827] group-hover:text-[#1E324B]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#1E324B] bg-[#1E324B] text-white"
                        : "border-slate-200 text-slate-500 group-hover:border-slate-400 group-hover:text-[#111827]"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pr-10 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
