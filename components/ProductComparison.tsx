"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

type SeriesKey = "f1-brooklyn" | "masterpiuma";

interface ComparisonColumn {
  key: string;
  productId: string;
  modelCode: string;
  title: string;
  brandName: string;
  variantCode?: string;
  variantLabel?: string;
  badge: string;
  specs: Record<string, string>;
}

const F1_SPECS_ROWS = [
  { key: "length", label: "Max Straight Cut" },
  { key: "diagonal", label: "Max Diagonal Tile" },
  { key: "footprint", label: "Machine Dimensions" },
  { key: "motor", label: "Motor Power" },
  { key: "blade", label: "Diamond Blade" },
  { key: "mitre", label: "45° Chamfer / Jolly" },
  { key: "finish", label: "Chassis Finish" },
];

const MASTERPIUMA_SPECS_ROWS = [
  { key: "length", label: "Max Straight Cut" },
  { key: "diagonal", label: "Max Diagonal Tile" },
  { key: "thickness", label: "Cutting Thickness" },
  { key: "mechanism", label: "Splitting System" },
  { key: "blade", label: "Scoring Wheel" },
  { key: "materials", label: "Material Compatibility" },
  { key: "origin", label: "Origin" },
];

const F1_COLUMNS: ComparisonColumn[] = [
  {
    key: "F1-101cm",
    productId: "montolit-f1-brooklyn",
    modelCode: "F1-101cm",
    title: "F1 Brooklyn 101",
    brandName: "Brevetti Montolit",
    variantCode: "F1-101cm",
    variantLabel: "F1-101cm (101 cm cut)",
    badge: "Compact Site",
    specs: {
      length: "101 cm",
      diagonal: "71 × 71 cm",
      footprint: "146 × 68 × 124 cm",
      motor: "2.2 kW / 3 hp (230V)",
      blade: "Ø 250 mm Top Diamond",
      mitre: "0° – 45° Tilting Bridge",
      finish: "Galvanized & Painted Steel",
    },
  },
  {
    key: "F1-131cm",
    productId: "montolit-f1-brooklyn",
    modelCode: "F1-131cm",
    title: "F1 Brooklyn 131",
    brandName: "Brevetti Montolit",
    variantCode: "F1-131cm",
    variantLabel: "F1-131cm (131 cm cut)",
    badge: "120cm Standard",
    specs: {
      length: "131 cm",
      diagonal: "92 × 92 cm",
      footprint: "174 × 68 × 124 cm",
      motor: "2.2 kW / 3 hp (230V)",
      blade: "Ø 250 mm Top Diamond",
      mitre: "0° – 45° Tilting Bridge",
      finish: "Galvanized & Painted Steel",
    },
  },
  {
    key: "F1-151cm",
    productId: "montolit-f1-brooklyn",
    modelCode: "F1-151cm",
    title: "F1 Brooklyn 151",
    brandName: "Brevetti Montolit",
    variantCode: "F1-151cm",
    variantLabel: "F1-151cm (151 cm cut)",
    badge: "Large Format",
    specs: {
      length: "151 cm",
      diagonal: "106 × 106 cm",
      footprint: "202 × 68 × 124 cm",
      motor: "2.2 kW / 3 hp (230V)",
      blade: "Ø 250 mm Top Diamond",
      mitre: "0° – 45° Tilting Bridge",
      finish: "Galvanized & Painted Steel",
    },
  },
  {
    key: "F1-181cm",
    productId: "montolit-f1-brooklyn",
    modelCode: "F1-181cm",
    title: "F1 Brooklyn 181",
    brandName: "Brevetti Montolit",
    variantCode: "F1-181cm",
    variantLabel: "F1-181cm (181 cm cut)",
    badge: "Mega Slab",
    specs: {
      length: "181 cm",
      diagonal: "128 × 128 cm",
      footprint: "232 × 68 × 124 cm",
      motor: "2.2 kW / 3 hp (230V)",
      blade: "Ø 250 mm Top Diamond",
      mitre: "0° – 45° Tilting Bridge",
      finish: "Galvanized & Painted Steel",
    },
  },
];

const MASTERPIUMA_COLUMNS: ComparisonColumn[] = [
  {
    key: "63BPCL",
    productId: "montolit-masterpiuma-63bpcl",
    modelCode: "63BPCL / 63P3ME",
    title: "MasterPiuma 63 Series",
    brandName: "Brevetti Montolit",
    variantCode: "63BPCL",
    variantLabel: "63BPCL (Classic Red)",
    badge: "Compact Fit-Out",
    specs: {
      length: "63 cm",
      diagonal: "44 × 44 cm",
      thickness: "0 – 22 mm",
      mechanism: "Ergonomic Push-Scribe + Split Foot",
      blade: "Titanium Wheel + Lubricator",
      materials: "Ceramic, Porcelain, Glass & Mosaic",
      origin: "100% Made in Italy",
    },
  },
  {
    key: "125BPCL",
    productId: "montolit-masterpiuma-125bpcl",
    modelCode: "125BPCL / 125P3ME",
    title: "MasterPiuma 125 Series",
    brandName: "Brevetti Montolit",
    variantCode: "125BPCL",
    variantLabel: "125BPCL (Classic Red)",
    badge: "120cm Commercial",
    specs: {
      length: "125 cm",
      diagonal: "88 × 88 cm",
      thickness: "0 – 22 mm",
      mechanism: "Push-Scribe + Oversized Support Wings",
      blade: "Titanium Wheel + Lubricator",
      materials: "Ceramic, Porcelain, Glass & Mosaic",
      origin: "100% Made in Italy",
    },
  },
];

