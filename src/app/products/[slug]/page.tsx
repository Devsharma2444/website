import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  MessageSquareText,
} from "lucide-react";
import {
  getCategoryById,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { ProductCard } from "@/components/ProductCard";
import { ProductImageViewer } from "@/components/ProductImageViewer";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: `${product.shortDescription} Manufactured by Gard Electro-Mech in Gandhinagar, Gujarat.`,
    openGraph: {
      title: `${product.name} | Gard Electro-Mech`,
      description: product.shortDescription,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryId);
  const relatedProducts = getRelatedProducts(product.slug, 3);
  const whatsappUrl = buildWhatsAppUrl(
    buildProductWhatsAppMessage(product.name, product.sku)
  );

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm"
        >
          <Link href="/" className="hover:text-navy-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-navy-900">
            Products
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/products?category=${category.id}`}
                className="hover:text-navy-900"
              >
                {category.shortName}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-navy-900">{product.name}</span>
        </nav>

        {/* Main Product Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Studio Product Photo Viewer */}
          <div className="lg:col-span-6">
            <ProductImageViewer
              slug={product.slug}
              name={product.name}
              src={product.image}
              alt={product.imageAlt}
              sku={product.sku}
            />
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.14em]">
              {category && (
                <span className="text-[#8E1C4D]">{category.name}</span>
              )}
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">{product.sku}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {product.overview}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={`/contact?product=${encodeURIComponent(product.slug)}`}
                className="btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#861B49]"
              >
                <MessageSquareText className="h-4 w-4" />
                Enquire Now
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" />
                WhatsApp Enquiry
              </a>
              <AddToQuoteButton slug={product.slug} className="w-full" />
            </div>

            {/* Key Visual / Product Highlights */}
            <div className="mt-9 border-t border-slate-200 pt-7">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Product Highlights
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#111827]">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#861B49]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Applications */}
            <div className="mt-7 border-t border-slate-200 pt-7">
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Typical Applications
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B88D1D]" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table (Strictly Editable Placeholders — No Invented Specs) */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-col justify-between gap-2 border-b border-slate-200 bg-[#FAFAFB] px-6 py-4 sm:flex-row sm:items-center">
                <h2 className="font-display text-lg font-semibold text-[#111827]">
                  Technical Specifications
                </h2>
                <span className="inline-flex w-fit items-center gap-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8F6B0F]">
                  <Info className="h-3.5 w-3.5" />
                  Confirmed on Enquiry
                </span>
              </div>
              <dl className="divide-y divide-slate-100">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-6 py-3.5 text-sm sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-medium text-[#111827] sm:col-span-5">
                      {spec.label}
                    </dt>
                    <dd
                      className={`sm:col-span-7 ${
                        spec.isPlaceholder ? "italic text-slate-500" : "text-slate-700"
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7">
              <Link
                href="/products"
                className="link-underline text-sm font-semibold text-[#111827]"
              >
                <ArrowLeft className="h-4 w-4 text-[#861B49]" />
                <span>Back to All Products</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-slate-200 pt-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-3xl">
                Related Products
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-navy-900"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
