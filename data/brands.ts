export type DivisionId = "tools" | "chemicals" | "ppe";

export type BrandId =
  | "brevetti-montolit"
  | "bihui"
  | "mapei"
  | "saveto"
  | "laticrete"
  | "weber"
  | "kerakoll"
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
  // Tools (2)
  {
    id: "brevetti-montolit",
    division: "tools",
    divisionLabel: "Tools",
    name: "Brevetti Montolit",
    shortName: "Brevetti Montolit",
    origin: "Italy · Since 1946",
    specialty: "Manual & Electric Tile Cutters, Slab Robotics & Diamond Blades",
    monogram: "BM",
    logoImage: "/images/pdf/logo-montolit.jpg",
    featuredCategories: ["Tools"],
  },
  {
    id: "bihui",
    division: "tools",
    divisionLabel: "Tools",
    name: "BIHUI",
    shortName: "BIHUI",
    origin: "Pro Tiling Tools",
    specialty: "Mixers, Variable Grinders, Leveling & Washboy Equipment",
    monogram: "BH",
    logoImage: "/images/pdf/logo-bihui.jpg",
    featuredCategories: ["Tools"],
  },

  // Chemicals (5)
  {
    id: "mapei",
    division: "chemicals",
    divisionLabel: "Chemicals",
    name: "Mapei",
    shortName: "Mapei",
    origin: "Adhesives & Grouts",
    specialty: "Adhesives, Grouts, Waterproofing & Industrial Flooring",
    monogram: "MP",
    logoImage: "/images/pdf/logo-mapei.jpg",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "saveto",
    division: "chemicals",
    divisionLabel: "Chemicals",
    name: "Saveto",
    shortName: "Saveto",
    origin: "Mortars & Finishes",
    specialty: "Premixed Tile Adhesives, Plasters, Renders & Wall Grouts",
    monogram: "SV",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "laticrete",
    division: "chemicals",
    divisionLabel: "Chemicals",
    name: "Laticrete",
    shortName: "Laticrete",
    origin: "Stone & Epoxies",
    specialty: "Polymer-Fortified Adhesives, Epoxy Grouts & Waterproofing",
    monogram: "LC",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "weber",
    division: "chemicals",
    divisionLabel: "Chemicals",
    name: "Saint-Gobain Weber",
    shortName: "Weber",
    origin: "Saint-Gobain",
    specialty: "Joint Sealants, Non-Shrink Grouts & Structural Repair",
    monogram: "WB",
    featuredCategories: ["Construction Chemicals"],
  },
  {
    id: "kerakoll",
    division: "chemicals",
    divisionLabel: "Chemicals",
    name: "Kerakoll",
    shortName: "Kerakoll",
    origin: "Italy · GreenBuilding",
    specialty: "H40 Gel Adhesives, Fugabella Color Grouts & Waterproofing",
    monogram: "KK",
    featuredCategories: ["Construction Chemicals"],
  },

  // PPE (1)
  {
    id: "friction-safety",
    division: "ppe",
    divisionLabel: "PPE",
    name: "Friction Safety",
    shortName: "Friction Safety",
    origin: "Footwear · Gloves · Eyewear",
    specialty: "EN ISO 20345 Safety Footwear, Work Gloves & Protective Eyewear",
    monogram: "FS",
    logoImage: "/images/pdf/logo-friction.jpg",
    featuredCategories: ["PPE"],
  },
];

export const PARTNER_BRANDS: PartnerBrand[] = [...PRIMARY_BRANDS];
