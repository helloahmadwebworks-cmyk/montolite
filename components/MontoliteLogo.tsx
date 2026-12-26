import React from "react";

interface MontoliteLogoProps {
  inverted?: boolean;
  monochromeDark?: boolean;
  compact?: boolean;
}

export function MontoliteLogo({
  inverted = false,
  monochromeDark = false,
  compact = false,
}: MontoliteLogoProps) {
  const strokeMain = inverted ? "#FFFFFF" : "#0C0C0D";
  const accentColor = monochromeDark ? "#0C0C0D" : "#F28C28";
  const textMain = inverted ? "text-white" : "text-[#0C0C0D]";
  const subText = inverted
    ? "text-[#A1A1A6]"
    : monochromeDark
      ? "text-[#0C0C0D]/80"
      : "text-[#5C5C60]";

  return (
    <div className="inline-flex items-center gap-2 select-none sm:gap-3" translate="no">
      {/* Official ML MONTOLITE Circular Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <path
          d="M14 14.5C18.6 9.3 25 6.5 32 6.5C39 6.5 45.4 9.3 50 14.5"
          stroke={strokeMain}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M7.5 23.5C6.5 26.8 6 30.3 6 34C6 36.2 6.3 38.4 6.8 40.5"
          stroke={strokeMain}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M56.5 23.5C57.5 26.8 58 30.3 58 34C58 36.2 57.7 38.4 57.2 40.5"
          stroke={strokeMain}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M17.5 52C21.6 55.2 26.6 57 32 57C37.4 57 42.4 55.2 46.5 52"
          stroke={strokeMain}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Bold M & L */}
        <path
          d="M12.5 37V19L22.5 31.5L32.5 19V37"
          stroke={strokeMain}
          strokeWidth="4.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M39 19V35.5H51.5"
          stroke={strokeMain}
          strokeWidth="4.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Accent Bar */}
        <rect x="14" y="42.5" width="4" height="4.5" fill={accentColor} />
        <rect
          x="20"
          y="42.5"
          width="24"
          height="4.5"
          fill={strokeMain}
          fillOpacity={monochromeDark ? "0.95" : "0.85"}
        />
        <rect x="46" y="42.5" width="4" height="4.5" fill={accentColor} />
      </svg>

      {!compact && (
        <div className="flex min-w-0 flex-col leading-none">
          <div className={`text-[14px] font-bold tracking-[0.06em] sm:text-[16px] ${textMain}`}>
            <span style={{ color: accentColor }}>M</span>
            <span>ONTOLIT</span>
            <span style={{ color: accentColor }}>E</span>
          </div>
          <span
            className={`mt-0.5 truncate text-[9.5px] font-medium tracking-[0.01em] sm:mt-1 sm:text-[10.5px] ${subText}`}
          >
            Building Material Trading LLC
          </span>
        </div>
      )}
    </div>
  );
}
