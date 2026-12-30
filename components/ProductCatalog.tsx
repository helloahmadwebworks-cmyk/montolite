"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from "@/data/products";
import { PARTNER_BRANDS, type BrandId } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";
import { ProductCard } from "./ProductCard";
import { ProductQuickViewModal } from "./ProductQuickViewModal";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

export interface TdsRequestPayload {
  category: Exclude<ProductCategory, "All">;
  productName: string;
  modelCode: string;
}

interface ProductCatalogProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brandId: BrandId | null) => void;
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onRequestTds: (payload: TdsRequestPayload) => void;
}

const CATEGORY_DISPLAY_LABELS: Record<ProductCategory, string> = {
  All: "All",
  Tools: "Tools",
  "Construction Chemicals": "Chemicals",
  PPE: "PPE",
};

const PPE_SUBTAGS = [
  { key: "ALL", label: "All Types" },
  { key: "Safety Footwear", label: "Footwear" },
  { key: "Safety Gloves", label: "Gloves" },
  { key: "Protective Eyewear", label: "Eyewear" },
] as const;

export function ProductCatalog({
  selectedBrand,
  onSelectBrand,
  activeCategory,
  onSelectCategory,
  onRequestTds,
}: ProductCatalogProps) {
  const { addItem, lastAddedKey } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");
  const [activePpeTag, setActivePpeTag] = useState<string>("ALL");
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );
  const [cardVariantSelection, setCardVariantSelection] = useState<
    Record<string, string>
  >({});

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleCategoryChange = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setActivePpeTag("ALL");
    if (cat !== "All" && selectedBrand) {
      const brand = PARTNER_BRANDS.find((b) => b.id === selectedBrand);
      if (brand && !brand.featuredCategories.includes(cat)) {
        onSelectBrand(null);
      }
    }
  };

  // Exact brand subcategory pills: 2 for Tools, 5 for Chemicals, 1 for PPE, 8 for All
  const brandPillsForCategory = useMemo(() => {
    if (activeCategory === "Tools") {
      return PARTNER_BRANDS.filter((b) => b.division === "tools");
    }
    if (activeCategory === "Construction Chemicals") {
      return PARTNER_BRANDS.filter((b) => b.division === "chemicals");
    }
    if (activeCategory === "PPE") {
      return PARTNER_BRANDS.filter((b) => b.division === "ppe");
    }
    return PARTNER_BRANDS;
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== "All" && product.category !== activeCategory) {
        return false;
      }
      if (
        activeCategory === "PPE" &&
        activePpeTag !== "ALL" &&
        product.discipline !== activePpeTag
      ) {
        return false;
      }
      if (selectedBrand && product.brandId !== selectedBrand) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        product.modelCode,
        product.name,
        product.brandName,
        product.category,
        product.discipline,
        product.summary,
        product.description,
        ...product.searchAliases,
        ...(product.variants?.flatMap((v) => [
          v.code,
          v.label,
          v.detail ?? "",
        ]) ?? []),
        ...product.keySpecs.flatMap((s) => [s.label, s.value]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, activeCategory, activePpeTag, selectedBrand]);

  const handleQuickAdd = (product: ProductItem) => {
    const chosenCode =
      cardVariantSelection[product.id] ?? product.variants?.[0]?.code;
    const chosenVariant = product.variants?.find((v) => v.code === chosenCode);

    addItem({
      productId: product.id,
      modelCode: product.modelCode,
      name: product.name,
      brandName: product.brandName,
      variantCode: chosenVariant?.code,
      variantLabel: chosenVariant?.label,
      unitLabel: product.unitLabel,
      quantity: 1,
    });
  };

  const handleTdsJump = (product: ProductItem) => {
    const chosenCode =
      cardVariantSelection[product.id] ?? product.variants?.[0]?.code;
    onRequestTds({
      category: product.category,
      productName: product.name,
      modelCode: chosenCode ?? product.modelCode,
    });
  };

  return (
    <section
      id="catalog"
      className="w-full overflow-x-hidden border-b border-[#E5E5E0] bg-[#F7F7F5]"
    >
      {/* Simple Header & Search */}
      <div className="border-b border-[#E5E5E0] bg-white">
        <div className="flex w-full flex-col justify-between gap-6 px-6 py-10 md:px-12 lg:flex-row lg:items-end lg:px-16 lg:py-12">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0D] sm:text-3xl">
              Product Catalog
            </h2>
            <p className="mt-1.5 text-sm text-[#5C5C60]">
              Search by model code, brand, or product name.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C5C60]"
              aria-hidden="true"
            />
            <input
              id="catalog-search-input"
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 125BPCL, Kerakoll, Saveto…"
              className="w-full rounded-[6px] border border-[#E5E5E0] bg-[#F7F7F5] py-2.5 pr-9 pl-10 text-sm text-[#0C0C0D] placeholder:text-[#5C5C60]/75 focus:border-[#0C0C0D] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#5C5C60] hover:text-[#0C0C0D] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Category Tabs */}
        <div className="flex w-full items-center justify-between gap-4 border-t border-[#E5E5E0] px-6 md:px-12 lg:px-16">
          <div
            className="no-scrollbar flex items-center gap-6 overflow-x-auto sm:gap-8"
            role="tablist"
            aria-label="Filter catalog by division"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative shrink-0 whitespace-nowrap py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-[#0C0C0D]"
                      : "text-[#5C5C60] hover:text-[#0C0C0D]"
                  }`}
                >
                  <span>{CATEGORY_DISPLAY_LABELS[category]}</span>
                  {active && (
                    <motion.span
                      layoutId="catalog-tab-underline"
                      transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F28C28]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden shrink-0 text-xs text-[#5C5C60] tabular-nums sm:inline">
            {filteredProducts.length} items
          </span>
        </div>

        {/* Brand Filter Row */}
        <div className="flex w-full flex-wrap items-center gap-2 border-t border-[#E5E5E0] bg-[#F7F7F5]/60 px-6 py-3 md:px-12 lg:px-16">
          {activeCategory !== "PPE" && (
            <button
              type="button"
              onClick={() => onSelectBrand(null)}
              className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                selectedBrand === null
                  ? "border-[#0C0C0D] bg-[#0C0C0D] text-white"
                  : "border-[#E5E5E0] bg-white text-[#5C5C60] hover:border-[#0C0C0D] hover:text-[#0C0C0D]"
              }`}
            >
              All Brands
            </button>
          )}
          {brandPillsForCategory.map((brand) => {
            const selected =
              selectedBrand === brand.id ||
              (activeCategory === "PPE" && selectedBrand === null);
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => {
                  if (activeCategory === "PPE") {
                    onSelectBrand(brand.id);
                  } else {
                    onSelectBrand(selected ? null : brand.id);
                  }
                }}
                className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? "border-[#0C0C0D] bg-[#0C0C0D] text-white"
                    : "border-[#E5E5E0] bg-white text-[#5C5C60] hover:border-[#0C0C0D] hover:text-[#0C0C0D]"
                }`}
              >
                {brand.name}
              </button>
            );
          })}

          {activeCategory === "PPE" && (
            <>
              <span
                className="mx-1 hidden h-4 w-px bg-[#D5D5CE] sm:inline-block"
                aria-hidden="true"
              />
              {PPE_SUBTAGS.map((tag) => {
                const active = activePpeTag === tag.key;
                return (
                  <button
                    key={tag.key}
                    type="button"
                    onClick={() => setActivePpeTag(tag.key)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-[#F28C28] bg-[#F28C28] text-[#0C0C0D]"
                        : "border-[#E5E5E0] bg-white text-[#5C5C60] hover:border-[#0C0C0D] hover:text-[#0C0C0D]"
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Balanced 4-Column Product Grid */}
      <div className="w-full px-6 py-10 md:px-12 lg:px-16 lg:py-12">
        {filteredProducts.length === 0 ? (
          <div className="rounded-[6px] border border-[#E5E5E0] bg-white px-6 py-16 text-center">
            <p className="text-base font-semibold text-[#0C0C0D]">
              No matching products found
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActivePpeTag("ALL");
                onSelectCategory("All");
                onSelectBrand(null);
              }}
              className="mt-4 rounded-[6px] bg-[#0C0C0D] px-5 py-2.5 text-xs font-medium text-white hover:bg-black/85 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const selectedCode =
                cardVariantSelection[product.id] ?? product.variants?.[0]?.code;
              const quoteKey = selectedCode
                ? `${product.id}::${selectedCode}`
                : product.id;

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  selectedVariantCode={selectedCode}
                  justAdded={lastAddedKey === quoteKey}
                  onVariantChange={(id, code) =>
                    setCardVariantSelection((prev) => ({
                      ...prev,
                      [id]: code,
                    }))
                  }
                  onOpenQuickView={(item) => setQuickViewProduct(item)}
                  onRequestTds={handleTdsJump}
                  onAddToQuote={handleQuickAdd}
                />
              );
            })}
          </div>
        )}
      </div>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onRequestTds={(item) => {
          setQuickViewProduct(null);
          handleTdsJump(item);
        }}
      />
    </section>
  );
}
