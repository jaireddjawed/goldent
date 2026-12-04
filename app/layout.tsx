import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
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
    <html lang="es-PE" className={`${fredoka.variable} ${nunito.variable} antialiased`}>
      <body className="bg-cream font-sans text-plum/80">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
