import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { productCategories } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/BrandLogo";

function SocialIcon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "instagram":
      return <Instagram className="h-4 w-4" />;
    case "facebook":
      return <Facebook className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="border-t border-slate-200 bg-[#F7F8FA] text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Clean open CTA row separated by a single bottom hairline */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-3xl">
              Need Reliable Electronic Components?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              Connect directly with Gard Electro-Mech in Gandhinagar for B2B bulk orders,
              product details, and individual enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E324B]"
            >
              <span>Get a Business Enquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
            >
              <MessageCircle className="h-4 w-4 text-[#15803D]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand info */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex">
              <BrandLogo variant="dark" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-500">
              Gandhinagar-based electronics and electrical products manufacturer established
              in {siteConfig.establishedYear}, producing buzzers, coils, water saver
              alarms, LED lights, and allied components.
            </p>

            {/* Social Media Links (editable in src/data/siteConfig.ts) */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {siteConfig.socialLinks.map((social) =>
                social.enabled ? (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Gard Electro-Mech on ${social.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#1E324B] hover:text-[#1E324B]"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    title={`${social.name} link — configurable in src/data/siteConfig.ts`}
                    aria-label={`${social.name} (link to be configured)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/60 text-slate-400"
                  >
                    <SocialIcon name={social.name} />
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-500 transition-colors hover:text-[#111827]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="text-slate-500 transition-colors hover:text-[#111827]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="link-underline font-semibold text-[#1E324B]"
                >
                  <span>Full Catalogue</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7D32]" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="font-medium text-[#111827]">
                  {siteConfig.contact.contactPerson}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="font-medium text-[#111827] transition-colors hover:text-[#1E324B]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="whitespace-nowrap transition-colors hover:text-[#1E324B]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#15803D]" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#15803D] transition-colors hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-slate-500">
            GST No.: {siteConfig.gstNumber} · Gandhinagar, Gujarat
          </p>
        </div>
      </div>
    </footer>
  );
}
