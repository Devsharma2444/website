import React from "react";

interface BrandMarkProps {
  className?: string;
  /** Surface tone behind the mark so the subtle gear tint stays crisp */
  onDark?: boolean;
}

/**
 * Exact vector recreation of the authentic Gard Electro-Mech ("GEM") emblem
 * from the company signboard:
 * - Soft silver/slate 12-tooth gear silhouette
 * - Rich maroon/burgundy stylized "G" arc with crisp crossbar
 * - Warm golden-yellow upper-right arc segment
 * - Dynamic crimson-red lightning bolt across the upper gap
 */
export function BrandMark({ className = "h-10 w-10", onDark = false }: BrandMarkProps) {
  const gearFill = onDark ? "rgba(255, 255, 255, 0.24)" : "#CBD2DC";
  const maroonFill = onDark ? "#C4346C" : "#8E1C4D";
  const goldFill = "#E1B82C";
  const boltFill = "#DC2626";
  const innerGear = onDark ? "rgba(255, 255, 255, 0.14)" : "#DFE4EC";

  const teeth = Array.from({ length: 12 }, (_, idx) => (
    <rect
      key={idx}
      x="44.5"
      y="6"
      width="11"
      height="10"
      rx="1.6"
      transform={`rotate(${idx * 30} 50 50)`}
      fill={gearFill}
    />
  ));

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle 12-tooth background gear */}
      <g>{teeth}</g>
      <circle cx="50" cy="50" r="37" fill={gearFill} />
      <circle cx="50" cy="50" r="24" fill={onDark ? "#0F172A" : "#FFFFFF"} />
      {/* Subtle horizontal bar motif inside the center like the signboard's translucent E/gear core */}
      <rect x="26" y="45" width="48" height="10" rx="2" fill={innerGear} />

      {/* Outer G maroon arc: from top-left (~-108deg) counterclockwise to ~0deg + horizontal bar */}
      <path
        d="M 38.2 14.9 A 37 37 0 1 0 85.4 61 L 87 55 L 87 46 L 47 46 L 47 56.5 L 74.8 56.5 A 25.5 25.5 0 1 1 42.1 25.7 Z"
        fill={maroonFill}
      />

      {/* Warm golden-yellow upper-right arc segment */}
      <path
        d="M 55.5 13.4 A 37 37 0 0 1 84.8 37.8 L 74.6 41.8 A 25.5 25.5 0 0 0 53.7 24.8 Z"
        fill={goldFill}
      />

      {/* Signature crimson lightning bolt piercing the top gap */}
      <path
        d="M 48.2 3.5 L 33.8 25.5 L 44.5 21.8 L 36.2 38.5 L 55.8 18.8 L 45.2 22.4 L 54.6 5.5 Z"
        fill={boltFill}
        stroke={onDark ? "#0F172A" : "#FFFFFF"}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Wide futuristic geometric "GEM" wordmark inspired directly by the signboard.
 */
export function GemWordmarkSvg({
  className = "h-6 w-auto",
  fill = "#8E1C4D",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 198 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GEM"
    >
      {/* Extended geometric G */}
      <path
        d="M52 12H18C12.5 12 9 15.2 9 20.4V23.6C9 28.8 12.5 32 18 32H44.5V25H26V18.8H54V30.5C54 36.6 49.5 40 42.5 40H16.5C6.5 40 1 34.4 1 24V20C1 9.6 6.5 4 16.5 4H52V12Z"
        fill={fill}
      />
      {/* Extended geometric E */}
      <path
        d="M72 12H121V4H74C67.5 4 64 7.8 64 13.8V30.2C64 36.2 67.5 40 74 40H121V32H74.5C72.8 32 72 31.1 72 29.4V25.6H118V18.2H72V12Z"
        fill={fill}
      />
      {/* Extended geometric M */}
      <path
        d="M132 40V14C132 7.8 135.8 4 142.2 4H186.8C193.2 4 197 7.8 197 14V40H188.5V15C188.5 13 187.4 12 185.2 12H168.5V40H160.2V12H143.8C141.6 12 140.5 13 140.5 15V40H132Z"
        fill={fill}
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

/**
 * Header & Footer brand lockup combining the authentic GEM emblem,
 * GARD ELECTRO-MECH name, and optional tagline bar.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandMark
        onDark={isLight}
        className="h-11 w-11 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-2">
          <span
            className={`font-display text-lg font-extrabold uppercase tracking-[0.04em] sm:text-xl ${
              isLight ? "text-white" : "text-[#0F172A]"
            }`}
          >
            Gard{" "}
            <span className={isLight ? "text-[#E6C567]" : "text-[#8E1C4D]"}>
              Electro-Mech
            </span>
          </span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1.5 inline-flex w-fit items-center rounded px-1.5 py-0.5 text-[10px] font-medium tracking-[0.02em] ${
              isLight
                ? "bg-white/10 text-slate-200"
                : "bg-[#8E8F94]/15 text-[#475569]"
            }`}
          >
            Making Better Tomorrow... with you
          </span>
        ) : (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.02em] whitespace-nowrap ${
              isLight ? "text-slate-300" : "text-[#64748B]"
            }`}
          >
            Electronics &amp; Electrical Manufacturer
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * Full-fidelity hero brand plaque faithfully recreating the entire
 * signboard identity with exact horizontal proportions — zero clipping:
 * [Gear-G emblem] + [wide GEM wordmark / gray tagline ribbon]
 * over full-width single-line maroon [GARD ELECTRO-MECH] bar.
 */
export function SignboardLogoLockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center bg-gradient-to-b from-white via-[#FBFBFC] to-[#F3F4F7] px-5 py-5 sm:px-8 sm:py-6 ${className}`}
    >
      {/* Emblem + GEM + tagline row — exact horizontal signboard proportion */}
      <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
        <BrandMark className="h-14 w-14 shrink-0 sm:h-20 sm:w-20" />
        <div className="flex min-w-0 flex-1 flex-col items-stretch justify-center">
          <GemWordmarkSvg className="h-auto w-full max-h-11" fill="#8E1C4D" />
          <div className="mt-1.5 rounded-[4px] bg-[#868990] px-2.5 py-1 text-center">
            <span className="block whitespace-nowrap text-[8px] font-medium tracking-[0.025em] text-white sm:text-[11px]">
              Making Better Tomorrow... with you
            </span>
          </div>
        </div>
      </div>

      {/* Signature full-width single-line maroon GARD ELECTRO-MECH bar */}
      <div className="mt-3.5 w-full rounded-lg bg-gradient-to-r from-[#78153E] via-[#8E1C4D] to-[#78153E] px-3 py-2 text-center shadow-[0_6px_16px_-6px_rgba(142,28,77,0.45)] sm:mt-4 sm:px-4 sm:py-2.5">
        <span className="block whitespace-nowrap font-display text-[15px] font-bold uppercase tracking-[0.07em] text-white sm:text-xl sm:tracking-[0.11em]">
          Gard Electro-Mech
        </span>
      </div>

      <span className="mt-2.5 text-center font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-[#64748B]">
        Electronics &amp; Electrical Manufacturing
        <br />
        Gandhinagar, Gujarat
      </span>
    </div>
  );
}
