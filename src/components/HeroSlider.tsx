"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/amprokData";

const SLIDE_DURATION = 5500;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const slide = HERO_SLIDES[current];

  const scrollToHref = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#061327] flex items-center"
    >
      {/* Background Slides with Ken Burns zoom + crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: 6, ease: "easeOut" },
          }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.badge}
            className="w-full h-full object-cover object-center"
          />
          {/* Deep industrial gradient overlays for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061327]/95 via-[#061327]/70 to-[#061327]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061327] via-transparent to-[#061327]/50" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle animated engineering grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/40 text-[#FF8C38] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                  {slide.badge}
                </div>

                {/* Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-5">
                  {slide.title}
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#FF8C38] to-amber-300 mt-1">
                    {slide.highlight}
                  </span>
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed mb-8">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToHref(slide.ctaHref)}
                    className="group inline-flex items-center gap-2.5 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm sm:text-base font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-xl shadow-[#FF6B00]/30 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToHref("#contact")}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/25 backdrop-blur-md transition-all cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Interactive 5-Slide Preview Stack (Desktop) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center">
            <div className="bg-[#0B2347]/70 backdrop-blur-xl border border-white/15 rounded-3xl p-4 shadow-2xl w-full max-w-sm">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                  Product Showcase
                </span>
                <span className="text-xs font-mono text-[#FF8C38]">
                  0{current + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
              <div className="space-y-2">
                {HERO_SLIDES.map((item, idx) => {
                  const active = idx === current;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrent(idx)}
                      className={`w-full flex items-center gap-3 p-2 rounded-2xl text-left transition-all cursor-pointer ${
                        active
                          ? "bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/25"
                          : "bg-white/5 hover:bg-white/10 text-white/80"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.badge}
                        className="w-14 h-10 object-cover rounded-xl shrink-0 border border-white/15"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold truncate">
                          {item.badge}
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            active ? "text-white/90" : "text-slate-400"
                          }`}
                        >
                          {item.highlight}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls & Progress Bar */}
      <div className="absolute bottom-6 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === current
                    ? "w-10 bg-[#FF6B00]"
                    : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FF6B00] border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FF6B00] border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Animated Slide Progress Bar */}
      {!isPaused && (
        <motion.div
          key={current}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF6B00] origin-left z-20"
        />
      )}
    </section>
  );
}
