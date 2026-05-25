import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { NavHeader } from "@/components/NavHeader";
import { Footer } from "@/components/Footer";
import { PackageProvider } from "@/components/PackageContext";
import {
  LocalBusinessJsonLd,
  WebSiteJsonLd,
  OrganizationJsonLd,
} from "@/components/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://riotravelsindia.com"),
  title: {
    default:
      "Rio Travels India — Best Travel Agency in Indirapuram, Ghaziabad | Delhi NCR",
    template: "%s | Rio Travels India",
  },
  description:
    "Rio Travels India is the top-rated travel agency in Indirapuram, Ghaziabad. Book affordable tour packages, airport transfers, outstation trips & Delhi sightseeing. Serving Noida, Greater Noida & Delhi NCR.",
  keywords: [
    "taxi service in Indirapuram",
    "taxi service in Ghaziabad",
    "taxi service in Delhi NCR",
    "cab service in Indirapuram",
    "cab booking Ghaziabad",
    "car rental Indirapuram",
    "car rental Ghaziabad",
    "outstation taxi Ghaziabad",
    "airport taxi Indirapuram",
    "Delhi NCR taxi service",
    "taxi service in Vasundhara",
    "taxi service in Vaishali",
    "taxi service in Kaushambi",
    "taxi service in Noida",
    "taxi service in Crossing Republik",
    "taxi service in Greater Noida",
    "taxi service in Mayur Vihar Delhi",
    "taxi service in Patparganj Delhi",
    "taxi service in airport Delhi",
    "taxi service in New Delhi",
    "taxi service near me",
    "best taxi service Indirapuram",
    "affordable cab service Ghaziabad",
    "luxury car rental Ghaziabad",
    "Innova Crysta rental Delhi NCR",
    "24x7 taxi service Ghaziabad",
    "corporate cab service Delhi NCR",
    "wedding car rental Ghaziabad",
    "Delhi airport cab booking",
    "Char Dham Yatra taxi",
    "Haridwar taxi service",
    "tour package Char Dham Yatra in Ghaziabad",
    "travel agency Indirapuram",
    "Rio Travels India",
    "Rio Travels India taxi service",
    "Rio Travels India car rental",
    "best travel agency near me",
    "Delhi sightseeing tours",
    "marriage doli service Ghaziabad",
    "airport transfer Ghaziabad",
    "reliable taxi service Indirapuram",
    "trusted cab service Ghaziabad",
    "family tour taxi service",
    "Uttarakhand tour taxi",
    "online cab booking Delhi NCR",
  ],
  authors: [{ name: "Rio Travels India" }],
  creator: "Rio Travels India",
  publisher: "Rio Travels India",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://riotravelsindia.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://riotravelsindia.com",
    siteName: "Rio Travels India",
    title:
      "Rio Travels India — Best Travel Agency in Indirapuram, Ghaziabad",
    description:
      "Book affordable tour packages, airport transfers, outstation trips & Delhi sightseeing from Indirapuram, Ghaziabad. Serving Noida & Delhi NCR.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Rio Travels India - Travel Agency Indirapuram Ghaziabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rio Travels India — Best Travel Agency in Indirapuram",
    description:
      "Top-rated travel agency in Indirapuram, Ghaziabad. Tour packages, airport transfers & outstation trips across Delhi NCR.",
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Indirapuram, Ghaziabad",
    "geo.position": "28.6395855;77.3597834",
    ICBM: "28.6395855, 77.3597834",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect for Core Web Vitals */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          rel="dns-prefetch"
          href="https://www.google.com"
        />
        <link
          rel="dns-prefetch"
          href="https://firebaseio.com"
        />

        {/* Hreflang — regional Hindi signal */}
        <link
          rel="alternate"
          hrefLang="en-IN"
          href="https://riotravelsindia.com"
        />
        <link
          rel="alternate"
          hrefLang="hi-IN"
          href="https://riotravelsindia.com"
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://riotravelsindia.com"
        />

        {/* Structured Data */}
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
        <OrganizationJsonLd />
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans min-h-screen antialiased bg-white text-gray-900`}
      >
        <PackageProvider>
          <NavHeader />
          <main>{children}</main>
          <Footer />
        </PackageProvider>
      </body>
    </html>
  );
}
