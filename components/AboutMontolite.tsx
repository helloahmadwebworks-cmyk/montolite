"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

const CREDENTIALS_LEDGER = [
  {
    code: "01 / TOOLS",
    manufacturer: "Brevetti Montolit SpA (Italy) & BIHUI Tools",
    specification:
      "Manual & electric tile cutters, large-format slab handling & robotics, diamond blades, heavy-duty mixers, and variable angle grinders.",
  },
  {
    code: "02 / CHEMICALS",
    manufacturer: "MAPEI · Laticrete · Savito · Saint-Gobain Weber",
    specification:
      "C2TE S1/S2 porcelain tile adhesives, epoxy & cementitious grouts, waterproofing membranes, renders, plasters, sealants, and concrete repair.",
  },
  {
    code: "03 / PPE",
    manufacturer: "Friction Safety — EN ISO 20345:2022 Safety Shoes",
    specification:
      "EN ISO 20345:2022 & IS 15298:2016 certified 200J alloy steel toe caps, steel plate mid-soles, oil/heat/water resistance across genuine leather and Flyknit.",
  },
  {
    code: "04 / TRADE DESK",
    manufacturer: "WH-4, Al Quoz Industrial Area 4 — Dubai, U.A.E.",
    specification:
      "Ready warehouse stockyard supporting forklift pallet loading, counter pickup, and same-day site dispatch across all Emirates.",
  },
];

export function AboutMontolite() {
  return (
    <section id="about" className="w-full overflow-x-hidden border-b border-[#E3E1DC] bg-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
        className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Editorial Headline + Framed Warehouse Visual (5 cols) */}
          <div className="flex min-w-0 flex-col justify-between rounded-[10px] border border-[#E3E1DC] bg-[#F7F7F5] p-5 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
                CORPORATE PROFILE · UNITED ARAB EMIRATES
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0C0C0D] sm:text-4xl">
                Direct Equipment &amp; Material Supply for UAE Contracting
              </h2>
            </div>

            <div className="group mt-8 overflow-hidden rounded-[10px] border border-[#E3E1DC] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0C0D]">
                <Image
                  src="/images/al-quoz-warehouse.jpg"
                  alt="Montolite Building Material Trading LLC Warehouse in Al Quoz Industrial Area 4, Dubai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-[#E3E1DC] px-4 py-3 font-mono text-[11px] text-[#5C5C60]">
                AL QUOZ INDUSTRIAL AREA 4 · WH-4 · READY INVENTORY
              </div>
            </div>
          </div>

          {/* Right Narrow Reading Column + 4-Row Specification Ledger (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="max-w-[60ch] space-y-5 text-base leading-relaxed text-[#5C5C60]">
              <p className="text-lg font-medium text-[#0C0C0D]">
                Montolite Building Material Trading LLC supplies UAE main
                contractors, fit-out specialists, and stone installers directly
                from Warehouse 4, 26th Street, Al Quoz Industrial Area 4.
              </p>
              <p>
                Every line in our stockyard is backed by authorized manufacturer
                distribution across our three primary divisions — Tools,
                Construction Chemicals, and Safety PPE — matched directly to UAE
                contractor project BOQs.
              </p>
            </div>

            {/* 4-Row Hairline Credentials Ledger */}
            <div className="mt-10 border-t border-[#E3E1DC]">
              {CREDENTIALS_LEDGER.map((row, idx) => (
                <motion.div
                  key={row.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="grid gap-3 border-b border-[#E3E1DC] py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-[11px] font-medium text-[#F28C28] sm:col-span-3">
                    {row.code}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="text-sm font-bold text-[#0C0C0D]">
                      {row.manufacturer}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C60]">
                      {row.specification}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
