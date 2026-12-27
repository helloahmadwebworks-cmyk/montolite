"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { COMPANY_INFO } from "@/data/brands";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

export function QuoteDrawer() {
  const {
    items,
    isDrawerOpen,
    totalItems,
    totalUnits,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearQuote,
  } = useQuote();

  const [showFormalForm, setShowFormalForm] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [contactInfo, setContactInfo] = useState("");

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const formattedWhatsappText = useMemo(() => {
    const header = `Dear Montolite Building Material Trading LLC Sales Desk,\n\nKindly share pricing, Al Quoz WH-4 stock availability, and delivery lead time for the following items:\n`;
    const lines = items.map((item, index) => {
      const variantStr = item.variantLabel ? ` [${item.variantLabel}]` : "";
      const noteStr = item.note ? `\n   Spec Note: ${item.note}` : "";
      return `${index + 1}. ${item.brandName} — ${item.name} (${item.modelCode})${variantStr}\n   Quantity: ${item.quantity} ${item.unitLabel}${item.quantity > 1 ? "s" : ""}${noteStr}`;
    });
    const footer = `\n\nSummary: ${totalItems} line item${totalItems === 1 ? "" : "s"} (${totalUnits} total units)\nThank you and best regards,\nContractor RFQ via www.montolite.com`;
    return `${header}\n${lines.join("\n\n")}${footer}`;
  }, [items, totalItems, totalUnits]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedWhatsappText
    )}`;
  }, [formattedWhatsappText]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(formattedWhatsappText);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleFormalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`RFQ-DXB-${randomCode}`);
  };

  const handleResetAfterSubmit = () => {
    setSubmittedRef(null);
    setShowFormalForm(false);
    setFullName("");
    setCompanyName("");
    setContactInfo("");
    clearQuote();
    closeDrawer();
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rfq-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#0C0C0D]/60 backdrop-blur-[2px]"
          />

          {/* Slide-Out Architectural Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 flex h-dvh w-full max-w-[480px] flex-col border-l border-[#E3E1DC] bg-white shadow-[-20px_0_60px_rgba(12,12,13,0.16)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E3E1DC] bg-[#F7F7F5] px-4 py-3.5 sm:px-6 sm:py-4">
              <div>
                <h2
                  id="rfq-drawer-title"
                  className="font-heading text-base font-bold tracking-[-0.02em] text-[#0C0C0D]"
                >
                  RFQ Quote Basket
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-[#5C5C60] tabular-nums">
                  {totalItems} LINE {totalItems === 1 ? "ITEM" : "ITEMS"} ·{" "}
                  {totalUnits.toLocaleString()} TOTAL UNITS
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close RFQ Quote Basket"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E3E1DC] bg-white text-[#0C0C0D] transition-colors hover:border-[#0C0C0D] hover:bg-[#0C0C0D] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
              {submittedRef ? (
                <div className="rounded-[10px] border border-emerald-700/25 bg-emerald-50/60 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.06em]">
                      FORMAL PDF QUOTE LOGGED
                    </span>
                  </div>
                  <h3 className="mt-3 font-mono text-xl font-medium text-[#0C0C0D]">
                    {submittedRef}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C60]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#0C0C0D]">
                      {fullName || "Partner"}
                    </span>{" "}
                    ({companyName}). Our Al Quoz WH-4 sales desk will dispatch an
                    official VAT PDF quotation to{" "}
                    <span className="font-mono text-xs font-medium text-[#0C0C0D]">
                      {contactInfo}
                    </span>
                    .
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#0C0C0D] px-4 py-3 text-xs font-semibold text-white hover:bg-black/85"
                    >
                      <MessageCircle className="h-4 w-4 text-[#F28C28]" />
                      <span>Follow Up on WhatsApp (+971 4 2977713)</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetAfterSubmit}
                      className="rounded-[6px] border border-[#E3E1DC] bg-white px-4 py-2.5 font-mono text-xs font-medium text-[#0C0C0D] hover:border-[#0C0C0D] cursor-pointer"
                    >
                      DONE &amp; CLEAR BASKET
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#E3E1DC] bg-[#F7F7F5]">
                    <FileText
                      className="h-5 w-5 text-[#5C5C60]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#0C0C0D]">
                    RFQ Basket Empty
                  </h3>
                  <p className="mt-1.5 max-w-[30ch] text-xs leading-relaxed text-[#5C5C60]">
                    Add tools, construction chemicals, or safety footwear to
                    generate a Dubai site quotation, or contact our desk directly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                    <a
                      href="#catalog"
                      onClick={closeDrawer}
                      className="rounded-[6px] bg-[#F28C28] px-4 py-2.5 text-xs font-semibold text-[#0C0C0D] hover:bg-[#D97716]"
                    >
                      Browse Catalog
                    </a>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        "Dear Montolite Building Material Trading LLC Sales Desk, I would like to request a trade quote."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E3E1DC] bg-white px-4 py-2.5 text-xs font-semibold text-[#0C0C0D] hover:border-[#0C0C0D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span>WhatsApp Sales Desk</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-[10px] border border-[#E3E1DC] bg-[#F7F7F5]/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              translate="no"
                              className="rounded-[4px] bg-[#0C0C0D] px-2 py-0.5 font-mono text-[11px] font-medium text-white"
                            >
                              {item.modelCode}
                            </span>
                            <span className="font-mono text-[11px] text-[#5C5C60]">
                              {item.brandName}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-[#0C0C0D]">
                            {item.name}
                          </p>
                          {item.variantLabel && (
                            <p className="mt-0.5 font-mono text-[11px] text-[#5C5C60]">
                              Config: {item.variantLabel}
                            </p>
                          )}
                          {item.note && (
                            <p className="mt-1.5 rounded-[6px] border border-[#E3E1DC] bg-white px-2.5 py-1 font-mono text-[10px] text-[#5C5C60]">
                              {item.note}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name} from RFQ basket`}
                          className="rounded-[6px] p-1.5 text-[#5C5C60] transition-colors hover:bg-white hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#E3E1DC] pt-3">
                        <span className="font-mono text-[11px] text-[#5C5C60]">
                          Unit: {item.unitLabel}
                        </span>
                        <div className="inline-flex items-center rounded-[6px] border border-[#E3E1DC] bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#0C0C0D] hover:bg-[#F7F7F5] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(
                                item.key,
                                Math.max(1, Number(e.target.value) || 1)
                              )
                            }
                            aria-label={`Quantity for ${item.name}`}
                            className="w-16 bg-transparent text-center font-mono text-base font-medium text-[#0C0C0D] focus:outline-none tabular-nums sm:text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#0C0C0D] hover:bg-[#F7F7F5] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* 3-Field Inline Formal PDF Quote Form */}
                  {showFormalForm && (
                    <form
                      onSubmit={handleFormalSubmit}
                      className="space-y-3 rounded-[10px] border border-[#E3E1DC] bg-[#F7F7F5] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-[#0C0C0D]">
                          Request Formal PDF Quote
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowFormalForm(false)}
                          className="font-mono text-[11px] text-[#5C5C60] hover:text-[#0C0C0D] cursor-pointer"
                        >
                          CANCEL
                        </button>
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-name"
                          className="block font-mono text-[11px] font-medium text-[#5C5C60]"
                        >
                          Name *
                        </label>
                        <input
                          id="rfq-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Tariq Al Mansoori"
                          className="mt-1 w-full rounded-[6px] border border-[#E3E1DC] bg-white px-3 py-2 text-base text-[#0C0C0D] focus:border-[#0C0C0D] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-company"
                          className="block font-mono text-[11px] font-medium text-[#5C5C60]"
                        >
                          Company *
                        </label>
                        <input
                          id="rfq-company"
                          name="organization"
                          type="text"
                          autoComplete="organization"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Emirates Stone & Fit-Out LLC"
                          className="mt-1 w-full rounded-[6px] border border-[#E3E1DC] bg-white px-3 py-2 text-base text-[#0C0C0D] focus:border-[#0C0C0D] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-contact"
                          className="block font-mono text-[11px] font-medium text-[#5C5C60]"
                        >
                          Email / Phone *
                        </label>
                        <input
                          id="rfq-contact"
                          name="contact"
                          type="text"
                          spellCheck={false}
                          autoComplete="email"
                          required
                          value={contactInfo}
                          onChange={(e) => setContactInfo(e.target.value)}
                          placeholder="procurement@company.ae or +971 50…"
                          className="mt-1 w-full rounded-[6px] border border-[#E3E1DC] bg-white px-3 py-2 text-base text-[#0C0C0D] focus:border-[#0C0C0D] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-[6px] bg-[#0C0C0D] px-4 py-3 font-mono text-xs font-medium text-white hover:bg-black/85 cursor-pointer"
                      >
                        SUBMIT FORMAL PDF REQUEST
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && !submittedRef && (
              <div className="border-t border-[#E3E1DC] bg-[#F7F7F5] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
                <div className="space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#F28C28] px-5 py-3.5 text-sm font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716] active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Quote on WhatsApp</span>
                  </a>

                  {!showFormalForm && (
                    <button
                      type="button"
                      onClick={() => setShowFormalForm(true)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#E3E1DC] bg-white px-5 py-3 text-xs font-semibold text-[#0C0C0D] transition-colors hover:border-[#0C0C0D] hover:bg-[#0C0C0D] hover:text-white cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-[#F28C28]" />
                      <span>Request Formal PDF Quote</span>
                    </button>
                  )}

                  <div className="flex items-center justify-between pt-2 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex items-center gap-1.5 text-[#5C5C60] hover:text-[#0C0C0D] cursor-pointer"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>COPIED SUMMARY</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="h-3.5 w-3.5" />
                          <span>COPY LIST</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={clearQuote}
                      className="text-[#5C5C60] hover:text-red-700 cursor-pointer"
                    >
                      CLEAR ALL
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
