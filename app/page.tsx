import { WhyUsSection } from "@/components/WhyUsSection";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedPackages } from "@/components/FeaturedPackages";
import { GoogleRating } from "@/components/GoogleRating";
import { Testimonials } from "@/components/Testimonials";
import { LocalTrust } from "@/components/LocalTrust";
import { FAQ } from "@/components/FAQ";
import { ServiceJsonLd } from "@/components/JsonLd";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

const homepageServices = [
  {
    name: "Airport Transfer Service in Indirapuram & Ghaziabad",
    description:
      "Reliable 24/7 airport pickup & drop from Indirapuram, Ghaziabad, Noida to IGI Airport Delhi. Professional drivers, comfortable vehicles, on-time service.",
    url: "https://riotravelsindia.com/packages",
  },
  {
    name: "Outstation Cab Booking from Ghaziabad & Delhi NCR",
    description:
      "Outstation trips & weekend getaways from Ghaziabad, Noida, Delhi NCR. Manali, Rishikesh, Jaipur, Haridwar & more. Experienced drivers, transparent pricing.",
    url: "https://riotravelsindia.com/packages",
  },
  {
    name: "Delhi Sightseeing Tours from Indirapuram",
    description:
      "Guided Delhi sightseeing tours covering Red Fort, Qutub Minar, India Gate, Lotus Temple & more. Day trips from Indirapuram, Ghaziabad, Noida.",
    url: "https://riotravelsindia.com/packages",
  },
  {
    name: "Custom Tour Packages from Ghaziabad",
    description:
      "Tailor-made family vacations, honeymoon trips, group tours & pilgrimage packages from Ghaziabad, Noida & Delhi NCR. Budget-friendly, flexible itineraries.",
    url: "https://riotravelsindia.com/packages",
  },
  {
    name: "Marriage Doli Service in Indirapuram & NCR",
    description:
      "Premium decorated vehicles for weddings across Indirapuram, Ghaziabad, Noida & Delhi NCR. Punctual, luxurious & ceremony-ready doli cars.",
    url: "https://riotravelsindia.com/contact",
  },
  {
    name: "Corporate Cab Service in Noida & Ghaziabad",
    description:
      "Hassle-free corporate travel solutions for offices in Noida, Ghaziabad & Delhi NCR. Monthly billing, dedicated fleet, reliable service.",
    url: "https://riotravelsindia.com/contact",
  },
];

export default function Home() {
  return (
    <>
      <ServiceJsonLd services={homepageServices} />

      <HeroSection />
      <WhyUsSection />
      <FeaturedPackages />
      <GoogleRating />
      <Testimonials />
      <LocalTrust />

      {/* SEO content section — crawlable keyword-rich prose */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 text-center">
            Best Taxi Service &amp; Travel Agency in Indirapuram, Ghaziabad —
            Rio Travels India
          </h2>
          <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-sm md:text-base">
            <p>
              <strong>Rio Travels India</strong> is the top-rated{" "}
              <strong>taxi service in Indirapuram</strong> and{" "}
              <strong>car rental company in Ghaziabad</strong>, serving
              thousands of happy travelers across{" "}
              <strong>
                Vasundhara, Vaishali, Kaushambi, Noida, Greater Noida, Crossing
                Republik, Delhi NCR
              </strong>{" "}
              and the entire National Capital Region since 2015. Whether you
              need a <strong>cab service in Indirapuram</strong>, an{" "}
              <strong>airport taxi to IGI Airport Delhi</strong>, a weekend
              getaway to{" "}
              <strong>Rishikesh, Manali, Shimla, Nainital, or Jaipur</strong>,
              or a custom family holiday package — we make it easy, affordable,
              and memorable.
            </p>
            <p>
              Our office is conveniently located at{" "}
              <strong>
                869-A, Nyay Khand 2, Indirapuram, Ghaziabad 201014
              </strong>
              , easily accessible from areas like{" "}
              <strong>
                Rajendra Nagar Ghaziabad, Shastri Nagar Ghaziabad, Pratap Vihar,
                Mohan Nagar, Sahibabad, Raj Nagar Extension
              </strong>
              , and Delhi areas including{" "}
              <strong>
                Mayur Vihar, Patparganj, Preet Vihar, Vivek Vihar, Karol Bagh,
                Lajpat Nagar, Malviya Nagar, Rohini, Aerocity, Mahipalpur
              </strong>
              . We specialize in{" "}
              <strong>
                outstation cab bookings, Delhi airport cab booking, local taxi
                service, corporate cab service, wedding car rental, Innova
                Crysta rental, luxury SUV rental
              </strong>
              , marriage doli services, and fully customizable tour itineraries
              for families, couples, and groups.
            </p>
            <p>
              Rated <strong>4.9 stars on Google</strong> with over{" "}
              <strong>344 reviews</strong>, Rio Travels India is the most
              trusted
              <strong> taxi service in Ghaziabad</strong> and{" "}
              <strong>Delhi NCR</strong>. Our services extend to popular
              destinations like{" "}
              <strong>
                Haridwar, Rishikesh, Dehradun, Char Dham Yatra, Mussoorie,
                Nainital, Haldwani, Shimla, Kullu Manali, Agra, Mathura,
                Vrindavan, Jaipur, Lucknow, Ayodhya, Prayagraj, Varanasi,
                Chandigarh, Punjab
              </strong>
              , and more. We offer <strong>Innova Hycross luxury rental</strong>
              , <strong>tempo traveller rental</strong>, sedan and SUV car
              rental with transparent pricing, no hidden costs, and{" "}
              <strong>24x7 taxi service in Ghaziabad</strong>.
            </p>
            <p>
              Looking for a <strong>reliable taxi service near me</strong>?
              Whether it&apos;s{" "}
              <strong>
                Delhi to Haridwar taxi, Delhi to Agra cab, Delhi to Jaipur cab,
                Noida to airport taxi
              </strong>
              , or a <strong>Char Dham Yatra package from Ghaziabad</strong> —
              Rio Travels India is your trusted travel partner. We also offer{" "}
              <strong>
                chauffeur driven car rental, hourly cab rental, full day taxi
                booking, round trip taxi Delhi NCR
              </strong>
              , and <strong>verified taxi drivers</strong> for a safe and
              comfortable journey.
            </p>
            <p className="text-center">
              <Link
                href="/packages"
                className="text-blue-600 font-semibold hover:underline"
              >
                Browse our tour packages
              </Link>{" "}
              or{" "}
              <Link
                href="/contact"
                className="text-blue-600 font-semibold hover:underline"
              >
                contact us today
              </Link>{" "}
              to plan your next trip. Book online or call us for{" "}
              <strong>
                instant cab booking in Indirapuram, Ghaziabad &amp; Delhi NCR
              </strong>
              .
            </p>
          </div>
        </div>
      </section>

      <FAQ />

      {/* Floating contact buttons */}
      <div className="fixed right-4 bottom-4 flex flex-col gap-3 z-50">
        <a
          href="https://wa.me/919910994216"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg text-white hover:scale-110 transition-transform"
        >
          <MessageCircle size={22} strokeWidth={1.5} />
        </a>
        <a
          href="tel:+919910994216"
          aria-label="Call us"
          className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg text-white hover:scale-110 transition-transform"
        >
          <Phone size={22} strokeWidth={1.5} />
        </a>
      </div>
    </>
  );
}
