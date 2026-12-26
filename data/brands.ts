export type BrandId =
  | "brevetti-montolit"
  | "impertek"
  | "bihui"
  | "mapei"
  | "weber"
  | "friction-safety";

export interface PartnerBrand {
  id: BrandId;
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

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: "brevetti-montolit",
    name: "Brevetti Montolit",
    shortName: "Montolit",
    origin: "Since 1946 · Italy",
    specialty: "Tile Cutters, Slab Robotics & Diamond Blades",
    monogram: "BM",
    logoImage: "/images/pdf/logo-montolit.jpg",
    featuredCategories: ["Tile Cutters", "Slab Handling"],
  },
  {
    id: "impertek",
    name: "Impertek",
    shortName: "Impertek",
    origin: "Made in Venice",
    specialty: "Self-Levelling Raised Flooring Supports",
    monogram: "IM",
    logoImage: "/images/pdf/logo-impertek.jpg",
    featuredCategories: ["Pedestals"],
  },
  {
    id: "bihui",
    name: "BIHUI",
    shortName: "BIHUI",
    origin: "Pro Tiling Tools",
    specialty: "Mixers, Grinders, Leveling & Site Equipment",
    monogram: "BH",
    logoImage: "/images/pdf/logo-bihui.jpg",
    featuredCategories: ["Tiling Tools"],
  },
  {
    id: "mapei",
    name: "Mapei",
    shortName: "Mapei",
    origin: "Construction Chemicals",
    specialty: "Adhesives, Waterproofing & Industrial Flooring",
    monogram: "MP",
    logoImage: "/images/pdf/logo-mapei.jpg",
    featuredCategories: ["Chemicals"],
  },
  {
    id: "weber",
    name: "Saint-Gobain Weber",
    shortName: "Weber",
    origin: "Saint-Gobain Systems",
    specialty: "Joint Sealants, Anchoring & Concrete Repair",
    monogram: "WB",
    featuredCategories: ["Chemicals"],
  },
  {
    id: "friction-safety",
    name: "Friction Safety",
    shortName: "Friction Safety",
    origin: "EN ISO 20345:2022",
    specialty: "200J Alloy Steel Toe Industrial Footwear",
    monogram: "FS",
    logoImage: "/images/pdf/logo-friction.jpg",
    featuredCategories: ["Safety Footwear"],
  },
];
