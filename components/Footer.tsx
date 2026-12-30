import React from "react";
import { COMPANY_INFO, PRIMARY_BRANDS } from "@/data/brands";
import { MontoliteLogo } from "./MontoliteLogo";

export function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-[#0C0C0D] text-white">
      <div className="w-full px-6 py-12 md:px-12 lg:px-16 lg:py-16">
        <div className="grid gap-10 border-b border-[#262629] pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <MontoliteLogo inverted />
            <p className="mt-4 max-w-[30ch] text-xs leading-relaxed text-[#A1A1A6]">
              Authorized UAE distributor for Tools, Chemicals, and PPE from
              Al Quoz Industrial Area 4, Dubai.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">Divisions</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A6]">
              <li>
                <a href="#catalog" className="hover:text-white">
                  Tools
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white">
                  Chemicals
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white">
                  PPE
                </a>
              </li>
              <li>
                <a href="#compare" className="hover:text-white">
                  Compare Cutters
                </a>
              </li>
              <li>
                <a href="#boq-enquiry" className="hover:text-white">
                  BOQ &amp; WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">Brands</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#A1A1A6] lg:grid-cols-1">
              {PRIMARY_BRANDS.map((brand) => (
                <li key={brand.id}>
                  <a href="#brands" className="hover:text-white">
                    {brand.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white">Contact</h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#A1A1A6]">
              <p>{COMPANY_INFO.location}</p>
              <p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-white hover:text-[#F28C28] tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-white hover:text-[#F28C28]"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="text-xs">{COMPANY_INFO.tradeHours}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 pt-6 text-xs text-[#A1A1A6] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}
          </p>
          <p>{COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
