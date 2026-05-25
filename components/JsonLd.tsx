const SITE_URL = "https://riotravelsindia.com";

const sharedAddress = {
  "@type": "PostalAddress",
  streetAddress: "869-A, Nyay Khand 2",
  addressLocality: "Indirapuram",
  addressRegion: "Uttar Pradesh",
  postalCode: "201014",
  addressCountry: "IN",
};

const sharedGeo = {
  "@type": "GeoCoordinates",
  latitude: 28.6395855,
  longitude: 77.3597834,
};

const sharedAreaServed = [
  { "@type": "City", name: "Indirapuram" },
  { "@type": "City", name: "Ghaziabad" },
  { "@type": "City", name: "Noida" },
  { "@type": "City", name: "Greater Noida" },
  { "@type": "City", name: "Delhi" },
  { "@type": "Place", name: "Delhi NCR" },
];

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Rio Travels India",
    description:
      "Best travel agency in Indirapuram, Ghaziabad offering curated tour packages, airport transfers, outstation trips, Delhi sightseeing & marriage doli services across Delhi NCR, Noida & Uttar Pradesh.",
    url: SITE_URL,
    telephone: "+919811244451",
    email: "info@riotravelsindia.com",
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    priceRange: "$$",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank Transfer",
    address: sharedAddress,
    geo: sharedGeo,
    areaServed: sharedAreaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "344",
      bestRating: "5",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "22:00",
    },
    sameAs: [
      "https://facebook.com/riotravelsindia",
      "https://instagram.com/riotravelsindia",
      "https://g.page/r/CT7f0rJ7gmwWEAI",
    ],
    hasMap:
      "https://www.google.com/maps/place/RIO+TRAVELS+INDIA/@28.6395855,77.3597834,16z",
    founder: { "@type": "Person", name: "Rio Travels India" },
    foundingDate: "2015",
    slogan:
      "Best Travel Agency in Indirapuram, Ghaziabad — Serving Delhi NCR",
    knowsLanguage: ["en", "hi"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Rio Travels India",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/packages?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: ["en-IN", "hi-IN"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Rio Travels India",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 400,
      height: 130,
    },
    image: `${SITE_URL}/logo.png`,
    description:
      "Top-rated travel agency in Indirapuram, Ghaziabad. Tour packages, airport transfers, outstation trips & Delhi sightseeing across Noida, Greater Noida & Delhi NCR.",
    telephone: "+919811244451",
    email: "info@riotravelsindia.com",
    address: sharedAddress,
    geo: sharedGeo,
    areaServed: sharedAreaServed,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+919811244451",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "22:00",
        },
      },
    ],
    sameAs: [
      "https://facebook.com/riotravelsindia",
      "https://instagram.com/riotravelsindia",
      "https://g.page/r/CT7f0rJ7gmwWEAI",
    ],
    foundingDate: "2015",
    foundingLocation: {
      "@type": "Place",
      name: "Indirapuram, Ghaziabad, Uttar Pradesh, India",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({
  services,
}: {
  services: {
    name: string;
    description: string;
    url?: string;
  }[];
}) {
  const schemas = services.map((svc) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: svc.description,
    url: svc.url || SITE_URL,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: sharedAreaServed,
    serviceType: "Travel Agency Service",
  }));

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export function TourProductJsonLd({
  name,
  description,
  image,
  url,
  duration,
  minPrice,
}: {
  name: string;
  description: string;
  image?: string;
  url: string;
  duration?: string;
  minPrice?: number;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description: `${description} Book with Rio Travels India from Indirapuram, Ghaziabad. Serving Noida & Delhi NCR.`,
    url,
    touristType: ["Family", "Couple", "Group"],
    provider: { "@id": `${SITE_URL}/#organization` },
  };

  if (image) schema.image = image;
  if (duration) schema.itinerary = { "@type": "ItemList", name: duration };
  if (minPrice && minPrice > 0) {
    schema.offers = {
      "@type": "Offer",
      price: minPrice,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      validFrom: new Date().toISOString().split("T")[0],
      seller: { "@id": `${SITE_URL}/#organization` },
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ReviewJsonLd({
  reviews,
}: {
  reviews: { name: string; quote: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Rio Travels India",
    review: reviews.slice(0, 10).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewBody: r.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
