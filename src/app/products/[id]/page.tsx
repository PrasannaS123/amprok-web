import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
  Layers,
  Wrench,
  PhoneCall,
  Factory,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { PRODUCTS } from "@/data/amprokData";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Breadcrumb Banner */}
      <section className="relative py-10 sm:py-12 bg-[#07162E] text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #FF6B00 0%, transparent 45%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FF8C38] mb-2">
            {product.categoryLabel} • {product.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            {product.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#FF6B00] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#FF6B00]" />
            <Link
              href="/products"
              className="hover:text-[#FF6B00] transition-colors"
            >
              Our Products
            </Link>
            <ChevronRight className="w-4 h-4 text-[#FF6B00]" />
            <span className="text-white font-semibold">{product.title}</span>
          </nav>
        </div>
      </section>

<<<<<<< HEAD
      {/* Product Details Content (Compact Indrio Automation layout) */}
      <main className="flex-1 py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
=======
      {/* Product Details Content */}
      <main className="flex-1 py-6 sm:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
          {/* Back Link */}
          <div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B2347] hover:text-[#FF6B00] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Products
            </Link>
          </div>

<<<<<<< HEAD
          {/* Top Row: Description + Highlights (Left) & Compact Images (Right) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2347] mb-2.5">
                  Product Description
                </h2>
                <div className="w-14 h-1 bg-[#FF6B00] rounded-full mb-4" />
=======
          {/* Top Row: Description + Highlights (Left) & Images (Right) */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3.5">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2347] mb-2">
                  Product Description
                </h2>
                <div className="w-12 h-1 bg-[#FF6B00] rounded-full mb-3" />
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {product.overview}
                </p>
              </div>

              {/* Key Highlights */}
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B2347] mb-2.5">
                  Key Highlights
                </h3>
                <ul className="space-y-2">
                  {product.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Models if applicable */}
              {product.models && (
                <div>
<<<<<<< HEAD
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B2347] mb-2">
=======
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2347] mb-2">
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
                    Available Models
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.models.map((model) => (
                      <span
                        key={model}
<<<<<<< HEAD
                        className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs sm:text-sm font-bold text-[#0B2347]"
=======
                        className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-[#0B2347]"
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

<<<<<<< HEAD
            {/* Right Column: Compact Product Images (Side-by-side when 2+ images) */}
            <div className="lg:col-span-6">
              <div
                className={
                  galleryImages.length > 1
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                    : "grid grid-cols-1"
                }
              >
                {galleryImages.map((img, i) => (
                  <div
                    key={i}
                    className="bg-transparent p-2 flex items-center justify-center"
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${i + 1}`}
                      className={`w-full object-contain ${
                        galleryImages.length > 1 ? "h-52 sm:h-56" : "h-64 sm:h-72"
                      }`}
                    />
                  </div>
                ))}
              </div>
=======
            {/* Right Column: Product Images (Uniform Size, Stacked) */}
            <div className="lg:col-span-5 space-y-3">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="h-60 sm:h-64 w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-center"
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${i + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
            </div>
          </div>

          {/* Features & Specifications if present */}
          {product.features && product.features.length > 0 && (
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2347] flex items-center gap-2.5 mb-2">
                <Wrench className="w-5 h-5 text-[#FF6B00]" />
                Features &amp; Specifications
              </h3>
              <div className="w-14 h-1 bg-[#FF6B00] rounded-full mb-5" />
              <div className="grid sm:grid-cols-2 gap-3">
                {product.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Information Table (Compressed) */}
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2347] flex items-center gap-2.5 mb-2">
              <Layers className="w-5 h-5 text-[#FF6B00]" />
              Technical Information
            </h3>
<<<<<<< HEAD
            <div className="w-14 h-1 bg-[#FF6B00] rounded-full mb-5" />
            <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
              <table className="w-full text-xs sm:text-sm md:text-base">
=======
            <div className="w-12 h-1 bg-[#FF6B00] rounded-full mb-4" />
            <div className="max-w-3xl rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-xs sm:text-sm">
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
                <tbody className="divide-y divide-slate-200">
                  {product.technicalSpecs.map((spec, i) => (
                    <tr
                      key={spec.label}
                      className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}
                    >
<<<<<<< HEAD
                      <th className="py-3 px-3.5 sm:py-3.5 sm:px-5 text-left font-bold text-[#0B2347] w-2/5 sm:w-1/3">
                        {spec.label}
                      </th>
                      <td className="py-3 px-3.5 sm:py-3.5 sm:px-5 text-slate-700">
=======
                      <th className="py-2 px-4 text-left font-bold text-[#0B2347] w-2/5 sm:w-1/3">
                        {spec.label}
                      </th>
                      <td className="py-2 px-4 text-slate-700">
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Industrial Applications (Industries Served Card Style) */}
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2347] mb-2">
              Applications
            </h3>
            <div className="w-12 h-1 bg-[#FF6B00] rounded-full mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {product.applications.map((app) => (
                <div
                  key={app}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 flex items-center gap-3.5 hover:border-[#FF6B00]/50 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <Factory className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-[#0B2347] leading-snug">
                    {app}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Enquiry CTA */}
          <div className="bg-[#07162E] text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-1">
                Interested in {product.title}?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Contact AMPROK Industries Pvt. Ltd. for pricing, custom shaft or
                mounting requirements, and OEM supply.
              </p>
            </div>
            <Link
              href="/#contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Contact Us
            </Link>
          </div>
        </div>
      </main>

      <ContactAndFooter />
    </div>
  );
}
