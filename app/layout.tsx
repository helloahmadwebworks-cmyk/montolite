import type { Metadata, Viewport } from "next";
import { Manrope, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "@/context/QuoteContext";
import { MotionProvider } from "@/components/MotionProvider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F7F7F5",
};

export const metadata: Metadata = {
  title:
    "Montolite Building Material Trading LLC | Tools, Construction Chemicals & Safety PPE — Dubai, U.A.E.",
  description:
    "Authorized UAE distributor across three core divisions: Tools (Brevetti Montolit, BIHUI), Construction Chemicals (MAPEI, Laticrete, Savito, Saint-Gobain Weber), and PPE (Safety Shoes). Supplying contractors from WH-4, Al Quoz Industrial Area 4, Dubai.",
  keywords: [
    "Brevetti Montolit Dubai",
    "BIHUI Tiling Tools Dubai",
    "MAPEI UAE",
    "Laticrete UAE",
    "Savito UAE",
    "Saint-Gobain Weber Dubai",
    "Safety Shoes Dubai",
    "Friction Safety Footwear Dubai",
    "Al Quoz Building Materials",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#0C0C0D] font-sans antialiased">
        <MotionProvider>
          <QuoteProvider>{children}</QuoteProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
