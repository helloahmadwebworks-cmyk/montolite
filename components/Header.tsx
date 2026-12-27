"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MontoliteLogo } from "./MontoliteLogo";
import { useQuote } from "@/context/QuoteContext";
import { COMPANY_INFO } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

interface HeaderProps {
  onSelectDivision?: (category: ProductCategory) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  division?: ProductCategory;
}> = [
  { label: "Tools", href: "#catalog", division: "Tools Division" },
  { label: "Chemicals", href: "#catalog", division: "Construction Chemicals" },
  { label: "PPE", href: "#catalog", division: "PPE / Safety Shoes" },
  { label: "Compare", href: "#compare" },
  { label: "Contact", href: "#contact" },
];

export function Header({ onSelectDivision }: HeaderProps) {
  const { totalItems, totalUnits, openDrawer } = useQuote();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      className="sticky top-0 z-40 w-full border-b border-[#E3E1DC] bg-[#F7F7F5]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-3 px-6 sm:h-[76px] sm:gap-4 lg:px-10">
        {/* Left: Official Stenciled MONTOLITE Wordmark */}
        <a
          href="#"
          className="min-w-0 shrink rounded-[6px] focus-visible:outline-2"
          aria-label="Montolite Building Material Trading LLC Home"
        >
          <MontoliteLogo />
        </a>

        {/* Center-Right: Core Division & Utility Navigation */}
        <nav
          className="hidden items-center gap-3 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((link, idx) => (
            <React.Fragment key={link.label}>
              <a
                href={link.href}
                onClick={() => handleNavClick(link.division)}
                className="rounded-[6px] px-1.5 py-1 text-[13px] font-medium text-[#0C0C0D]/80 transition-colors duration-200 hover:text-[#0C0C0D] whitespace-nowrap"
              >
                {link.label}
              </a>
              {idx < NAV_ITEMS.length - 1 && (
                <span
                  className="select-none text-[#CFCBC2]"
                  aria-hidden="true"
                >
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Far Right: Coordinate Micro-Label + Dark RFQ Button + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#5C5C60] xl:inline-block tabular-nums">
            DUBAI {COMPANY_INFO.coordinates}
          </span>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open RFQ Basket (${totalItems} line items)`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-[#F28C28]/40 bg-[#0C0C0D] px-2.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-white transition-colors duration-200 hover:border-[#F28C28] active:scale-[0.97] cursor-pointer whitespace-nowrap sm:gap-2 sm:px-4 sm:py-2.5"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#F28C28]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">RFQ BASKET</span>
            <span className="sm:hidden">RFQ</span>
            <span className="tabular-nums">[{totalItems}]</span>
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E3E1DC] bg-white text-[#0C0C0D] transition-colors active:scale-[0.97] hover:border-[#0C0C0D] sm:h-10 sm:w-10 lg:hidden cursor-pointer"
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
            className="overflow-hidden border-t border-[#E3E1DC] bg-[#F7F7F5] lg:hidden"
          >
            <div className="mx-auto w-full max-w-[1440px] divide-y divide-[#E3E1DC] px-6 py-2 pb-4">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.division)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[#0C0C0D] active:text-[#D97716] hover:text-[#D97716]"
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
