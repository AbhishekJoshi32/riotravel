/**
 * SEO keyword generator for Rio Travels India.
 *
 * Programmatically builds 500+ keyword permutations from:
 *   service types × areas/localities  (e.g. "taxi service in Indirapuram")
 *   origins × outstation destinations  (e.g. "Delhi to Haridwar taxi")
 *   vehicle types × service phrases    (e.g. "Innova Crysta on rent in Ghaziabad")
 *
 * Used by:
 *   - /taxi-services page (visible, crawlable content)
 *   - page & layout metadata keyword arrays
 */

// ── Service phrase variations (the core "what") ──────────────────────────────
export const serviceTypes = [
  "taxi service",
  "cab service",
  "car rental",
  "taxi for hire",
  "cab booking",
  "taxi hire",
  "rent a cab",
  "car hire",
  "taxi rental",
  "online cab booking",
  "taxi on rent",
  "tourist taxi",
  "chauffeur driven car",
  "car on rent",
  "outstation taxi",
  "airport taxi",
];

// ── NCR areas / localities (the "where" for local intent) ────────────────────
export const ncrAreas = [
  "Indirapuram",
  "Vaishali",
  "Kaushambi",
  "Vasundhara",
  "Crossing Republik",
  "Raj Nagar Extension",
  "Ghaziabad",
  "Sahibabad",
  "Mohan Nagar",
  "Pratap Vihar",
  "Wave City",
  "Siddharth Vihar",
  "Noida",
  "Noida Sector 18",
  "Noida Sector 62",
  "Noida Sector 137",
  "Greater Noida",
  "Greater Noida West",
  "Noida Extension",
  "Mayur Vihar",
  "Patparganj",
  "Preet Vihar",
  "Laxmi Nagar",
  "Anand Vihar",
  "Vivek Vihar",
  "IP Extension",
  "Dilshad Garden",
  "Karol Bagh",
  "Lajpat Nagar",
  "Saket",
  "Dwarka",
  "Rohini",
  "Pitampura",
  "Connaught Place",
  "Aerocity",
  "Mahipalpur",
  "Nehru Place",
  "Vasant Kunj",
  "Janakpuri",
  "Rajouri Garden",
  "Gurgaon",
  "Faridabad",
  "Delhi",
  "New Delhi",
  "Delhi NCR",
];

// ── Outstation destinations (the "where to" for long-distance intent) ────────
export const destinations = [
  "Haridwar",
  "Rishikesh",
  "Dehradun",
  "Mussoorie",
  "Nainital",
  "Haldwani",
  "Jim Corbett",
  "Ranikhet",
  "Almora",
  "Kedarnath",
  "Badrinath",
  "Gangotri",
  "Yamunotri",
  "Char Dham",
  "Auli",
  "Shimla",
  "Manali",
  "Kullu",
  "Dharamshala",
  "Dalhousie",
  "Chandigarh",
  "Amritsar",
  "Jaipur",
  "Jodhpur",
  "Udaipur",
  "Jaisalmer",
  "Pushkar",
  "Ajmer",
  "Agra",
  "Mathura",
  "Vrindavan",
  "Ayodhya",
  "Prayagraj",
  "Varanasi",
  "Lucknow",
  "Kanpur",
  "Khatu Shyam",
  "Salasar",
  "Neemrana",
  "Jim Corbett National Park",
  "Mussoorie Dhanaulti",
  "Kasauli",
  "Mukteshwar",
  "Bhimtal",
];

// ── Origins for outstation route keywords ────────────────────────────────────
export const origins = [
  "Delhi",
  "Ghaziabad",
  "Indirapuram",
  "Noida",
  "Greater Noida",
];

// ── Vehicle types (the "with what") ──────────────────────────────────────────
export const vehicleTypes = [
  "Sedan",
  "SUV",
  "Innova Crysta",
  "Innova Hycross",
  "Toyota Innova",
  "Ertiga",
  "Swift Dzire",
  "Toyota Etios",
  "Tempo Traveller",
  "Force Urbania",
  "12 seater Tempo Traveller",
  "17 seater Tempo Traveller",
  "26 seater bus",
  "Luxury car",
  "Mini bus",
];

function unique(arr: string[]): string[] {
  return Array.from(new Set(arr));
}

/** "{service} in {area}" — local intent permutations */
export function generateAreaKeywords(): string[] {
  const out: string[] = [];
  for (const area of ncrAreas) {
    for (const svc of serviceTypes) {
      out.push(`${svc} in ${area}`);
    }
  }
  return unique(out);
}

/** "{origin} to {destination} taxi/cab/car rental" — route permutations */
export function generateRouteKeywords(): string[] {
  const out: string[] = [];
  const routePhrases = ["taxi", "cab", "car rental", "taxi service", "cab booking"];
  for (const dest of destinations) {
    for (const origin of origins) {
      for (const phrase of routePhrases) {
        out.push(`${origin} to ${dest} ${phrase}`);
      }
    }
  }
  return unique(out);
}

/** "{vehicle} on rent / for hire in {city}" — vehicle permutations */
export function generateVehicleKeywords(): string[] {
  const out: string[] = [];
  const cities = ["Indirapuram", "Ghaziabad", "Noida", "Delhi NCR", "Delhi"];
  const vehiclePhrases = ["on rent", "for hire", "rental", "taxi service", "for outstation"];
  for (const vehicle of vehicleTypes) {
    for (const city of cities) {
      for (const phrase of vehiclePhrases) {
        out.push(`${vehicle} ${phrase} in ${city}`);
      }
    }
  }
  return unique(out);
}

/** "{service} for {destination}" — pilgrimage / tour intent permutations */
export function generateTourKeywords(): string[] {
  const out: string[] = [];
  const tourPhrases = ["tour package", "taxi package", "cab package", "tour from Delhi", "trip from Ghaziabad"];
  for (const dest of destinations) {
    for (const phrase of tourPhrases) {
      out.push(`${dest} ${phrase}`);
    }
  }
  return unique(out);
}

/** Brand + intent permutations */
export const brandKeywords = [
  "Rio Travels India",
  "Rio Travels India taxi service",
  "Rio Travels India car rental",
  "Rio Travels India cab booking",
  "Rio Travels India Indirapuram",
  "Rio Travels India Ghaziabad",
  "Rio Travels India outstation taxi",
  "Rio Travels India Char Dham Yatra",
  "best taxi service near me",
  "best cab service near me",
  "taxi service near me",
  "cab service near me",
  "car rental near me",
  "24x7 taxi service",
  "affordable taxi service",
  "reliable cab service",
  "cheapest taxi service Delhi NCR",
  "verified taxi drivers",
  "AC taxi service",
  "one way taxi service",
  "round trip taxi",
  "full day taxi rental",
  "half day cab booking",
  "hourly car rental",
  "local taxi service",
  "corporate cab service",
  "wedding car rental",
  "marriage doli service",
  "airport pickup and drop",
  "railway station taxi",
];

/** All keywords combined and deduped */
export function getAllKeywords(): string[] {
  return unique([
    ...brandKeywords,
    ...generateAreaKeywords(),
    ...generateRouteKeywords(),
    ...generateVehicleKeywords(),
    ...generateTourKeywords(),
  ]);
}
