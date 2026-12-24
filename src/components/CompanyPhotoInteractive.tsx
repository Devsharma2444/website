"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Building2,
  Expand,
  ExternalLink,
  FileText,
  MapPin,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CopyButton } from "@/components/CopyButton";

type HotspotId = "brand" | "gst" | "location";

interface CompanyPhotoInteractiveProps {
  /** Whether to render the bottom-left location overlay card (used on homepage #about) */
  showLocationCard?: boolean;
}

const hotspots: Array<{
  id: HotspotId;
  label: string;
  left: string;
  top: string;
  icon: "building" | "gst" | "map";
}> = [
  {
    id: "brand",
    label: "GEM Signboard",
    left: "38%",
    top: "20%",
    icon: "building",
  },
  {
    id: "gst",
    label: "GST Registration",
    left: "66%",
    top: "46%",
    icon: "gst",
  },
  {
    id: "location",
    label: "Exact Location",
    left: "56%",
    top: "60%",
    icon: "map",
  },
];

export function CompanyPhotoInteractive({
  showLocationCard = false,
}: CompanyPhotoInteractiveProps) {
  const [pinnedHotspot, setPinnedHotspot] = useState<HotspotId | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<HotspotId | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  const activeData = pinnedHotspot ?? hoveredHotspot;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 4,
      ry: (px - 0.5) * 4,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
    setHoveredHotspot(null);
  };

  const closeAll = () => {
    setPinnedHotspot(null);
    setHoveredHotspot(null);
  };

  return (
    <>
      <div className="relative" style={{ perspective: "1200px" }}>
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transition: tilt.hovering
              ? "transform 120ms ease-out"
              : "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-surface-card transition-shadow duration-300 hover:shadow-card-hover will-change-transform"
        >
          <Image
            src="/images/our-company.jpg"
            alt={`Gard Electro-Mech entrance and signboard at ${siteConfig.address.full}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            priority={!showLocationCard}
          />

          {/* Subtle pointer-follow specular light glaze */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
              opacity: tilt.hovering ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          {/* Subtle dark vignette at very top-right for button readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F172A]/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Interactive Hotspot Pins (placed in open clear space around signboard) */}
          {hotspots.map((spot) => {
            const isPinned = pinnedHotspot === spot.id;
            const isActive = activeData === spot.id;
            const Icon =
              spot.icon === "building"
                ? Building2
                : spot.icon === "gst"
                ? FileText
                : MapPin;

            return (
              <div
                key={spot.id}
                style={{ left: spot.left, top: spot.top }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredHotspot(spot.id)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  onClick={() =>
                    setPinnedHotspot((curr) => (curr === spot.id ? null : spot.id))
                  }
                  aria-label={`Inspect ${spot.label}`}
                  aria-expanded={isActive}
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-md transition-all duration-200 ${
                    isActive
                      ? "scale-110 bg-[#8E1C4D] text-white"
                      : "bg-[#0F172A]/90 text-white hover:scale-110 hover:bg-[#8E1C4D]"
                  }`}
                >
                  {!isPinned && !isActive && (
                    <span
                      aria-hidden="true"
                      className="animate-ping-soft pointer-events-none absolute inset-0 rounded-full bg-[#C99A1E]"
                    />
                  )}
                  <Icon className="relative h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}

          {/* Crisp active hotspot info popover pinned safely inside the frame */}
          {activeData && (
            <div
              role="region"
              aria-live="polite"
              onMouseEnter={() => {
                if (!pinnedHotspot && activeData) setHoveredHotspot(activeData);
              }}
              className="absolute right-4 top-16 z-30 w-64 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:w-72"
            >
              <div className="flex items-start justify-between gap-2">
                {activeData === "brand" && (
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E1C4D]">
                      Official Facility
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                      {siteConfig.businessName}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Established in {siteConfig.establishedYear}. &ldquo;{siteConfig.tagline}&rdquo;
                    </p>
                  </div>
                )}

                {activeData === "gst" && (
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8F6B0F]">
                      GST Registered
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#0F172A]">
                        {siteConfig.gstNumber}
                      </span>
                      <CopyButton value={siteConfig.gstNumber} label="GST number" />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Click copy for B2B invoicing &amp; verification.
                    </p>
                  </div>
                )}

                {activeData === "location" && (
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E1C4D]">
                      Exact Location
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#0F172A]">
                      {siteConfig.address.full}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <a
                        href={siteConfig.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E1C4D] hover:underline"
                      >
                        Open Maps
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <CopyButton value={siteConfig.address.full} label="address" />
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close hotspot info"
                  className="shrink-0 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Top-right View Full Photo button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand company photo full screen"
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur-sm transition-all hover:border-[#8E1C4D] hover:text-[#8E1C4D]"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Expand</span>
          </button>

          {/* Subtle interactive hint bar along bottom-right */}
          <div className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 hidden items-center gap-1.5 rounded-full bg-[#0F172A]/75 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-sm sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E1B82C]" />
            <span>Click pins to explore</span>
          </div>
        </div>

        {/* Optional floating location card (used on homepage #about) */}
        {showLocationCard && (
          <div className="absolute -bottom-5 left-4 right-4 z-20 rounded-xl border border-slate-200 bg-white/95 p-4 backdrop-blur-md shadow-sm sm:left-5 sm:right-auto sm:max-w-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF0F4] text-[#8E1C4D]">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C99A1E]">
                  Manufacturing Base
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  GARD Electro-Mech · Sector 25
                </p>
                <p className="mt-0.5 text-xs leading-snug text-slate-600">
                  {siteConfig.address.full}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8E1C4D] hover:underline"
                  >
                    Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <CopyButton
                    value={siteConfig.address.full}
                    label="address"
                    className="!px-1.5 !py-0.5"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox rendered in a body portal so parent transforms never clip it */}
      {mounted &&
        lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/88 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen view of Gard Electro-Mech facility entrance"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen preview"
              className="fixed right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-lg transition-transform hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/images/our-company.jpg"
                alt={`Gard Electro-Mech entrance and signboard at ${siteConfig.address.full}`}
                fill
                sizes="(max-width: 1024px) 95vw, 1024px"
                className="object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
