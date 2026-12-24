"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ClipboardList, Menu, Search, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { BrandLogo } from "@/components/BrandLogo";
import { useQuote } from "@/components/QuoteContext";
import { CommandPalette } from "@/components/CommandPalette";

export function Header() {
  const pathname = usePathname();
  const { totalItems, openDrawer } = useQuote();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80"
            : "bg-white border-b border-slate-200/60"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#861B49]"
            aria-label="Gard Electro-Mech — Home"
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop navigation — calm hairline underline active indicator */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#111827] font-semibold"
                      : "text-slate-500 hover:text-[#111827]"
                  }`}
                >
                  {"shortLabel" in link ? (
                    <>
                      <span className="xl:hidden">{link.shortLabel}</span>
                      <span className="hidden xl:inline">{link.label}</span>
                    </>
                  ) : (
                    link.label
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-[#861B49] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop minimal utility actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search (Ctrl+K)"
              title="Quick search (Ctrl+K)"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FA] px-3 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-[#111827]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden xl:inline rounded border border-slate-200 bg-white px-1 py-0.5 font-mono text-[9px] text-slate-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${totalItems} items)`}
              title={`Quote List (${totalItems})`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] transition-colors hover:border-[#861B49] hover:text-[#861B49]"
            >
              <ClipboardList className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#861B49] px-1 text-[9.5px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href="/contact"
              className="btn-sheen ml-1 group inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-5 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#861B49] active:scale-[0.985]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open quote list (${totalItems} items)`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827]"
            >
              <ClipboardList className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#861B49] px-1 text-[9px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] transition-colors hover:bg-slate-50"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden border-t border-slate-200 bg-white"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-7xl divide-y divide-slate-100 px-4 py-2 sm:px-6"
            >
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                      active ? "text-[#861B49] font-semibold" : "text-[#111827]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                );
              })}
              <div className="py-4">
                <Link
                  href="/contact"
                  className="btn-sheen flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#861B49]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
