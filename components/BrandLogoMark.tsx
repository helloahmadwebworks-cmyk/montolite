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
        aria-label="Laticrete"
      >
        <rect x="8" y="14" width="12" height="40" rx="2" fill="#004B87" />
        <rect x="24" y="38" width="22" height="16" rx="2" fill="#D22630" />
        <text
          x="54"
          y="40"
          fill="#0C0C0D"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="0"
        >
          LATICRETE
        </text>
        <text
          x="54"
          y="55"
          fill="#5C5C60"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="500"
          fontSize="9.5"
          letterSpacing="0.06em"
        >
          TILE &amp; STONE SYSTEMS
        </text>
      </svg>
    );
  }

  if (brandId === "saveto") {
    return (
      <svg
        viewBox="0 0 220 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Saveto"
      >
        <rect x="12" y="18" width="8" height="32" rx="1.5" fill="#F28C28" />
        <rect x="24" y="26" width="8" height="24" rx="1.5" fill="#0C0C0D" />
        <text
          x="44"
          y="41"
          fill="#0C0C0D"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="0.02em"
        >
          SAVETO
        </text>
        <text
          x="44"
          y="55"
          fill="#5C5C60"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="500"
          fontSize="9.5"
          letterSpacing="0.06em"
        >
          MORTARS &amp; ADHESIVES
        </text>
      </svg>
    );
  }

  if (brandId === "kerakoll") {
    return (
      <svg
        viewBox="0 0 230 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Kerakoll"
      >
        <rect x="10" y="18" width="18" height="32" rx="2" fill="#008542" />
        <circle cx="19" cy="34" r="4" fill="#FFFFFF" />
        <text
          x="38"
          y="40"
          fill="#0C0C0D"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="700"
          fontSize="25"
          letterSpacing="0.01em"
        >
          KERAKOLL
        </text>
        <text
          x="38"
          y="55"
          fill="#5C5C60"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="500"
          fontSize="9.5"
          letterSpacing="0.06em"
        >
          GREENBUILDING
        </text>
      </svg>
    );
  }

  return null;
}
