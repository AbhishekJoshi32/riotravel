"use client";

import { Star, ExternalLink } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const ratings = [
  {
    platform: "Google",
    rating: 4.9,
    reviews: 344,
    logo: "/logos/google.svg",
    link: "https://g.page/r/CT7f0rJ7gmwWEAI/review",
    bg: "bg-white",
    accent: "text-blue-600",
  },
  {
    platform: "Tripadvisor",
    rating: 4.9,
    reviews: 180,
    logo: "https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg",
    link: "https://www.tripadvisor.in/UserReviewEdit-g1062901-d12524915-Rio_Travels_India-Ghaziabad_Ghaziabad_District_Uttar_Pradesh.html",
    bg: "bg-white",
    accent: "text-[#00AF87]",
  },
  {
    platform: "Facebook",
    rating: 4.7,
    reviews: 120,
    logo: "/logos/facebook.svg",
    link: "https://www.facebook.com/riotravels123/reviews",
    bg: "bg-white",
    accent: "text-[#1877F2]",
  },
];

function AnimatedCounter({
  end,
  suffix = "",
}: {
  end: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frame: number;
    const duration = 1500;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function GoogleRating() {
  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Trusted by Travelers Across Delhi NCR
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Rated the best travel agency in Indirapuram, Ghaziabad on every
            major review platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ratings.map((platform, index) => (
            <motion.div
              key={platform.platform}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${platform.bg} rounded-2xl p-8 text-center shadow-lg`}
            >
              <div className="h-8 mb-5 flex items-center justify-center">
                <Image
                  src={platform.logo}
                  alt={`${platform.platform} reviews for Rio Travels India`}
                  width={120}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <div className="text-4xl font-extrabold text-gray-900 mb-1">
                {platform.rating}
              </div>
              <p className="text-gray-600 mb-5">
                Based on{" "}
                <span className="font-bold">
                  <AnimatedCounter end={platform.reviews} suffix="+" />
                </span>{" "}
                reviews
              </p>

              <a
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm font-semibold ${platform.accent} hover:underline`}
              >
                Write a Review
                <ExternalLink className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
