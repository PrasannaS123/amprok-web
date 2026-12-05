"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function LandingProductShowcase() {
  return (
    <section
      id="products"
      className="py-16 sm:py-20 lg:py-24 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-0.5 bg-[#FF6B00]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
              Industrial Motors &amp; Gearboxes
            </span>
            <span className="w-8 h-0.5 bg-[#FF6B00]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] mb-4">
            Complete Power Solutions for Industrial Applications
          </h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            Our product range is designed to meet diverse industrial operating
            conditions, power requirements, and mechanical drive applications.
          </p>
        </motion.div>

        {/* Motor Anatomy Reference Image — Clean display with NO text above or over the image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="bg-white rounded-3xl border border-slate-200 shadow-lg p-4 sm:p-8 lg:p-10 max-w-5xl mx-auto"
        >
          <img
            src="/images/products/motor-anatomy.png"
            alt="AMPROK Industrial Electric Motor Components"
            className="w-full h-auto object-contain mx-auto rounded-2xl"
          />
        </motion.div>

        {/* CTA to Separate Products Page */}
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2.5 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm sm:text-base font-semibold px-8 py-4 rounded-full shadow-lg shadow-[#FF6B00]/25 transition-all hover:-translate-y-0.5"
          >
            Explore Our Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
