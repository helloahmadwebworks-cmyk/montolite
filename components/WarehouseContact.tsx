"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Navigation, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/brands";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

export function WarehouseContact() {
  return (
    <section id="contact" className="w-full overflow-x-hidden border-b border-[#E3E1DC] bg-[#F7F7F5]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
        className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hairline Warehouse Contact Ledger (5 cols) */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
                AL QUOZ WAREHOUSE &amp; TRADE COUNTER
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-[#0C0C0D] sm:text-4xl">
                Warehouse Pickup &amp; UAE Site Dispatch
              </h2>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#5C5C60] sm:text-base">
                Heavy-truck pallet loading and counter pickup operate Monday
                through Saturday for contractors across Dubai, Abu Dhabi,
                Sharjah, and the Northern Emirates.
              </p>
            </div>

            {/* Warm Hairline Contact Ledger */}
            <dl className="mt-10 divide-y divide-[#E3E1DC] border-y border-[#E3E1DC]">
              <div className="py-4">
                <dt className="font-mono text-[11px] text-[#5C5C60]">
                  WAREHOUSE ADDRESS
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0C0C0D]">
                  {COMPANY_INFO.location}
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] text-[#5C5C60]">
                  PHONE / WHATSAPP SALES DESK
                </dt>
                <dd className="mt-1">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-base font-medium text-[#0C0C0D] underline decoration-[#F28C28] underline-offset-4 hover:text-[#D97716] tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] text-[#5C5C60]">
                  TECHNICAL QUOTATIONS EMAIL
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-sm font-medium text-[#0C0C0D] hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <dt className="font-mono text-[11px] text-[#5C5C60]">
                    COUNTER HOURS
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[#0C0C0D]">
                    {COMPANY_INFO.tradeHours}
                  </dd>
                </div>
                <div className="text-right">
                  <dt className="font-mono text-[11px] text-[#5C5C60]">
                    COORDINATES
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[#0C0C0D] tabular-nums">
                    {COMPANY_INFO.coordinates}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Framed Schematic Map Card (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#E3E1DC] bg-white">
              <div className="flex items-center justify-between border-b border-[#262629] bg-[#0C0C0D] px-4 py-3.5 text-white sm:px-6 sm:py-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F28C28]">
                    LOCATION SCHEMATIC · DUBAI
                  </p>
                  <p className="font-heading mt-0.5 text-sm font-bold">
                    WH-4, 26th Street, Al Quoz Industrial Area 4
                  </p>
                </div>
                <span className="hidden font-mono text-xs text-[#A1A1A6] sm:inline tabular-nums">
                  {COMPANY_INFO.coordinates}
                </span>
              </div>

              <div className="relative flex-1 bg-[#F7F7F5] p-3 sm:p-5">
                <svg
                  viewBox="0 0 640 380"
                  className="aspect-[16/10] w-full rounded-[6px] border border-[#E3E1DC] bg-white"
                  role="img"
                  aria-label="Schematic map of Al Quoz Industrial Area 4 showing WH-4 on 26th Street between Sheikh Zayed Road E11 and Al Khail Road E44"
                >
                  <rect x="0" y="0" width="640" height="380" fill="#F7F7F5" />
                  <rect x="135" y="65" width="370" height="250" rx="6" fill="#EFEFEA" />

                  <line x1="70" y1="0" x2="70" y2="380" stroke="#0C0C0D" strokeWidth="10" strokeOpacity="0.14" />
                  <line x1="70" y1="0" x2="70" y2="380" stroke="#0C0C0D" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.4" />

                  <line x1="570" y1="0" x2="570" y2="380" stroke="#0C0C0D" strokeWidth="10" strokeOpacity="0.14" />
                  <line x1="570" y1="0" x2="570" y2="380" stroke="#0C0C0D" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.4" />

                  <line x1="70" y1="88" x2="570" y2="88" stroke="#D5D5CE" strokeWidth="6" />
                  <line x1="70" y1="292" x2="570" y2="292" stroke="#D5D5CE" strokeWidth="6" />

                  <line x1="70" y1="190" x2="570" y2="190" stroke="#0C0C0D" strokeWidth="4" strokeOpacity="0.8" />

                  <line x1="250" y1="88" x2="250" y2="292" stroke="#FFFFFF" strokeWidth="4" />
                  <line x1="395" y1="88" x2="395" y2="292" stroke="#FFFFFF" strokeWidth="4" />

                  <text x="50" y="195" fill="#5C5C60" fontSize="10.5" fontFamily="monospace" transform="rotate(-90 50 195)" textAnchor="middle" fontWeight="600">
                    SHEIKH ZAYED RD (E11)
                  </text>
                  <text x="592" y="195" fill="#5C5C60" fontSize="10.5" fontFamily="monospace" transform="rotate(-90 592 195)" textAnchor="middle" fontWeight="600">
                    AL KHAIL RD (E44)
                  </text>
                  <text x="320" y="54" fill="#5C5C60" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="600">
                    AL QUOZ INDUSTRIAL AREA 4
                  </text>
                  <text x="160" y="178" fill="#0C0C0D" fontSize="11" fontFamily="monospace" fontWeight="600">
                    26TH STREET
                  </text>

                  <g transform="translate(340, 190)">
                    <rect x="-24" y="-24" width="48" height="48" rx="8" fill="#F28C28" fillOpacity="0.18" />
                    <rect x="-18" y="-18" width="36" height="36" rx="6" fill="#0C0C0D" stroke="#F28C28" strokeWidth="2.5" />
                    <text x="0" y="4" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="600" textAnchor="middle">
                      WH4
                    </text>
                  </g>

                  <g transform="translate(376, 122)">
                    <rect x="0" y="0" width="174" height="44" rx="6" fill="#0C0C0D" />
                    <text x="12" y="18" fill="#F28C28" fontSize="10" fontFamily="monospace" fontWeight="600">
                      MONTOLITE WAREHOUSE
                    </text>
                    <text x="12" y="33" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                      WH-4 · 26th St · Al Quoz 4
                    </text>
                  </g>
                </svg>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#E3E1DC] bg-white px-4 py-4 sm:flex-row sm:items-center sm:px-6">
                <p className="font-mono text-xs text-[#5C5C60]">
                  Forklift loading · Bulk pallet dispatch ready
                </p>
                <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#F28C28] px-5 py-2.5 text-xs font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716] active:scale-[0.98] sm:w-auto"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#E3E1DC] bg-white px-5 py-2.5 text-xs font-semibold text-[#0C0C0D] transition-colors hover:border-[#0C0C0D] hover:bg-[#0C0C0D] hover:text-white active:scale-[0.98] sm:w-auto"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                    <span>Call Sales Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
