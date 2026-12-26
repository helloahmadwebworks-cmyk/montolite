"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PARTNER_BRANDS, type BrandId } from "@/data/brands";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface HeroProps {
  selectedBrand?: BrandId | null;
  onSelectBrand?: (brandId: BrandId | null) => void;
}

export function Hero({ selectedBrand, onSelectBrand }: HeroProps) {
  const prefersReduced = useReducedMotion();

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
    <section className="w-full overflow-x-clip bg-[#F7F7F5]">
      {/* Architectural 2-Column Split Bounded on 1280px Grid */}
      <div className="border-b border-[#E3E1DC]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content Column (7 cols) */}
          <div className="flex flex-col justify-between py-7 sm:py-12 lg:col-span-7 lg:border-r lg:border-[#E3E1DC] lg:py-14 lg:pr-12">
            <div>
              {/* 1. Top Status Strip */}
              <motion.div {...staggerUp(0.05)}>
                <div className="inline-flex flex-wrap items-center gap-2 rounded-[6px] border border-[#E3E1DC] bg-[#EFECE6] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#0C0C0D] tabular-nums sm:px-3 sm:text-[11px]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
                    aria-hidden="true"
                  />
                  <span>
                    AL QUOZ 4, DUBAI // WAREHOUSE: READY STOCK // +971 4 2977713
                  </span>
                </div>
              </motion.div>

              {/* 2. Main Headline */}
              <motion.h1
                {...staggerUp(0.14)}
                className="font-heading mt-5 max-w-[18ch] text-balance text-[32px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0C0C0D] sm:mt-7 sm:text-5xl lg:text-[52px]"
              >
                Precision Tools, Pedestals &amp; Building Materials.
              </motion.h1>

              {/* 3. Body Copy */}
              <motion.p
                {...staggerUp(0.22)}
                className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-[#5C5C60] sm:mt-6 sm:text-[15px]"
              >
                Direct trade distribution from six authorized European
                manufacturers — Brevetti Montolit, Impertek, BIHUI, Mapei,
                Saint-Gobain Weber, and Friction Safety. Same-day site dispatch
                across the Emirates from Al Quoz WH-4.
              </motion.p>

              {/* 4. Dual Refined Buttons */}
              <motion.div
                {...staggerUp(0.3)}
                className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <a
                  href="#catalog"
                  className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#F28C28] px-6 py-3.5 text-sm font-medium text-[#0C0C0D] transition-colors duration-200 hover:bg-[#D97716] active:scale-[0.98] sm:w-auto"
                >
                  Explore Catalog →
                </a>

                <a
                  href="#calculator"
                  className="inline-flex w-full items-center justify-center rounded-[8px] border border-[#CFCBC2] bg-transparent px-6 py-3.5 text-sm font-medium text-[#0C0C0D] transition-colors duration-200 hover:border-[#0C0C0D] active:scale-[0.98] sm:w-auto"
                >
                  Pedestal Calculator ↗
                </a>
              </motion.div>
            </div>

            {/* 5. Bottom Hairline Metadata Row */}
            <motion.div
              {...staggerUp(0.38)}
              className="mt-8 flex flex-col gap-1.5 border-t border-[#E3E1DC] pt-4 font-mono text-[10.5px] uppercase tracking-wider text-[#5C5C60] tabular-nums sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 sm:pt-5 sm:text-[11px]"
            >
              <span>AL QUOZ WH-4 TRADE COUNTER</span>
              <span className="hidden text-[#CFCBC2] sm:inline" aria-hidden="true">
                |
              </span>
              <span>EST. DUBAI, UAE</span>
              <span className="hidden text-[#CFCBC2] sm:inline" aria-hidden="true">
                |
              </span>
              <span>TECHNICAL SALES DESK: +971 4 2977713</span>
            </motion.div>
          </div>

          {/* Right Framed Architectural Photo Column (5 cols) */}
          <div className="flex items-center justify-center border-t border-[#E3E1DC] py-7 sm:py-10 lg:col-span-5 lg:border-t-0 lg:py-14 lg:pl-12">
            <div className="w-full rounded-[12px] border border-[#E3E1DC] bg-white p-2.5 shadow-[0_12px_36px_rgba(12,12,13,0.05)] sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#0C0C0D]">
                <motion.div
                  initial={prefersReduced ? false : { scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: ARCHITECTURAL_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/hero-architectural.jpg"
                    alt="Raised porcelain limestone terrace installed on Impertek adjustable pedestals with precision tile cutter overlooking Dubai"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
              <p className="pt-3 font-mono text-[10px] uppercase tracking-wider text-[#5C5C60]">
                IMPERTEK BALANCEPRO &amp; BREVETTI MONTOLIT SYSTEM // DUBAI
                ROOFTOP SITE
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Attached Horizontal Brand Strip */}
      <div className="border-b border-[#E3E1DC] bg-[#F7F7F5] py-4">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-2 px-4 text-center font-mono text-[10.5px] uppercase tracking-wider text-[#5C5C60] sm:gap-x-3 sm:gap-y-1.5 sm:px-6 sm:text-[11px] lg:px-8">
          <span className="w-full font-medium text-[#0C0C0D] sm:w-auto">
            AUTHORIZED UAE DISTRIBUTOR:
          </span>
          {PARTNER_BRANDS.map((brand, idx) => {
            const active = selectedBrand === brand.id;
            return (
              <React.Fragment key={brand.id}>
                <button
                  type="button"
                  onClick={() => handleBrandStripClick(brand.id)}
                  className={`cursor-pointer rounded-[6px] border border-[#E3E1DC] bg-white px-2.5 py-1.5 transition-colors active:scale-[0.97] hover:text-[#0C0C0D] hover:underline decoration-[#F28C28] underline-offset-4 sm:rounded-[4px] sm:border-0 sm:bg-transparent sm:px-1 sm:py-0.5 ${
                    active ? "border-[#F28C28] font-medium text-[#0C0C0D] underline" : ""
                  }`}
                >
                  {brand.name}
                </button>
                {idx < PARTNER_BRANDS.length - 1 && (
                  <span className="hidden text-[#CFCBC2] sm:inline" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
