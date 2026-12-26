# Montolite Building Material Trading LLC — B2B Digital Catalog & RFQ Platform

Agency-grade Next.js (App Router, TypeScript) B2B website demo for **Montolite Building Material Trading LLC**, Dubai, U.A.E.

## Stack
- **Framework:** Next.js App Router + TypeScript
- **Styling:** Tailwind CSS v4 with semantic CSS design tokens (`#F7F7F5`, `#FFFFFF`, `#0C0C0D`, `#F28C28`, `#E5E5E0`, `#5C5C60`)
- **Typography:** `Plus Jakarta Sans` & `JetBrains Mono` via `next/font/google`
- **Motion & Icons:** Framer Motion (`MotionConfig reducedMotion="user"`) + Lucide React
- **State:** `QuoteContext` with `localStorage` persistence (`useSyncExternalStore`)

## Key Features
1. **Sticky Header** with live Al Quoz WH-4 stock readiness indicator and animated RFQ Quote Basket counter.
2. **Editorial Split Hero** with dual CTAs (`Explore Catalog` & `Pedestal Calculator`).
3. **Interactive Brand Trust Bar** across all 6 authorized partner manufacturers (Brevetti Montolit, Impertek, BIHUI, Mapei, Saint-Gobain Weber, Friction Safety) with smooth scroll-to-filter.
4. **Model-Code Search & Dual Filter Catalog** supporting instant queries (`125BPCL`, `F1-131`, `Art. 035`, `MMB1800`, etc.), category tabs, variant selectors, and **Product Quick-View Modal** with technical specification table & downloadable HTML spec sheet.
5. **Impertek Pedestal Quantity Calculator** computing approximate pedestals, 5% waste buffer, and total order quantity with one-click RFQ basket integration.
6. **Side-by-Side Cutter Matrix** comparing F1 Brooklyn Electric Cutters (101 / 131 / 151 / 181 cm) and MasterPiuma (63BPCL vs 125BPCL).
7. **Slide-Out RFQ Quote Basket Drawer** with quantity steppers, formatted WhatsApp quote launcher (`+971 4 2977713`), and inline formal quote submission.
8. **Al Quoz Warehouse Contact & Location Card** (`WH-4, 26th Street, Al Quoz Industrial Area 4, Dubai, U.A.E.`).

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
