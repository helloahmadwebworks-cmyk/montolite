"use client";

import React from "react";
import Image from "next/image";
import { Plus, Search } from "lucide-react";
import type { ProductCategory } from "@/data/products";

interface DivisionsSectionProps {
  onSelectDivision: (category: ProductCategory) => void;
}

const MAJOR_DIVISIONS: Array<{
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  category: Exclude<ProductCategory, "All">;
}> = [
  {
    title: "Tools",
    subtitle: "Tile cutters, power tools & accessories",
    image: "/images/divisions/tools-install.jpg",
    imageAlt:
      "Installer hands in dark knit gloves aligning large-format porcelain tiles",
    category: "Tools",
  },
  {
    title: "Construction Chemicals",
    subtitle: "Adhesives, grouts & waterproofing",
    image: "/images/divisions/chemicals-mortar.jpg",
    imageAlt:
      "Large-format porcelain tile positioned over freshly combed ribbed tile adhesive mortar",
    category: "Construction Chemicals",
  },
  {
    title: "PPE",
    subtitle: "Safety footwear, gloves & eyewear",
    image: "/images/divisions/ppe-engineer.jpg",
    imageAlt:
      "Site engineer wearing a white safety helmet, clear protective glasses, and orange high-visibility vest",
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

  const handleSearchJump = () => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      document.getElementById("catalog-search-input")?.focus();
    }, 450);
  };

  return (
    <section
      id="divisions"
      aria-label="Product Divisions"
      className="w-full overflow-x-hidden border-b border-[#E5E5E0] bg-white"
    >
      <div className="w-full px-6 py-14 md:px-12 lg:px-16 lg:py-20">
        {/* Top Row: Headline + Subheadline Left, Search Field Right */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0C0C0D] sm:text-4xl lg:text-[48px]">
              Premium brands for every build
              <span className="text-[#F28C28]">.</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#363639] sm:text-base lg:text-[17px]">
              Tools, construction chemicals and PPE for contractors and installers across the UAE.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSearchJump}
            className="inline-flex w-full shrink-0 items-center gap-3 rounded-[6px] border border-[#919191]/70 bg-white px-4 py-3 text-left text-sm text-[#595959] transition-colors hover:border-[#0C0C0D] hover:text-[#0C0C0D] cursor-pointer sm:w-[320px] lg:w-[360px]"
          >
            <Search
              className="h-4 w-4 shrink-0 text-[#595959]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>Search by product or code</span>
          </button>
        </div>

        {/* Borderless 3-Column Visual Grid Matching Reference */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3">
          {MAJOR_DIVISIONS.map((div) => (
            <button
              key={div.category}
              type="button"
              onClick={() => handleSelect(div.category)}
              aria-label={`Explore ${div.title}: ${div.subtitle}`}
              className="group flex h-full min-w-0 flex-col bg-transparent text-left cursor-pointer"
            >
              {/* Clean Borderless Rectangular Photo */}
              <div className="relative aspect-[526/416] w-full overflow-hidden bg-[#F3F2EF]">
                <Image
                  src={div.image}
                  alt={div.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Title + Solid Orange Circular Plus Button */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold leading-[1.15] tracking-[-0.025em] text-[#0C0C0D] sm:text-2xl lg:text-[28px]">
                  {div.title}
                </h3>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F28C28] text-[#0C0C0D] transition-colors duration-200 group-hover:bg-[#FFA33C] sm:h-10 sm:w-10">
                  <Plus className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </div>

              {/* Clean 1-Line Subtitle */}
              <p className="mt-1 text-sm text-[#393939] sm:text-[15px]">
                {div.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