export function ProductComparison() {
  const { addItem, lastAddedKey } = useQuote();
  const [series, setSeries] = useState<SeriesKey>("f1-brooklyn");

  const columns = series === "f1-brooklyn" ? F1_COLUMNS : MASTERPIUMA_COLUMNS;
  const specRows =
    series === "f1-brooklyn" ? F1_SPECS_ROWS : MASTERPIUMA_SPECS_ROWS;

  const handleAddColumn = (col: ComparisonColumn) => {
    addItem({
      productId: col.productId,
      modelCode: col.modelCode,
      name:
        series === "f1-brooklyn"
          ? "F1 Brooklyn Electric Wet Tile Cutter"
          : col.title,
      brandName: col.brandName,
      variantCode: col.variantCode,
      variantLabel: col.variantLabel,
      unitLabel: "unit",
      quantity: 1,
    });
  };

  return (
    <section
      id="compare"
      className="w-full overflow-x-hidden border-b border-[#262629] bg-[#0C0C0D] text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
        className="w-full px-6 py-16 md:px-12 lg:px-16 lg:py-24"
      >
        {/* Header & Series Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Compare Tile Cutters
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1A6]">
              Side-by-side specifications for Brevetti Montolit machines.
            </p>
          </div>

          <div
            className="grid grid-cols-1 divide-y divide-[#262629] rounded-[4px] border border-[#262629] bg-[#141416] sm:inline-flex sm:divide-y-0 sm:px-4"
            role="tablist"
            aria-label="Select cutter series to compare"
          >
            <button
              type="button"
              role="tab"
              aria-selected={series === "f1-brooklyn"}
              onClick={() => setSeries("f1-brooklyn")}
              className={`relative px-4 py-3.5 text-left text-xs font-semibold transition-colors cursor-pointer sm:mr-6 sm:px-0 sm:text-sm ${
                series === "f1-brooklyn"
                  ? "text-white"
                  : "text-[#A1A1A6] hover:text-white"
              }`}
            >
              <span>F1 Brooklyn Electric (101–181 cm)</span>
              {series === "f1-brooklyn" && (
                <motion.span
                  layoutId="compare-tab-underline"
                  transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#F28C28]"
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={series === "masterpiuma"}
              onClick={() => setSeries("masterpiuma")}
              className={`relative px-4 py-3.5 text-left text-xs font-semibold transition-colors cursor-pointer sm:px-0 sm:text-sm ${
                series === "masterpiuma"
                  ? "text-white"
                  : "text-[#A1A1A6] hover:text-white"
              }`}
            >
              <span>MasterPiuma (63BPCL vs 125BPCL)</span>
              {series === "masterpiuma" && (
                <motion.span
                  layoutId="compare-tab-underline"
                  transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#F28C28]"
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Scroll Cue */}
        <p className="mt-5 text-xs text-[#A1A1A6] sm:hidden">
          Swipe horizontally to view all models
        </p>

        {/* Dark Hairline Specification Table */}
        <div className="mt-3 w-full max-w-full overflow-hidden rounded-[4px] border border-[#262629] bg-[#141416] sm:mt-8">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left sm:min-w-[680px]">
              <thead>
                <tr className="border-b border-[#262629] bg-[#0C0C0D]">
                  <th className="sticky left-0 z-10 w-[132px] border-r border-[#262629] bg-[#0C0C0D] p-3.5 align-bottom sm:static sm:w-[220px] sm:border-r-0 sm:p-6">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#A1A1A6]">
                      PARAMETER
                    </span>
                  </th>
                  {columns.map((col) => {
                    const qKey = col.variantCode
                      ? `${col.productId}::${col.variantCode}`
                      : col.productId;
                    const added = lastAddedKey === qKey;

                    return (
                      <th key={col.key} className="border-l border-[#262629] p-3.5 sm:p-6">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            translate="no"
                            className="font-mono text-xs font-medium text-[#F28C28]"
                          >
                            {col.modelCode}
                          </span>
                          <span className="font-mono text-[10px] uppercase text-[#A1A1A6]">
                            {col.badge}
                          </span>
                        </div>
                        <p className="font-heading mt-2 text-sm font-bold text-white sm:text-base">
                          {col.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleAddColumn(col)}
                          className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-[4px] px-4 py-2.5 font-mono text-xs font-medium transition-colors active:scale-[0.97] cursor-pointer ${
                            added
                              ? "border border-[#F28C28] bg-[#0C0C0D] text-white"
                              : "bg-[#F28C28] text-[#0C0C0D] hover:bg-[#D97716]"
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#F28C28]" />
                              <span>ADDED</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>QUOTE MODEL</span>
                            </>
                          )}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {specRows.map((row, idx) => (
                  <tr
                    key={row.key}
                    className={idx % 2 === 0 ? "bg-[#141416]" : "bg-[#101012]"}
                  >
                    <th
                      className={`sticky left-0 z-10 border-r border-b border-[#262629] px-3.5 py-3 text-xs font-semibold text-[#A1A1A6] sm:static sm:border-r-0 sm:px-6 sm:py-4 ${
                        idx % 2 === 0 ? "bg-[#141416]" : "bg-[#101012]"
                      }`}
                    >
                      {row.label}
                    </th>
                    {columns.map((col) => (
                      <td
                        key={`${col.key}-${row.key}`}
                        className="border-b border-l border-[#262629] px-3.5 py-3 font-mono text-xs font-medium text-white tabular-nums sm:px-6 sm:py-4"
                      >
                        {col.specs[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
