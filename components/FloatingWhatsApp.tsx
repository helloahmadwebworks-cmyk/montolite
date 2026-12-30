"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/brands";
import { useQuote } from "@/context/QuoteContext";

export function FloatingWhatsApp() {
  const { isDrawerOpen } = useQuote();
  const [pastHeroBar, setPastHeroBar] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setPastHeroBar(window.scrollY > 140);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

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
      tabIndex={pastHeroBar ? 0 : -1}
      aria-hidden={!pastHeroBar}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-[#0C0C0D] p-2.5 text-xs font-medium text-white shadow-lg transition-[opacity,transform] duration-200 hover:bg-[#1E1E22] active:scale-[0.97] sm:right-5 sm:bottom-5 sm:px-4 sm:py-2.5 ${
        pastHeroBar
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-3 opacity-0 pointer-events-none"
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F28C28] text-[#0C0C0D]">
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
