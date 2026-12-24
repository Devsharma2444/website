"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

interface ProductImageViewerProps {
  src: string;
  alt: string;
  sku: string;
}

export function ProductImageViewer({ src, alt, sku }: ProductImageViewerProps) {
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <>
      <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F5F7]">
        <div
          className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          aria-label={`Inspect ${alt} full screen`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            style={{
              transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              transform: isZooming ? "scale(1.65)" : "scale(1)",
            }}
            className="object-cover transition-transform duration-200 ease-out"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label="Open full-screen image preview"
            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur-sm transition-all hover:border-[#8E1C4D] hover:text-[#8E1C4D]"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Zoom</span>
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 bg-white px-5 py-3.5">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-navy-900">
            Ref: {sku}
          </span>
          <span className="text-xs font-medium text-slate-500">
            Hover or click to inspect
          </span>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0F172A]/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen view of ${alt}`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen preview"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-lg transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl bg-surface-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 1024px) 95vw, 900px"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
