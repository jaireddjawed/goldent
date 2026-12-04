import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    locale: "es_PE",
    type: "website",
    images: ["/img/hero-logo-sillon.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="bg-ink text-cream font-sans">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
