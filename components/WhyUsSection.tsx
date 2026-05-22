"use client";

import { motion } from "framer-motion";
import {
  Plane,
  Car,
  Camera,
  Package,
  Heart,
  Building,
} from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description:
      "Reliable 24/7 airport pickup & drop from Indirapuram, Ghaziabad to IGI Airport and back. Professional drivers & comfortable vehicles.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Car,
    title: "Outstation Trips",
    description:
      "Weekend getaways & long-distance journeys from Delhi NCR. Experienced drivers, well-maintained cabs & transparent pricing.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Camera,
    title: "Delhi Sightseeing",
    description:
      "Explore Delhi's monuments, markets & culture with guided sightseeing tours. Perfect day trips from Ghaziabad & Noida.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Package,
    title: "Custom Tour Packages",
    description:
      "Tailor-made itineraries for families, groups & corporates. Flexible schedules, budget-friendly options across India.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Heart,
    title: "Marriage Doli Service",
    description:
      "Premium decorated vehicles for weddings in Indirapuram, Ghaziabad & NCR. Punctual, luxurious & ceremony-ready.",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: Building,
    title: "Corporate Travel",
    description:
      "Hassle-free corporate cab solutions for offices in Noida, Ghaziabad & Delhi NCR. Monthly billing & dedicated fleet.",
    color: "bg-indigo-50 text-indigo-600",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Travel Services from Indirapuram &amp; Delhi NCR
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From airport pickups to custom tour packages — we make travel easy,
            affordable &amp; memorable for families across Ghaziabad, Noida &amp;
            Delhi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 bg-white"
            >
              <div
                className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
