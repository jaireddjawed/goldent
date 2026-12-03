import { site, treatments } from "@/lib/site";

/** Datos estructurados (schema.org/Dentist) para SEO local. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.href.replace("tel:", ""),
    image: `${site.url}/img/hero-logo-sillon.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      addressCountry: site.address.countryCode,
    },
    areaServed: ["Chorrillos", "Barranco", "Surco", "Lima"],
    availableService: treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t.name,
      description: t.short,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
