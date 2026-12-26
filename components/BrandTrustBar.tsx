"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PARTNER_BRANDS, type BrandId } from "@/data/brands";
import { WeberLogo } from "./WeberLogo";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface BrandTrustBarProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brandId: BrandId | null) => void;
}

export function BrandTrustBar({
  selectedBrand,
  onSelectBrand,
}: BrandTrustBarProps) {
  const handleBrandClick = (brandId: BrandId) => {
    const nextBrand = selectedBrand === brandId ? null : brandId;
    onSelectBrand(nextBrand);

    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="brands"
      aria-label="Authorized Partner Manufacturers"
      className="border-b border-[#E3E1DC] bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
        className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0C0C0D]">
              Manufacturer Index (06)
            </h2>
            <span className="text-xs text-[#5C5C60]">
              Select a partner to filter specifications below
            </span>
          </div>

          {selectedBrand && (
            <button
              type="button"
              onClick={() => onSelectBrand(null)}
              className="rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3 py-1 font-mono text-[11px] font-medium text-[#0C0C0D] transition-colors hover:border-[#0C0C0D] cursor-pointer"
            >
              Reset Brand Filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6">
          {PARTNER_BRANDS.map((brand, idx) => {
            const isActive = selectedBrand === brand.id;
            return (
              <motion.button
                key={brand.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: ARCHITECTURAL_EASE,
                }}
                onClick={() => handleBrandClick(brand.id)}
                aria-pressed={isActive}
                className={`group relative flex flex-col justify-between rounded-[10px] border p-3 text-left transition-[box-shadow,border-color,background-color] duration-300 active:scale-[0.98] cursor-pointer sm:p-3.5 ${
                  isActive
                    ? "border-[#0C0C0D] bg-[#F7F7F5] shadow-[0_12px_32px_rgba(12,12,13,0.06)]"
                    : "border-[#E3E1DC] bg-white hover:border-[#0C0C0D]/25 hover:shadow-[0_12px_32px_rgba(12,12,13,0.06)]"
                }`}
              >
                <div className="relative flex h-12 w-full items-center justify-center overflow-hidden rounded-[6px] border border-[#E3E1DC]/70 bg-white px-2 sm:h-14">
                  {brand.logoImage ? (
                    <Image
                      src={brand.logoImage}
                      alt={brand.name}
                      fill
                      sizes="180px"
                      className="object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <WeberLogo className="h-9 w-auto transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  )}
                </div>

                <div className="mt-3 flex flex-col gap-0.5 border-t border-[#E3E1DC] pt-2.5 sm:mt-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 sm:pt-3">
                  <span className="truncate text-xs font-semibold text-[#0C0C0D]">
                    {brand.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-[#5C5C60]">
                    {brand.origin}
                  </span>
                </div>

                {isActive && (
                  <span
                    className="absolute inset-x-4 bottom-0 h-[2.5px] rounded-t-full bg-[#F28C28]"
                    aria-hidden="true"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
