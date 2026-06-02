import { ContactUs } from "@/components/ContactUs";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Contact Us — Rio Travels India, Indirapuram, Ghaziabad | Call +91 99109 94216",
  description:
    "Get in touch with Rio Travels India at Indirapuram, Ghaziabad for travel inquiries, bookings & tour packages. Call +91 99109 94216, WhatsApp or visit our office at Nyay Khand 2. Serving Noida, Greater Noida & Delhi NCR.",
  keywords: [
    "contact Rio Travels India",
    "travel agency phone Indirapuram",
    "travel agent Ghaziabad contact",
    "book tour package Ghaziabad",
    "travel inquiry Delhi NCR",
    "Rio Travels WhatsApp",
    "travel agency near Indirapuram metro",
  ],
  alternates: {
    canonical: "https://riotravelsindia.com/contact",
  },
  openGraph: {
    title: "Contact Rio Travels India — Indirapuram, Ghaziabad",
    description:
      "Reach us for travel bookings, airport transfers & tour packages from Indirapuram, Ghaziabad. Call, WhatsApp or visit us.",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Contact Rio Travels India" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Contact Rio Travels India — Indirapuram, Ghaziabad",
    description:
      "Call +91 99109 94216 or WhatsApp for travel bookings from Indirapuram, Ghaziabad & Delhi NCR.",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://riotravelsindia.com" },
          { name: "Contact", url: "https://riotravelsindia.com/contact" },
        ]}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-blue-200 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">Contact</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Contact Rio Travels India
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Based in Indirapuram, Ghaziabad — we&apos;re here to help with bookings,
            inquiries &amp; travel planning across Delhi NCR.
          </p>
        </div>
      </div>

      <ContactUs />
    </div>
  );
}
