"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  PRIMARY_BRANDS,
  type BrandId,
  type PartnerBrand,
} from "@/data/brands";
import { BrandLogoMark } from "./BrandLogoMark";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface BrandTrustBarProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brandId: BrandId | null) => void;
}

function BrandCard({
  brand,
  isActive,
  idx,
  onClick,
}: {
  brand: PartnerBrand;
  isActive: boolean;
  idx: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay: idx * 0.04,
        ease: ARCHITECTURAL_EASE,
      }}
      onClick={onClick}
      aria-pressed={isActive}
      className={`group relative flex min-w-0 flex-col justify-between rounded-[10px] border p-3.5 text-left transition-[box-shadow,border-color,background-color] duration-300 active:scale-[0.98] cursor-pointer ${
        isActive
          ? "border-[#0C0C0D] bg-[#F7F7F5] shadow-[0_12px_32px_rgba(12,12,13,0.06)]"
          : "border-[#E3E1DC] bg-white hover:border-[#0C0C0D]/25 hover:shadow-[0_12px_32px_rgba(12,12,13,0.06)]"
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
          {brand.division === "chemicals" ? "CHEMICALS" : brand.divisionLabel}
        </span>
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            isActive ? "bg-[#F28C28]" : "bg-[#E3E1DC] group-hover:bg-[#F28C28]"
          }`}
          aria-hidden="true"
        />
      </div>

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
          <BrandLogoMark
            brandId={brand.id}
            className="h-9 w-auto transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="mt-3 flex flex-col gap-0.5 border-t border-[#E3E1DC] pt-2.5">
        <span className="truncate text-xs font-semibold text-[#0C0C0D]">
          {brand.shortName}
        </span>
        <span className="truncate font-mono text-[10px] text-[#5C5C60]">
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
      aria-label="Core Business Divisions and Authorized Partner Brands"
      className="w-full overflow-x-hidden border-b border-[#E3E1DC] bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
        className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-10"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[#0C0C0D]">
              Core Divisions &amp; Authorized Brands (07)
            </h2>
            <span className="text-xs text-[#5C5C60]">
              Tools (Montolit, BIHUI) · Chemicals (MAPEI, Laticrete, Savito, Weber) · PPE (Safety Shoes)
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

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-7">
          {PRIMARY_BRANDS.map((brand, idx) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              isActive={selectedBrand === brand.id}
              idx={idx}
              onClick={() => handleBrandClick(brand.id)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
