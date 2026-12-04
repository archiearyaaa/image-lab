import React from "react";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = "h-8 w-8" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8"
        fill="#15151A"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      {/* Corner reticle accents */}
      <path
        d="M8 12V8H12M24 8H28V12M28 24V28H24M12 28H8V24"
        stroke="#45F5C0"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Optical prism aperture */}
      <circle
        cx="18"
        cy="18"
        r="6.2"
        stroke="#6819F5"
        strokeWidth="2.2"
      />
      <circle cx="18" cy="18" r="2.2" fill="#45F5C0" />
    </svg>
  );
}
