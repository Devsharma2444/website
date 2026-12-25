import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

/**
 * Header & Footer brand lockup using the enhanced HD official
 * Gard Electro-Mech ("GEM") logo artwork (/images/gem-logo.png, 1528x680).
 * Uses `mix-blend-multiply` so its pure-white canvas blends seamlessly onto
 * white and light-neutral surfaces with zero box edge.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span
      className={`inline-flex items-center select-none ${
        isLight ? "rounded-lg bg-white px-2.5 py-1.5 shadow-sm" : ""
      } ${className}`}
    >
      <Image
        src="/images/gem-logo.png"
        alt="GEM — Gard Electro-Mech — Making better tomorrow... with you"
        width={1528}
        height={680}
        quality={100}
        priority={!showTagline}
        className={
          showTagline
            ? "h-16 w-auto object-contain mix-blend-multiply sm:h-[76px]"
            : "h-11 w-auto object-contain mix-blend-multiply sm:h-[52px]"
        }
      />
    </span>
  );
}

/**
 * Highlighted static hero brand plaque presenting the enhanced HD official
 * Gard Electro-Mech ("GEM") logo artwork cleanly with balanced spacing.
 */
export function SignboardLogoLockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center bg-white px-5 py-6 sm:px-7 sm:py-8 ${className}`}
    >
      <div className="relative w-full max-w-[420px]">
        <Image
          src="/images/gem-logo.png"
          alt="GEM — Gard Electro-Mech — Making better tomorrow... with you"
          width={1528}
          height={680}
          quality={100}
          priority
          sizes="(max-width: 768px) 92vw, 440px"
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <span className="mt-5 w-full border-t border-slate-200/80 pt-3.5 text-center font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        Electronics &amp; Electrical Manufacturing
        <br />
        <span className="text-[#1E324B]">Gandhinagar, Gujarat</span>
      </span>
    </div>
  );
}
