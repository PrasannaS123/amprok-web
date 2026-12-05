import React from "react";
import amprokLogoImg from "../../public/images/amprok-logo.png";

interface AmprokLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function AmprokLogo({
  variant = "dark",
  className = "h-10 w-auto",
}: AmprokLogoProps) {
  return (
    <div
      className={`inline-flex items-center transition-all duration-300 ${
        variant === "light"
          ? "bg-white/95 px-3 py-1.5 rounded-xl shadow-sm"
          : ""
      }`}
    >
      <img
        src={amprokLogoImg.src}
        alt="AMPROK Industries Private Limited"
        className={`${className} object-contain`}
      />
    </div>
  );
}
