"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { AmprokLogo } from "./AmprokLogo";
import { COMPANY_INFO } from "@/data/amprokData";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Why AMPROK", href: "/#why-amprok" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact Us", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isProductsRoute = pathname?.startsWith("/products");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (pathname !== "/") return;

      const sectionIds = ["home", "about", "products", "why-amprok", "industries", "contact"];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(sectionIds[i] === "home" ? "/" : `/#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (href === "/products") return isProductsRoute;
    if (isProductsRoute) return false;
    return activeHash === href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200/80 py-2.5"
            : "bg-gradient-to-b from-[#07162E]/90 via-[#07162E]/55 to-transparent py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center focus:outline-none shrink-0"
          >
            <AmprokLogo
              variant={scrolled ? "dark" : "light"}
              className="h-10 sm:h-12 w-auto transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors rounded-full ${
                    scrolled
                      ? active
                        ? "text-[#FF6B00]"
                        : "text-[#0B2347] hover:text-[#FF6B00]"
                      : active
                      ? "text-[#FF6B00]"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#FF6B00] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className={`flex items-center gap-2 text-xs font-semibold tracking-wide transition-colors ${
                scrolled
                  ? "text-slate-700 hover:text-[#0B2347]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
              {COMPANY_INFO.phone}
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e55f00] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-[#FF6B00]/25 transition-all hover:-translate-y-0.5"
            >
              Get Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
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
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        active
                          ? "bg-[#FF6B00] text-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="p-5 border-t border-white/10 space-y-2.5 text-sm text-white/85">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2 text-white font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#FF6B00]" />
                  {COMPANY_INFO.phone}
                </a>
                <p className="text-xs text-white/70 break-all">
                  {COMPANY_INFO.email}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
