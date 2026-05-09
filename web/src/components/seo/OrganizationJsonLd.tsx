import { SALON } from "@/lib/salon";

/**
 * BeautySalon schema for Google Rich Results.
 * Placed once in root layout.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: SALON.fullName,
    image: "/media/storefront/storefront_main.jpg",
    description: `${SALON.tagline}. Hair, colour, bridal makeup, facials & more.`,
    "@id": "https://salonistudiosaket.com",
    url: "https://salonistudiosaket.com",
    telephone: SALON.phones.primary,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SALON.address.line1}, ${SALON.address.line2}`,
      addressLocality: SALON.address.city,
      postalCode: SALON.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SALON.geo.lat,
      longitude: SALON.geo.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "20:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SALON.rating,
      reviewCount: SALON.reviewCount,
    },
    sameAs: [SALON.social.instagram, SALON.social.google],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
