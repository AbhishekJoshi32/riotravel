import { getPackages } from "@/lib/packages";
import { PackagesClient } from "@/app/packages/PackagesClient";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Tour Packages from Indirapuram, Ghaziabad | Affordable Trips Delhi NCR",
  description:
    "Explore affordable tour packages from Rio Travels India in Indirapuram, Ghaziabad. Family trips, weekend getaways to Rishikesh, Manali, Jaipur, outstation tours & more across Delhi NCR, Noida & India. Best prices guaranteed.",
  keywords: [
    "tour packages Indirapuram",
    "travel packages Ghaziabad",
    "family trip Delhi NCR",
    "weekend getaway from Ghaziabad",
    "Rishikesh tour package",
    "Manali trip from Delhi",
    "outstation cab Noida",
    "honeymoon packages Ghaziabad",
    "group tour Delhi NCR",
    "affordable travel packages near me",
  ],
  alternates: {
    canonical: "https://riotravelsindia.com/packages",
  },
  openGraph: {
    title: "Tour Packages — Rio Travels India, Indirapuram Ghaziabad",
    description:
      "Affordable travel packages from Ghaziabad. Family holidays, honeymoon trips & group tours across India. Book with Rio Travels India.",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Rio Travels India Tour Packages" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Tour Packages from Indirapuram — Rio Travels India",
    description:
      "Affordable family trips, weekend getaways & outstation tours from Ghaziabad, Noida & Delhi NCR.",
  },
};

export default async function PackagesPage() {
  const packages = await getPackages();
  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://riotravelsindia.com" },
          { name: "Packages", url: "https://riotravelsindia.com/packages" },
        ]}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-blue-200 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">Packages</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Tour Packages from Indirapuram
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Curated travel experiences for families, couples &amp; groups from
            Ghaziabad, Noida &amp; Delhi NCR.
          </p>
        </div>
      </div>

      {/* Packages grid */}
      <div className="py-12">
        <PackagesClient packages={packages} />
      </div>
    </div>
  );
}
