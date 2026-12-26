"use client";

import React, { useState } from "react";
import type { BrandId } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BrandTrustBar } from "@/components/BrandTrustBar";
import { ProductCatalog } from "@/components/ProductCatalog";
import { PedestalCalculator } from "@/components/PedestalCalculator";
import { ProductComparison } from "@/components/ProductComparison";
import { AboutMontolite } from "@/components/AboutMontolite";
import { WarehouseContact } from "@/components/WarehouseContact";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandId | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const handleSelectBrand = (brandId: BrandId | null) => {
    setSelectedBrand(brandId);
    if (brandId) {
      setActiveCategory("All");
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
        />
        <BrandTrustBar
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
        />
        <ProductCatalog
          selectedBrand={selectedBrand}
          onSelectBrand={handleSelectBrand}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <PedestalCalculator />
        <ProductComparison />
        <AboutMontolite />
        <WarehouseContact />
      </main>
      <Footer />
      <QuoteDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
