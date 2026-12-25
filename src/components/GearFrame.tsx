import React from "react";
import { SignboardLogoLockup } from "@/components/BrandLogo";

interface GearFrameProps {
  className?: string;
}

/**
 * Highlighted, minimalist, completely static brand plaque presenting the
 * authentic Gard Electro-Mech ("GEM") signboard logo lockup with crisp
 * elevation, heritage accent bar, and balanced contrast against the white hero.
 */
export function GearFrame({ className = "" }: GearFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${className}`}
      aria-label="Gard Electro-Mech official emblem — Making Better Tomorrow... with you"
    >
      {/* Whisper-soft static ambient glow matching the official logo colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-br from-[#A7197B]/[0.08] via-transparent to-[#F4C01E]/[0.10] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#A7197B]/20 bg-white ring-1 ring-slate-200/70 shadow-[0_28px_65px_-22px_rgba(167,25,123,0.20),0_14px_30px_-16px_rgba(11,18,32,0.14)]">
        {/* Crisp static top accent bar matching official GEM magenta & amber-gold */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#A7197B] via-[#F4C01E] to-[#A7197B]"
        />
        <SignboardLogoLockup />
      </div>
    </div>
  );
}
