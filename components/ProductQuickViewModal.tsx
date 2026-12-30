"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Download, Minus, Plus, X } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { COMPANY_INFO } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";
import { ProductVisual } from "./ProductVisual";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface ProductQuickViewModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestTds?: (product: ProductItem) => void;
}

function QuickViewContent({
  product,
  onClose,
  onRequestTds,
}: {
  product: ProductItem;
  onClose: () => void;
  onRequestTds?: (product: ProductItem) => void;
}) {
  const { addItem, openDrawer } = useQuote();
  const [selectedVariantCode, setSelectedVariantCode] = useState<string>(
    product.variants?.[0]?.code ?? ""
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [downloadedFeedback, setDownloadedFeedback] = useState(false);

  const activeVariant = product.variants?.find(
    (v) => v.code === selectedVariantCode
  );

  const handleAdd = () => {
    addItem({
      productId: product.id,
      modelCode: product.modelCode,
      name: product.name,
      brandName: product.brandName,
      variantCode: activeVariant?.code,
      variantLabel: activeVariant?.label,
      unitLabel: product.unitLabel,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleDownloadSpecSheet = () => {
    const specRows = product.fullSpecs
      .map(
        (row) =>
          `<tr><th style="text-align:left;padding:10px 12px;border-bottom:1px solid #E3E1DC;color:#5C5C60;font-weight:600;width:38%;">${row.label}</th><td style="padding:10px 12px;border-bottom:1px solid #E3E1DC;font-family:monospace;color:#0C0C0D;">${row.value}</td></tr>`
      )
      .join("");

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${product.modelCode} — ${product.name} | Montolite Spec Sheet</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0C0C0D; background: #fff; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.5; }
  .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0C0C0D; padding-bottom: 16px; margin-bottom: 24px; }
  .brand { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #F28C28; }
  h1 { margin: 6px 0 4px; font-size: 24px; }
  .code { font-family: monospace; font-size: 13px; background: #F7F7F5; border: 1px solid #E3E1DC; padding: 4px 10px; border-radius: 6px; display: inline-block; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; border: 1px solid #E3E1DC; }
  .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #E3E1DC; font-size: 12px; color: #5C5C60; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">${product.brandName} · ${product.category}</div>
      <h1>${product.name}</h1>
      <span class="code">${activeVariant?.code ?? product.modelCode}</span>
    </div>
    <div style="text-align:right;font-size:12px;">
      <strong>${COMPANY_INFO.legalName}</strong><br/>
      ${COMPANY_INFO.location}<br/>
      ${COMPANY_INFO.phoneDisplay} · ${COMPANY_INFO.email}
    </div>
  </div>
  <p>${product.description}</p>
  <table>${specRows}</table>
  <div class="footer">
    Technical Specification Summary · Supplied in UAE by ${COMPANY_INFO.legalName} (${COMPANY_INFO.website}). Stock status: ${product.stockStatus}.
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Montolite-${(activeVariant?.code ?? product.modelCode)
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .toLowerCase()}-spec-sheet.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloadedFeedback(true);
    window.setTimeout(() => setDownloadedFeedback(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
      className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[14px] border border-[#E3E1DC] bg-white shadow-[0_24px_64px_rgba(12,12,13,0.18)] sm:max-h-[90dvh] sm:rounded-[10px]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#E3E1DC] bg-[#F7F7F5] px-4 py-3 sm:px-6 sm:py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span
            translate="no"
            className="rounded-[6px] bg-[#0C0C0D] px-2.5 py-1 font-mono text-xs font-medium text-white"
          >
            {activeVariant?.code ?? product.modelCode}
          </span>
          <span className="font-mono text-xs text-[#5C5C60]">
            {product.brandName} · {product.category}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specifications modal"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#E3E1DC] bg-white text-[#0C0C0D] transition-colors hover:bg-[#0C0C0D] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="grid overflow-y-auto overscroll-contain md:grid-cols-12">
        {/* Left Studio Photo & Spec Sheet Action */}
        <div className="border-b border-[#E3E1DC] bg-[#F7F7F5] p-4 sm:p-6 md:col-span-5 md:border-r md:border-b-0">
          <div className="overflow-hidden rounded-[10px] border border-[#E3E1DC] bg-[#F9F8F6]">
            <div className="relative aspect-[4/3] w-full">
              <ProductVisual
                src={product.image}
                alt={product.name}
                category={product.category}
                modelCode={product.modelCode}
                fit="contain"
              />
            </div>
          </div>

          <div className="mt-4 rounded-[6px] border border-[#E3E1DC] bg-white px-3.5 py-2.5 font-mono text-[11px] font-medium text-[#0C0C0D]">
            STATUS: {product.stockStatus}
          </div>

          <div className="mt-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[#5C5C60]">
              Applications
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.applications.map((app) => (
                <span
                  key={app}
                  className="rounded-[6px] border border-[#E3E1DC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0C0C0D]"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadSpecSheet}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#E3E1DC] bg-white px-4 py-3 font-mono text-xs font-medium text-[#0C0C0D] transition-colors hover:border-[#0C0C0D] hover:bg-[#0C0C0D] hover:text-white cursor-pointer"
          >
            {downloadedFeedback ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span>SPEC SHEET DOWNLOADED</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 text-[#F28C28]" />
                <span>Download Spec Sheet</span>
              </>
            )}
          </button>

          {onRequestTds && (
            <button
              type="button"
              onClick={() => onRequestTds(product)}
              className="mt-2.5 inline-flex w-full items-center justify-center rounded-[6px] border border-transparent bg-[#EFECE6] px-4 py-2.5 font-mono text-[11px] font-medium text-[#0C0C0D] transition-colors hover:border-[#0C0C0D]/25 cursor-pointer"
            >
              Request Official TDS / SDS
            </button>
          )}

          <AnimatePresence>
            {downloadedFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                role="status"
                aria-live="polite"
                className="mt-2.5 flex items-center gap-2 rounded-[6px] bg-[#0C0C0D] px-3 py-2 font-mono text-[11px] text-white"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
                <span>
                  Datasheet saved ({activeVariant?.code ?? product.modelCode})
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Details & Spec Ledger */}
        <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 md:col-span-7">
          <h2
            id="quick-view-title"
            className="font-heading text-xl font-bold tracking-[-0.025em] text-[#0C0C0D] sm:text-2xl"
          >
            {product.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C60]">
            {product.description}
          </p>

          {/* Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="mt-5">
              <label className="block font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[#0C0C0D]">
                Configuration / Size
              </label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.variants.map((variant) => {
                  const selected = variant.code === selectedVariantCode;
                  return (
                    <button
                      key={variant.code}
                      type="button"
                      onClick={() => setSelectedVariantCode(variant.code)}
                      className={`rounded-[6px] border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-[#0C0C0D] bg-[#0C0C0D] text-white"
                          : "border-[#E3E1DC] bg-[#F7F7F5] text-[#0C0C0D] hover:border-[#0C0C0D]"
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
              {activeVariant?.detail && (
                <p className="mt-1.5 font-mono text-[11px] text-[#5C5C60]">
                  Spec: {activeVariant.detail}
                </p>
              )}
            </div>
          )}

          {/* Complete Technical Specs Table */}
          <div className="mt-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[#0C0C0D]">
              Technical Specifications
            </h3>
            <div className="mt-2.5 overflow-hidden rounded-[8px] border border-[#E3E1DC]">
              <table className="w-full text-left text-xs">
                <tbody>
                  {product.fullSpecs.map((spec, idx) => (
                    <tr
                      key={spec.label}
                      className={idx % 2 === 0 ? "bg-[#F7F7F5]/65" : "bg-white"}
                    >
                      <th className="w-2/5 border-b border-[#E3E1DC] px-3.5 py-2.5 font-medium text-[#5C5C60]">
                        {spec.label}
                      </th>
                      <td className="border-b border-[#E3E1DC] px-3.5 py-2.5 font-mono font-medium text-[#0C0C0D] tabular-nums">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quantity + Add to RFQ Basket */}
          <div className="mt-6 flex flex-col gap-3 border-t border-[#E3E1DC] pt-5 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-1 py-1 sm:justify-start">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#0C0C0D] hover:bg-white cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value) || 1))
                }
                aria-label="Quantity"
                className="w-16 bg-transparent text-center font-mono text-base font-medium text-[#0C0C0D] focus:outline-none tabular-nums sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#0C0C0D] hover:bg-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-[6px] bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716] active:scale-[0.98] cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to RFQ Basket</span>
                </>
              ) : (
                <span>Add to RFQ Basket</span>
              )}
            </button>

            {addedFeedback && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
                className="rounded-[6px] border border-[#0C0C0D] bg-[#0C0C0D] px-4 py-3 font-mono text-xs font-medium text-white hover:bg-black/85 cursor-pointer"
              >
                OPEN BASKET
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductQuickViewModal({
  product,
  onClose,
  onRequestTds,
}: ProductQuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0C0C0D]/60 backdrop-blur-[2px]"
          />

          <QuickViewContent
            key={product.id}
            product={product}
            onClose={onClose}
            onRequestTds={onRequestTds}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
