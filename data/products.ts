import type { BrandId } from "./brands";

export type ProductCategory =
  | "All"
  | "Tile Cutters"
  | "Slab Handling"
  | "Pedestals"
  | "Tiling Tools"
  | "Chemicals"
  | "Safety Footwear";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Tile Cutters",
  "Slab Handling",
  "Pedestals",
  "Tiling Tools",
  "Chemicals",
  "Safety Footwear",
];

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  code: string;
  label: string;
  detail?: string;
}

export interface ProductItem {
  id: string;
  modelCode: string;
  name: string;
  brandId: BrandId;
  brandName: string;
  category: Exclude<ProductCategory, "All">;
  summary: string;
  description: string;
  image: string;
  stockStatus: "In Stock · Al Quoz WH-4" | "Project Order · Fast Dispatch";
  unitLabel: string;
  keySpecs: ProductSpec[];
  fullSpecs: ProductSpec[];
  applications: string[];
  variants?: ProductVariant[];
  searchAliases: string[];
}

export const PRODUCTS: ProductItem[] = [
  // 1. TILE & STONE CUTTERS (Brevetti Montolit)
  {
    id: "montolit-masterpiuma-63bpcl",
    modelCode: "63BPCL",
    name: "MasterPiuma 63BPCL Manual Tile Cutter",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "100% Made in Italy manual tile cutter for 0–22 mm ceramic, porcelain, glass tile, and glass mosaic.",
    description:
      "Multifunctional, powerful, and precise Italian push-scribe cutter engineered for zero physical strain. Features ergonomic splitting mechanics for ceramic, porcelain stoneware, and glass mosaic up to 63 cm.",
    image: "/images/pdf/prod-masterpiuma-63.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Max Cut", value: "63 cm" },
      { label: "Thickness", value: "0–22 mm" },
      { label: "Diagonal", value: "44 × 44 cm" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "63BPCL (Classic) / 63P3ME (Silver)" },
      { label: "Max Straight Cut", value: "63 cm" },
      { label: "Max Diagonal Cut", value: "44 × 44 cm" },
      { label: "Cutting Thickness", value: "0–22 mm" },
      { label: "Materials", value: "Ceramic, Porcelain, Glass Tile & Mosaic" },
      { label: "Scoring System", value: "Titanium wheel + integrated lubricator" },
      { label: "Chassis", value: "Die-cast aluminum alloy & nickel-plated steel" },
      { label: "Origin", value: "100% Made in Italy" },
    ],
    variants: [
      { code: "63BPCL", label: "63BPCL (Classic Red)", detail: "63 cm cut · 0–22 mm" },
      { code: "63P3ME", label: "63P3ME (Silver Edition)", detail: "63 cm cut · 0–22 mm" },
    ],
    applications: ["Porcelain", "Ceramic", "Glass Mosaic", "Site Interiors"],
    searchAliases: ["MasterPiuma", "63BPCL", "63P3ME", "Manual Cutter", "Montolit 63"],
  },
  {
    id: "montolit-masterpiuma-125bpcl",
    modelCode: "125BPCL",
    name: "MasterPiuma 125BPCL Large-Format Tile Cutter",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "Heavy-duty 125 cm manual cutter with dual folding support arms for 0–22 mm porcelain and glass slabs.",
    description:
      "Built for commercial UAE fit-out contractors handling 120×120 cm and 60×120 cm rectified porcelain slabs. Available in Classic Red (125BPCL) and MasterPiuma Silver (125P3ME) configurations.",
    image: "/images/pdf/prod-masterpiuma-125.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Max Cut", value: "125 cm" },
      { label: "Thickness", value: "0–22 mm" },
      { label: "Diagonal", value: "88 × 88 cm" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "125BPCL (Classic) / 125P3ME (Silver)" },
      { label: "Max Straight Cut", value: "125 cm" },
      { label: "Max Diagonal Cut", value: "88 × 88 cm" },
      { label: "Cutting Thickness", value: "0–22 mm" },
      { label: "Materials", value: "Ceramic, Porcelain, Glass Tile & Mosaic" },
      { label: "Support Wings", value: "Dual oversized spring-loaded arms" },
      { label: "Square", value: "Dual-scale foldable goniometric square" },
      { label: "Origin", value: "100% Made in Italy" },
    ],
    variants: [
      { code: "125BPCL", label: "125BPCL (Classic Red)", detail: "125 cm cut · 0–22 mm" },
      { code: "125P3ME", label: "125P3ME (Silver Edition)", detail: "125 cm cut · 0–22 mm" },
    ],
    applications: ["120cm Slabs", "Porcelain", "Ceramic", "Villa & Tower Fit-Outs"],
    searchAliases: ["MasterPiuma", "125BPCL", "125P3ME", "125 cm", "Montolit 125"],
  },
  {
    id: "montolit-power5-atlas",
    modelCode: "P5-POWER",
    name: "Power 5 'All in One' & ATLAS Support",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "Patented Power 5 manual slab cutting architecture paired with ATLAS double-adjustment elastic supports.",
    description:
      "Latest patented MasterPiuma Power 5 ('All in One') machine always ready for action, supported by ATLAS elastic double-adjustment tile stands (height and weight calibrated).",
    image: "/images/pdf/prod-power5.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "System", value: "Patented P5" },
      { label: "Support", value: "ATLAS Dual" },
      { label: "Awards", value: "Golden Mercury" },
    ],
    fullSpecs: [
      { label: "Model Series", value: "Power 5 ('All in One') + ATLAS" },
      { label: "Patents", value: "International Brevetti Montolit patents" },
      { label: "ATLAS Support", value: "Elastic support with double adjustment (Height & Weight)" },
      { label: "Awards", value: "European Golden Mercury & World Golden Ercole" },
      { label: "Origin", value: "Made in Italy" },
    ],
    variants: [
      { code: "P5-MACHINE", label: "Power 5 Cutter", detail: "All-in-One P5 architecture" },
      { code: "ATLAS-KIT", label: "ATLAS Support Set", detail: "Height & weight elastic supports" },
    ],
    applications: ["Sintered Stone", "Large Slabs", "Precision Fit-Outs"],
    searchAliases: ["Power 5", "P5", "ATLAS", "Elastic Support", "All in One"],
  },
  {
    id: "montolit-f1-brooklyn",
    modelCode: "F1-131cm",
    name: "F1 Brooklyn Electric Wet Tile Cutter",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "2.2 kW / 3hp galvanized steel bridge saw with 250 mm diamond blade in four lengths (101–181 cm).",
    description:
      "360-degree revised Brooklyn architecture combining a 2.2 kW (3hp) motor with a Ø 250 mm Top diamond blade. All metal components are galvanized and painted for harsh site durability.",
    image: "/images/pdf/prod-f1-brooklyn.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Motor", value: "2.2 kW / 3 hp" },
      { label: "Blade", value: "Ø 250 mm" },
      { label: "Lengths", value: "101–181 cm" },
    ],
    fullSpecs: [
      { label: "Series", value: "F1 Brooklyn Electric Tile Cutter" },
      { label: "F1-101cm Footprint", value: "146 × 68 × 124 cm" },
      { label: "F1-131cm Footprint", value: "174 × 68 × 124 cm" },
      { label: "F1-151cm Footprint", value: "202 × 68 × 124 cm" },
      { label: "F1-181cm Footprint", value: "232 × 68 × 124 cm" },
      { label: "Motor Power", value: "2.2 kW / 3 hp (230V / 50Hz)" },
      { label: "Diamond Blade", value: "Ø 250 mm Top diamond blade" },
      { label: "Protection", value: "Galvanized & powder-painted steel parts" },
    ],
    variants: [
      { code: "F1-101cm", label: "F1-101cm", detail: "101 cm cut · 146×68×124 cm" },
      { code: "F1-131cm", label: "F1-131cm", detail: "131 cm cut · 174×68×124 cm" },
      { code: "F1-151cm", label: "F1-151cm", detail: "151 cm cut · 202×68×124 cm" },
      { code: "F1-181cm", label: "F1-181cm", detail: "181 cm cut · 232×68×124 cm" },
    ],
    applications: ["20mm Pavers", "Marble & Granite", "45° Mitre Edges", "Wet Cutting"],
    searchAliases: [
      "F1 Brooklyn",
      "F1-101",
      "F1-131",
      "F1-151",
      "F1-181",
      "F1-101cm",
      "F1-131cm",
      "F1-151cm",
      "F1-181cm",
      "Electric Cutter",
      "250mm",
    ],
  },
  {
    id: "montolit-flash-line-fl3",
    modelCode: "FL3",
    name: "Flash Line FL3 & Table-One Slab System",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "Manual slab cutter up to 340 cm designed with Polytechnic University of Milan, with 3WD titanium wheels.",
    description:
      "Tracks porcelain stoneware slabs up to 340 cm using the 3WD Revolution turret (Ø 8 / 12 / 20 mm titanium engraving wheels). Pairs with Table-One (Art. 300-20-PLUS extension up to 340 × 150 cm).",
    image: "/images/pdf/prod-flash-line-fl3.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "kit",
    keySpecs: [
      { label: "Max Slab", value: "340 cm" },
      { label: "Wheels", value: "Ø 8/12/20 mm" },
      { label: "Worktable", value: "340 × 150 cm" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "FL3 / Art. 300-20-PLUS" },
      { label: "Max Cutting Length", value: "340 cm (modular aluminum tracks)" },
      { label: "3WD Revolution Head", value: "3 titanium wheels (Ø 8 / 12 / 20 mm)" },
      { label: "R&D Origin", value: "Designed with Polytechnic University of Milan" },
      { label: "Table-One Bench", value: "L 180–240 cm × W 115–150 cm (max 340×150 cm)" },
      { label: "Origin", value: "Made in Italy" },
    ],
    variants: [
      { code: "FL3", label: "Flash Line FL3 Kit", detail: "340 cm rail + 3WD head + bag" },
      { code: "TABLE-ONE", label: "Table-One + Ext.", detail: "340 × 150 cm slab bench" },
    ],
    applications: ["320×160cm Slabs", "Sintered Stone", "Bookmatched Walls"],
    searchAliases: ["Flash Line", "FL3", "340 cm", "3WD Revolution", "Table-One", "300-20-PLUS"],
  },
  {
    id: "montolit-diamond-discs",
    modelCode: "DNA / XAMURAY / CPJ250",
    name: "DNA / Xamuray / JollyMont / TC-HD Discs",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Tile Cutters",
    summary:
      "Italian sintered diamond blades (DNA, Xamuray, CPJ250 JollyMont 45°, TC-HD) & Titanium Gold core bits.",
    description:
      "Complete diamond tooling range for porcelain stoneware, granite, marble, glass, and sintered slabs. Includes CPJ250 JollyMont 45° chamfering discs, TC-HD Turbo Bistury, Titanium Gold core bits, and Flexmont lamellar pads.",
    image: "/images/pdf/prod-diamond-discs.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "disc",
    keySpecs: [
      { label: "Operation", value: "Dry & Wet" },
      { label: "Chamfer", value: "CPJ250 45°" },
      { label: "Core Bits", value: "Titanium Gold" },
    ],
    fullSpecs: [
      { label: "Disc Series", value: "DNA / Xamuray / CPJ250 JollyMont / TC-HD" },
      { label: "Cutting Mode", value: "Dry & Wet (Porcelain, Granite, Marble, Glass)" },
      { label: "45° Mitering", value: "CPJ250 JollyMont blade for electric cutters" },
      { label: "Drilling", value: "Titanium Gold & FS Gold Diamond Core Bits" },
      { label: "Finishing", value: "Flexmont Universal Lamellar Diamond Pads" },
      { label: "Origin", value: "Made in Italy" },
    ],
    variants: [
      { code: "DNA", label: "DNA Evolution Blade", detail: "High-precision porcelain cut" },
      { code: "XAMURAY", label: "Xamuray Red Line", detail: "Ceramic, stone & granite" },
      { code: "CPJ250", label: "CPJ250 JollyMont 45°", detail: "Chamfering & trimming" },
      { code: "TC-HD", label: "TC-HD Turbo Bistury", detail: "Sintered porcelain stoneware" },
    ],
    applications: ["45° Chamfering", "Dry Grinding", "Wet Bridge Saws", "Core Drilling"],
    searchAliases: ["DNA", "Xamuray", "JollyMont", "CPJ250", "TC-HD", "Core Bits", "Flexmont"],
  },

  // 2. SLAB HANDLING & ROBOTICS (Brevetti Montolit / GECO)
  {
    id: "montolit-superlift-frame",
    modelCode: "SUPERLIFT",
    name: "Superlift Telescopic Slab Frame",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Slab Handling",
    summary:
      "Telescopic galvanized steel frame with 4+ repositionable vacuum suction cups preventing slab flex.",
    description:
      "Multifaceted frame built from telescopic galvanized steel tubing to ensure maximum rigidity on large or thin ceramic slabs without flagging or flexing. Additional suction cups can be mounted anywhere on the rails.",
    image: "/images/pdf/prod-superlift.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "frame",
    keySpecs: [
      { label: "Tubing", value: "Galvanized Steel" },
      { label: "Suction Cups", value: "4+ Repositionable" },
      { label: "Rigidity", value: "Zero Slab Flex" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "SUPERLIFT" },
      { label: "Structure", value: "Unique telescopic galvanized steel tubing" },
      { label: "Vacuum Pods", value: "4 standard suction cups (expandable anywhere on frame)" },
      { label: "Target Slabs", value: "Thin, critical & heavy large-format porcelain" },
      { label: "Origin", value: "Made in Italy" },
    ],
    applications: ["Large-Format Slabs", "Facade Cladding", "Lobby Flooring"],
    searchAliases: ["Superlift", "Telescopic Frame", "Suction Frame", "Slab Carrier"],
  },
  {
    id: "montolit-goal-evo-cart",
    modelCode: "GOAL-EVO",
    name: "GOAL EVO 260kg Multi-Purpose Slab Cart",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Slab Handling",
    summary:
      "260 kg max-load slab cart featuring Position 1 Handling & Position 2 Back-Buttering Adhesive tilt.",
    description:
      "Dual-position slab transport cart rated to 260 kg. Position 1 handles vertical site transport and machining; Position 2 tilts slabs ergonomically for uniform adhesive back-buttering.",
    image: "/images/pdf/prod-goal-evo-cart.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Max Load", value: "260 kg" },
      { label: "Position 1", value: "Handling" },
      { label: "Position 2", value: "Adhesive Prep" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "GOAL EVO" },
      { label: "Max Load Capacity", value: "260 kg (Portata Max)" },
      { label: "Position 1", value: "Transporting and machining large slabs" },
      { label: "Position 2", value: "Ergonomic adhesive application on tile back" },
      { label: "Mobility", value: "4 heavy-duty swivel locking casters" },
    ],
    applications: ["Slab Transport", "Back-Buttering", "Commercial Corridors"],
    searchAliases: ["GOAL EVO", "260 kg", "Slab Cart", "Handling Cart"],
  },
  {
    id: "montolit-gecone-epower",
    modelCode: "GECONE-EP",
    name: "Gecone e-Power & GECO Electronic Vacuum Cups",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Slab Handling",
    summary:
      "Electronic vacuum lifters (8–16 hr runtime, up to 200 kg load) with digital readout & special no-stamp red rubber.",
    description:
      "Patented battery suction cups with digital pressure display for smooth, textured, or structured slabs. Available in Gecone e-Power (200 kg max, 8 hr) and GECO e-Power (100 kg, 16 hr continuous, special red no-stamp rubber).",
    image: "/images/pdf/prod-gecone-epower.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Load Cap", value: "Up to 200 kg" },
      { label: "Runtime", value: "8 – 16 Hours" },
      { label: "Rubber Pad", value: "No-Stamp Red" },
    ],
    fullSpecs: [
      { label: "Models", value: "Gecone e-Power / GECO e-Power" },
      { label: "Gecone e-Power", value: "200 kg max load · 8-hour non-stop operation" },
      { label: "GECO e-Power", value: "100 kg max load · 16-hour non-stop operation" },
      { label: "Control", value: "Electronic LED digital vacuum gauge + auto-pump" },
      { label: "Rubber Ring", value: "Special red rubber (zero mark on matte slabs)" },
      { label: "Origin", value: "Made in Italy" },
    ],
    variants: [
      { code: "GECONE-EP", label: "Gecone e-Power", detail: "200 kg · 8h digital suction cup" },
      { code: "GECO-EP", label: "GECO e-Power", detail: "100 kg · 16h red rubber no-stamp" },
    ],
    applications: ["Textured Slabs", "Countertops", "Heavy Pavers"],
    searchAliases: ["Gecone", "GECO e-power", "e-Power", "Vacuum Suction", "200 kg"],
  },
  {
    id: "montolit-battilone",
    modelCode: "BATTILONE",
    name: "Battilone 20V Brushless Slab Vibration Compactor",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit",
    category: "Slab Handling",
    summary:
      "20V brushless 5-speed vibration compactor with Ø 160 mm no-stamp red rubber pad for void-free slab bedding.",
    description:
      "Eliminates air pockets beneath large-format porcelain slabs during thin-bed installation. Features a 5-speed brushless motor, integrated vacuum grip, Ø 160 mm red non-marking base, and dual battery kit.",
    image: "/images/pdf/prod-battilone.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "kit",
    keySpecs: [
      { label: "Motor", value: "20V Brushless" },
      { label: "Control", value: "5-Speed" },
      { label: "Base Pad", value: "Ø 160 mm" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "BATTILONE" },
      { label: "Motor", value: "20V Brushless High Power" },
      { label: "Speeds", value: "5 variable vibration levels for all thicknesses" },
      { label: "Pad Diameter", value: "Ø 160 mm Special Red Rubber (No Stamp)" },
      { label: "Kit Contents", value: "Hard carry case, battery pack & charger" },
    ],
    applications: ["Void-Free Bedding", "Thin Slabs", "Large Porcelain"],
    searchAliases: ["Battilone", "Vibrator", "20V", "Brushless", "160mm"],
  },
  {
    id: "geco-robot-lifter",
    modelCode: "GECO-ROBOT",
    name: "GECO-Robot Electric Slab & Glass Lifting Robot",
    brandId: "brevetti-montolit",
    brandName: "Brevetti Montolit / GECO",
    category: "Slab Handling",
    summary:
      "3.25 m vertical lifting robot with 190 kg capacity, 6 × Ø 250 mm vacuum cups, and 770 kg chassis.",
    description:
      "Autonomous self-propelled lifting robot engineered for high-elevation glazing and slab cladding. Equipped with 20 × 14 pz removable counterweights and dual 12V-80A batteries.",
    image: "/images/pdf/prod-geco-robot.jpg",
    stockStatus: "Project Order · Fast Dispatch",
    unitLabel: "unit",
    keySpecs: [
      { label: "Lift Height", value: "3.25 m" },
      { label: "Capacity", value: "190 kg" },
      { label: "Machine Wt", value: "770 kg" },
    ],
    fullSpecs: [
      { label: "Art. / Model Code", value: "GECO-ROBOT" },
      { label: "Max Lifting Height", value: "3.25 m" },
      { label: "Lifting Capacity (Extended)", value: "190 kg" },
      { label: "Suction Cups", value: "6 × Ø 250 mm dual-circuit cups" },
      { label: "Total Machine Weight", value: "770 kg" },
      { label: "Removable Counterweights", value: "20 × 14 pz (kg)" },
      { label: "Batteries", value: "2 × 12V-80A" },
      { label: "Shipping Box", value: "220 × 80 × 120 (h) cm / 43 kg" },
    ],
    applications: ["Double-Height Lobbies", "Curtain Wall Glass", "Heavy Stone Panels"],
    searchAliases: ["GECO", "GECO-Robot", "3.25 m", "190 kg", "770 kg"],
  },

  // 3. RAISED FLOORING PEDESTALS (Impertek)
  {
    id: "impertek-balancepro",
    modelCode: "BALANCEPRO",
    name: "Impertek BalancePro Pedestal System",
    brandId: "impertek",
    brandName: "Impertek",
    category: "Pedestals",
    summary:
      "1,000 kg load-rated self-levelling raised flooring pedestal covering 25–1,025 mm elevations (Made in Venice).",
    description:
      "Global benchmark outdoor raised flooring system featuring automatic self-levelling head, top-key height adjustment, and fix & twist lock ring. Supports 1,000 kg across 25 mm to 1,025 mm.",
    image: "/images/cat-pedestals.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Load Rating", value: "1,000 kg" },
      { label: "Elevation", value: "25–1,025 mm" },
      { label: "Head", value: "Self-Levelling" },
    ],
    fullSpecs: [
      { label: "System Family", value: "Impertek BalancePro (Sizes A–F + BP Extensions)" },
      { label: "Static Load Capacity", value: "1,000 kg per pedestal" },
      { label: "Height Range", value: "25 mm to 1,025 mm" },
      { label: "Features", value: "Self-levelling head · Top adjustment · Fix & twist lock ring" },
      { label: "Wiring & Drainage", value: "Integrated under-slab service & drainage void" },
      { label: "Origin", value: "Made in Venice, Italy" },
    ],
    applications: ["Rooftop Podiums", "20mm Porcelain Pavers", "Terraces & Plazas"],
    searchAliases: ["BalancePro", "Impertek", "1000 kg", "25-1025", "Self-levelling"],
  },
  {
    id: "impertek-minipro",
    modelCode: "MINIPRO",
    name: "Impertek MiniPro Low-Profile Pedestal",
    brandId: "impertek",
    brandName: "Impertek",
    category: "Pedestals",
    summary:
      "Ultra-low 25–50 mm pedestal supporting 1,000 kg with a single double-function tile & rail/decking head.",
    description:
      "3-in-One compact pedestal delivering all BalancePro features in a 25–50 mm profile. Features a 150 mm double-function head that receives ceramic pavers or timber/aluminum decking rails.",
    image: "/images/pdf/prod-minipro.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Load Rating", value: "1,000 kg" },
      { label: "Elevation", value: "25–50 mm" },
      { label: "Head Width", value: "150 mm Dual" },
    ],
    fullSpecs: [
      { label: "System Family", value: "Impertek MiniPro (3-in-One)" },
      { label: "Static Load Capacity", value: "1,000 kg per pedestal" },
      { label: "Height Range", value: "25 – 37.5 mm (Base) / 37.5 – 50 mm (with MiniDome)" },
      { label: "Head Design", value: "150 mm same-head double function (Tile + Rail/Decking)" },
      { label: "Origin", value: "Made in Venice, Italy" },
    ],
    applications: ["Low Threshold Balconies", "Timber & WPC Decking", "Renovations"],
    searchAliases: ["MiniPro", "Impertek", "25-50 mm", "Decking Head", "MiniDome"],
  },
  {
    id: "impertek-lunar-support",
    modelCode: "SL401 / SL402 / SL403",
    name: "Impertek Lunar Support with Perimeter Clip",
    brandId: "impertek",
    brandName: "Impertek",
    category: "Pedestals",
    summary:
      "Patented adjustable external support (40–180 mm) with PSL80 extension and CSL05 perimeter clip kit.",
    description:
      "Modular square-base pedestal for clean parapet and pool edge detailing across tile and decking installations. Compatible with 80 mm PSL80 extension and patented CSL05 perimeter side clip kit.",
    image: "/images/pdf/prod-lunar-support.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "SL401", value: "40–60 mm" },
      { label: "SL402", value: "60–100 mm" },
      { label: "SL403", value: "100–180 mm" },
    ],
    fullSpecs: [
      { label: "Models", value: "SL401 (40–60mm) / SL402 (60–100mm) / SL403 (100–180mm)" },
      { label: "Extensions", value: "PSL80 Extension (+80 mm)" },
      { label: "Edge Closure", value: "Patented CSL05 Perimeter Side Clip Kit" },
      { label: "Compatibility", value: "Tile & Decking dual application" },
      { label: "Origin", value: "Made in Venice, Italy" },
    ],
    variants: [
      { code: "SL401", label: "SL401 (40–60 mm)", detail: "40 to 60 mm elevation" },
      { code: "SL402", label: "SL402 (60–100 mm)", detail: "60 to 100 mm elevation" },
      { code: "SL403", label: "SL403 (100–180 mm)", detail: "100 to 180 mm elevation" },
      { code: "CSL05-CLIP", label: "CSL05 Perimeter Clip", detail: "Side riser clip kit" },
    ],
    applications: ["Perimeter Edges", "Pool Decks", "Step Risers"],
    searchAliases: ["Lunar Support", "SL401", "SL402", "SL403", "PSL80", "CSL05", "Perimeter Clip"],
  },

  // 4. PROFESSIONAL TILING TOOLS (BIHUI)
  {
    id: "bihui-tile-leveling-system",
    modelCode: "TLS-SYSTEM",
    name: "BIHUI Tile Leveling & Spin Level System",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "Spin Level Base (18mm / 35mm), Reusable Leveling System (1.5–6mm joint), and Horseshoe Shims (1–3mm).",
    description:
      "Eliminates tile lippage on walls and floors. Features Spin Level Fast Clip Caps (up to 18 mm standard or 35 mm high-clearance), color-coded Horseshoe Shims (1 / 1.5 / 2 / 3 mm), and Reusable T-Lock pins (2–17 mm tiles).",
    image: "/images/pdf/prod-bihui-leveling.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "box",
    keySpecs: [
      { label: "Spin Base", value: "18 mm / 35 mm" },
      { label: "Shims", value: "1 / 1.5 / 2 / 3 mm" },
      { label: "Reusable", value: "2–17 mm Tiles" },
    ],
    fullSpecs: [
      { label: "Range", value: "Spin Level Fast Clip / Reusable System / Horseshoe Shims" },
      { label: "Spin Level Base", value: "Up to 18 mm (Standard) & up to 35 mm (Higher)" },
      { label: "Reusable System", value: "1.5–6 mm tile clearance · 2–17 mm tile thickness" },
      { label: "Horseshoe Shims", value: "1 mm, 1.5 mm, 2 mm, 3 mm high-impact reusable" },
      { label: "Application", value: "Marble, granite, rectified porcelain walls & floors" },
    ],
    variants: [
      { code: "TLS-SPIN-18", label: "Spin Base 18mm", detail: "Holds tiles level up to 18 mm" },
      { code: "TLS-SPIN-35", label: "Spin Base 35mm", detail: "Holds tiles level up to 35 mm" },
      { code: "TLS-REUSE", label: "Reusable T-Lock Kit", detail: "1.5–6 mm joint · 2–17 mm tile" },
      { code: "TLS-SHIM-1-3", label: "Horseshoe Shims 1–3mm", detail: "Marble & granite spacing" },
    ],
    applications: ["Lippage Elimination", "Large Rectified Porcelain", "Vertical Cladding"],
    searchAliases: ["Tile Leveling", "Spin Level", "18mm", "35mm", "Reusable", "Horseshoe Shims"],
  },
  {
    id: "bihui-grout-bucket-19l",
    modelCode: "GCB-19L",
    name: "BIHUI 19L Grout Cleaning Bucket & Floats",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "19L mobile washboy bucket with triple wringer rollers, wheels, heavy-duty grid, and Switchable Sponge Floats.",
    description:
      "Engineered with an arc-shaped pouring edge, ergonomic bail handle, triple high-extraction rollers, and stay-in-place heavy-duty plastic sediment grid. Pairs with BIHUI Urethane/Epoxy Grout Floats and 280×120 mm Hydro Sponges.",
    image: "/images/pdf/prod-bihui-bucket-19l.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Volume", value: "19 Liters" },
      { label: "Rollers", value: "Triple Roller" },
      { label: "Mobility", value: "Wheels & Grid" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "GCB-19L" },
      { label: "Capacity", value: "19L durable bucket with wheels & stands" },
      { label: "Wringer", value: "Triple rollers for rapid sponge water extraction" },
      { label: "Drain Grid", value: "Heavy-duty plastic grid (locks securely in place)" },
      { label: "Compatible Floats", value: "Urethane, Epoxy & Switchable Hydro Sponge 280×120 mm" },
    ],
    applications: ["Grout Washdown", "Commercial Corridors", "Epoxy Clean-up"],
    searchAliases: ["19L", "Grout Bucket", "Washboy", "Triple Rollers", "Grout Float", "Switch System"],
  },
  {
    id: "bihui-switchable-trowels",
    modelCode: "PTSB / PTSM",
    name: "BIHUI Notched & Switchable Trowel System",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "0.7–0.8 mm stainless steel notched trowels (PTSB, PTSM 480mm, 8-Pc Switchable Set) with 6–20 mm notches.",
    description:
      "Contoured anti-slip handles welded with 8 to 12 rivets onto 0.7 mm / 0.8 mm stainless steel blades. Includes the 8-Piece Switchable Notched Trowel Set (6, 8, 10, 12, Rounded & Tiger Notched) in a contractor carry box.",
    image: "/images/pdf/prod-bihui-trowel-set.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "set",
    keySpecs: [
      { label: "Blade Steel", value: "0.7–0.8 mm SS" },
      { label: "Notches", value: "3–20 mm / Tiger" },
      { label: "Sizes", value: "280 / 480 mm" },
    ],
    fullSpecs: [
      { label: "Models", value: "PTSB / PTCB / PTSM Jumbo / 8-Pc Switchable Set" },
      { label: "Switchable Set", value: "One handle, six blades (6, 8, 10, 12, Rounded & Tiger)" },
      { label: "Jumbo PTSM", value: "480 × 120 mm · 12 welded rivets · 8–20 mm notches" },
      { label: "PTSB Standard", value: "280 × 120 mm · 8 welded rivets · 3–12 mm notches" },
    ],
    variants: [
      { code: "SWITCH-8PC", label: "8-Pc Switchable Set", detail: "6/8/10/12, Rounded & Tiger" },
      { code: "PTSB-280", label: "PTSB 280×120 mm", detail: "3–12 mm stainless steel" },
      { code: "PTSM-480", label: "Jumbo PTSM 480mm", detail: "8–20 mm heavy slab trowel" },
    ],
    applications: ["Adhesive Spreading", "Large Format Slabs", "Tiger-Notch Bedding"],
    searchAliases: ["PTSB", "PTSM", "PTCB", "Notched Trowel", "Switchable", "Adhesive Spreader"],
  },
  {
    id: "bihui-mmb1800-mixer",
    modelCode: "MMB1800",
    name: "BIHUI MMB1800 Electric Handheld Mixer",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "1800W twin-handle mixer (230V/50Hz, 250–800 RPM) with 140 × 600 mm M14 paddle for 22 Gal batches.",
    description:
      "High-torque dual-gear handheld mixer engineered for thick cementitious adhesives, grouts, and self-levelling mortars. Class II protection with twin-speed selector (250–500 / 400–800 RPM).",
    image: "/images/pdf/prod-bihui-mmb1800.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Power", value: "1,800 W" },
      { label: "Speed", value: "250–800 RPM" },
      { label: "Paddle", value: "140 × 600 M14" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "MMB1800" },
      { label: "Power", value: "1,800 W" },
      { label: "Voltage / Frequency", value: "230V / 50Hz" },
      { label: "Speed Range", value: "250–500 RPM / 400–800 RPM" },
      { label: "Paddle Coupling", value: "140 × 600 mm × M14" },
      { label: "Mixing Volume / Class", value: "22 Gal · Protection Class II" },
    ],
    applications: ["Tile Adhesives", "Self-Levelling Screed", "Epoxy Resins"],
    searchAliases: ["MMB1800", "1800W", "Mixer", "Handheld Mixer", "250-800 RPM"],
  },
  {
    id: "bihui-bmax-120-mixer",
    modelCode: "B-MAX-120",
    name: "BIHUI B-MAX 120 Portable Mortar Mixer",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "120L drum capacity / 100L working mix capacity with removable paddles and lid socket opener.",
    description:
      "Compact, heavy-duty site mortar mixer engineered for cement, adhesive, plaster, and concrete batches up to 100L. Also available in MMWT65 (65L, 900W with timer) and 100 kg Leveling Mixing Station.",
    image: "/images/pdf/prod-bihui-bmax120.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Drum Cap", value: "120 Liters" },
      { label: "Batch Cap", value: "100 Liters" },
      { label: "Cleaning", value: "Removable Paddle" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "B-MAX-120" },
      { label: "Drum Capacity", value: "120 L (100 L working mixing capacity)" },
      { label: "Design Features", value: "Removable paddles + bag opener on safety grid" },
      { label: "Alternative Stations", value: "MMWT65 (65L / 900W Timer) · Leveling Station (100kg)" },
      { label: "Materials", value: "Cement, mortar, plaster, self-levellers & concrete" },
    ],
    variants: [
      { code: "B-MAX-120", label: "B-MAX 120 (120L)", detail: "100L working batch" },
      { code: "MMWT65", label: "MMWT65 Station (65L)", detail: "900W · 50kg capacity + timer" },
    ],
    applications: ["Bulk Screed", "Large Tiling Crews", "Self-Levelling Compounds"],
    searchAliases: ["B-MAX 120", "B-MAX-120", "MMWT65", "120L", "Portable Mortar Mixer", "100L"],
  },
  {
    id: "bihui-ag1200-grinder",
    modelCode: "AG1200",
    name: "BIHUI AG1200 Variable Angle Grinder",
    brandId: "bihui",
    brandName: "BIHUI",
    category: "Tiling Tools",
    summary:
      "1200W constant-speed soft-start grinder with 6 variable gears (3,000–11,000 RPM) and 3M cord.",
    description:
      "Precision tile & stone grinder featuring M14 spindle, constant-speed soft start, 6-gear dial (3,000–11,000 RPM), power-off safety protection, and 2-position TPR side handle. Also available: 1900W Concrete Floor Grinder & AGMN100 Cordless Mini Grinder.",
    image: "/images/pdf/prod-bihui-ag1200.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "unit",
    keySpecs: [
      { label: "Power", value: "1,200 W" },
      { label: "Speed", value: "3,000–11,000" },
      { label: "Gears", value: "6 Variable" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "AG1200" },
      { label: "Motor Power", value: "1,200 W (Constant speed soft start)" },
      { label: "Variable Gears", value: "6 gears from 3,000 – 11,000 RPM" },
      { label: "Spindle & Cable", value: "M14 spindle · 3M cord · power-off protection" },
      { label: "Related Grinders", value: "180mm Concrete Floor Grinder · AGMN100 76mm Mini" },
    ],
    variants: [
      { code: "AG1200", label: "AG1200 Variable (1200W)", detail: "M14 · 3,000–11,000 RPM" },
      { code: "FLOOR-180", label: "Concrete Floor Grinder", detail: "180mm · Dust-free vacuum hood" },
      { code: "AGMN100", label: "AGMN100 Mini Cordless", detail: "Brushless · 76mm blade" },
    ],
    applications: ["Dry Mitering", "Bullnose Polishing", "Floor Surface Prep"],
    searchAliases: ["AG1200", "AGMN100", "1200W", "Angle Grinder", "Concrete Floor Grinder", "3000-11000"],
  },

  // 5. CONSTRUCTION CHEMICALS (Mapei & Saint-Gobain Weber)
  {
    id: "mapei-adhesives-grouts",
    modelCode: "MAP-ADHESIVE",
    name: "Mapei Adhesives & Grouts Range",
    brandId: "mapei",
    brandName: "Mapei",
    category: "Chemicals",
    summary:
      "C2TE S1/S2 deformable porcelain adhesives and anti-efflorescence cementitious & epoxy grouts.",
    description:
      "Project-grade construction adhesives and color-consistent grouts formulated for high thermal cycling, submerged swimming pools, exterior facades, and mega-format sintered stone slabs.",
    image: "/images/pdf/chem-adhesives.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "pallet / bag",
    keySpecs: [
      { label: "Standard", value: "EN 12004 S1/S2" },
      { label: "Grouts", value: "Cement / Epoxy" },
      { label: "Pack", value: "25 kg / 5 kg" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Adhesives & Grouts" },
      { label: "Classification", value: "EN 12004 C2TE S1 & S2 High-Deformability" },
      { label: "Grout Spec", value: "EN 13888 CG2WA & RG Chemical Resistant" },
      { label: "Substrates", value: "Concrete, Screed, Plasterboard, Existing Tile" },
      { label: "UAE Climate Rating", value: "Extended open time for high ambient heat" },
    ],
    applications: ["Porcelain Slabs", "Swimming Pools", "External Facades"],
    searchAliases: ["Mapei", "Adhesives", "Grouts", "Keraflex", "Ultracolor", "Kerapoxy"],
  },
  {
    id: "weber-joint-sealants",
    modelCode: "MAP-WEB-SEALANT",
    name: "Mapei & Weber Joint Sealants",
    brandId: "weber",
    brandName: "Saint-Gobain Weber",
    category: "Chemicals",
    summary:
      "Elastomeric polyurethane, neutral-cure silicone, and structural movement joint sealants.",
    description:
      "High-elasticity expansion and control joint sealants engineered for Gulf facade movement, trafficable podium joints, precast panels, and hygienic wet-area perimeters.",
    image: "/images/pdf/chem-sealants.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "box",
    keySpecs: [
      { label: "Movement", value: "± 25% Cap" },
      { label: "Chemistry", value: "PU / Neutral Sil" },
      { label: "Pack", value: "600 ml / 310 ml" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Joint Sealants (Mapei & Saint-Gobain Weber)" },
      { label: "Movement Capability", value: "Up to ±25% ISO 11600 F25LM" },
      { label: "UV Stability", value: "High weather & yellowing resistance for UAE sun" },
      { label: "Format", value: "600 ml foil sausages & 310 ml cartridges" },
    ],
    applications: ["Expansion Joints", "Precast Facades", "Sanitary Perimeter"],
    searchAliases: ["Weber", "Saint-Gobain", "Mapei", "Joint Sealants", "Polyurethane", "Silicone"],
  },
  {
    id: "weber-grouting-anchoring",
    modelCode: "WEB-MAP-ANCHOR",
    name: "Grouting & Anchoring Systems",
    brandId: "weber",
    brandName: "Saint-Gobain Weber",
    category: "Chemicals",
    summary:
      "Non-shrink precision cementitious grouts and high-strength chemical epoxy anchoring systems.",
    description:
      "Load-bearing non-shrink grouts and styrene-free chemical anchoring cartridges for structural steel baseplates, crane rails, rebar doweling, and heavy mechanical fixings.",
    image: "/images/pdf/chem-anchoring.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "bag / kit",
    keySpecs: [
      { label: "Strength", value: "> 70 MPa (28d)" },
      { label: "Shrinkage", value: "Non-Shrink" },
      { label: "Base", value: "Cement / Epoxy" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Grouting & Anchoring (Weber / Mapei)" },
      { label: "Compressive Strength", value: "> 70 MPa at 28 days (ASTM C1107)" },
      { label: "Flowability", value: "High-fluidity pumpable & pourable grades" },
      { label: "Chemical Anchor", value: "Pure epoxy & vinylester injection cartridges" },
    ],
    applications: ["Baseplate Grouting", "Rebar Doweling", "Structural Anchors"],
    searchAliases: ["Weber", "Saint-Gobain", "Mapei", "Grouting", "Anchoring", "Non-Shrink"],
  },
  {
    id: "mapei-industrial-flooring",
    modelCode: "MAP-FLOORING",
    name: "Mapei Industrial Flooring Systems",
    brandId: "mapei",
    brandName: "Mapei",
    category: "Chemicals",
    summary:
      "Heavy-duty epoxy, polyurethane-cement, and self-levelling warehouse resin flooring systems.",
    description:
      "High mechanical and chemical resistance seamless flooring engineered for Al Quoz logistics hubs, car parks, cold stores, and industrial production halls.",
    image: "/images/pdf/chem-flooring.jpg",
    stockStatus: "Project Order · Fast Dispatch",
    unitLabel: "kit",
    keySpecs: [
      { label: "Chemistry", value: "Epoxy / PU" },
      { label: "Compressive", value: "> 60 N/mm²" },
      { label: "Finish", value: "Anti-Slip / Satin" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Industrial Flooring" },
      { label: "Resin Technology", value: "Solvent-free Epoxy & PU-Cement" },
      { label: "Compressive Strength", value: "Up to 75 N/mm² (EN 13892-2)" },
      { label: "Chemical Resistance", value: "Oils, fuels, mild acids & jet wash" },
    ],
    applications: ["Warehouses", "Parking Decks", "Food Processing"],
    searchAliases: ["Mapei", "Industrial Flooring", "Epoxy", "Mapefloor", "Screed"],
  },
  {
    id: "mapei-waterproofing-systems",
    modelCode: "MAP-WATERPROOF",
    name: "Mapei Waterproofing Membranes",
    brandId: "mapei",
    brandName: "Mapei",
    category: "Chemicals",
    summary:
      "Flexible 2K cementitious and liquid-applied waterproofing membranes for wet rooms, roofs, and pools.",
    description:
      "Crack-bridging flexible membranes and alkali-resistant sealing tapes protecting concrete substrates beneath raised pedestals, pools, and wet areas.",
    image: "/images/pdf/chem-waterproofing.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "kit",
    keySpecs: [
      { label: "Standard", value: "EN 14891" },
      { label: "Crack Bridge", value: "> 0.75 mm" },
      { label: "Exposure", value: "UV & Submerged" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Waterproofing Systems" },
      { label: "Standard", value: "EN 14891 Liquid-Applied Watertight Products" },
      { label: "Components", value: "2K flexible polymer-modified cementitious" },
      { label: "Compatibility", value: "Direct over-tiling or Impertek pedestal support" },
    ],
    applications: ["Bathrooms & Wet Rooms", "Rooftop Podiums", "Water Tanks & Pools"],
    searchAliases: ["Mapei", "Waterproofing", "Mapelastic", "Membrane", "Wet Area"],
  },
  {
    id: "weber-concrete-repair",
    modelCode: "WEB-MAP-REPAIR",
    name: "Saint-Gobain Weber & Mapei Concrete Repair",
    brandId: "weber",
    brandName: "Saint-Gobain Weber",
    category: "Chemicals",
    summary:
      "Class R3/R4 polymer-modified structural repair mortars, bonding primers, and rebar protection.",
    description:
      "Complete structural rehabilitation systems compliant with EN 1504-3 for columns, soffits, chloride protection, and marine concrete durability across UAE projects.",
    image: "/images/pdf/chem-repair.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "bag",
    keySpecs: [
      { label: "Standard", value: "EN 1504-3 R4" },
      { label: "Build Depth", value: "5–60 mm / pass" },
      { label: "Pack", value: "25 kg Bag" },
    ],
    fullSpecs: [
      { label: "Discipline", value: "Concrete Repair (Weber / Mapei)" },
      { label: "Standard", value: "EN 1504-3 Class R3 & Structural R4" },
      { label: "System Steps", value: "Zinc-rich rebar primer + fiber-reinforced mortar" },
      { label: "Durability", value: "Resists chloride & carbonation penetration" },
    ],
    applications: ["Structural Columns", "Spalled Concrete", "Marine Substructures"],
    searchAliases: ["Weber", "Saint-Gobain", "Mapei", "Concrete Repair", "R4 Mortar", "EN 1504"],
  },

  // 6. SAFETY FOOTWEAR (Friction Safety)
  {
    id: "friction-art-002c",
    modelCode: "Art. 002-C",
    name: "Friction Safety Art. 002-C Genuine Leather",
    brandId: "friction-safety",
    brandName: "Friction Safety",
    category: "Safety Footwear",
    summary:
      "Buff Barton Black genuine leather safety shoe with 200J alloy steel toe cap, steel plate mid-sole & PU sole.",
    description:
      "Built for construction, engineering, and logistics teams. Oil, heat, water, and impact resistant genuine leather shoe with grey/blue 280GSM mesh lining, steel plate mid-sole, and extra-soft high-density socks.",
    image: "/images/pdf/boot-art-002c.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "pair",
    keySpecs: [
      { label: "Standard", value: "EN ISO 20345:2022" },
      { label: "Toe Cap", value: "200J Alloy Steel" },
      { label: "Sizes", value: "5–12 (EU 39–46)" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "Art. 002-C (also Art. 000 / Art. 002)" },
      { label: "Upper Material", value: "Buff Barton Black Genuine Leather" },
      { label: "Lining & Socks", value: "Grey/Blue Mesh & Non-Woven 280GSM · High-Density Socks" },
      { label: "Toe Cap & Mid-Sole", value: "EN Certified 200J Alloy Steel Toe + Steel Plate" },
      { label: "Outsole & Resistance", value: "PU-Moulded Anti-Slip · Oil, Heat & Water Resistant" },
      { label: "Certifications", value: "EN ISO 20345:2022 & IS 15298:2016 (CE / ISO 9001)" },
    ],
    variants: [
      { code: "002C-39", label: "EU 39 / UK 5" },
      { code: "002C-40", label: "EU 40 / UK 6" },
      { code: "002C-41", label: "EU 41 / UK 7" },
      { code: "002C-42", label: "EU 42 / UK 8" },
      { code: "002C-43", label: "EU 43 / UK 9" },
      { code: "002C-44", label: "EU 44 / UK 10" },
      { code: "002C-45", label: "EU 45 / UK 11" },
      { code: "002C-46", label: "EU 46 / UK 12" },
    ],
    applications: ["Civil Contracting", "Warehouse & Logistics", "MEP Installation"],
    searchAliases: ["Art. 002-C", "002-C", "Art. 000", "Art. 002", "Friction Safety", "EN ISO 20345"],
  },
  {
    id: "friction-art-035",
    modelCode: "Art. 035",
    name: "Friction Safety Art. 035 Heavy-Duty Ankle Boot",
    brandId: "friction-safety",
    brandName: "Friction Safety",
    category: "Safety Footwear",
    summary:
      "Buff Barton Black ankle safety boot with Rockport 280GSM lining, 200J alloy toe cap, and steel mid-sole.",
    description:
      "Designed for rough site masonry, rebar, and concrete environments. Combines genuine water-resistant Buff Barton leather, puncture-resistant steel plate mid-sole, and PU-moulded shock-absorbing sole.",
    image: "/images/pdf/boot-art-035.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "pair",
    keySpecs: [
      { label: "Standard", value: "EN ISO 20345:2022" },
      { label: "Toe Cap", value: "200J Alloy Steel" },
      { label: "Sizes", value: "5–12 (EU 39–46)" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "Art. 035 (also Art. 034 / Art. 022 / Art. 015)" },
      { label: "Upper Material", value: "Buff Barton Black Genuine Leather" },
      { label: "Lining", value: "Rockport & Non-Woven 280GSM" },
      { label: "Toe Cap & Mid-Sole", value: "200J Powder-Coated Alloy Steel Toe + Steel Plate" },
      { label: "Outsole & Resistance", value: "PU-Moulded Anti-Slip · Oil, Heat & Water Resistant" },
      { label: "Certifications", value: "EN ISO 20345:2022 & IS 15298:2016" },
    ],
    variants: [
      { code: "035-39", label: "EU 39 / UK 5" },
      { code: "035-40", label: "EU 40 / UK 6" },
      { code: "035-41", label: "EU 41 / UK 7" },
      { code: "035-42", label: "EU 42 / UK 8" },
      { code: "035-43", label: "EU 43 / UK 9" },
      { code: "035-44", label: "EU 44 / UK 10" },
      { code: "035-45", label: "EU 45 / UK 11" },
      { code: "035-46", label: "EU 46 / UK 12" },
    ],
    applications: ["Structural Concrete", "Stone & Masonry", "Heavy Plant"],
    searchAliases: ["Art. 035", "035", "Art. 034", "Art. 022", "Friction Safety", "200 Joules"],
  },
  {
    id: "friction-art-049-fkt",
    modelCode: "Art. 049 FKT",
    name: "Friction Safety Art. 049 FKT Flyknit Safety Shoe",
    brandId: "friction-safety",
    brandName: "Friction Safety",
    category: "Safety Footwear",
    summary:
      "Breathable Flyknit + Black Microfiber upper (Grey or Blue) with 200J alloy steel toe cap & steel mid-sole.",
    description:
      "Lightweight engineer-grade Flyknit safety shoe built for UAE site heat. Features 200 Joules powder-coated alloy steel toe cap, penetration-resistant steel plate mid-sole, and anti-slip PU outsole.",
    image: "/images/pdf/boot-art-049fkt-grey.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "pair",
    keySpecs: [
      { label: "Upper", value: "Flyknit + Microfiber" },
      { label: "Toe Cap", value: "200J Alloy Steel" },
      { label: "Sizes", value: "5–12 (EU 39–46)" },
    ],
    fullSpecs: [
      { label: "Model Code", value: "Art. 049 FKT Grey / Art. 049FKT Blue" },
      { label: "Upper Material", value: "Grey/Black or Blue/Black Flyknit + Black Microfiber" },
      { label: "Lining", value: "Mustard / Blue Mesh & Non-Woven 200GSM" },
      { label: "Toe Cap & Mid-Sole", value: "200J Alloy Steel Toe + Steel Plate Mid-Sole" },
      { label: "Certifications", value: "EN ISO 20345:2022 & IS 15298:2016" },
    ],
    variants: [
      { code: "049FKT-GREY-41", label: "Grey · EU 41 / UK 7" },
      { code: "049FKT-GREY-42", label: "Grey · EU 42 / UK 8" },
      { code: "049FKT-GREY-43", label: "Grey · EU 43 / UK 9" },
      { code: "049FKT-GREY-44", label: "Grey · EU 44 / UK 10" },
      { code: "049FKT-BLUE-41", label: "Blue · EU 41 / UK 7" },
      { code: "049FKT-BLUE-42", label: "Blue · EU 42 / UK 8" },
      { code: "049FKT-BLUE-43", label: "Blue · EU 43 / UK 9" },
      { code: "049FKT-BLUE-44", label: "Blue · EU 44 / UK 10" },
    ],
    applications: ["Interior Fit-Out", "Site Engineers", "Hot Climate Shifts"],
    searchAliases: ["Art. 049 FKT", "049 FKT", "049FKT", "Flyknit", "Friction Safety"],
  },
  {
    id: "friction-art-054-047",
    modelCode: "Art. 054 / 047",
    name: "Friction Safety Art. 054 & 047 Crazy Horse Boots",
    brandId: "friction-safety",
    brandName: "Friction Safety",
    category: "Safety Footwear",
    summary:
      "Buff Crazy Horse Brown high-ankle genuine leather boots with 200J steel toe, steel plate & anti-slip PU sole.",
    description:
      "Executive-comfort heavy-duty leather rigger boots from Friction Safety ('where safety meets fashion'). Features 280GSM breathable lining, 200J alloy steel toe cap, oil/heat/water resistance, and heel energy absorption.",
    image: "/images/pdf/boot-art-054.jpg",
    stockStatus: "In Stock · Al Quoz WH-4",
    unitLabel: "pair",
    keySpecs: [
      { label: "Leather", value: "Buff Crazy Horse" },
      { label: "Toe Cap", value: "200J Alloy Steel" },
      { label: "Sizes", value: "5–12 (EU 39–46)" },
    ],
    fullSpecs: [
      { label: "Models", value: "Art. 054 (Toe Bumper) / Art. 047 (Classic Tan)" },
      { label: "Upper Material", value: "Buff Crazy Horse Brown Genuine Leather" },
      { label: "Lining", value: "Grey / Beige Mesh & Non-Woven 280GSM" },
      { label: "Safety Stack", value: "200J Alloy Steel Toe · Steel Plate · PU Anti-Slip Sole" },
      { label: "Certifications", value: "EN ISO 20345:2022 & IS 15298:2016" },
    ],
    variants: [
      { code: "054-42", label: "Art. 054 · EU 42 / UK 8" },
      { code: "054-43", label: "Art. 054 · EU 43 / UK 9" },
      { code: "054-44", label: "Art. 054 · EU 44 / UK 10" },
      { code: "047-42", label: "Art. 047 · EU 42 / UK 8" },
      { code: "047-43", label: "Art. 047 · EU 43 / UK 9" },
    ],
    applications: ["Site Supervision", "Heavy Civil Works", "MEP & Rigging"],
    searchAliases: ["Art. 054", "Art. 047", "Crazy Horse", "Rigger Boot", "Friction Safety"],
  },
];
