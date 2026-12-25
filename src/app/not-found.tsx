import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[68vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-electric-50 text-electric-500">
        <Compass className="h-8 w-8" />
      </div>
      <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
        Error 404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-navy-900 sm:text-6xl">
        Signal Lost on This Route
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
        The page you are looking for may have been moved or does not exist. Explore our
        product catalogue or head back to the Gard Electro-Mech homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
        >
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
