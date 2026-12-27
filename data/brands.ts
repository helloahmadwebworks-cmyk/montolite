export type DivisionId = "tools" | "chemicals" | "ppe";

export type BrandId =
  | "brevetti-montolit"
  | "bihui"
  | "mapei"
  | "laticrete"
  | "savito"
  | "weber"
  | "friction-safety";

export interface PartnerBrand {
  id: BrandId;
  division: DivisionId;
  divisionLabel: string;
  name: string;
  shortName: string;
  origin: string;
  specialty: string;
  monogram: string;
  logoImage?: string;
  featuredCategories: string[];
}

export const COMPANY_INFO = {
  legalName: "Montolite Building Material Trading LLC",
  shortName: "Montolite",
  location: "WH-4, 26th Street, Al Quoz Industrial Area 4, Dubai, U.A.E.",
  shortLocation: "WH-4, Al Quoz 4, Dubai",
  phoneDisplay: "+971 4 2977713",
  phoneHref: "tel:+97142977713",
  whatsappNumber: "97142977713",
  email: "info@montolite.com",
  website: "www.montolite.com",
  tradeHours: "Mon – Sat · 08:00 – 18:00 GST",
  coordinates: "25.1180° N, 55.2280° E",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=WH-4+26th+Street+Al+Quoz+Industrial+Area+4+Dubai+UAE",
} as const;

export const PRIMARY_BRANDS: PartnerBrand[] = [
  {
    id: "brevetti-montolit",
    division: "tools",
    divisionLabel: "Tools Division",
    name: "Brevetti Montolit",
    shortName: "Brevetti Montolit",
    origin: "Italy · Since 1946",
    specialty: "Manual & Electric Tile Cutters, Slab Robotics & Diamond Blades",
    monogram: "BM",
    logoImage: "/images/pdf/logo-montolit.jpg",
    featuredCategories: ["Tools Division"],
  },
  {
    id: "bihui",
    division: "tools",
    divisionLabel: "Tools Division",
    name: "BIHUI",
    shortName: "BIHUI",
    origin: "Pro Tiling Tools",
    specialty: "Mixers, Variable Grinders, Leveling & Washboy Equipment",
    monogram: "BH",
    logoImage: "/images/pdf/logo-bihui.jpg",
    featuredCategories: ["Tools Division"],
  },
  {
    id: "mapei",
    division: "chemicals",
    divisionLabel: "Construction Chemicals",
    name: "MAPEI",
    shortName: "MAPEI",
    origin: "Adhesives & Grouts",
    specialty: "Adhesives, Grouts, Waterproofing & Industrial Flooring",
    monogram: "MP",
    logoImage: "/images/pdf/logo-mapei.jpg",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "laticrete",
    division: "chemicals",
    divisionLabel: "Construction Chemicals",
    name: "Laticrete",
    shortName: "Laticrete",
    origin: "Stone & Epoxies",
    specialty: "Polymer-Fortified Adhesives, Epoxy Grouts & Waterproofing",
    monogram: "LC",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "savito",
    division: "chemicals",
    divisionLabel: "Construction Chemicals",
    name: "Savito",
    shortName: "Savito",
    origin: "Mortars & Finishes",
    specialty: "Premixed Tile Adhesives, Plasters, Renders & Wall Grouts",
    monogram: "SV",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "weber",
    division: "chemicals",
    divisionLabel: "Construction Chemicals",
    name: "Saint-Gobain Weber",
    shortName: "Weber",
    origin: "Saint-Gobain",
    specialty: "Joint Sealants, Non-Shrink Grouts & Structural Repair",
    monogram: "WB",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "friction-safety",
    division: "ppe",
    divisionLabel: "PPE Division",
    name: "Safety Shoes",
    shortName: "Safety Shoes",
    origin: "EN ISO 20345:2022",
    specialty: "200J Alloy Steel Toe Leather & Flyknit Work Footwear",
    monogram: "FS",
    logoImage: "/images/pdf/logo-friction.jpg",
    featuredCategories: ["PPE / Safety Shoes"],
  },
];

export const PARTNER_BRANDS: PartnerBrand[] = [...PRIMARY_BRANDS];
