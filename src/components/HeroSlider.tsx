"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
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

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-[#061327]"
    >
      {/* Hero Image Only (No Content Overlaid) */}
      <div className="relative h-[58vh] sm:h-[74vh] lg:h-[calc(100vh-84px)] w-full overflow-hidden bg-[#061327]">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.85, ease: "easeInOut" },
              scale: { duration: 6, ease: "easeOut" },
            }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slide.image}
              alt={slide.badge}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

<<<<<<< HEAD
      {/* Main Content (Fixed consistent position across all 5 slides) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-24 w-full">
        <div className="max-w-2xl xl:max-w-3xl min-h-[270px] sm:min-h-[320px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/50 text-[#FF9B52] text-xs font-bold tracking-wider uppercase mb-5 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                {slide.badge}
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] mb-4">
                {slide.title}
                <span className="block text-[#FF7A1A] mt-1">
                  {slide.highlight}
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base lg:text-lg text-slate-100/95 leading-relaxed mb-7 min-h-[72px] sm:min-h-[84px]">
                {slide.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href={slide.ctaHref}
                  className="group inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm sm:text-base font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-xl shadow-[#FF6B00]/30 transition-all hover:-translate-y-0.5"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm sm:text-base font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/30 backdrop-blur-md transition-all"
                >
                  Enquire Now
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls */}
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
                className={`h-2 rounded-full transition-all cursor-pointer ${idx === current
                    ? "w-10 bg-[#FF6B00]"
                    : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
              />
            ))}
          </div>
=======
        {/* Bottom Controls */}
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
                  className={`h-2 rounded-full transition-all cursor-pointer ${idx === current
                    ? "w-10 bg-[#FF6B00]"
                    : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                />
              ))}
            </div>
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f

            {/* Prev / Next */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B2347]/70 hover:bg-[#FF6B00] border border-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B2347]/70 hover:bg-[#FF6B00] border border-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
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
      </div>

      {/* Main Content (After the Image, Centered) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/50 text-[#FF9B52] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              {slide.badge}
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] mb-2.5">
              {slide.title}{" "}
              <span className="text-[#FF7A1A]">{slide.highlight}</span>
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-sm lg:text-base text-slate-200 leading-relaxed mb-5 max-w-2xl mx-auto">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={slide.ctaHref}
                className="group inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5"
              >
                {slide.ctaLabel}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full border border-white/25 transition-all"
              >
                Enquire Now
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
