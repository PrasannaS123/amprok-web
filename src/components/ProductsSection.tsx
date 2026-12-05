"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Cpu,
  Layers,
  Wrench,
  PhoneCall,
} from "lucide-react";
import { PRODUCTS, ProductItem } from "@/data/amprokData";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "motors", label: "Electric Motors" },
  { id: "gearboxes", label: "Gearboxes" },
  { id: "geared-motors", label: "Gear Motors" },
] as const;

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [mobileSlideIdx, setMobileSlideIdx] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const safeMobileIdx =
    mobileSlideIdx >= filteredProducts.length ? 0 : mobileSlideIdx;
  const activeMobileProduct = filteredProducts[safeMobileIdx];

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setMobileSlideIdx(0);
  };

  const prevMobileProduct = () => {
    setMobileSlideIdx(
      (prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length
    );
  };

  const nextMobileProduct = () => {
    setMobileSlideIdx((prev) => (prev + 1) % filteredProducts.length);
  };

  const openModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
  };

  const renderProductCard = (item: ProductItem, idx: number) => (
    <motion.article
      layout
      key={item.id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: idx * 0.05 }}
      onClick={() => openModal(item)}
      className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#FF6B00]/40 transition-all duration-300 flex flex-col cursor-pointer h-full"
    >
      {/* Image Container */}
      <div className="relative h-60 sm:h-64 bg-gradient-to-b from-slate-50 to-slate-100/80 p-6 flex items-center justify-center overflow-hidden">
        <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#0B2347] text-white text-[11px] font-bold tracking-wide">
          {item.categoryLabel}
        </span>
        <img
          src={item.image}
          alt={item.title}
          className="max-h-48 sm:max-h-52 w-auto object-contain transition-transform duration-500 group-hover:scale-108 drop-shadow-md"
        />
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2347]/85 via-[#0B2347]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
          <span className="inline-flex items-center gap-2 text-white text-sm font-semibold">
            Inspect Technical Specifications
            <ArrowRight className="w-4 h-4 text-[#FF6B00] translate-x-0 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider mb-1.5">
          {item.badge}
        </div>
        <h3 className="text-xl font-extrabold text-[#0B2347] mb-2.5 group-hover:text-[#FF6B00] transition-colors">
          {item.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-5">
          {item.shortDescription}
        </p>

        <ul className="space-y-2 mb-6 flex-1">
          {item.highlights.map((hl, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-xs text-slate-700"
            >
              <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
              <span>{hl}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">
            {item.applications.length}+ Applications
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2347] group-hover:text-[#FF6B00] transition-colors">
            View Details
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section
      id="products"
      className="py-16 sm:py-20 lg:py-28 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-[#FF6B00]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
              Industrial Motors &amp; Gearboxes
            </span>
            <span className="w-8 h-0.5 bg-[#FF6B00]" />
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2347] mb-4">
            Complete Power Solutions for Industrial Applications
          </h2>
          <p className="text-slate-600 text-sm sm:text-base lg:text-lg">
            Our product range is designed to meet diverse industrial operating
            conditions, power requirements, and mechanical drive applications.
          </p>
        </motion.div>

        {/* Category Filter Tabs (Horizontal Slider on Mobile, Centered on Tablet/Desktop) */}
        <div className="mb-10 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar sm:justify-center gap-2.5 pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-[#0B2347] bg-white hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="product-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 bg-[#0B2347] rounded-full shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile One-by-One Product Slider (< 768px) */}
        <div className="block md:hidden">
          {activeMobileProduct && (
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory}-${activeMobileProduct.id}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {renderProductCard(activeMobileProduct, 0)}
                </motion.div>
              </AnimatePresence>

              {/* Mobile Slider Controls */}
              {filteredProducts.length > 1 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={prevMobileProduct}
                    aria-label="Previous product"
                    className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#0B2347] hover:bg-[#0B2347] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {filteredProducts.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-label={`Show product ${idx + 1}`}
                        onClick={() => setMobileSlideIdx(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === safeMobileIdx
                            ? "w-7 bg-[#FF6B00]"
                            : "w-2 bg-slate-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs font-bold text-slate-500">
                      {safeMobileIdx + 1} / {filteredProducts.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={nextMobileProduct}
                    aria-label="Next product"
                    className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#0B2347] hover:bg-[#0B2347] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tablet & Desktop Product Grid (>= 768px) */}
        <motion.div
          layout
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((item, idx) => renderProductCard(item, idx))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Technical Specifications Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-[#061327]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#0B2347] text-white">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C38]">
                    {selectedProduct.categoryLabel} • {selectedProduct.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    {selectedProduct.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close specifications"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#FF6B00] text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
                <div className="grid md:grid-cols-12 gap-8 items-center">
                  {/* Product Visual */}
                  <div className="md:col-span-5">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-center justify-center">
                      <img
                        src={
                          selectedProduct.gallery?.[activeImageIdx] ||
                          selectedProduct.image
                        }
                        alt={selectedProduct.title}
                        className="max-h-60 w-auto object-contain"
                      />
                    </div>
                    {selectedProduct.gallery &&
                      selectedProduct.gallery.length > 1 && (
                        <div className="flex gap-2 mt-3 justify-center">
                          {selectedProduct.gallery.map((img, i) => (
                            <button
                              key={img}
                              type="button"
                              onClick={() => setActiveImageIdx(i)}
                              className={`p-1.5 rounded-xl border-2 transition-all cursor-pointer ${
                                activeImageIdx === i
                                  ? "border-[#FF6B00] bg-orange-50"
                                  : "border-slate-200 bg-white"
                              }`}
                            >
                              <img
                                src={img}
                                alt=""
                                className="w-14 h-14 object-contain"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                  </div>

                  {/* Overview */}
                  <div className="md:col-span-7 space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B2347] flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#FF6B00]" />
                      Product Overview
                    </h4>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {selectedProduct.overview}
                    </p>

                    {selectedProduct.models && (
                      <div className="pt-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Available Models
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProduct.models.map((m) => (
                            <span
                              key={m}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-[#0B2347]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Technical Information Table */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B2347] flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-[#FF6B00]" />
                    Technical Information
                  </h4>
                  <div className="rounded-2xl border border-slate-200 overflow-hidden">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-slate-200">
                        {selectedProduct.technicalSpecs.map((spec, i) => (
                          <tr
                            key={spec.label}
                            className={
                              i % 2 === 0 ? "bg-slate-50/70" : "bg-white"
                            }
                          >
                            <td className="py-3 px-4 font-semibold text-[#0B2347] w-2/5">
                              {spec.label}
                            </td>
                            <td className="py-3 px-4 text-slate-700">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Features if available */}
                {selectedProduct.features && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B2347] flex items-center gap-2 mb-3">
                      <Wrench className="w-4 h-4 text-[#FF6B00]" />
                      Features &amp; Specifications
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {selectedProduct.features.map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Applications */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B2347] mb-3">
                    Industrial Applications
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3.5 py-1.5 rounded-full bg-[#0B2347]/5 border border-[#0B2347]/15 text-xs font-semibold text-[#0B2347]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Need custom mounting, shaft, or OEM specifications?
                </span>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedProduct(null);
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-md transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  Request Quote for {selectedProduct.title}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
