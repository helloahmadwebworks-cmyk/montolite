"use client";

import React from "react";
import Image from "next/image";
import {
  PRIMARY_BRANDS,
  type BrandId,
  type PartnerBrand,
} from "@/data/brands";
import { BrandLogoMark } from "./BrandLogoMark";

interface BrandTrustBarProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brandId: BrandId | null) => void;
}

function LogoSlideItem({
  brand,
  isActive,
  onClick,
}: {
  brand: PartnerBrand;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Filter catalog by ${brand.name}`}
      aria-pressed={isActive}
      className={`group flex h-16 w-[168px] shrink-0 items-center justify-center rounded-[6px] px-5 transition-opacity duration-200 cursor-pointer sm:h-20 sm:w-[196px] ${
        isActive ? "bg-[#F7F7F5] opacity-100" : "opacity-85 hover:opacity-100"
      }`}
    >
      <div className="relative flex h-11 w-full items-center justify-center sm:h-12">
        {brand.logoImage ? (
          <Image
            src={brand.logoImage}
            alt={brand.name}
            fill
            sizes="180px"
            className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <BrandLogoMark
            brandId={brand.id}
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-10"
          />
        )}
      </div>
    </button>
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

  // Duplicate list once for seamless infinite horizontal sliding loop
  const trackBrands = [...PRIMARY_BRANDS, ...PRIMARY_BRANDS];

  return (
    <section
      id="brands"
      aria-label="Authorized Partner Brands"
      className="w-full overflow-x-hidden border-b border-[#E5E5E0] bg-white"
    >
      <div className="flex w-full items-center justify-between gap-4 px-6 pt-8 pb-3 md:px-12 lg:px-16">
        <p className="text-xs font-medium text-[#5C5C60]">
          Authorized Brands
        </p>
        {selectedBrand && (
          <button
            type="button"
            onClick={() => onSelectBrand(null)}
            className="text-xs font-medium text-[#0C0C0D] underline underline-offset-4 hover:text-[#D97716] cursor-pointer"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* Seamless Infinite Sliding Logo Marquee */}
      <div className="marquee-wrap relative w-full overflow-hidden pb-8">
        {/* Soft white edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24"
        />

        <div className="animate-brand-marquee flex w-max items-center gap-4 px-4 sm:gap-8">
          {trackBrands.map((brand, idx) => (
            <LogoSlideItem
              key={`${brand.id}-${idx}`}
              brand={brand}
              isActive={selectedBrand === brand.id}
              onClick={() => handleBrandClick(brand.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
