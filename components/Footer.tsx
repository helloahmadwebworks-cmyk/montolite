import React from "react";
import { COMPANY_INFO, PRIMARY_BRANDS } from "@/data/brands";
import { MontoliteLogo } from "./MontoliteLogo";

export function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-[#0C0C0D] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        {/* Strict 4-Column Hairline Ledger */}
        <div className="grid gap-8 border-b border-[#262629] py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#262629] lg:py-0">
          {/* Col 1: Brand Identity */}
          <div className="border-b border-[#262629] pb-8 sm:pb-8 lg:border-b-0 lg:py-12 lg:pr-8">
            <MontoliteLogo inverted />
            <p className="mt-5 text-xs leading-relaxed text-[#A1A1A6]">
              Authorized UAE distributor across Tools (Brevetti Montolit, BIHUI),
              Construction Chemicals (MAPEI, Laticrete, Savito, Weber), and
              EN ISO Safety Footwear.
            </p>
          </div>

          {/* Col 2: Divisions & Index */}
          <div className="border-b border-[#262629] pb-8 lg:border-b-0 lg:px-8 lg:py-12">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F28C28]">
              DIVISIONS
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#A1A1A6]">
              <li>
                <a href="#catalog" className="transition-colors hover:text-white">
                  Tools Division
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition-colors hover:text-white">
                  Construction Chemicals
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition-colors hover:text-white">
                  PPE / Safety Shoes
                </a>
              </li>
              <li>
                <a href="#compare" className="transition-colors hover:text-white">
                  Side-by-Side Cutter Matrix
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Al Quoz Warehouse
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Primary Partner Manufacturers */}
          <div className="border-b border-[#262629] pb-8 sm:border-b-0 lg:px-8 lg:py-12">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F28C28]">
              PRIMARY BRANDS
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-[#A1A1A6]">
              {PRIMARY_BRANDS.map((brand) => (
                <li key={brand.id}>
                  <a href="#brands" className="transition-colors hover:text-white">
                    {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Al Quoz Dispatch Desk */}
          <div className="lg:py-12 lg:pl-8">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#F28C28]">
              DUBAI TRADE DESK
            </h3>
            <dl className="mt-4 space-y-3 text-xs text-[#A1A1A6]">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{COMPANY_INFO.location}</dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono font-medium text-white transition-colors hover:text-[#F28C28] tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-white transition-colors hover:text-[#F28C28]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd className="font-mono text-[11px]">
                  {COMPANY_INFO.tradeHours}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright & Metadata Bar */}
        <div className="flex flex-col justify-between gap-2 border-b border-[#262629] py-5 font-mono text-[11px] text-[#A1A1A6] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}
          </p>
          <p>{COMPANY_INFO.website} · DUBAI, UNITED ARAB EMIRATES</p>
        </div>

        {/* Oversized Architectural Watermark Typography */}
        <div
          aria-hidden="true"
          className="select-none pt-6 pb-16 text-center sm:pb-2"
        >
          <p className="font-heading text-[13vw] font-extrabold leading-[0.82] tracking-[-0.04em] text-white/[0.05] lg:text-[154px]">
            MONTOLITE
          </p>
        </div>
      </div>
    </footer>
  );
}
