"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  MessageCircle,
} from "lucide-react";
import { COMPANY_INFO, PRODUCTS } from "@/data/amprokData";
import { AmprokLogo } from "./AmprokLogo";

const SHOW_ENQUIRY_FORM = false;

export function ContactAndFooter() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "Three Phase AC Induction Motors",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        product: "Three Phase AC Induction Motors",
        message: "",
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending the message."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={
              SHOW_ENQUIRY_FORM
                ? "grid lg:grid-cols-12 gap-12 items-start"
                : "max-w-4xl mx-auto"
            }
          >
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className={
                SHOW_ENQUIRY_FORM ? "lg:col-span-6 space-y-6" : "space-y-8"
              }
            >
              <div className={SHOW_ENQUIRY_FORM ? "" : "text-center"}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <span className="w-8 h-0.5 bg-[#FF6B00]" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
                    Contact Us
                  </span>
                  {!SHOW_ENQUIRY_FORM && (
                    <span className="w-8 h-0.5 bg-[#FF6B00]" />
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2347] mb-3">
                  LET&apos;S POWER YOUR INDUSTRY TOGETHER.
                </h2>
                <p
                  className={`text-slate-700 text-sm sm:text-base leading-relaxed ${
                    SHOW_ENQUIRY_FORM ? "" : "max-w-2xl mx-auto"
                  }`}
                >
                  Looking for the right motor or gearbox for your application?
                  Our team is ready to assist with product selection, technical
                  specifications, OEM requirements and commercial enquiries.
                </p>
              </div>

              {/* Registered Address Card (2-3 line formatted address) */}
              <div className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#FF6B00]/40 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#0B2347] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-[#FF6B00]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
                    {COMPANY_INFO.registeredAddress.label}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#0B2347]">
                    {COMPANY_INFO.registeredAddress.company}
                  </div>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                    907/B2, Rayarpalayam, Somanur Road,
                    <br />
                    Karumathampatti, Coimbatore, Avanashi,
                    <br />
                    Tamil Nadu – 641659
                  </p>
                </div>
              </div>

              {/* Phone, WhatsApp & Full Email (Email on one full line) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="lg:col-span-3 flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#FF6B00] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Phone
                    </div>
                    <div className="text-sm font-bold text-[#0B2347] whitespace-nowrap">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg:col-span-3 flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#25D366] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 text-[#16a34a] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      WhatsApp
                    </div>
                    <div className="text-sm font-bold text-[#0B2347] whitespace-nowrap">
                      {COMPANY_INFO.whatsapp}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="sm:col-span-2 lg:col-span-6 flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#FF6B00] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-slate-500">
                      Email
                    </div>
                    <div className="text-[12px] sm:text-sm font-bold text-[#0B2347] whitespace-nowrap">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Right Form (Hidden when SHOW_ENQUIRY_FORM is false) */}
            {SHOW_ENQUIRY_FORM && (
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6"
              >
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-lg">
                  <h3 className="text-2xl font-extrabold text-[#0B2347] mb-2">
                    Send an Enquiry
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                    Connect with AMPROK Industries Pvt. Ltd. for product quotes
                    and technical support.
                  </p>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 text-sm font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      Thank you! Your message has been sent successfully. Our
                      engineering team will reach out shortly.
                    </motion.div>
                  )}

                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-center gap-3 text-sm font-medium"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                      {errorMessage}
                    </motion.div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              company: e.target.value,
                            })
                          }
                          placeholder="Your company"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Product Interest
                      </label>
                      <select
                        value={formData.product}
                        onChange={(e) =>
                          setFormData({ ...formData, product: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="OEM / Custom Requirement">
                          OEM / Custom Requirement
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Message / Specifications *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share kW rating, RPM, mounting, ratio or quantity..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2347] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e55f00] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-[#FF6B00]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Enquiry
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061327] text-white pt-16 pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-white/10">
            {/* Brand */}
<<<<<<< HEAD
            <div className="lg:col-span-3 space-y-4">
              <AmprokLogo variant="dark" className="h-11 w-auto" />
=======
            <div className="lg:col-span-4 space-y-4">
              <AmprokLogo variant="light" className="h-14 sm:h-16 w-auto" />
>>>>>>> 526b554a9dc43e81d12363f84274e7ff0ab4b69f
              <div className="text-xs font-bold tracking-widest text-[#FF8C38]">
                {COMPANY_INFO.tagline}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {COMPANY_INFO.subTagline}
              </p>
              <div className="pt-2 space-y-2 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.whatsapp} (WhatsApp)
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="hover:text-white transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>{COMPANY_INFO.website}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {[
                  { label: "Home", href: "/" },
                  { label: "About Us", href: "/#about" },
                  { label: "Products", href: "/products" },
                  { label: "Industries", href: "/#industries" },
                  { label: "Why AMPROK", href: "/#why-amprok" },
                  { label: "Contact Us", href: "/#contact" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="hover:text-[#FF8C38] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Products */}
            <div className="lg:col-span-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Our Products
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.id}`}
                      className="hover:text-[#FF8C38] transition-colors"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location (Registered Office with full single-line company name) */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Registered Office
              </h4>
              <div className="text-xs sm:text-sm text-slate-300 space-y-1.5">
                <div className="font-bold text-[#FF8C38] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  Coimbatore, Tamil Nadu
                </div>
                <div className="font-semibold text-white text-[11px] sm:text-[13px] sm:whitespace-nowrap">
                  {COMPANY_INFO.registeredAddress.company}
                </div>
                <p className="leading-relaxed">
                  {COMPANY_INFO.registeredAddress.line1}{" "}
                  {COMPANY_INFO.registeredAddress.line2}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; 2026 {COMPANY_INFO.name}. All rights reserved.
            </p>
            <p>{COMPANY_INFO.website}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AMPROK on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">WhatsApp</span>
      </a>
    </>
  );
}
