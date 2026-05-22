"use client";

import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Clock,
} from "lucide-react";
import { useState } from "react";
import { sendEmail } from "@/lib/email";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 98112 44451",
    href: "tel:+919811244451",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 98112 44451",
    href: "https://wa.me/919811244451",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@riotravelsindia.com",
    href: "mailto:info@riotravelsindia.com",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Clock,
    title: "Hours",
    value: "Mon–Sun: 8 AM – 10 PM",
    href: undefined,
    color: "bg-purple-50 text-purple-600",
  },
];

export function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setError("");

    if (formData.phone && !/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ""))) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setSubmitting(true);
    const message = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
    try {
      await sendEmail(message);
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setError("Failed to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactCards.map((card) => {
            const Inner = (
              <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
                <div
                  className={`w-11 h-11 rounded-xl ${card.color} flex items-center justify-center shrink-0`}
                >
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {card.title}
                  </p>
                  <p className="text-gray-600 text-sm">{card.value}</p>
                </div>
              </div>
            );
            return card.href ? (
              <a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  card.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {Inner}
              </a>
            ) : (
              <div key={card.title}>{Inner}</div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Send Us a Message
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              We typically respond within 30 minutes during business hours.
            </p>

            {success && (
              <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-xl text-sm font-medium">
                Thank you! Your message has been sent. We&apos;ll contact you
                soon.
              </div>
            )}
            {error && (
              <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={submitting}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={submitting}
                />
              </div>
              <input
                type="tel"
                placeholder="Phone Number (10 digits)"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={submitting}
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                required
                disabled={submitting}
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Map + address */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    Our Office — Indirapuram, Ghaziabad
                  </h3>
                  <p className="text-gray-600 text-sm">
                    869-A, Nyay Khand 2, Indirapuram, Ghaziabad, Uttar Pradesh
                    201014
                  </p>
                  <a
                    href="https://www.google.com/maps/dir//RIO+TRAVELS+INDIA+869-+A+Nyay+Khand+2,+Indirapuram+Ghaziabad,+Uttar+Pradesh+201014/@28.6395855,77.3597834,16z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm font-medium hover:underline mt-2 inline-block"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm h-[380px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0011089455696!2d77.35978341744384!3d28.639585582417293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb7255a6a61d%3A0x166c827bb2d2df3e!2sRIO%20TRAVELS%20INDIA!5e0!3m2!1sen!2sin!4v1709825037197!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Rio Travels India office in Indirapuram, Ghaziabad"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
