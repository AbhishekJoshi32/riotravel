"use client";

import { motion } from "framer-motion";
import { MapPin, Shield, Clock, Users } from "lucide-react";

const stats = [
  { icon: Users, label: "Happy Travelers", value: "250+" },
  { icon: Clock, label: "Years of Service", value: "9+" },
  { icon: Shield, label: "Tripadvisor Rating", value: "4.9" },
  { icon: MapPin, label: "Areas Covered", value: "6+" },
];

export function LocalTrust() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              Local &amp; Trusted
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-5">
              Proudly Serving Indirapuram, Ghaziabad &amp; Delhi NCR
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Based in the heart of Indirapuram (Nyay Khand 2), Rio Travels
              India has been the go-to travel agency for families in Ghaziabad,
              Noida, Greater Noida, and across Delhi NCR since 2015. We
              understand the travel needs of our local community — from weekend
              getaways to custom family holidays.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our office is easily accessible from Indirapuram Metro Station,
              Vaishali, Kaushambi, Vasundhara, and Crossing Republik. Drop by or
              call us anytime!
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <stat.icon className="h-6 w-6 text-blue-600 mb-2" />
                  <div className="text-2xl font-extrabold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0011089455696!2d77.35978341744384!3d28.639585582417293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb7255a6a61d%3A0x166c827bb2d2df3e!2sRIO%20TRAVELS%20INDIA!5e0!3m2!1sen!2sin!4v1709825037197!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Rio Travels India office location in Indirapuram, Ghaziabad"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
