import React from "react";

interface AmprokLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function AmprokLogo({
  variant = "dark",
  className = "h-10 w-auto",
}: AmprokLogoProps) {
  const primaryFill = variant === "light" ? "#FFFFFF" : "#0B2347";
  const accentFill = "#FF6B00";

  return (
    <svg
      viewBox="0 0 360 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AMPROK Industries Private Limited"
    >
      {/* Top Orange Dynamic Swoosh */}
      <path
        d="M126 33C176 10 258 4 294 22C306 28 310 37 302 45C299 48 294 49 294 49C297 37 290 29 273 24C236 14 176 20 126 33Z"
        fill={accentFill}
      />

      {/* Bottom Navy/White Swoosh */}
      <path
        d="M68 72C68 85 78 96 106 96C150 96 200 84 240 69C196 81 144 87 108 85C88 84 82 78 82 72H68Z"
        fill={primaryFill}
      />

      {/* AMPROK Bold Italic Wordmark */}
      <g transform="skewX(-15)">
        {/* A */}
        <path
          d="M36 74L60 28H75L84 74H70L68 64H53L48 74H36ZM57 54H66L64 41L57 54Z"
          fill={primaryFill}
        />
        {/* Orange crossbar accent on A */}
        <path d="M48 59L63 52L60 59H48Z" fill={accentFill} />

        {/* M */}
        <path
          d="M92 74L98 34H113L120 56L134 34H149L144 74H131L134 49L122 69H113L107 49L104 74H92Z"
          fill={primaryFill}
        />

        {/* P */}
        <path
          d="M156 74L162 34H189C199 34 205 39 204 47C203 56 196 61 185 61H171L169 74H156ZM173 51H184C189 51 191 49 192 46C192 43 190 42 185 42H174L173 51Z"
          fill={primaryFill}
        />

        {/* R */}
        <path
          d="M208 74L214 34H241C251 34 257 39 256 47C255 53 250 58 243 59L252 74H237L230 61H223L221 74H208ZM225 51H236C241 51 243 49 244 46C244 43 242 42 237 42H226L225 51Z"
          fill={primaryFill}
        />

        {/* O */}
        <path
          d="M284 33C300 33 309 41 307 54C305 67 294 75 278 75C262 75 253 67 255 54C257 41 268 33 284 33ZM280 65C288 65 293 61 294 54C295 47 291 43 283 43C275 43 270 47 269 54C268 61 272 65 280 65Z"
          fill={primaryFill}
        />

        {/* K */}
        <path
          d="M313 74L319 34H332L328 54L344 74H329L321 60L326 74H313Z"
          fill={primaryFill}
        />
        {/* Orange upper arm on K */}
        <path d="M330 51L348 34H363L342 52L330 51Z" fill={accentFill} />
      </g>
    </svg>
  );
}
