"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, ArrowRight, MapPin, Star } from "lucide-react";
import { getSiteConfig } from "@/lib/packages";

// Self-hosted cab/taxi hero image. Owner can override anytime from Firebase:
// set siteConfig/heroImage to any image URL (no code deploy needed).
const DEFAULT_HERO_IMAGE = "/hero-cab.jpg";

export function HeroSection() {
  const [heroImage, setHeroImage] = useState(DEFAULT_HERO_IMAGE);

  useEffect(() => {
    getSiteConfig().then((cfg) => {
      if (cfg.heroImage && cfg.heroImage.trim()) {
        setHeroImage(cfg.heroImage.trim());
      }
    });
  }, []);

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image with overlay — editable via Firebase siteConfig/heroImage */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${heroImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 via-blue-800/70 to-blue-900/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          {/* Location badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-sm mb-6"
          >
            <MapPin className="h-4 w-4 text-amber-400" />
            Indirapuram, Ghaziabad — Serving Delhi NCR
          </motion.div>

          {/* H1 — primary SEO heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
          >
            Best Travel Agency in{" "}
            <span className="text-amber-400">Indirapuram</span> &amp; Delhi NCR
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed"
          >
            Affordable tour packages, airport transfers, outstation trips &amp;
            Delhi sightseeing from Ghaziabad, Noida &amp; NCR. Trusted by 250+
            happy travelers.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/packages"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-xl transition-colors text-lg shadow-lg shadow-amber-500/25"
            >
              Explore Packages
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="tel:+919910994216"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white font-bold rounded-xl transition-colors text-lg border border-white/30"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mt-10 text-white/80 text-sm"
          >
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span>4.9 on Tripadvisor</span>
            </div>
            <span className="hidden sm:inline">|</span>
            <span>250+ Happy Travelers</span>
            <span className="hidden sm:inline">|</span>
            <span>Trusted Since 2015</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
