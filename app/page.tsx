"use client";

import React, { useState } from "react";
import type { BrandId } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { DivisionsSection } from "@/components/DivisionsSection";
import { BrandTrustBar } from "@/components/BrandTrustBar";
import {
  ProductCatalog,
  type TdsRequestPayload,
} from "@/components/ProductCatalog";
import { ProductComparison } from "@/components/ProductComparison";
import { BOQEnquiry } from "@/components/BOQEnquiry";
import { AboutMontolite } from "@/components/AboutMontolite";
import { WarehouseContact } from "@/components/WarehouseContact";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandId | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [heroTheme, setHeroTheme] = useState<"dark" | "light">("dark");
  const [pendingTdsRequest, setPendingTdsRequest] = useState<
    (TdsRequestPayload & { nonce: number }) | null
  >(null);

  const handleSelectBrand = (brandId: BrandId | null) => {
    setSelectedBrand(brandId);
    if (brandId) {
      setActiveCategory("All");
    }
  };

  const handleSelectDivision = (category: ProductCategory) => {
    setSelectedBrand(null);
    setActiveCategory(category);
  };

  const handleRequestTds = (payload: TdsRequestPayload) => {
    setPendingTdsRequest({ ...payload, nonce: Date.now() });
    const el = document.getElementById("boq-enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header onSelectDivision={handleSelectDivision} heroTheme={heroTheme} />
      <main className="w-full flex-1">
        <Hero onRequestTds={handleRequestTds} onThemeChange={setHeroTheme} />
        <DivisionsSection onSelectDivision={handleSelectDivision} />
        <BrandTrustBar
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
        />
        <ProductCatalog
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onRequestTds={handleRequestTds}
        />
        <ProductComparison />
        <BOQEnquiry pendingTdsRequest={pendingTdsRequest} />
        <AboutMontolite />
        <WarehouseContact />
      </main>
      <Footer />
      <QuoteDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
