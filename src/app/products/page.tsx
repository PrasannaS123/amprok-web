"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { PRODUCTS } from "@/data/amprokData";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "motors", label: "Electric Motors" },
  { id: "gearboxes", label: "Gearboxes" },
  { id: "geared-motors", label: "Gear Motors" },
] as const;

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Breadcrumb Banner (Indrio Automation style) */}
      <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 bg-[#07162E] text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #FF6B00 0%, transparent 45%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
            Our Products
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#FF6B00] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#FF6B00]" />
            <span className="text-white font-semibold">Our Products</span>
          </nav>
        </div>
      </section>

      {/* Product Listing Section (Indrio Automation single-project card style) */}
      <main className="flex-1 py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                Motors &amp; Power Transmission
              </span>
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] mb-3">
              Complete Product Portfolio
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Select any product below to view complete technical specifications,
              models, and industrial applications.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar sm:justify-center gap-2.5 pb-1">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0B2347] text-white shadow-md"
                        : "text-[#0B2347] bg-white hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link
                  href={`/products/${item.id}`}
                  className="group relative block bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image Holder — clean transparent/white background */}
                  <div className="relative h-80 bg-white p-4 pb-16 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-60 object-contain transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Static Bottom Title Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B2347] via-[#0B2347]/90 to-transparent px-5 sm:px-6 py-4 transition-opacity duration-300 group-hover:opacity-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF8C38] block mb-0.5">
                        {item.badge}
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-white">
                          {item.title}
                        </h3>
                        <ArrowRight className="w-4 h-4 text-[#FF8C38] shrink-0 md:hidden" />
                      </div>
                    </div>

                    {/* Hover Overlay Box (Indrio Automation style) */}
                    <div className="absolute inset-0 bg-[#0B2347]/92 p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1.5">
                        {item.categoryLabel}
                      </span>
                      <h3 className="text-xl font-extrabold text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed mb-5">
                        {item.shortDescription}
                      </p>
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00]">
                        Product Details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <ContactAndFooter />
    </div>
  );
}
