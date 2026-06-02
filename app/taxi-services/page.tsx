import Link from "next/link";
import { ChevronRight, MapPin, Car, Route, Mountain, Phone, MessageCircle, CheckCircle } from "lucide-react";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { localities } from "@/lib/localities";
import {
  serviceTypes,
  vehicleTypes,
  generateAreaKeywords,
  generateRouteKeywords,
  generateVehicleKeywords,
  generateTourKeywords,
  getAllKeywords,
} from "@/lib/seo-keywords";

const allKeywords = getAllKeywords();

export const metadata = {
  title:
    "Taxi & Cab Services in Delhi NCR — All Areas, Routes & Vehicles | Rio Travels India",
  description:
    "Complete list of taxi service, cab service, car rental & taxi for hire across Indirapuram, Ghaziabad, Noida, Greater Noida & Delhi NCR. Outstation taxi to Haridwar, Char Dham, Manali, Jaipur, Agra & more. Sedan, SUV, Innova Crysta & Tempo Traveller on rent.",
  keywords: allKeywords.slice(0, 350),
  alternates: {
    canonical: "https://riotravelsindia.com/taxi-services",
  },
  openGraph: {
    title: "Taxi & Cab Services in Delhi NCR — Rio Travels India",
    description:
      "Taxi service, cab booking, car rental & outstation taxi across Indirapuram, Ghaziabad, Noida & Delhi NCR. All areas, routes & vehicle types.",
    url: "https://riotravelsindia.com/taxi-services",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Rio Travels India Taxi Services Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Taxi & Cab Services in Delhi NCR — Rio Travels India",
    description:
      "Taxi service, cab booking & car rental across Indirapuram, Ghaziabad, Noida & Delhi NCR.",
  },
};

const areaKeywords = generateAreaKeywords();
const routeKeywords = generateRouteKeywords();
const vehicleKeywords = generateVehicleKeywords();
const tourKeywords = generateTourKeywords();

export default function TaxiServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://riotravelsindia.com" },
          { name: "Taxi & Cab Services", url: "https://riotravelsindia.com/taxi-services" },
        ]}
      />
      <ServiceJsonLd
        services={serviceTypes.map((s) => ({
          name: `${s} in Delhi NCR`,
          description: `Rio Travels India offers ${s} across Indirapuram, Ghaziabad, Noida, Greater Noida and Delhi NCR.`,
          url: "https://riotravelsindia.com/taxi-services",
        }))}
      />

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-blue-200 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">Taxi &amp; Cab Services</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            Taxi &amp; Cab Services in Indirapuram, Ghaziabad, Noida &amp; Delhi NCR
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            Rio Travels India provides reliable <strong>taxi service, cab service, car rental,
            taxi for hire, cab booking</strong> and <strong>outstation taxi</strong> across the entire
            Delhi NCR region. Explore every service, area, route and vehicle we cover below.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="tel:+919811244451"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-blue-700 font-semibold rounded-full hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call +91 98112 44451
            </a>
            <a
              href="https://wa.me/919811244451"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Booking
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-14">
        {/* Section 1 — Service Types */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <Car className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-extrabold text-gray-900">
              Our Taxi &amp; Cab Services
            </h2>
          </div>
          <p className="text-gray-600 mb-6 max-w-3xl">
            From local rides to long-distance outstation trips, Rio Travels India offers every
            kind of taxi and car rental service in Delhi NCR:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {serviceTypes.map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100 text-sm text-gray-700 capitalize"
              >
                <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                {s}
              </div>
            ))}
          </div>
        </section>

        {/* Section 2 — By Area */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-extrabold text-gray-900">
              Taxi Service by Area in Delhi NCR
            </h2>
          </div>
          <p className="text-gray-600 mb-6 max-w-3xl">
            We provide <strong>taxi service, cab booking and car rental</strong> in every major
            locality across Ghaziabad, Noida, Greater Noida and Delhi. Tap your area to learn more:
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {localities.map((loc) => (
              <Link
                key={loc.slug}
                href={`/areas/${loc.slug}`}
                className="px-3 py-1.5 bg-white rounded-full text-sm text-blue-700 border border-blue-100 hover:bg-blue-600 hover:text-white transition-colors"
              >
                Taxi service in {loc.name}
              </Link>
            ))}
          </div>
          {/* Crawlable keyword list — service × area */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">Areas &amp; Services We Cover</h3>
            <ul className="columns-1 sm:columns-2 lg:columns-3 gap-6 text-sm text-gray-600 [&>li]:mb-1.5 [&>li]:break-inside-avoid">
              {areaKeywords.map((kw) => (
                <li key={kw} className="capitalize">{kw}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3 — Outstation Routes */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <Route className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-extrabold text-gray-900">
              Popular Outstation Taxi Routes
            </h2>
          </div>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Book a one-way or round-trip <strong>outstation taxi</strong> from Delhi, Ghaziabad,
            Indirapuram, Noida or Greater Noida to popular destinations across North India:
          </p>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <ul className="columns-1 sm:columns-2 lg:columns-3 gap-6 text-sm text-gray-600 [&>li]:mb-1.5 [&>li]:break-inside-avoid">
              {routeKeywords.map((kw) => (
                <li key={kw}>{kw}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 4 — Vehicles */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <Car className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-extrabold text-gray-900">
              Cars &amp; Vehicles for Hire
            </h2>
          </div>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Choose from a clean, well-maintained fleet — sedans, SUVs, Innova Crysta, Innova Hycross,
            Tempo Travellers and luxury buses available on rent across Delhi NCR:
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {vehicleTypes.map((v) => (
              <span
                key={v}
                className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full text-sm font-medium border border-amber-100"
              >
                {v}
              </span>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <ul className="columns-1 sm:columns-2 lg:columns-3 gap-6 text-sm text-gray-600 [&>li]:mb-1.5 [&>li]:break-inside-avoid">
              {vehicleKeywords.map((kw) => (
                <li key={kw}>{kw}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 5 — Tour & Pilgrimage Packages */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <Mountain className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-extrabold text-gray-900">
              Tour &amp; Pilgrimage Taxi Packages
            </h2>
          </div>
          <p className="text-gray-600 mb-6 max-w-3xl">
            From Char Dham Yatra to weekend hill getaways, we offer complete{" "}
            <strong>tour packages and taxi packages</strong> to destinations across Uttarakhand,
            Himachal, Rajasthan and the religious circuit.{" "}
            <Link href="/packages" className="text-blue-600 font-semibold hover:underline">
              Browse all tour packages
            </Link>
            .
          </p>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <ul className="columns-1 sm:columns-2 lg:columns-3 gap-6 text-sm text-gray-600 [&>li]:mb-1.5 [&>li]:break-inside-avoid">
              {tourKeywords.map((kw) => (
                <li key={kw}>{kw}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
            Book Your Taxi or Cab Today
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-6">
            Whatever your route, area or vehicle — Rio Travels India has a clean cab and a verified
            driver ready. Call or WhatsApp us for instant booking across Indirapuram, Ghaziabad,
            Noida &amp; Delhi NCR.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:+919811244451"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-semibold rounded-full hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-4 w-4" />
              +91 98112 44451
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-400 transition-colors border border-blue-400"
            >
              Contact Us
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
