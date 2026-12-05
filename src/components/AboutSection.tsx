"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/amprokData";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      {/* Subtle decorative background accent */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FF6B00]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-10 h-0.5 bg-[#FF6B00]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B2347] leading-tight mb-6">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Our Commitment Callout */}
            <div className="bg-slate-50 border-l-4 border-[#FF6B00] rounded-r-2xl p-6 mb-8 shadow-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#0B2347] uppercase tracking-wide mb-1">
                    {ABOUT_CONTENT.commitmentTitle}
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base">
                    {ABOUT_CONTENT.commitmentText}
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 bg-[#0B2347] hover:bg-[#133568] text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:-translate-y-0.5 shadow-lg shadow-[#0B2347]/20"
            >
              Explore Our Product Range
              <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
            </a>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-gradient-to-br from-[#0B2347] to-[#123163] p-5 sm:p-6">
              <motion.img
                src="/images/products/three-phase-motor.png"
                alt="AMPROK Three Phase Induction Motor"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-60 sm:h-72 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
              />
              <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between text-white">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/60">
                    Own-Brand &amp; OEM
                  </div>
                  <div className="text-sm font-bold">
                    IS 12615 &amp; IEC Compliant
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FF6B00] text-xs font-bold">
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
