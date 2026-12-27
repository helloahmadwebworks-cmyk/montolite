"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { BrandId } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface HeroProps {
  selectedBrand?: BrandId | null;
  onSelectBrand?: (brandId: BrandId | null) => void;
}

const HERO_DIVISIONS: Array<{
  divisionLabel: string;
  brands: Array<{ id: BrandId; label: string }>;
}> = [
  {
    divisionLabel: "TOOLS",
    brands: [
      { id: "brevetti-montolit", label: "BREVETTI MONTOLIT" },
      { id: "bihui", label: "BIHUI" },
    ],
  },
  {
    divisionLabel: "CHEMICALS",
    brands: [
      { id: "mapei", label: "MAPEI" },
      { id: "laticrete", label: "LATICRETE" },
      { id: "savito", label: "SAVITO" },
      { id: "weber", label: "WEBER" },
    ],
  },
  {
    divisionLabel: "PPE",
    brands: [{ id: "friction-safety", label: "SAFETY SHOES" }],
  },
];

export function Hero({ selectedBrand, onSelectBrand }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const { openDrawer } = useQuote();

  const handleBrandStripClick = (brandId: BrandId) => {
    if (onSelectBrand) {
      onSelectBrand(selectedBrand === brandId ? null : brandId);
    }
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const staggerUp = (delay: number) => ({
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: ARCHITECTURAL_EASE },
  });

  return (
    <section className="w-full overflow-x-hidden bg-[#F7F7F5]">
      {/* Architectural 2-Column Split Bounded on 1440px Grid */}
      <div className="border-b border-[#E3E1DC]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Content Column (7 cols) */}
          <div className="flex min-w-0 flex-col justify-between py-8 sm:py-10 lg:col-span-7 lg:border-r lg:border-[#E3E1DC] lg:py-12 lg:pr-12">
            <div>
              {/* 1. Main Headline */}
              <motion.h1
                {...staggerUp(0.06)}
                className="font-heading max-w-[18ch] text-balance text-[34px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0C0C0D] sm:text-5xl lg:text-[52px] xl:text-[56px]"
              >
                Precision Tools, Construction Chemicals &amp; Safety PPE.
              </motion.h1>

              {/* 2. Body Copy */}
              <motion.p
                {...staggerUp(0.14)}
                className="mt-4 max-w-[54ch] text-[14px] leading-relaxed text-[#5C5C60] sm:mt-5 sm:text-[15px]"
              >
                Authorized UAE trade supply across three core divisions — Tools
                (Brevetti Montolit, BIHUI), Construction Chemicals (MAPEI,
                Laticrete, Savito, Weber), and PPE (Safety Shoes). Ready stock at
                Al Quoz WH-4 for same-day site dispatch.
              </motion.p>

              {/* 3. Dual Refined Buttons */}
              <motion.div
                {...staggerUp(0.22)}
                className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <a
                  href="#catalog"
                  className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#F28C28] px-6 py-3.5 text-sm font-medium text-[#0C0C0D] transition-colors duration-200 hover:bg-[#D97716] active:scale-[0.98] sm:w-auto"
                >
                  Explore Catalog →
                </a>

                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex w-full items-center justify-center rounded-[8px] border border-[#CFCBC2] bg-transparent px-6 py-3.5 text-sm font-medium text-[#0C0C0D] transition-colors duration-200 hover:border-[#0C0C0D] active:scale-[0.98] cursor-pointer sm:w-auto"
                >
                  Request Trade Quote
                </button>
              </motion.div>
            </div>

            {/* 4. Bottom Hairline Metadata Row */}
            <motion.div
              {...staggerUp(0.3)}
              className="mt-8 flex flex-col gap-1.5 border-t border-[#E3E1DC] pt-4 font-mono text-[10.5px] uppercase tracking-wider text-[#5C5C60] tabular-nums sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 sm:text-[11px]"
            >
              <span>AL QUOZ WH-4 TRADE COUNTER</span>
              <span className="hidden text-[#CFCBC2] sm:inline" aria-hidden="true">
                |
              </span>
              <span>TOOLS · CHEMICALS · PPE</span>
              <span className="hidden text-[#CFCBC2] sm:inline" aria-hidden="true">
                |
              </span>
              <span>TECHNICAL SALES DESK: +971 4 2977713</span>
            </motion.div>
          </div>

          {/* Right Architectural Showcase Frame Column (5 cols) */}
          <div className="flex min-w-0 items-center justify-center border-t border-[#E3E1DC] py-8 lg:col-span-5 lg:border-t-0 lg:py-10 lg:pl-10">
            <div className="w-full overflow-hidden rounded-[12px] border border-[#262629] bg-[#141416] shadow-[0_20px_50px_rgba(12,12,13,0.12)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141416]">
                <motion.div
                  initial={prefersReduced ? false : { scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: ARCHITECTURAL_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/hero-showroom-cutter.jpg"
                    alt="Precision bridge tile cutter, honed stone slabs, construction chemical mortar bags, and leather safety footwear in Montolite Dubai architectural showcase"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#262629] bg-[#0C0C0D] px-4 py-3">
                <p className="min-w-0 font-mono text-[9.5px] uppercase tracking-wider text-[#A1A1A6] sm:truncate sm:text-[10px]">
                  TOOLS DIVISION · CHEMICALS · PPE // AL QUOZ WH-4, DUBAI
                </p>
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#F28C28]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attached Horizontal Division & Brand Strip */}
      <div className="border-b border-[#E3E1DC] bg-[#F7F7F5] py-3.5 sm:py-4">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6 text-center font-mono text-[10.5px] uppercase tracking-wider text-[#5C5C60] sm:text-[11px] lg:px-10">
          {HERO_DIVISIONS.map((group, groupIdx) => (
            <React.Fragment key={group.divisionLabel}>
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <span className="font-medium text-[#0C0C0D]">
                  {group.divisionLabel}:
                </span>
                {group.brands.map((brand, bIdx) => {
                  const active = selectedBrand === brand.id;
                  return (
                    <React.Fragment key={brand.id}>
                      <button
                        type="button"
                        onClick={() => handleBrandStripClick(brand.id)}
                        className={`cursor-pointer rounded-[4px] px-1 py-0.5 transition-colors hover:text-[#0C0C0D] hover:underline decoration-[#F28C28] underline-offset-4 ${
                          active
                            ? "font-medium text-[#0C0C0D] underline"
                            : ""
                        }`}
                      >
                        {brand.label}
                      </button>
                      {bIdx < group.brands.length - 1 && (
                        <span className="text-[#CFCBC2]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              {groupIdx < HERO_DIVISIONS.length - 1 && (
                <span
                  className="hidden text-[#CFCBC2] md:inline"
                  aria-hidden="true"
                >
                  |
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
