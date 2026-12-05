"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { AmprokLogo } from "./AmprokLogo";
import { COMPANY_INFO } from "@/data/amprokData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why AMPROK", href: "#why-amprok" },
  { label: "Industries", href: "#industries" },
  { label: "Contact Us", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200/80 py-2.5"
            : "bg-gradient-to-b from-[#07162E]/90 via-[#07162E]/50 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 focus:outline-none"
          >
            <AmprokLogo
              variant={scrolled ? "dark" : "light"}
              className="h-10 sm:h-12 w-auto transition-all duration-300"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                    scrolled
                      ? isActive
                        ? "text-[#FF6B00]"
                        : "text-[#0B2347] hover:text-[#FF6B00]"
                      : isActive
                      ? "text-[#FF6B00]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#FF6B00] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className={`flex items-center gap-2 text-xs font-semibold tracking-wide transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-[#0B2347]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-[#FF6B00]/25 transition-all hover:-translate-y-0.5"
            >
              Get Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-[#0B2347] hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-[#0B2347] text-white shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <AmprokLogo variant="light" className="h-9 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-5 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      activeSection === link.href
                        ? "bg-[#FF6B00] text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="p-5 border-t border-white/10 space-y-3 text-sm text-white/80">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2 text-white font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#FF6B00]" />
                  {COMPANY_INFO.phone}
                </a>
                <p className="text-xs text-white/60">{COMPANY_INFO.email}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
