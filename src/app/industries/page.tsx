import React from "react";
import Link from "next/link";
import { ChevronRight, ArrowUpRight, Factory } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { INDUSTRIES_LIST, PRODUCTS, COMPANY_INFO } from "@/data/amprokData";

export default function IndustriesPage() {
  const allApplications = Array.from(
    new Set(PRODUCTS.flatMap((product) => product.applications))
  );
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Page Banner */}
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
            Sectors We Power
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Industries Served
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#FF6B00] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#FF6B00]" />
            <span className="text-white font-semibold">Industries</span>
          </nav>
        </div>
      </section>

      {/* Industries Applications Grid */}
      <main className="flex-1 py-10 sm:py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {allApplications.map((app) => (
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

          {/* Bottom CTA */}
          <div className="bg-[#07162E] text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-1">
                Looking for an Industry-Specific Drive Solution?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Talk to our engineering team for motor &amp; gearbox selection
                tailored to your application.
              </p>
            </div>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg transition-all"
            >
              Get Quote on WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <ContactAndFooter />
    </div>
  );
}
