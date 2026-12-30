"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MontoliteLogo } from "./MontoliteLogo";
import { useQuote } from "@/context/QuoteContext";
import { COMPANY_INFO } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface HeaderProps {
  onSelectDivision?: (category: ProductCategory) => void;
  heroTheme?: "dark" | "light";
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  division?: ProductCategory;
}> = [
  { label: "Tools", href: "#catalog", division: "Tools" },
  { label: "Chemicals", href: "#catalog", division: "Construction Chemicals" },
  { label: "PPE", href: "#catalog", division: "PPE" },
  { label: "Compare", href: "#compare" },
  { label: "BOQ", href: "#boq-enquiry" },
  { label: "Contact", href: "#contact" },
];

export function Header({
  onSelectDivision,
  heroTheme = "dark",
}: HeaderProps) {
  const { totalItems, totalUnits, openDrawer } = useQuote();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useDarkText = scrolled || heroTheme === "light" || mobileMenuOpen;

  const handleNavClick = (division?: ProductCategory) => {
    if (division && onSelectDivision) {
      onSelectDivision(division);
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[#E5E5E0] text-[#0C0C0D]"
          : heroTheme === "light" || mobileMenuOpen
            ? "bg-white/80 backdrop-blur-md border-b border-[#0C0C0D]/10 text-[#0C0C0D]"
            : "bg-white/25 backdrop-blur-md border-b border-white/20 text-white"
      }`}
    >
      <div className="flex h-[68px] w-full items-center justify-between gap-4 px-6 sm:h-[76px] md:px-12 lg:px-16">
        {/* Left: Official Stenciled MONTOLITE Wordmark */}
        <a
          href="#"
          className="min-w-0 shrink rounded-[4px] focus-visible:outline-2"
          aria-label="Montolite Building Material Trading LLC Home"
        >
          <MontoliteLogo inverted={!useDarkText} />
        </a>

        {/* Center: Clean Geometric Navigation Links */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => handleNavClick(link.division)}
              className={`rounded-[4px] py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
                useDarkText
                  ? "text-[#0C0C0D]/80 hover:text-[#0C0C0D]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Minimal RFQ Trigger + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open quote basket (${totalItems} items)`}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-[6px] border px-3 py-2 text-[13px] font-medium transition-colors duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap sm:px-4 ${
              useDarkText
                ? "border-[#0C0C0D] bg-[#0C0C0D] text-white hover:bg-black/85"
                : "border-white/40 bg-[#0C0C0D]/75 text-white hover:bg-[#0C0C0D]"
            }`}
          >
            <span className="hidden sm:inline">Quote</span>
            <span className="sm:hidden">Quote</span>
            <span className="tabular-nums text-[#F28C28]">{totalItems}</span>
            {totalUnits > totalItems && (
              <span className="sr-only">({totalUnits} total units)</span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[4px] border transition-colors active:scale-[0.97] sm:h-10 sm:w-10 lg:hidden cursor-pointer ${
              useDarkText
                ? "border-[#0C0C0D]/15 bg-white/80 text-[#0C0C0D] hover:border-[#0C0C0D]"
                : "border-white/35 bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
            className="overflow-hidden border-t border-[#E3E1DC] bg-[#F7F7F5]/95 text-[#0C0C0D] backdrop-blur-xl lg:hidden"
          >
            <div className="w-full divide-y divide-[#E3E1DC] px-6 py-2 pb-4 md:px-12">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.division)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[#0C0C0D] hover:text-[#D97716]"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5 font-mono text-[11px] text-[#5C5C60]">
                <a href={COMPANY_INFO.phoneHref} className="text-[#0C0C0D]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a href={`mailto:${COMPANY_INFO.email}`}>
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
