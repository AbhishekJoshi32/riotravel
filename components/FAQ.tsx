"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQJsonLd } from "./JsonLd";
import Link from "next/link";

const faqs = [
  {
    question:
      "What areas does Rio Travels India serve from Indirapuram?",
    answer:
      "We serve all of Indirapuram, Ghaziabad, Vaishali, Kaushambi, Vasundhara, Noida, Greater Noida, Delhi, and the entire NCR region. Our office is located at 869-A, Nyay Khand 2, Indirapuram.",
  },
  {
    question: "How do I book a tour package or cab from Ghaziabad?",
    answer:
      "You can book online through our website, call us at +91 99109 94216, or WhatsApp us anytime. We respond within 30 minutes during business hours. Visit our packages page to browse options.",
  },
  {
    question: "Do you offer airport transfer services from Indirapuram?",
    answer:
      "Yes! We provide 24/7 airport pickup and drop services from Indirapuram and nearby areas to IGI Airport (Delhi). Our drivers are punctual and vehicles are well-maintained.",
  },
  {
    question: "What types of tour packages do you offer?",
    answer:
      "We offer family vacation packages, honeymoon trips, group tours, weekend getaways (Rishikesh, Manali, Jaipur), pilgrimage tours, and fully customizable itineraries based on your budget. Check our tour packages page for current deals.",
  },
  {
    question: "Are your prices affordable compared to other agencies in Ghaziabad?",
    answer:
      "Absolutely. We offer competitive pricing with transparent billing — no hidden costs. Check our packages page for current rates or contact us for a custom quote.",
  },
  {
    question: "Do you provide marriage doli service in NCR?",
    answer:
      "Yes, we offer premium marriage doli services across Indirapuram, Ghaziabad, Noida, and Delhi NCR. Our vehicles are beautifully decorated and our drivers understand wedding ceremony timelines.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <FAQJsonLd faqs={faqs} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Common questions from travelers in Indirapuram, Ghaziabad &amp; Delhi
            NCR.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                      {faq.answer.includes("packages page") ? (
                        <>
                          {faq.answer.split("packages page")[0]}
                          <Link href="/packages" className="text-blue-600 font-medium hover:underline">packages page</Link>
                          {faq.answer.split("packages page")[1]}
                        </>
                      ) : faq.answer.includes("contact us") ? (
                        <>
                          {faq.answer.split("contact us")[0]}
                          <Link href="/contact" className="text-blue-600 font-medium hover:underline">contact us</Link>
                          {faq.answer.split("contact us")[1]}
                        </>
                      ) : (
                        faq.answer
                      )}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
