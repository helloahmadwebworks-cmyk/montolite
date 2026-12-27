"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus, Search, X } from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from "@/data/products";
import { PARTNER_BRANDS, type BrandId } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";
import { ProductVisual } from "./ProductVisual";
import { ProductQuickViewModal } from "./ProductQuickViewModal";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface ProductCatalogProps {
  selectedBrand: BrandId | null;
  onSelectBrand: (brandId: BrandId | null) => void;
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

export function ProductCatalog({
  selectedBrand,
  onSelectBrand,
  activeCategory,
  onSelectCategory,
}: ProductCatalogProps) {
  const { addItem, lastAddedKey } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");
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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== "All" && product.category !== activeCategory) {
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
  }, [searchQuery, activeCategory, selectedBrand]);

  const activeBrandObj = PARTNER_BRANDS.find((b) => b.id === selectedBrand);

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

  return (
    <section id="catalog" className="w-full overflow-x-hidden border-b border-[#E3E1DC] bg-[#F7F7F5]">
      {/* Asymmetric Header Band */}
      <div className="border-b border-[#E3E1DC]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
          className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 py-12 lg:grid-cols-12 lg:items-end lg:px-10 lg:py-16"
        >
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
              Specification Index · Dubai Trade Supply
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0C0C0D] sm:text-5xl">
              Trade Supply Catalog
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#5C5C60] sm:text-base">
              Filter by division or query exact codes including{" "}
              <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                125BPCL
              </span>
              ,{" "}
              <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                LAT-254
              </span>
              ,{" "}
              <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                Savito
              </span>
              ,{" "}
              <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                Art. 035
              </span>
              , and{" "}
              <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                MMB1800
              </span>
              .
            </p>
          </div>

          {/* Tactile Search Input */}
          <div className="min-w-0 lg:col-span-5">
            <label
              htmlFor="catalog-search-input"
              className="block font-mono text-[11px] font-medium text-[#5C5C60]"
            >
              MODEL CODE / MANUFACTURER SEARCH
            </label>
            <div className="relative mt-2 flex items-center rounded-[6px] border border-[#E3E1DC] bg-white transition-colors focus-within:border-[#0C0C0D]">
              <Search
                className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-[#5C5C60]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="catalog-search-input"
                ref={searchInputRef}
                type="search"
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model code, brand, or rating…"
                className="w-full bg-transparent py-3 pr-16 pl-3 font-mono text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/70 focus:outline-none sm:text-xs"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="mr-2 inline-flex items-center gap-1 rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-2 py-1 font-mono text-[11px] text-[#0C0C0D] hover:bg-[#E3E1DC] cursor-pointer"
                >
                  <X className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              ) : (
                <kbd className="pointer-events-none mr-3 hidden rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-2 py-0.5 font-mono text-[11px] text-[#5C5C60] sm:inline-block">
                  /
                </kbd>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Underlined Category Filter Rail */}
      <div className="border-b border-[#E3E1DC] bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-0 px-6 lg:flex-row lg:items-center lg:gap-3 lg:px-10">
          <div
            className="no-scrollbar flex w-full flex-nowrap items-center gap-x-5 overflow-x-auto sm:gap-x-6 lg:w-auto lg:flex-wrap lg:overflow-visible"
            role="tablist"
            aria-label="Filter catalog by product category"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`relative shrink-0 whitespace-nowrap py-3.5 text-xs font-semibold transition-colors cursor-pointer sm:py-4 sm:text-[13px] ${
                    active
                      ? "text-[#0C0C0D]"
                      : "text-[#5C5C60] hover:text-[#0C0C0D]"
                  }`}
                >
                  <span>{category}</span>
                  {active && (
                    <motion.span
                      layoutId="catalog-tab-underline"
                      transition={{
                        duration: 0.3,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-t-full bg-[#F28C28]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Brand Filter + Tabular Count */}
          <div className="flex items-center justify-between gap-4 border-t border-[#E3E1DC] py-3 lg:border-t-0 lg:py-0">
            {activeBrandObj && (
              <button
                type="button"
                onClick={() => onSelectBrand(null)}
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0C0C0D] hover:border-[#0C0C0D] cursor-pointer"
              >
                <span>{activeBrandObj.name}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <span className="font-mono text-[11px] font-medium text-[#5C5C60] tabular-nums">
              {String(filteredProducts.length).padStart(2, "0")} SPECIFICATIONS
            </span>
          </div>
        </div>
      </div>

      {/* European Precision 4-Column Product Grid */}
      <div className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-10 lg:py-12">
          {filteredProducts.length === 0 ? (
            <div className="rounded-[10px] border border-[#E3E1DC] bg-white px-6 py-20 text-center">
              <p className="font-heading text-lg font-bold text-[#0C0C0D]">
                No matching catalog specifications
              </p>
              <p className="mt-2 font-mono text-xs text-[#5C5C60]">
                Try 125BPCL, LAT-254, AG1200, or reset active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onSelectCategory("All");
                  onSelectBrand(null);
                }}
                className="mt-6 rounded-[6px] bg-[#0C0C0D] px-6 py-3 font-mono text-xs font-medium text-white hover:bg-black/85 cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, idx) => {
                const selectedCode =
                  cardVariantSelection[product.id] ??
                  product.variants?.[0]?.code;
                const quoteKey = selectedCode
                  ? `${product.id}::${selectedCode}`
                  : product.id;
                const justAdded = lastAddedKey === quoteKey;

                const primarySpecLine = product.keySpecs
                  .map((s) => `${s.label}: ${s.value}`)
                  .join("  ·  ");

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.6,
                      delay: (idx % 4) * 0.05,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[10px] border border-[#E3E1DC] bg-white transition-[box-shadow,border-color] duration-300 hover:border-[#0C0C0D]/25 hover:shadow-[0_12px_32px_rgba(12,12,13,0.06)]"
                  >
                    {/* Crisp Contained Studio Photo Frame */}
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-[#E3E1DC] bg-[#F9F8F6] text-left cursor-pointer"
                      aria-label={`View specifications for ${product.name}`}
                    >
                      <ProductVisual
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        modelCode={product.modelCode}
                        fit="contain"
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    {/* Clean Specification Body & Aligned Bottom Actions */}
                    <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            translate="no"
                            className="shrink-0 font-mono text-xs font-medium text-[#0C0C0D] tabular-nums"
                          >
                            {selectedCode ?? product.modelCode}
                          </span>
                          <span className="min-w-0 truncate text-[11px] font-medium text-[#5C5C60]">
                            {product.brandName}
                          </span>
                        </div>

                        <h3 className="mt-2 text-sm font-bold leading-snug tracking-[-0.02em] text-[#0C0C0D] sm:text-[15px]">
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(product)}
                            className="text-left hover:underline decoration-[#F28C28] underline-offset-4 cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#5C5C60] tabular-nums">
                          {primarySpecLine}
                        </p>
                      </div>

                      <div className="mt-auto space-y-3 pt-5">
                        {product.variants && product.variants.length > 0 && (
                          <div>
                            <label
                              htmlFor={`variant-${product.id}`}
                              className="sr-only"
                            >
                              Select configuration for {product.name}
                            </label>
                            <select
                              id={`variant-${product.id}`}
                              value={selectedCode}
                              onChange={(e) =>
                                setCardVariantSelection((prev) => ({
                                  ...prev,
                                  [product.id]: e.target.value,
                                }))
                              }
                              className="w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3 py-2 font-mono text-base font-medium text-[#0C0C0D] focus:border-[#0C0C0D] focus:outline-none cursor-pointer sm:text-[11px]"
                            >
                              {product.variants.map((v) => (
                                <option key={v.code} value={v.code}>
                                  {v.label}
                                  {v.detail ? ` — ${v.detail}` : ""}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        <div className="flex items-center justify-between border-t border-[#E3E1DC] pt-4">
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(product)}
                            className="rounded-[6px] font-mono text-[11px] font-medium text-[#5C5C60] underline decoration-[#E3E1DC] underline-offset-4 transition-colors hover:text-[#0C0C0D] hover:decoration-[#0C0C0D] cursor-pointer"
                          >
                            SPEC SHEET
                          </button>

                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            className={`inline-flex items-center gap-1.5 rounded-[6px] px-4 py-2 font-mono text-xs font-medium transition-colors active:scale-[0.97] cursor-pointer ${
                              justAdded
                                ? "bg-[#0C0C0D] text-white"
                                : "bg-[#F28C28] text-[#0C0C0D] hover:bg-[#D97716]"
                            }`}
                          >
                            {justAdded ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5 text-[#F28C28]"
                                  aria-hidden="true"
                                />
                                <span>ADDED</span>
                              </>
                            ) : (
                              <>
                                <Plus
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>QUOTE</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
      </div>

      {/* Product Quick-View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
