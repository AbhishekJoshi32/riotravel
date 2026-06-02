import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Phone, Star, ArrowRight, Car, Plane, Users, Heart } from "lucide-react";
import { localities, getLocalityBySlug } from "@/lib/localities";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return localities.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocalityBySlug(slug);
  if (!loc) return {};

  const title = `Best Travel Agency & Cab Service in ${loc.name}, ${loc.city} | Rio Travels India`;
  const description = `Rio Travels India — your trusted travel agency in ${loc.name}, ${loc.city}. Book tour packages, airport transfers, outstation cabs & marriage doli service. Serving ${loc.name} with 24/7 reliable service. Call +91 99109 94216.`;

  return {
    title,
    description,
    keywords: [
      `travel agency ${loc.name}`,
      `cab booking ${loc.name}`,
      `taxi service ${loc.name}`,
      `airport transfer ${loc.name}`,
      `tour packages from ${loc.name}`,
      `outstation cab ${loc.name} ${loc.city}`,
      `best cab service ${loc.name}`,
      `Rio Travels ${loc.name}`,
      `travel agent near ${loc.name}`,
      `${loc.name} to airport cab`,
    ],
    alternates: {
      canonical: `https://riotravelsindia.com/areas/${loc.slug}`,
    },
    openGraph: {
      title: `Best Travel Agency in ${loc.name} | Rio Travels India`,
      description,
      url: `https://riotravelsindia.com/areas/${loc.slug}`,
      images: [{ url: "/logo.png", width: 1200, height: 630, alt: `Rio Travels India — ${loc.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Travel Agency & Cab Service in ${loc.name} | Rio Travels India`,
      description,
    },
  };
}

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    desc: "24/7 reliable pickup & drop to IGI Airport Delhi. Flight tracking, clean AC cars.",
  },
  {
    icon: Car,
    title: "Outstation Cabs",
    desc: "Manali, Rishikesh, Jaipur, Haridwar & 50+ destinations. Experienced drivers.",
  },
  {
    icon: Users,
    title: "Tour Packages",
    desc: "Family vacations, pilgrimages, honeymoon trips. 50+ packages with transparent pricing.",
  },
  {
    icon: Heart,
    title: "Marriage Doli",
    desc: "Decorated wedding cars. Luxury sedans, SUVs. Punctual & ceremony-ready service.",
  },
];

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocalityBySlug(slug);
  if (!loc) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://riotravelsindia.com" },
          { name: "Service Areas", url: "https://riotravelsindia.com/areas" },
          { name: loc.name, url: `https://riotravelsindia.com/areas/${loc.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">
              Serving {loc.name}, {loc.city}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            Best Travel Agency & Cab Service
            <br />
            in <span className="text-yellow-300">{loc.name}</span>, {loc.city}
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Rio Travels India provides reliable taxi service, airport transfers,
            tour packages & outstation cabs from {loc.name}. Trusted by 10,000+
            happy customers across Delhi NCR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition"
            >
              View Packages <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919910994216"
              className="inline-flex items-center gap-2 bg-green-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-green-600 transition"
            >
              <Phone className="w-4 h-4" /> Call Now — 99109 94216
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3 text-center">
            Our Services in {loc.name}
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
            From airport runs to dream vacations — we cover it all from{" "}
            {loc.name}, {loc.city}.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            Why Choose Rio Travels India in {loc.name}?
          </h2>
          <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-sm md:text-base">
            <p>
              Looking for a <strong>reliable travel agency in {loc.name}, {loc.city}</strong>?{" "}
              <strong>Rio Travels India</strong> is your one-stop destination for all travel needs.
              Whether you need an <strong>airport cab from {loc.name} to IGI Airport</strong>,
              an <strong>outstation taxi from {loc.name}</strong>, or want to book a{" "}
              <strong>family tour package</strong> — we&apos;ve got you covered.
            </p>
            <p>
              Based in Indirapuram, Ghaziabad, we serve the entire{" "}
              <strong>{loc.city}</strong> region including {loc.name} and surrounding areas.
              Our fleet includes Swift Dzire, Ertiga, Innova Crysta, and Tempo Travellers for
              groups. All vehicles are clean, AC, GPS-equipped, and driven by professional,
              verified drivers.
            </p>
            <p>
              We offer <strong>50+ curated tour packages</strong> from {loc.name} covering
              Rishikesh, Haridwar, Manali, Shimla, Jaipur, Agra, Kashmir, Goa, Kerala,
              Ladakh, and more. Whether it&apos;s a{" "}
              <strong>weekend getaway from {loc.name}</strong>, a{" "}
              <strong>Char Dham Yatra</strong>, or a{" "}
              <strong>honeymoon package</strong> — every trip is planned with care.
            </p>
            <p>
              Our <strong>marriage doli service in {loc.name}</strong> provides beautifully
              decorated cars for weddings. We also offer <strong>corporate cab services</strong>{" "}
              for offices in {loc.city} with monthly billing and dedicated fleet.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-extrabold">10,000+</div>
            <div className="text-blue-200 text-sm mt-1">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold flex items-center justify-center gap-1">
              4.9 <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            </div>
            <div className="text-blue-200 text-sm mt-1">Tripadvisor Rating</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">50+</div>
            <div className="text-blue-200 text-sm mt-1">Tour Packages</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">24/7</div>
            <div className="text-blue-200 text-sm mt-1">Service Available</div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">
            Popular Routes from {loc.name}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { dest: "IGI Airport", price: "₹1,200", link: "/packages" },
              { dest: "Rishikesh", price: "₹7,500", link: "/packages" },
              { dest: "Haridwar", price: "₹6,500", link: "/packages" },
              { dest: "Manali", price: "₹13,000", link: "/packages" },
              { dest: "Jaipur", price: "₹7,500", link: "/packages" },
              { dest: "Agra", price: "₹3,500", link: "/packages" },
              { dest: "Nainital", price: "₹9,000", link: "/packages" },
              { dest: "Mussoorie", price: "₹7,000", link: "/packages" },
              { dest: "Shimla", price: "₹10,000", link: "/packages" },
            ].map((r) => (
              <Link
                key={r.dest}
                href={r.link}
                className="flex items-center justify-between bg-white rounded-xl p-4 border border-gray-100 hover:border-blue-200 hover:shadow-sm transition"
              >
                <div>
                  <div className="font-semibold text-gray-900">
                    {loc.name} → {r.dest}
                  </div>
                  <div className="text-xs text-gray-500">Starting from</div>
                </div>
                <div className="text-blue-600 font-bold">{r.price}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">
            Ready to Book from {loc.name}?
          </h2>
          <p className="text-gray-500 mb-8">
            Call us or browse our packages to plan your next trip from {loc.name},{" "}
            {loc.city}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Browse All Packages <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gray-100 text-gray-900 font-bold px-8 py-3 rounded-xl hover:bg-gray-200 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
