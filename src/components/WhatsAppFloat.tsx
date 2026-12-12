import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/amprokData";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title={`Chat on WhatsApp (${COMPANY_INFO.whatsapp})`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
