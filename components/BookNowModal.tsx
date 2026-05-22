"use client";

import { useState } from "react";
import { Phone, MessageCircle, CheckCircle, X } from "lucide-react";
import { sendEmail } from "@/lib/email";

interface BookNowModalProps {
  packageTitle: string;
}

export default function BookNowModal({ packageTitle }: BookNowModalProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s/g, ""))) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setSubmitting(true);
    setSuccess(false);
    try {
      const message = `Name: ${form.name}\nMobile: ${form.mobile}\nPackage: ${packageTitle}`;
      await sendEmail(message);
      setSuccess(true);
      setForm({ name: "", mobile: "" });
    } catch {
      setError("Failed to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
          setSuccess(false);
          setError("");
        }}
        className="w-full px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-xl transition-colors shadow-md text-base cursor-pointer"
      >
        Book Now
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {success ? (
              <div className="text-center py-6">
                <CheckCircle className="h-14 w-14 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Booking Request Sent!
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Thank you! We&apos;ll contact you soon about{" "}
                  <strong>{packageTitle}</strong>.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Book This Package
                </h3>
                <p className="text-sm text-gray-500 mb-6">{packageTitle}</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    name="mobile"
                    type="tel"
                    placeholder="Mobile Number (10 digits)"
                    value={form.mobile}
                    onChange={(e) =>
                      setForm({ ...form, mobile: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {error && (
                    <p className="text-red-600 text-sm">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {submitting ? "Sending..." : "Submit Booking"}
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t text-center">
                  <p className="text-sm text-gray-500 mb-3">
                    Or contact us directly
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="tel:+919811244451"
                      className="flex items-center justify-center gap-2 text-blue-600 font-semibold text-sm hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      +91 98112 44451
                    </a>
                    <a
                      href="https://wa.me/919811244451"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-green-600 font-semibold text-sm hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
