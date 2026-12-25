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
      {/* Whisper-soft static ambient glow to lift the plaque off the white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-br from-[#861B49]/[0.09] via-transparent to-[#B88D1D]/[0.10] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#861B49]/25 bg-white ring-1 ring-[#861B49]/10 shadow-[0_32px_70px_-24px_rgba(134,27,73,0.24),0_14px_32px_-16px_rgba(17,24,39,0.18)]">
        {/* Crisp static heritage top accent bar */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#6B1238] via-[#B88D1D] to-[#6B1238]"
        />
        <SignboardLogoLockup />
      </div>
    </div>
  );
}
