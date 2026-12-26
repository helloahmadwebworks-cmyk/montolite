"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";

export function FloatingWhatsApp() {
  const { isDrawerOpen } = useQuote();

  if (isDrawerOpen) return null;

  const quickWhatsAppUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Dear Montolite Sales Team (Al Quoz WH-4), I would like to inquire regarding product stock and pricing."
  )}`;

  return (
    <a
      href={quickWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Sales Desk (+971 4 2977713)"
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2.5 rounded-[6px] border border-[#262629] bg-[#0C0C0D] px-3.5 py-2.5 font-mono text-xs font-medium text-white shadow-[0_10px_28px_rgba(12,12,13,0.2)] transition-colors duration-200 hover:border-[#F28C28] active:scale-[0.97]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#F28C28] text-[#0C0C0D]">
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WHATSAPP SALES DESK</span>
    </a>
  );
}
