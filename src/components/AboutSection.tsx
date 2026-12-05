"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/amprokData";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] leading-tight mb-5">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed mb-7">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Our Commitment Callout */}
            <div className="bg-slate-50 border-l-4 border-[#FF6B00] rounded-r-2xl p-5 mb-7 shadow-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0B2347] uppercase tracking-wide mb-1">
                    {ABOUT_CONTENT.commitmentTitle}
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {ABOUT_CONTENT.commitmentText}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#0B2347] hover:bg-[#133568] text-white text-sm sm:text-base font-semibold px-7 py-3.5 rounded-full transition-all hover:-translate-y-0.5 shadow-lg shadow-[#0B2347]/20"
            >
              Explore Our Product Range
              <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
            </Link>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-50 p-6">
              <div className="bg-white rounded-2xl p-4 flex items-center justify-center border border-slate-100">
                <motion.img
                  src="/images/products/three-phase-motor.png"
                  alt="AMPROK Three Phase Induction Motor"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-60 sm:h-72 object-contain"
                />
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Own-Brand &amp; OEM
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#0B2347]">
                    IS 12615 &amp; IEC Compliant
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#FF6B00] text-white text-xs font-bold tracking-wide">
                  AMPROK®
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
