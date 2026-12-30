"use client";

import React from "react";
import { Check, Plus } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { ProductVisual } from "./ProductVisual";

interface ProductCardProps {
  product: ProductItem;
  index: number;
  selectedVariantCode?: string;
  justAdded: boolean;
  onVariantChange: (productId: string, code: string) => void;
  onOpenQuickView: (product: ProductItem) => void;
  onRequestTds: (product: ProductItem) => void;
  onAddToQuote: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  selectedVariantCode,
  justAdded,
  onVariantChange,
  onOpenQuickView,
  onRequestTds,
  onAddToQuote,
}: ProductCardProps) {
  const activeCode = selectedVariantCode ?? product.variants?.[0]?.code;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[6px] border border-[#E5E5E0] bg-white transition-colors duration-200 hover:border-[#0C0C0D]/40">
      <button
        type="button"
        onClick={() => onOpenQuickView(product)}
        className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F7F7F5] text-left cursor-pointer"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual
          src={product.image}
          alt={product.name}
          category={product.category}
          modelCode={product.modelCode}
          fit="contain"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5C5C60]">
            <span className="truncate">{product.brandName}</span>
            <span translate="no" className="shrink-0 tabular-nums">
              {activeCode ?? product.modelCode}
            </span>
          </div>

          <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[#0C0C0D]">
            <button
              type="button"
              onClick={() => onOpenQuickView(product)}
              className="text-left hover:underline underline-offset-4 decoration-[#F28C28] cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5C5C60]">
            {product.summary}
          </p>
        </div>

        <div className="mt-auto space-y-3 pt-4">
          {product.variants && product.variants.length > 1 && (
            <div>
              <label htmlFor={`variant-${product.id}`} className="sr-only">
                Select option for {product.name}
              </label>
              <select
                id={`variant-${product.id}`}
                value={activeCode}
                onChange={(e) => onVariantChange(product.id, e.target.value)}
                className="w-full rounded-[6px] border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 text-[13px] text-[#0C0C0D] focus:border-[#0C0C0D] focus:outline-none cursor-pointer"
              >
                {product.variants.map((v) => (
                  <option key={v.code} value={v.code}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 border-t border-[#E5E5E0] pt-3">
            <button
              type="button"
              onClick={() => onRequestTds(product)}
              className="text-xs font-medium text-[#5C5C60] underline decoration-[#E5E5E0] underline-offset-4 hover:text-[#0C0C0D] cursor-pointer"
            >
              Request TDS
            </button>

            <button
              type="button"
              onClick={() => onAddToQuote(product)}
              className={`inline-flex shrink-0 items-center gap-1 rounded-[6px] px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                justAdded
                  ? "bg-[#0C0C0D] text-white"
                  : "bg-[#F28C28] text-[#0C0C0D] hover:bg-[#D97716]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to quote</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
