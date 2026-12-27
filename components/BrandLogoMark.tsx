import React from "react";
import type { BrandId } from "@/data/brands";
import { WeberLogo } from "./WeberLogo";

export function BrandLogoMark({
  brandId,
  className = "",
}: {
  brandId: BrandId;
  className?: string;
}) {
  if (brandId === "weber") {
    return <WeberLogo className={className} />;
  }

  if (brandId === "laticrete") {
    return (
      <svg
        viewBox="0 0 220 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Laticrete Tile and Stone Installation Systems"
      >
        {/* Geometric Laticrete Triad Mark */}
        <rect x="8" y="14" width="12" height="40" rx="2" fill="#004B87" />
        <rect x="24" y="38" width="22" height="16" rx="2" fill="#D22630" />
        <text
          x="54"
          y="40"
          fill="#0C0C0D"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="-0.02em"
        >
          LATICRETE
        </text>
        <text
          x="54"
          y="55"
          fill="#5C5C60"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="9.5"
          letterSpacing="0.09em"
        >
          TILE &amp; STONE SYSTEMS
        </text>
      </svg>
    );
  }

  if (brandId === "savito") {
    return (
      <svg
        viewBox="0 0 220 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Savito Construction Mortars and Finishes"
      >
        {/* Crisp Architectural Keystone Accent */}
        <rect x="12" y="18" width="8" height="32" rx="1.5" fill="#F28C28" />
        <rect x="24" y="26" width="8" height="24" rx="1.5" fill="#0C0C0D" />
        <text
          x="44"
          y="41"
          fill="#0C0C0D"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="29"
          letterSpacing="0.04em"
        >
          SAVITO
        </text>
        <text
          x="44"
          y="55"
          fill="#5C5C60"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="9.5"
          letterSpacing="0.09em"
        >
          MORTARS &amp; ADHESIVES
        </text>
      </svg>
    );
  }

  return null;
}
