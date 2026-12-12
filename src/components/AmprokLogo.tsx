import React from "react";
import amprokLogoImg from "../../public/images/amprok-logo.png";

interface AmprokLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function AmprokLogo({
  className = "h-10 w-auto",
}: AmprokLogoProps) {
  return (
    <div className="inline-flex items-center">
      <img
        src={amprokLogoImg.src}
        alt="AMPROK Industries Private Limited"
        className={`${className} object-contain`}
      />
    </div>
  );
}
