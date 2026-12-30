import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "@/context/QuoteContext";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0C0C0D",
};

export const metadata: Metadata = {
  title: "Montolite Building Material Trading LLC | Dubai, U.A.E.",
  description:
    "Authorized UAE trade distributor for Tools (Brevetti Montolit, BIHUI), Chemicals (Mapei, Saveto, Laticrete, Weber, Kerakoll), and PPE (Friction Safety). Al Quoz Industrial Area 4, Dubai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#0C0C0D] font-sans antialiased">
        <MotionProvider>
          <QuoteProvider>{children}</QuoteProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
