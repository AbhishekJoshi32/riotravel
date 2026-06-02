"use client";

import { useEffect, useState } from "react";
import { getTestimonials } from "@/lib/packages";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { ReviewJsonLd } from "./JsonLd";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const avatarColors = [
  "bg-blue-500",
  "bg-green-500",
  "bg-amber-500",
  "bg-red-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-orange-500",
  "bg-cyan-500",
];

function getColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++)
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

interface TestimonialData {
  name: string;
  quote: string;
  destination?: string;
  timeAgo?: string;
}

const INITIAL_COUNT = 9;
const LOAD_MORE_COUNT = 9;

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  useEffect(() => {
    getTestimonials()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(
            data.filter(
              (t: { name?: string; quote?: string }) => t?.name && t?.quote
            ) as TestimonialData[]
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const showMore = () => setVisibleCount((prev) => prev + LOAD_MORE_COUNT);
  const showLess = () => setVisibleCount(INITIAL_COUNT);
  const hasMore = visibleCount < testimonials.length;
  const isExpanded = visibleCount > INITIAL_COUNT;

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
            What Our Travelers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                <div className="h-4 bg-gray-100 rounded w-full mb-2" />
                <div className="h-4 bg-gray-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50" id="reviews">
      <ReviewJsonLd reviews={testimonials} />
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Real reviews from happy families &amp; travelers across Indirapuram,
            Ghaziabad &amp; Delhi NCR.
          </p>

          {/* Google Rating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md border border-gray-100"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50">
              <GoogleIcon className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-gray-900">4.9</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <span className="text-sm text-gray-500">344 reviews</span>
          </motion.div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {testimonials.slice(0, visibleCount).map((t, index) => (
              <motion.div
                key={t.name + index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (index % LOAD_MORE_COUNT) * 0.06 }}
                layout
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-50 hover:border-blue-100 group"
              >
                {/* Quote icon */}
                <Quote className="h-8 w-8 text-blue-100 mb-3 group-hover:text-blue-200 transition-colors" />

                {/* Review text */}
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Destination badge */}
                {t.destination && (
                  <div className="flex items-center gap-1.5 mb-4">
                    <MapPin className="h-3.5 w-3.5 text-blue-500" />
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {t.destination}
                    </span>
                  </div>
                )}

                {/* Reviewer info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${getColor(t.name)} flex items-center justify-center text-white font-bold text-sm shadow-sm`}
                    >
                      {t.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {t.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star
                              key={i}
                              className="h-3 w-3 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                        {t.timeAgo && (
                          <span className="text-[11px] text-gray-400">{t.timeAgo}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <GoogleIcon className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Less Buttons */}
        <div className="flex justify-center mt-10 gap-3">
          {hasMore && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={showMore}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              Show More Reviews
              <ChevronDown className="h-4 w-4" />
            </motion.button>
          )}
          {isExpanded && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={showLess}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm"
            >
              Show Less
              <ChevronUp className="h-4 w-4" />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
