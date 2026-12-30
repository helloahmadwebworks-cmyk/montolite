import React from "react";

interface MontoliteLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Official circular ML emblem paired with the sliced/stenciled
 * geometric MONTOLITE wordmark from the client's brand artwork.
 */
export function MontoliteLogo({
  inverted = false,
  compact = false,
}: MontoliteLogoProps) {
  const ink = inverted ? "#FFFFFF" : "#111111";
  const orange = "#F28C28";
  const subtitleClass = inverted ? "text-white/80" : "text-[#5C5C60]";

  return (
    <div
      className="inline-flex items-center gap-2.5 select-none sm:gap-3"
      translate="no"
    >
      {/* Circular ML Emblem */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={
          compact ? "h-8 w-8 shrink-0" : "h-9 w-9 shrink-0 sm:h-11 sm:w-11"
        }
        aria-hidden="true"
      >
        <path
          d="M22 18 A42 42 0 0 1 78 18"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M84 26 A42 42 0 0 1 84 74"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M78 82 A42 42 0 0 1 22 82"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M16 74 A42 42 0 0 1 16 26"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M24 62 V28 L37 50 L50 28 V62 H43 V42 L37 53 L31 42 V62 Z"
          fill={ink}
        />
        <path d="M57 28 H64 V55 H78 V62 H57 Z" fill={ink} />
        <rect x="24" y="68" width="6" height="6" rx="1" fill={orange} />
        <rect x="33" y="68" width="34" height="6" rx="1" fill={ink} />
        <rect x="70" y="68" width="6" height="6" rx="1" fill={orange} />
      </svg>

      {/* Exact Sliced/Stenciled MONTOLITE Wordmark + Subtitle */}
      <div className="flex flex-col items-end leading-none">
        <svg
          viewBox="0 0 680 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={
            compact
              ? "h-[14px] w-auto sm:h-[16px]"
              : "h-[14px] w-auto sm:h-[18px]"
          }
          role="img"
          aria-label="MONTOLITE"
        >
          {/* M: two slanted stencil chevrons */}
          <path
            d="M2 62 L24 7 C25.5 3.5 28 2 32 2 L41 2 L41 62 L28 62 L28 25 L15 62 Z"
            fill={ink}
          />
          <path
            d="M46 62 L68 7 C69.5 3.5 72 2 76 2 L85 2 L85 62 L72 62 L72 25 L59 62 Z"
            fill={ink}
          />

          {/* O: vertical split brackets */}
          <path
            d="M128 2 L106 2 C100 2 96 6 96 12 L96 52 C96 58 100 62 106 62 L128 62 L128 48 L111 48 L111 16 L128 16 Z"
            fill={ink}
          />
          <path
            d="M134 2 L156 2 C162 2 166 6 166 12 L166 52 C166 58 162 62 156 62 L134 62 L134 48 L151 48 L151 16 L134 16 Z"
            fill={ink}
          />

          {/* N: diagonally sliced center stroke */}
          <path
            d="M178 62 L178 9 C178 4.5 181 2 185 2 L192 2 C194.5 2 196.5 3.2 198 5.5 L213 28 L203 38 L193 23 L193 62 Z"
            fill={ink}
          />
          <path
            d="M217 34 L227 24 L237 39 L237 2 L252 2 L252 55 C252 59.5 249 62 245 62 L238 62 C235.5 62 233.5 60.8 232 58.5 Z"
            fill={ink}
          />

          {/* T: horizontal stencil cut */}
          <rect x="263" y="2" width="68" height="14" rx="3.5" fill={ink} />
          <path
            d="M289 20.5 L305 20.5 L305 56 C305 59.5 302 62 298 62 L296 62 C292 62 289 59.5 289 56 Z"
            fill={ink}
          />

          {/* O: vertical split brackets */}
          <path
            d="M372 2 L350 2 C344 2 340 6 340 12 L340 52 C340 58 344 62 350 62 L372 62 L372 48 L355 48 L355 16 L372 16 Z"
            fill={ink}
          />
          <path
            d="M378 2 L400 2 C406 2 410 6 410 12 L410 52 C410 58 406 62 400 62 L378 62 L378 48 L395 48 L395 16 L378 16 Z"
            fill={ink}
          />

          {/* L: industrial L */}
          <path
            d="M422 2 L437 2 L437 48 L484 48 C486.5 48 488 50 488 53 L488 57 C488 60 486 62 483 62 L430 62 C425 62 422 59 422 54 Z"
            fill={ink}
          />

          {/* I: straight pillar */}
          <rect x="498" y="2" width="15" height="60" rx="3.5" fill={ink} />

          {/* T: horizontal stencil cut */}
          <rect x="524" y="2" width="68" height="14" rx="3.5" fill={ink} />
          <path
            d="M550 20.5 L566 20.5 L566 56 C566 59.5 563 62 559 62 L557 62 C553 62 550 59.5 550 56 Z"
            fill={ink}
          />

          {/* E: 3 stacked horizontal bars */}
          <rect x="603" y="2" width="75" height="14" rx="4" fill={ink} />
          <rect x="603" y="25" width="75" height="14" rx="4" fill={ink} />
          <rect x="603" y="48" width="75" height="14" rx="4" fill={ink} />
        </svg>

        {!compact && (
          <span
            className={`mt-1 text-[8.5px] font-normal tracking-[0.015em] sm:text-[10px] ${subtitleClass}`}
          >
            Building Material Trading LLC
          </span>
        )}
      </div>
    </div>
  );
}
