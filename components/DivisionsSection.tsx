"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";

interface DivisionsSectionProps {
  onSelectDivision: (category: ProductCategory) => void;
}

const MAJOR_DIVISIONS: Array<{
  title: string;
  subtitle: string;
  brandsLine: string;
  image: string;
  imageAlt: string;
  category: Exclude<ProductCategory, "All">;
}> = [
  {
    title: "Tools",
    subtitle: "Tile cutters, power tools & accessories",
    brandsLine: "Brevetti Montolit · BIHUI",
    image: "/images/divisions/tools.webp",
    imageAlt: "Manual rail tile cutter representing Montolite Tools",
    category: "Tools",
  },
  {
    title: "Chemicals",
    subtitle: "Adhesives, grouts & waterproofing",
    brandsLine: "Mapei · Saveto · Laticrete · Weber · Kerakoll",
    image: "/images/divisions/chemicals.webp",
    imageAlt: "Notched trowel over porcelain tile adhesive mortar",
    category: "Construction Chemicals",
  },
  {
    title: "PPE",
    subtitle: "Safety footwear, gloves & eyewear",
    brandsLine: "Friction Safety",
    image: "/images/divisions/ppe.webp",
    imageAlt: "Safety boot with orange sole accents",
    category: "PPE",
  },
];

export function DivisionsSection({ onSelectDivision }: DivisionsSectionProps) {
  const handleSelect = (category: Exclude<ProductCategory, "All">) => {
    onSelectDivision(category);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="divisions"
      aria-label="Product Divisions"
      className="w-full overflow-x-hidden border-b border-[#E5E5E0] bg-[#F7F7F5]"
    >
      <div className="w-full px-6 py-14 md:px-12 lg:px-16 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-2xl font-bold text-[#0C0C0D] sm:text-3xl">
            Product Divisions
          </h2>
          <p className="text-sm text-[#5C5C60]">
            Ready stock in Al Quoz Industrial Area 4, Dubai.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {MAJOR_DIVISIONS.map((div) => (
            <button
              key={div.category}
              type="button"
              onClick={() => handleSelect(div.category)}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[6px] border border-[#E5E5E0] bg-white text-left transition-colors duration-200 hover:border-[#0C0C0D] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEEEA]">
                <Image
                  src={div.image}
                  alt={div.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0C0C0D]">
                      {div.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C5C60]">
                      {div.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F7F7F5] text-[#0C0C0D] transition-colors group-hover:bg-[#F28C28]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-auto pt-4 text-xs text-[#5C5C60]">
                  {div.brandsLine}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
