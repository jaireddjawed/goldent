import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import "./globals.css";

const serif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const sans = DM_Sans({
  variable: "--font-dm-sans",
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
    <html lang="es-PE" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="bg-sand font-sans text-deep/80">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
