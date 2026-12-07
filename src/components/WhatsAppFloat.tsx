import React from "react";
import { COMPANY_INFO } from "@/data/amprokData";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title={`Chat on WhatsApp (${COMPANY_INFO.phone})`}
      className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.647 1.787 6.667L2.667 29.333l6.837-1.792A13.27 13.27 0 0 0 16.002 29.333C23.362 29.333 29.335 23.36 29.335 16S23.362 2.667 16.002 2.667zm7.768 18.88c-.325.917-1.908 1.75-2.64 1.855-.672.097-1.524.138-2.46-.155-.568-.18-1.298-.42-2.23-.822-3.922-1.693-6.483-5.64-6.678-5.9-.195-.26-1.594-2.12-1.594-4.045 0-1.925 1.008-2.87 1.366-3.26.358-.39.78-.488 1.04-.488.26 0 .52.003.748.014.24.012.562-.092.88.672.325.78 1.106 2.695 1.203 2.89.098.195.163.423.033.683-.13.26-.195.423-.39.65-.195.228-.41.508-.585.683-.195.195-.398.406-.17.796.228.39 1.01 1.666 2.17 2.7 1.49 1.328 2.747 1.74 3.137 1.935.39.195.618.163.845-.098.228-.26.975-1.138 1.235-1.528.26-.39.52-.325.878-.195.358.13 2.275 1.073 2.665 1.268.39.195.65.293.748.455.098.163.098.943-.227 1.86z" />
      </svg>
    </a>
  );
}
