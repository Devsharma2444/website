import React from "react";
import { Award, Factory, Headset, Layers } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

const iconMap = {
  factory: Factory,
  layers: Layers,
  award: Award,
  headset: Headset,
};

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-[2.75rem] sm:leading-[1.08]">
              Built for Dependable{" "}
              <span className="text-[#861B49]">Manufacturing Partnerships</span>
            </h2>
            <p className="mt-3 text-base text-slate-500">
              Direct communication, multiple electronic product categories, and consistent
              support from Gandhinagar since {siteConfig.establishedYear}.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteConfig.whyChooseUs.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="group relative flex h-full flex-col py-8 transition-colors hover:bg-[#FAFAFB] sm:px-7 lg:first:pl-2 lg:last:pr-2">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#B88D1D] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F8F9FA] text-[#111827] transition-colors duration-300 group-hover:border-[#861B49] group-hover:bg-[#861B49] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.015em] text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
