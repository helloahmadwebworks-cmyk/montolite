import React from "react";
import Image from "next/image";

export function AboutMontolite() {
  return (
    <section
      id="about"
      className="w-full overflow-x-hidden border-b border-[#E5E5E0] bg-[#F7F7F5]"
    >
      <div className="grid w-full gap-10 px-6 py-16 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-16 lg:py-20">
        <div className="overflow-hidden rounded-[6px] border border-[#E5E5E0] bg-white lg:col-span-6">
          <div className="relative aspect-[16/10] w-full bg-[#0C0C0D]">
            <Image
              src="/images/al-quoz-warehouse.jpg"
              alt="Montolite warehouse in Al Quoz Industrial Area 4, Dubai"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="max-w-[54ch] lg:col-span-6">
          <h2 className="text-2xl font-bold text-[#0C0C0D] sm:text-3xl">
            About Montolite
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5C5C60]">
            Montolite Building Material Trading LLC supplies UAE contractors,
            fit-out teams, and stone installers from Warehouse 4, 26th Street,
            Al Quoz Industrial Area 4, Dubai.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5C5C60]">
            We distribute eight authorized brands across three divisions: Tools
            (Brevetti Montolit, BIHUI), Chemicals (Mapei, Saveto, Laticrete,
            Saint-Gobain Weber, Kerakoll), and PPE (Friction Safety).
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-[#E5E5E0] pt-6">
            <div>
              <dt className="text-xs text-[#5C5C60]">Divisions</dt>
              <dd className="mt-1 text-2xl font-bold text-[#0C0C0D] tabular-nums">
                3
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5C60]">Brands</dt>
              <dd className="mt-1 text-2xl font-bold text-[#0C0C0D] tabular-nums">
                8
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5C60]">Location</dt>
              <dd className="mt-1 text-base font-semibold text-[#0C0C0D]">
                Al Quoz 4
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
