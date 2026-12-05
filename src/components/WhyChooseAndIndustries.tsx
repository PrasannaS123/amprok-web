"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Cog,
  Zap,
  Layers,
  Headphones,
  Eye,
  Target,
} from "lucide-react";
import {
  WHY_CHOOSE_ITEMS,
  INDUSTRIES_LIST,
  VISION_MISSION,
  WhyChooseItem,
} from "@/data/amprokData";

const ICON_MAP: Record<WhyChooseItem["iconName"], React.ReactNode> = {
  award: <Award className="w-6 h-6" />,
  shield: <ShieldCheck className="w-6 h-6" />,
  cog: <Cog className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  layers: <Layers className="w-6 h-6" />,
  headphones: <Headphones className="w-6 h-6" />,
};

export function WhyChooseAndIndustries() {
  return (
    <>
      {/* Why Choose AMPROK */}
      <section id="why-amprok" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                Why Choose AMPROK?
              </span>
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] mb-4">
              Your Reliable Partner in Industrial Power Transmission
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group p-7 rounded-3xl bg-slate-50 hover:bg-[#0B2347] border border-slate-200/80 hover:border-[#0B2347] transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div className="w-13 h-13 rounded-2xl bg-[#FF6B00]/10 group-hover:bg-[#FF6B00] text-[#FF6B00] group-hover:text-white flex items-center justify-center mb-5 transition-colors">
                  {ICON_MAP[item.iconName]}
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2347] group-hover:text-white mb-2 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 group-hover:text-slate-300 text-sm leading-relaxed transition-colors">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Banner */}
      <section className="py-20 bg-[#07162E] text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #FF6B00 0%, transparent 45%), radial-gradient(circle at 80% 50%, #3b82f6 0%, transparent 45%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C38]">
              Purpose &amp; Direction
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Our Vision &amp; Mission
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-[#FF6B00]/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center mb-5 shadow-lg shadow-[#FF6B00]/25">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold tracking-wide text-white mb-3">
                {VISION_MISSION.vision.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {VISION_MISSION.vision.text}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-[#FF6B00]/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center mb-5 shadow-lg shadow-[#FF6B00]/25">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold tracking-wide text-white mb-3">
                {VISION_MISSION.mission.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {VISION_MISSION.mission.text}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      {/* <section id="industries" className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                Industries We Support
              </span>
              <span className="w-8 h-0.5 bg-[#FF6B00]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] mb-4">
              Serving Diverse Industrial Sectors
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              By understanding the demanding operating conditions of each
              sector, AMPROK delivers dependable, application-oriented motor and
              gearbox solutions.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_LIST.map((ind, idx) => (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative h-72 rounded-3xl overflow-hidden shadow-md border border-slate-200 bg-[#0B2347]"
              >
                <img
                  src={ind.image}
                  alt={ind.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061327] via-[#061327]/55 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="w-8 h-1 bg-[#FF6B00] rounded-full mb-2.5 transition-all duration-300 group-hover:w-14" />
                  <h3 className="text-lg font-extrabold text-white mb-1">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-slate-200/90 leading-relaxed line-clamp-2">
                    {ind.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}
    </>
  );
}
