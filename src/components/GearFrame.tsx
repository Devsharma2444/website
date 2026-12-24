import React from "react";
import { SignboardLogoLockup } from "@/components/BrandLogo";

interface GearFrameProps {
  className?: string;
}

/**
 * Clean, minimalist, completely static brand plaque presenting the authentic
 * Gard Electro-Mech ("GEM") signboard logo lockup without nested box clutter.
 */
export function GearFrame({ className = "" }: GearFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${className}`}
      aria-label="Gard Electro-Mech official emblem — Making Better Tomorrow... with you"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_45px_-26px_rgba(17,24,39,0.2)]">
        <SignboardLogoLockup />
      </div>
    </div>
  );
}
