"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { AnimatedNumber, ARCHITECTURAL_EASE } from "@/lib/motion";

interface TileFormatOption {
  id: string;
  label: string;
  pedestalsPerSqm: number;
  supportNote: string;
}

const TILE_FORMATS: TileFormatOption[] = [
  {
    id: "60x60",
    label: "60 × 60 cm",
    pedestalsPerSqm: 3.2,
    supportNote: "4-corner intersection grid + perimeter allowance",
  },
  {
    id: "60x120",
    label: "60 × 120 cm",
    pedestalsPerSqm: 2.8,
    supportNote: "4 corners + mid-span anti-deflection support",
  },
  {
    id: "80x80",
    label: "80 × 80 cm",
    pedestalsPerSqm: 2.3,
    supportNote: "Corner grid with perimeter stabilization factor",
  },
  {
    id: "100x100",
    label: "100 × 100 cm",
    pedestalsPerSqm: 2.1,
    supportNote: "Corner grid + central load distribution support",
  },
];

type PedestalSystemId = "balancepro" | "minipro";

const PEDESTAL_SYSTEMS: Record<
  PedestalSystemId,
  {
    id: PedestalSystemId;
    productId: string;
    modelCode: string;
    name: string;
    heightRange: string;
    loadCapacity: string;
    headFeature: string;
  }
> = {
  balancepro: {
    id: "balancepro",
    productId: "impertek-balancepro",
    modelCode: "BALANCEPRO",
    name: "Impertek BalancePro",
    heightRange: "25 – 1,025 mm",
    loadCapacity: "1,000 kg",
    headFeature: "Self-levelling head · Top-key adjustment",
  },
  minipro: {
    id: "minipro",
    productId: "impertek-minipro",
    modelCode: "MINIPRO",
    name: "Impertek MiniPro",
    heightRange: "25 – 50 mm",
    loadCapacity: "1,000 kg",
    headFeature: "150 mm dual tile & rail/decking head",
  },
};

