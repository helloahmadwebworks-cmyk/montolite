import React from "react";

export function WeberLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Saint-Gobain Weber"
    >
      {/* Yellow & Black Weber Prism Mark */}
      <polygon points="10,48 28,12 42,48" fill="#FFD100" />
      <polygon points="32,48 42,26 52,48" fill="#0C0C0D" />
      {/* Wordmark */}
      <text
        x="62"
        y="44"
        fill="#0C0C0D"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="32"
        letterSpacing="-0.03em"
      >
        weber
      </text>
      <text
        x="114"
        y="59"
        fill="#5C5C60"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="600"
        fontSize="10.5"
        letterSpacing="0.06em"
      >
        SAINT-GOBAIN
      </text>
    </svg>
  );
}
