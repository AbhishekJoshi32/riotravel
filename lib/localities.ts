export interface Locality {
  slug: string;
  name: string;
  city: string;
  region: string;
}

/**
 * 100+ localities across Delhi NCR for programmatic SEO pages.
 * Each generates /areas/[slug] with unique meta, H1, and content.
 */
export const localities: Locality[] = [
  // Ghaziabad
  { slug: "indirapuram", name: "Indirapuram", city: "Ghaziabad", region: "UP" },
  { slug: "vaishali", name: "Vaishali", city: "Ghaziabad", region: "UP" },
  { slug: "kaushambi", name: "Kaushambi", city: "Ghaziabad", region: "UP" },
  { slug: "vasundhara", name: "Vasundhara", city: "Ghaziabad", region: "UP" },
  { slug: "crossing-republik", name: "Crossing Republik", city: "Ghaziabad", region: "UP" },
  { slug: "raj-nagar-extension", name: "Raj Nagar Extension", city: "Ghaziabad", region: "UP" },
  { slug: "ghaziabad-city", name: "Ghaziabad City", city: "Ghaziabad", region: "UP" },
  { slug: "sahibabad", name: "Sahibabad", city: "Ghaziabad", region: "UP" },
  { slug: "loni", name: "Loni", city: "Ghaziabad", region: "UP" },
  { slug: "mohan-nagar", name: "Mohan Nagar", city: "Ghaziabad", region: "UP" },
  { slug: "wave-city", name: "Wave City", city: "Ghaziabad", region: "UP" },
  { slug: "govindpuram", name: "Govindpuram", city: "Ghaziabad", region: "UP" },
  { slug: "siddharth-vihar", name: "Siddharth Vihar", city: "Ghaziabad", region: "UP" },
  { slug: "nehru-nagar-ghaziabad", name: "Nehru Nagar", city: "Ghaziabad", region: "UP" },
  { slug: "pratap-vihar", name: "Pratap Vihar", city: "Ghaziabad", region: "UP" },

  // Noida
  { slug: "noida-sector-18", name: "Sector 18", city: "Noida", region: "UP" },
  { slug: "noida-sector-62", name: "Sector 62", city: "Noida", region: "UP" },
  { slug: "noida-sector-15", name: "Sector 15", city: "Noida", region: "UP" },
  { slug: "noida-sector-50", name: "Sector 50", city: "Noida", region: "UP" },
  { slug: "noida-sector-63", name: "Sector 63", city: "Noida", region: "UP" },
  { slug: "noida-sector-76", name: "Sector 76", city: "Noida", region: "UP" },
  { slug: "noida-sector-137", name: "Sector 137", city: "Noida", region: "UP" },
  { slug: "noida-sector-128", name: "Sector 128", city: "Noida", region: "UP" },
  { slug: "noida-city-center", name: "Noida City Center", city: "Noida", region: "UP" },
  { slug: "noida-expressway", name: "Noida Expressway", city: "Noida", region: "UP" },

  // Greater Noida
  { slug: "greater-noida", name: "Greater Noida", city: "Greater Noida", region: "UP" },
  { slug: "greater-noida-west", name: "Greater Noida West (Noida Extension)", city: "Greater Noida", region: "UP" },
  { slug: "pari-chowk", name: "Pari Chowk", city: "Greater Noida", region: "UP" },
  { slug: "knowledge-park", name: "Knowledge Park", city: "Greater Noida", region: "UP" },
  { slug: "alpha-greater-noida", name: "Alpha", city: "Greater Noida", region: "UP" },

  // East Delhi
  { slug: "laxmi-nagar", name: "Laxmi Nagar", city: "East Delhi", region: "Delhi" },
  { slug: "preet-vihar", name: "Preet Vihar", city: "East Delhi", region: "Delhi" },
  { slug: "nirman-vihar", name: "Nirman Vihar", city: "East Delhi", region: "Delhi" },
  { slug: "anand-vihar", name: "Anand Vihar", city: "East Delhi", region: "Delhi" },
  { slug: "ip-extension", name: "IP Extension", city: "East Delhi", region: "Delhi" },
  { slug: "mayur-vihar", name: "Mayur Vihar", city: "East Delhi", region: "Delhi" },
  { slug: "patparganj", name: "Patparganj", city: "East Delhi", region: "Delhi" },
  { slug: "pandav-nagar", name: "Pandav Nagar", city: "East Delhi", region: "Delhi" },
  { slug: "shakarpur", name: "Shakarpur", city: "East Delhi", region: "Delhi" },
  { slug: "vivek-vihar", name: "Vivek Vihar", city: "East Delhi", region: "Delhi" },
  { slug: "dilshad-garden", name: "Dilshad Garden", city: "East Delhi", region: "Delhi" },

  // North East Delhi
  { slug: "seelampur", name: "Seelampur", city: "North East Delhi", region: "Delhi" },
  { slug: "welcome", name: "Welcome", city: "North East Delhi", region: "Delhi" },
  { slug: "jyoti-nagar", name: "Jyoti Nagar", city: "North East Delhi", region: "Delhi" },

  // South Delhi
  { slug: "saket", name: "Saket", city: "South Delhi", region: "Delhi" },
  { slug: "hauz-khas", name: "Hauz Khas", city: "South Delhi", region: "Delhi" },
  { slug: "greater-kailash", name: "Greater Kailash", city: "South Delhi", region: "Delhi" },
  { slug: "lajpat-nagar", name: "Lajpat Nagar", city: "South Delhi", region: "Delhi" },
  { slug: "defence-colony", name: "Defence Colony", city: "South Delhi", region: "Delhi" },
  { slug: "green-park", name: "Green Park", city: "South Delhi", region: "Delhi" },
  { slug: "vasant-kunj", name: "Vasant Kunj", city: "South Delhi", region: "Delhi" },
  { slug: "nehru-place", name: "Nehru Place", city: "South Delhi", region: "Delhi" },
  { slug: "malviya-nagar", name: "Malviya Nagar", city: "South Delhi", region: "Delhi" },

  // West Delhi
  { slug: "dwarka", name: "Dwarka", city: "West Delhi", region: "Delhi" },
  { slug: "janakpuri", name: "Janakpuri", city: "West Delhi", region: "Delhi" },
  { slug: "rajouri-garden", name: "Rajouri Garden", city: "West Delhi", region: "Delhi" },
  { slug: "tilak-nagar", name: "Tilak Nagar", city: "West Delhi", region: "Delhi" },
  { slug: "uttam-nagar", name: "Uttam Nagar", city: "West Delhi", region: "Delhi" },
  { slug: "vikaspuri", name: "Vikaspuri", city: "West Delhi", region: "Delhi" },
  { slug: "paschim-vihar", name: "Paschim Vihar", city: "West Delhi", region: "Delhi" },
  { slug: "punjabi-bagh", name: "Punjabi Bagh", city: "West Delhi", region: "Delhi" },

  // North Delhi
  { slug: "pitampura", name: "Pitampura", city: "North Delhi", region: "Delhi" },
  { slug: "rohini", name: "Rohini", city: "North Delhi", region: "Delhi" },
  { slug: "model-town", name: "Model Town", city: "North Delhi", region: "Delhi" },
  { slug: "civil-lines", name: "Civil Lines", city: "North Delhi", region: "Delhi" },
  { slug: "ashok-vihar", name: "Ashok Vihar", city: "North Delhi", region: "Delhi" },
  { slug: "shalimar-bagh", name: "Shalimar Bagh", city: "North Delhi", region: "Delhi" },

  // Central Delhi
  { slug: "connaught-place", name: "Connaught Place", city: "Central Delhi", region: "Delhi" },
  { slug: "karol-bagh", name: "Karol Bagh", city: "Central Delhi", region: "Delhi" },
  { slug: "paharganj", name: "Paharganj", city: "Central Delhi", region: "Delhi" },
  { slug: "rajendra-place", name: "Rajendra Place", city: "Central Delhi", region: "Delhi" },

  // South West Delhi
  { slug: "gurugram", name: "Gurugram (Gurgaon)", city: "Gurugram", region: "Haryana" },
  { slug: "mg-road-gurugram", name: "MG Road", city: "Gurugram", region: "Haryana" },
  { slug: "dlf-cyber-city", name: "DLF Cyber City", city: "Gurugram", region: "Haryana" },
  { slug: "sohna-road", name: "Sohna Road", city: "Gurugram", region: "Haryana" },
  { slug: "golf-course-road", name: "Golf Course Road", city: "Gurugram", region: "Haryana" },
  { slug: "sector-56-gurugram", name: "Sector 56", city: "Gurugram", region: "Haryana" },

  // Faridabad
  { slug: "faridabad", name: "Faridabad", city: "Faridabad", region: "Haryana" },
  { slug: "ballabgarh", name: "Ballabgarh", city: "Faridabad", region: "Haryana" },
  { slug: "greater-faridabad", name: "Greater Faridabad", city: "Faridabad", region: "Haryana" },

  // Meerut & nearby
  { slug: "meerut", name: "Meerut", city: "Meerut", region: "UP" },
  { slug: "hapur", name: "Hapur", city: "Hapur", region: "UP" },
  { slug: "bulandshahr", name: "Bulandshahr", city: "Bulandshahr", region: "UP" },

  // More Ghaziabad neighborhoods
  { slug: "ahinsa-khand", name: "Ahinsa Khand", city: "Ghaziabad", region: "UP" },
  { slug: "nyay-khand", name: "Nyay Khand", city: "Ghaziabad", region: "UP" },
  { slug: "shakti-khand", name: "Shakti Khand", city: "Ghaziabad", region: "UP" },
  { slug: "niti-khand", name: "Niti Khand", city: "Ghaziabad", region: "UP" },
  { slug: "abhay-khand", name: "Abhay Khand", city: "Ghaziabad", region: "UP" },
  { slug: "shipra-suncity", name: "Shipra Suncity", city: "Ghaziabad", region: "UP" },
  { slug: "gyan-khand", name: "Gyan Khand", city: "Ghaziabad", region: "UP" },

  // Misc
  { slug: "new-delhi", name: "New Delhi", city: "New Delhi", region: "Delhi" },
  { slug: "south-extension", name: "South Extension", city: "South Delhi", region: "Delhi" },
  { slug: "khan-market", name: "Khan Market", city: "Central Delhi", region: "Delhi" },
  { slug: "sarita-vihar", name: "Sarita Vihar", city: "South Delhi", region: "Delhi" },
  { slug: "jasola", name: "Jasola", city: "South Delhi", region: "Delhi" },
  { slug: "okhla", name: "Okhla", city: "South Delhi", region: "Delhi" },
  { slug: "noida-sector-44", name: "Sector 44", city: "Noida", region: "UP" },
  { slug: "botanical-garden", name: "Botanical Garden", city: "Noida", region: "UP" },
];

export function getLocalityBySlug(slug: string): Locality | undefined {
  return localities.find((l) => l.slug === slug);
}
