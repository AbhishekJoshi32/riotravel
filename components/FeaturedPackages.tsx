"use client";

import { useEffect, useState } from "react";
import { getPackages, Package } from "@/lib/packages";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, CheckCircle } from "lucide-react";

function PackageCard({ pkg }: { pkg: Package }) {
  let minPrice = 0;
  const priceObj = pkg.price as
    | Record<string, { capacity?: number; total?: number }>
    | undefined;
  if (priceObj && typeof priceObj === "object") {
    const totals = Object.values(priceObj)
      .map((e) =>
        e && typeof e === "object" && "total" in e
          ? Number(e.total)
          : NaN
      )
      .filter((n) => !Number.isNaN(n));
    if (totals.length) minPrice = Math.min(...totals);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        {pkg.images?.[0] && (
          <Image
            src={pkg.images[0]}
            alt={`${pkg.title} — tour package from Indirapuram`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {/* Duration chip */}
        {pkg.duration && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-700">
            <Clock className="h-3.5 w-3.5" />
            {pkg.duration}
          </div>
        )}
        {/* Price badge */}
        {minPrice > 0 && (
          <div className="absolute bottom-3 right-3 px-4 py-1.5 bg-amber-500 text-white font-bold rounded-lg text-sm shadow-lg">
            From ₹{minPrice.toLocaleString("en-IN")}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {pkg.title}
        </h3>
        {/* Inclusions preview */}
        <ul className="space-y-1.5 mb-4">
          {pkg.inclusions?.slice(0, 3).map((inc, i) => (
            <li
              key={i}
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
              {inc}
            </li>
          ))}
        </ul>
        <Link
          href={`/packages/${pkg.id}`}
          className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}

export function FeaturedPackages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPackages().then((data) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const featured = data.some((p) => (p as any).featured)
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data.filter((p) => (p as any).featured)
        : data.slice(0, 3);
      setPackages(featured);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Popular Tour Packages
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
              >
                <div className="h-52 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-full" />
                  <div className="h-4 bg-gray-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Top Picks
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Popular Tour Packages
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked travel experiences from Indirapuram, Ghaziabad — perfect
            for families, couples &amp; groups.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            View All Packages
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
