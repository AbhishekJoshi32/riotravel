"use client";

import Image from "next/image";
import Link from "next/link";
import { Package } from "@/lib/packages";
import { Clock, ArrowRight, CheckCircle } from "lucide-react";

function getMinPrice(pkg: Package): number {
  const priceObj = pkg.price as
    | Record<string, { capacity?: number; total?: number }>
    | undefined;
  if (!priceObj || typeof priceObj !== "object") return 0;
  const totals = Object.values(priceObj)
    .map((e) =>
      e && typeof e === "object" && "total" in e ? Number(e.total) : NaN
    )
    .filter((n) => !Number.isNaN(n));
  return totals.length ? Math.min(...totals) : 0;
}

export function Packages({ packages }: { packages: Package[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 max-w-7xl mx-auto">
      {packages.map((pkg) => {
        const minPrice = getMinPrice(pkg);
        return (
          <div
            key={pkg.id}
            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              {pkg.images?.[0] && (
                <Image
                  src={pkg.images[0]}
                  alt={`${pkg.title} — tour package from Rio Travels India, Indirapuram`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              {pkg.duration && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-700">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.duration}
                </div>
              )}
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
          </div>
        );
      })}
    </div>
  );
}
