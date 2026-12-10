import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Dhamu Interiors | Factory-Direct Luxury Interiors in Bengaluru",
  description:
    "Bespoke home interiors, modular kitchens, and wardrobes crafted directly in our own Bengaluru production plant. Zero middlemen, 25–30% lower cost, 10-year warranty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-[family-name:var(--font-sans)] antialiased bg-[#080808] text-[#f4f1ea]">
        {children}
      </body>
    </html>
  );
}
