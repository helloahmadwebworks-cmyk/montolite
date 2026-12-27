"use client";

import React, { useState } from "react";
import type { BrandId } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BrandTrustBar } from "@/components/BrandTrustBar";
import { ProductCatalog } from "@/components/ProductCatalog";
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

  const handleSelectDivision = (category: ProductCategory) => {
    setSelectedBrand(null);
    setActiveCategory(category);
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header onSelectDivision={handleSelectDivision} />
      <main className="w-full flex-1">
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
