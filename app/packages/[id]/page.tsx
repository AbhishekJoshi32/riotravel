import { getPackages, getPackageById } from "@/lib/packages";
import { BreadcrumbJsonLd, TourProductJsonLd } from "@/components/JsonLd";
import BookNowModal from "@/components/BookNowModal";
import { SafeImage } from "@/components/SafeImage";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  CheckCircle,
  XCircle,
  Phone,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export async function generateStaticParams() {
  const packages = await getPackages();
  return packages.map((pkg) => ({ id: pkg.id }));
}

interface PackageDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PackageDetailPageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const pkg = await getPackageById(decodedId);
  if (!pkg) return { title: "Package Not Found" };

  const titleText = `${pkg.title} — Tour Package from Indirapuram, Ghaziabad | Rio Travels India`;
  const descText = `${pkg.description} Book with Rio Travels India, the top-rated travel agency in Indirapuram, Ghaziabad. Serving Noida, Greater Noida & Delhi NCR. Best price guaranteed.`;

  return {
    title: titleText,
    description: descText,
    keywords: [
      `${pkg.title} tour package`,
      `${pkg.title} from Ghaziabad`,
      "tour package Indirapuram",
      "travel package Delhi NCR",
      "affordable trip from Ghaziabad",
      "Rio Travels India packages",
      "family tour package Noida",
    ],
    alternates: {
      canonical: `https://riotravelsindia.com/packages/${decodedId}`,
    },
    openGraph: {
      title: `${pkg.title} — Rio Travels India`,
      description: descText,
      images: pkg.images?.[0]
        ? [{ url: pkg.images[0], width: 1200, height: 630, alt: `${pkg.title} tour package from Indirapuram` }]
        : [{ url: "/logo.png", width: 1200, height: 630, alt: "Rio Travels India" }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${pkg.title} — Rio Travels India`,
      description: `${pkg.description} Book from Indirapuram, Ghaziabad.`,
      images: pkg.images?.[0] ? [pkg.images[0]] : [],
    },
  };
}

type ItineraryDay = {
  day: number;
  description: string;
  title?: string;
  activities?: string[];
  accommodation?: string;
  meals?: string[];
  distance?: string;
  travelTime?: string;
};

function getMinPrice(pkg: { price?: unknown }): number {
  const priceObj = pkg.price as Record<string, { total?: number }> | undefined;
  if (!priceObj || typeof priceObj !== "object") return 0;
  const totals = Object.values(priceObj)
    .map((e) => (e && typeof e === "object" && "total" in e ? Number(e.total) : NaN))
    .filter((n) => !Number.isNaN(n));
  return totals.length ? Math.min(...totals) : 0;
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const [pkg, allPackages] = await Promise.all([
    getPackageById(decodedId),
    getPackages(),
  ]);

  if (!pkg) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Package Not Found
        </h1>
        <Link href="/packages" className="text-blue-600 hover:underline">
          View all packages
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://riotravelsindia.com" },
          { name: "Packages", url: "https://riotravelsindia.com/packages" },
          {
            name: pkg.title,
            url: `https://riotravelsindia.com/packages/${pkg.id}`,
          },
        ]}
      />
      <TourProductJsonLd
        name={pkg.title}
        description={pkg.description || ""}
        image={pkg.images?.[0]}
        url={`https://riotravelsindia.com/packages/${pkg.id}`}
        duration={pkg.duration}
        minPrice={getMinPrice(pkg)}
      />

      {/* Header with breadcrumb */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-10">
        <div className="max-w-5xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-blue-200 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              href="/packages"
              className="hover:text-white transition-colors"
            >
              Packages
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium truncate max-w-[200px]">
              {pkg.title}
            </span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            {pkg.title}
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl">{pkg.description}</p>
          {pkg.duration && (
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full text-sm font-medium">
              <Clock className="h-4 w-4" />
              {pkg.duration}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image gallery */}
            {pkg.images && pkg.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pkg.images.slice(0, 4).map((img, i) => (
                  <div
                    key={i}
                    className={`relative rounded-2xl overflow-hidden ${
                      i === 0 ? "md:col-span-2 h-64 md:h-80" : "h-48"
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${pkg.title} tour package from Indirapuram, Ghaziabad — photo ${i + 1} | Rio Travels India`}
                      fill
                      className="object-cover"
                      title={`${pkg.title} — Rio Travels India, Indirapuram`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Pricing */}
            {pkg.price && typeof pkg.price === "object" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Pricing
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="py-3 px-4 text-left font-semibold text-gray-700">
                          Vehicle
                        </th>
                        <th className="py-3 px-4 text-center font-semibold text-gray-700">
                          Capacity
                        </th>
                        <th className="py-3 px-4 text-right font-semibold text-gray-700">
                          Price
                        </th>
                        <th className="py-3 px-4 text-right font-semibold text-gray-700">
                          Per Person
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(pkg.price).map(([car, priceEntry]) => {
                        let totalNum = NaN;
                        let capacityDisplay: string | number = "-";

                        if (priceEntry && typeof priceEntry === "object") {
                          const entry = priceEntry as Record<string, unknown>;
                          totalNum = Number(entry["total"]);
                          const cap =
                            entry["capacity"] ??
                            entry["seats"] ??
                            entry["seat"];
                          const capNum = Number(cap as unknown);
                          if (Number.isFinite(capNum) && capNum > 0)
                            capacityDisplay = capNum;
                          else if (typeof cap === "string")
                            capacityDisplay = cap;
                        } else {
                          totalNum = Number(priceEntry as unknown);
                        }

                        let groupPerPersonNum = NaN;
                        if (
                          pkg.groupPricing &&
                          typeof pkg.groupPricing === "object"
                        ) {
                          const gpEntry = (
                            pkg.groupPricing as Record<string, unknown>
                          )[car];
                          let gpRecord: Record<string, unknown> | null = null;
                          if (Array.isArray(gpEntry) && gpEntry.length > 0) {
                            const first = gpEntry[0];
                            if (first && typeof first === "object")
                              gpRecord = first as Record<string, unknown>;
                          } else if (gpEntry && typeof gpEntry === "object") {
                            gpRecord = gpEntry as Record<string, unknown>;
                          }
                          if (gpRecord) {
                            groupPerPersonNum = Number(
                              gpRecord["pricePerPerson"] ??
                                gpRecord["price_per_person"] ??
                                gpRecord["pricePerHead"] ??
                                gpRecord["price"]
                            );
                          }
                        }

                        return (
                          <tr
                            key={car}
                            className="border-b border-gray-100 last:border-0"
                          >
                            <td className="py-3 px-4 font-medium text-gray-900">
                              {car}
                            </td>
                            <td className="py-3 px-4 text-center text-gray-600">
                              {capacityDisplay}
                            </td>
                            <td className="py-3 px-4 text-right font-bold text-gray-900">
                              {Number.isFinite(totalNum)
                                ? `₹${totalNum.toLocaleString("en-IN")}`
                                : "On request"}
                            </td>
                            <td className="py-3 px-4 text-right text-gray-600">
                              {Number.isFinite(groupPerPersonNum)
                                ? `₹${groupPerPersonNum.toLocaleString("en-IN")}`
                                : "-"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid md:grid-cols-2 gap-4">
              {pkg.inclusions && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">
                    Inclusions
                  </h2>
                  <ul className="space-y-2">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {pkg.exclusions && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">
                    Exclusions
                  </h2>
                  <ul className="space-y-2">
                    {pkg.exclusions.map((exc) => (
                      <li
                        key={exc}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <XCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                        {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Itinerary */}
            {pkg.itinerary && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Day-by-Day Itinerary
                </h2>
                <div className="space-y-0">
                  {(pkg.itinerary as ItineraryDay[]).map((d, idx) => (
                    <div key={idx} className="relative pl-8 pb-8 last:pb-0">
                      {/* Timeline line */}
                      {idx < pkg.itinerary.length - 1 && (
                        <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-blue-100" />
                      )}
                      {/* Timeline dot */}
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                        {d.day}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          Day {d.day}
                          {d.title ? `: ${d.title}` : ""}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2">
                          {d.description}
                        </p>
                        {d.activities && (
                          <ul className="list-disc ml-5 text-gray-500 text-sm space-y-1 mb-2">
                            {d.activities.map((act) => (
                              <li key={act}>{act}</li>
                            ))}
                          </ul>
                        )}
                        {(d.accommodation || d.meals || d.distance) && (
                          <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                            {d.accommodation && (
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                Stay: {d.accommodation}
                              </span>
                            )}
                            {d.meals && (
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                Meals: {d.meals.join(", ")}
                              </span>
                            )}
                            {d.distance && (
                              <span className="bg-gray-100 px-2 py-1 rounded">
                                {d.distance}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">
                  Book This Package
                </h3>
                <BookNowModal packageTitle={pkg.title} />
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-gray-500 text-center">
                    Or reach us directly
                  </p>
                  <a
                    href="tel:+919811244451"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-blue-200 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-sm"
                  >
                    <Phone className="h-4 w-4" />
                    +91 98112 44451
                  </a>
                  <a
                    href="https://wa.me/919811244451"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-green-200 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-colors text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Packages — internal linking boost */}
        {(() => {
          const related = allPackages
            .filter((p) => p.id !== pkg.id)
            .slice(0, 3);
          if (related.length === 0) return null;
          return (
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/packages/${r.id}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
                  >
                    {r.images?.[0] && (
                      <div className="relative h-40 overflow-hidden">
                        <SafeImage
                          src={r.images[0]}
                          alt={`${r.title} — tour package from Indirapuram, Ghaziabad | Rio Travels India`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                        {r.title}
                      </h3>
                      {r.duration && (
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {r.duration}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-semibold mt-2">
                        View Details <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
