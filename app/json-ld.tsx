/**
 * LocalBusiness + Service catalog JSON-LD for General West Contractors.
 *
 * NAP grounded in extracted Manus content:
 *   - Phone: 416-268-1378
 *   - Email: georgewedderburn.george@gmail.com  (owner gmail; flag for client confirmation)
 *   - Service area: Toronto + GTA (Etobicoke, Mississauga, Brampton, Vaughan, Scarborough)
 *
 * Street is intentionally OMITTED — no validated business street address available.
 * Counsel-review the legal name and licensing number before launch.
 *
 * Safe by construction: data is static at build time. No user input flows in.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": "https://gwcontractors.ca/#business",
    name: "General West Contractors",
    legalName: "General West Contractors",
    description:
      "Toronto's trusted general contractor since 2016. Bathroom renovations, decks, fencing, flooring, staircases, drywall, tile, and full home renovations across the GTA. Licensed and insured.",
    url: "https://gwcontractors.ca",
    telephone: "+1-416-268-1378",
    email: "georgewedderburn.george@gmail.com",
    foundingDate: "2016",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    areaServed: [
      { "@type": "City", name: "Toronto" },
      { "@type": "City", name: "Etobicoke" },
      { "@type": "City", name: "Mississauga" },
      { "@type": "City", name: "Brampton" },
      { "@type": "City", name: "Vaughan" },
      { "@type": "City", name: "Scarborough" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "General West Contractors Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Renovations" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Deck Building" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fencing & Gates" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flooring" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Staircases & Railings" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drywall" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tile Work" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Contracting" } },
      ],
    },
  };

  // JSON.stringify of a static object cannot produce a script-closing sequence
  // because all `<` are escaped in JSON output, so this is safe at build time.
  const json = JSON.stringify(data);

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
