import React from "react";

interface MontoliteLogoProps {
  inverted?: boolean;
  monochromeDark?: boolean;
  compact?: boolean;
}

export function MontoliteLogo({
  inverted = false,
  compact = false,
}: MontoliteLogoProps) {
  const inkColor = inverted ? "#FFFFFF" : "#0C0C0D";
  const subtitleColor = inverted ? "text-white/85" : "text-[#0C0C0D]/90";

  return (
    <div
      className="inline-flex flex-col items-end select-none"
      translate="no"
    >
      {/* Official Sliced/Stenciled Geometric Wordmark (from Company Profile Rev03) */}
      <svg
        viewBox="0 0 680 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={
          compact
            ? "h-[18px] w-auto sm:h-[20px]"
            : "h-[18px] w-auto sm:h-[22px]"
        }
        aria-hidden="true"
      >
        {/* M: Two parallel-angled /| stencil chevrons separated by a vertical cut */}
        <path
          d="M2 62 L24 7 C25.5 3.5 28 2 32 2 L41 2 L41 62 L28 62 L28 25 L15 62 Z"
          fill={inkColor}
        />
        <path
          d="M46 62 L68 7 C69.5 3.5 72 2 76 2 L85 2 L85 62 L72 62 L72 25 L59 62 Z"
          fill={inkColor}
        />

        {/* O: Split vertically into symmetrical rounded left & right brackets */}
        <path
          d="M128 2 L106 2 C100 2 96 6 96 12 L96 52 C96 58 100 62 106 62 L128 62 L128 48 L111 48 L111 16 L128 16 Z"
          fill={inkColor}
        />
        <path
          d="M134 2 L156 2 C162 2 166 6 166 12 L166 52 C166 58 162 62 156 62 L134 62 L134 48 L151 48 L151 16 L134 16 Z"
          fill={inkColor}
        />

        {/* N: Diagonally sliced across center stroke */}
        <path
          d="M178 62 L178 9 C178 4.5 181 2 185 2 L192 2 C194.5 2 196.5 3.2 198 5.5 L213 28 L203 38 L193 23 L193 62 Z"
          fill={inkColor}
        />
        <path
          d="M217 34 L227 24 L237 39 L237 2 L252 2 L252 55 C252 59.5 249 62 245 62 L238 62 C235.5 62 233.5 60.8 232 58.5 Z"
          fill={inkColor}
        />

        {/* T: Top horizontal crossbar + horizontal stencil cut + vertical stem */}
        <rect x="263" y="2" width="68" height="14" rx="3.5" fill={inkColor} />
        <path
          d="M289 20.5 L305 20.5 L305 56 C305 59.5 302 62 298 62 L296 62 C292 62 289 59.5 289 56 Z"
          fill={inkColor}
        />

        {/* O: Split vertically into symmetrical rounded left & right brackets */}
        <path
          d="M372 2 L350 2 C344 2 340 6 340 12 L340 52 C340 58 344 62 350 62 L372 62 L372 48 L355 48 L355 16 L372 16 Z"
          fill={inkColor}
        />
        <path
          d="M378 2 L400 2 C406 2 410 6 410 12 L410 52 C410 58 406 62 400 62 L378 62 L378 48 L395 48 L395 16 L378 16 Z"
          fill={inkColor}
        />

        {/* L: Heavy industrial L */}
        <path
          d="M422 2 L437 2 L437 48 L484 48 C486.5 48 488 50 488 53 L488 57 C488 60 486 62 483 62 L430 62 C425 62 422 59 422 54 Z"
          fill={inkColor}
        />

        {/* I: Clean geometric vertical pillar */}
        <rect x="498" y="2" width="15" height="60" rx="3.5" fill={inkColor} />

        {/* T: Top horizontal crossbar + horizontal stencil cut + vertical stem */}
        <rect x="524" y="2" width="68" height="14" rx="3.5" fill={inkColor} />
        <path
          d="M550 20.5 L566 20.5 L566 56 C566 59.5 563 62 559 62 L557 62 C553 62 550 59.5 550 56 Z"
          fill={inkColor}
        />

        {/* E: Signature 3 stacked horizontal bars */}
        <rect x="603" y="2" width="75" height="14" rx="4" fill={inkColor} />
        <rect x="603" y="25" width="75" height="14" rx="4" fill={inkColor} />
        <rect x="603" y="48" width="75" height="14" rx="4" fill={inkColor} />
      </svg>

      {!compact && (
        <span
          className={`mt-1 font-sans text-[8.5px] font-normal tracking-[0.015em] sm:text-[10.5px] ${subtitleColor}`}
        >
          Building Material Trading LLC
        </span>
      )}
    </div>
  );
}