export function PedestalCalculator() {
  const { addItem, openDrawer } = useQuote();
  const [areaSqm, setAreaSqm] = useState<number>(180);
  const [selectedTileId, setSelectedTileId] = useState<string>("60x60");
  const [selectedSystemId, setSelectedSystemId] =
    useState<PedestalSystemId>("balancepro");
  const [addedToBasket, setAddedToBasket] = useState(false);

  const tileFormat =
    TILE_FORMATS.find((t) => t.id === selectedTileId) ?? TILE_FORMATS[0];
  const system = PEDESTAL_SYSTEMS[selectedSystemId];

  const calculation = useMemo(() => {
    const safeArea = Math.max(1, Number.isFinite(areaSqm) ? areaSqm : 1);
    const approximateUnits = Math.ceil(safeArea * tileFormat.pedestalsPerSqm);
    const wasteBufferUnits = Math.ceil(approximateUnits * 0.05);
    const totalRecommended = approximateUnits + wasteBufferUnits;

    return {
      safeArea,
      approximateUnits,
      wasteBufferUnits,
      totalRecommended,
    };
  }, [areaSqm, tileFormat]);

  const handleAddCalculatedToBasket = () => {
    addItem({
      productId: system.productId,
      modelCode: system.modelCode,
      name: `${system.name} Pedestal System`,
      brandName: "Impertek",
      variantCode: `${system.modelCode}-${tileFormat.id}`,
      variantLabel: `Est. ${calculation.safeArea} m² · ${tileFormat.label}`,
      unitLabel: "unit",
      quantity: calculation.totalRecommended,
      note: `Calculator BOM: ${calculation.safeArea} m² (${tileFormat.label}) = ${calculation.approximateUnits} base + ${calculation.wasteBufferUnits} (5% waste)`,
    });
    setAddedToBasket(true);
    window.setTimeout(() => setAddedToBasket(false), 3000);
  };

  return (
    <section
      id="calculator"
      className="border-b border-[#262629] bg-[#0C0C0D] text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
      >
        {/* Top Instrument Header Band */}
        <div className="border-b border-[#262629]">
          <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F28C28]">
              IMPERTEK · MADE IN VENICE · QUANTITY INSTRUMENT
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl">
              Impertek Pedestal Quantity Calculator
            </h2>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#A1A1A6] sm:text-base">
              Compute raised flooring support quantities for rooftop podiums,
              pool decks, and outdoor stone terraces with an automatic 5%
              perimeter cut allowance.
            </p>
          </div>

          {/* Tactile Framed Terrace Cutaway */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[10px] border border-[#262629] bg-[#141416]">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/pdf/prod-impertek-terrace.jpg"
                  alt="Impertek raised porcelain tile and timber decking support cutaway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#262629] px-4 py-2.5 font-mono text-[11px] text-[#A1A1A6]">
                <span>Tile &amp; Decking Dual Support</span>
                <span className="text-[#F28C28]">1,000 kg / Pedestal</span>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* 2-Column Tactile Instrument Panel */}
        <div className="mx-auto grid max-w-[1280px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          {/* Left Controls (7 cols) */}
          <div className="space-y-8 rounded-[10px] border border-[#262629] bg-[#141416] p-4 sm:p-8 lg:col-span-7">
            {/* Control 01: Area Input */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <label
                  htmlFor="calc-area-input"
                  className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-white"
                >
                  01 / Total Terrace or Podium Area
                </label>

                <div className="flex items-baseline gap-2 rounded-[6px] border border-[#262629] bg-[#0C0C0D] px-3 py-1.5">
                  <input
                    id="calc-area-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={50000}
                    value={areaSqm}
                    onChange={(e) =>
                      setAreaSqm(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-24 bg-transparent text-right font-mono text-xl font-medium text-[#F28C28] focus:outline-none tabular-nums"
                  />
                  <span className="font-mono text-xs text-[#A1A1A6]">m²</span>
                </div>
              </div>

              <div className="mt-6">
                <input
                  type="range"
                  min={10}
                  max={1500}
                  step={5}
                  value={Math.min(1500, areaSqm)}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  aria-label="Adjust total area in square meters"
                  className="montolite-slider"
                />
                <div className="mt-3 flex justify-between font-mono text-[11px] text-[#A1A1A6] tabular-nums">
                  <span>10 m²</span>
                  <span>500 m²</span>
                  <span>1,000 m²</span>
                  <span>1,500+ m²</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {[50, 180, 400, 1000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAreaSqm(preset)}
                    className={`rounded-[6px] border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                      areaSqm === preset
                        ? "border-[#F28C28] bg-[#F28C28] text-[#0C0C0D]"
                        : "border-[#262629] bg-[#0C0C0D] text-[#A1A1A6] hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {preset} m²
                  </button>
                ))}
              </div>
            </div>

            {/* Control 02: Tile Size Selector */}
            <div className="border-t border-[#262629] pt-8">
              <span className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-white">
                02 / Paver / Slab Format
              </span>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TILE_FORMATS.map((tile) => {
                  const active = tile.id === selectedTileId;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => setSelectedTileId(tile.id)}
                      aria-pressed={active}
                      className={`flex flex-col rounded-[6px] border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#F28C28] bg-[#F28C28]/10 text-white"
                          : "border-[#262629] bg-[#0C0C0D] text-[#A1A1A6] hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-sm font-medium text-white tabular-nums">
                        {tile.label}
                      </span>
                      <span
                        className={`mt-1.5 font-mono text-[11px] tabular-nums ${
                          active ? "text-[#F28C28]" : "text-[#A1A1A6]"
                        }`}
                      >
                        {tile.pedestalsPerSqm} / m²
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 font-mono text-[11px] text-[#A1A1A6]">
                Basis: {tileFormat.supportNote}
              </p>
            </div>

            {/* Control 03: Pedestal System Toggle */}
            <div className="border-t border-[#262629] pt-8">
              <span className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-white">
                03 / Pedestal Series
              </span>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(Object.values(PEDESTAL_SYSTEMS) as Array<
                  (typeof PEDESTAL_SYSTEMS)["balancepro"]
                >).map((sys) => {
                  const active = sys.id === selectedSystemId;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSelectedSystemId(sys.id)}
                      aria-pressed={active}
                      className={`flex flex-col justify-between rounded-[6px] border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#F28C28] bg-[#F28C28]/10"
                          : "border-[#262629] bg-[#0C0C0D] hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-heading text-base font-bold text-white">
                          {sys.name}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#F28C28] tabular-nums">
                          {sys.heightRange}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#A1A1A6]">
                        {sys.headFeature} · {sys.loadCapacity}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output Readout (5 cols) */}
          <div className="flex flex-col justify-between rounded-[10px] border border-[#262629] bg-[#141416] p-4 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#262629] pb-4 font-mono text-xs">
                <span className="font-medium uppercase tracking-[0.04em] text-white">
                  BOM OUTPUT LEDGER
                </span>
                <span className="text-[#F28C28]">{system.modelCode}</span>
              </div>

              <dl className="divide-y divide-[#262629]">
                <div className="flex items-baseline justify-between gap-3 py-4">
                  <dt className="text-xs text-[#A1A1A6]">
                    Approximate Pedestals Required
                  </dt>
                  <dd className="shrink-0 font-mono text-base font-medium text-white tabular-nums sm:text-lg">
                    <AnimatedNumber value={calculation.approximateUnits} /> units
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 py-4">
                  <dt className="text-xs text-[#A1A1A6]">
                    Recommended Perimeter Buffer (+5%)
                  </dt>
                  <dd className="shrink-0 font-mono text-base font-medium text-white tabular-nums sm:text-lg">
                    + <AnimatedNumber value={calculation.wasteBufferUnits} /> units
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 py-4">
                  <dt className="text-xs text-[#A1A1A6]">
                    Static Load Rating / Unit
                  </dt>
                  <dd className="shrink-0 font-mono text-sm font-medium text-white tabular-nums">
                    {system.loadCapacity}
                  </dd>
                </div>

                <div className="my-4 rounded-[10px] border border-[#F28C28]/35 bg-[#0C0C0D] p-4 sm:p-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A1A1A6]">
                    TOTAL RECOMMENDED UNITS
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-4xl font-medium leading-none text-[#F28C28] tabular-nums sm:text-5xl lg:text-6xl">
                    <span>
                      <AnimatedNumber value={calculation.totalRecommended} />
                    </span>
                    <span className="text-sm font-medium text-white">
                      UNITS
                    </span>
                  </dd>
                  <p className="mt-3 font-mono text-xs text-[#A1A1A6] tabular-nums">
                    {system.name} ({system.heightRange}) · {tileFormat.label} ·{" "}
                    {calculation.safeArea.toLocaleString()} m²
                  </p>
                </div>
              </dl>
            </div>

            <div className="space-y-3 border-t border-[#262629] pt-6">
              <button
                type="button"
                onClick={handleAddCalculatedToBasket}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-[6px] bg-[#F28C28] px-6 py-4 text-sm font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716] active:scale-[0.98] cursor-pointer"
              >
                {addedToBasket ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>
                      Added {calculation.totalRecommended.toLocaleString()} Units
                      to RFQ Basket
                    </span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Add Calculated Units to RFQ Basket</span>
                  </>
                )}
              </button>

              {addedToBasket && (
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#262629] bg-[#0C0C0D] px-5 py-3 font-mono text-xs font-medium text-white transition-colors hover:border-white/40 cursor-pointer"
                >
                  <span>OPEN RFQ BASKET</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F28C28]" />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
