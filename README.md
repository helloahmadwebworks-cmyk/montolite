# Montolite Building Material Trading LLC — B2B Digital Catalog & RFQ Platform

Agency-grade Next.js (App Router, TypeScript) B2B website for **Montolite Building Material Trading LLC**, Dubai, U.A.E.

## Stack
- **Framework:** Next.js App Router + TypeScript
- **Styling:** Tailwind CSS v4 with Light Porcelain design tokens (`#F7F7F5`, `#FFFFFF`, `#0C0C0D`, `#F28C28`, `#E3E1DC`, `#5C5C60`)
- **Typography:** `Manrope`, `DM Sans` & `IBM Plex Mono` via `next/font/google`
- **Motion & Icons:** Framer Motion (`MotionConfig reducedMotion="user"`) + Lucide React
- **State:** `QuoteContext` with `localStorage` persistence (`useSyncExternalStore`)

## Key Features
1. **Sticky Header** with the official stenciled `MONTOLITE` wordmark, core division navigation (`Tools`, `Chemicals`, `PPE`, `Compare`, `Contact`), and RFQ Quote Basket counter.
2. **Editorial Split Hero** presenting Montolite's 3 primary divisions with `Explore Catalog` and `Request Trade Quote` actions.
3. **Interactive Core Divisions & Brands Grid** covering Tools Division (Brevetti Montolit, BIHUI), Construction Chemicals (MAPEI, Laticrete, Savito, Saint-Gobain Weber), and PPE Division (Safety Shoes / Friction Safety) with smooth scroll-to-filter.
4. **Model-Code Search & Division Catalog** supporting instant queries (`125BPCL`, `LAT-254`, `Savito`, `Art. 035`, `MMB1800`), division tabs, variant selectors, and **Product Quick-View Modal** with technical specification table & downloadable HTML spec sheet.
5. **Side-by-Side Cutter Matrix** comparing F1 Brooklyn Electric Cutters (101 / 131 / 151 / 181 cm) and MasterPiuma (63BPCL vs 125BPCL).
6. **Slide-Out RFQ Quote Basket Drawer** with quantity steppers, formatted WhatsApp quote launcher (`+971 4 2977713`), and inline formal quote submission.
7. **Al Quoz Warehouse Contact & Location Card** (`WH-4, 26th Street, Al Quoz Industrial Area 4, Dubai, U.A.E.`).

## Local Development & Deployment
```bash
npm install
npm run dev
```

Build for production / Vercel:
```bash
npm run lint
npm run build
```
