import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Plane,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  "Airport Transfers",
  "Outstation Trips",
  "Delhi Sightseeing",
  "Custom Tour Packages",
  "Marriage Doli Service",
  "Corporate Travel",
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Tour Packages" },
  { href: "/taxi-services", label: "Taxi & Cab Services" },
  { href: "/contact", label: "Contact Us" },
];

const areas = [
  "Indirapuram",
  "Ghaziabad",
  "Noida",
  "Greater Noida",
  "Delhi",
  "Delhi NCR",
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="Rio Travels India"
              width={140}
              height={45}
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>
          <p className="text-sm leading-relaxed">
            Rio Travels India is a top-rated travel agency based in Indirapuram,
            Ghaziabad. We offer curated tour packages, airport transfers,
            outstation trips & sightseeing services across Delhi NCR, Noida &
            Uttar Pradesh.
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href="https://facebook.com/riotravelsindia"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://instagram.com/riotravelsindia"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://wa.me/919910994216"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <Plane className="h-4 w-4 text-amber-400" />
            Our Services
          </h3>
          <ul className="space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service}>
                <Link
                  href="/packages"
                  className="hover:text-amber-400 transition-colors"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links + Areas */}
        <div>
          <h3 className="text-white font-bold text-base mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm mb-6">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <h4 className="text-white font-bold text-sm mb-2">Areas We Serve</h4>
          <p className="text-sm leading-relaxed">{areas.join(" • ")}</p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold text-base mb-4">Contact Us</h3>
          <address className="not-italic space-y-3 text-sm">
            <a
              href="tel:+919910994216"
              className="flex items-start gap-3 hover:text-amber-400 transition-colors"
            >
              <Phone size={16} className="mt-0.5 shrink-0" />
              +91 99109 94216
            </a>
            <a
              href="tel:+919999050903"
              className="flex items-start gap-3 hover:text-amber-400 transition-colors"
            >
              <Phone size={16} className="mt-0.5 shrink-0" />
              +91 99990 50903
            </a>
            <a
              href="https://wa.me/919910994216"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-green-400 transition-colors"
            >
              <MessageCircle size={16} className="mt-0.5 shrink-0" />
              WhatsApp Us
            </a>
            <a
              href="mailto:info@riotravelsindia.com"
              className="flex items-start gap-3 hover:text-amber-400 transition-colors"
            >
              <Mail size={16} className="mt-0.5 shrink-0" />
              info@riotravelsindia.com
            </a>
            <a
              href="https://www.google.com/maps/dir//RIO+TRAVELS+INDIA+869-+A+Nyay+Khand+2,+Indirapuram+Ghaziabad,+Uttar+Pradesh+201014/@28.6395855,77.3597834,16z"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-amber-400 transition-colors"
            >
              <MapPin size={16} className="mt-0.5 shrink-0" />
              869-A, Nyay Khand 2, Indirapuram, Ghaziabad, UP 201014
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Rio Travels India. All rights
            reserved.
          </p>
          <p>
            Travel Agency in Indirapuram, Ghaziabad | Serving Noida &amp; Delhi
            NCR
          </p>
        </div>
      </div>
    </footer>
  );
}
