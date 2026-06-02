import { ref, get } from "firebase/database";
import { db } from "./firebase";
import { localPackages } from "./local-packages";
import { localReviews } from "./local-reviews";

export interface Package {
  id: string;
  title: string;
  description: string;
  // price object where key is car type and value contains capacity and total
  price: Record<string, { capacity?: number; total?: number }>;
  // optional group pricing with similar structure
  groupPricing?: Record<string, unknown>;
  duration: string;
  images: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: {
    day: number;
    description: string;
  }[];
}

function getLocalPackages(): Package[] {
  return Object.entries(localPackages).map(([key, val]) => ({
    id: key,
    ...val,
  })) as Package[];
}

export async function getPackages(): Promise<Package[]> {
  try {
    const packagesRef = ref(db, "packagesv2");
    const snapshot = await get(packagesRef);

    if (snapshot.exists()) {
      const packagesData = snapshot.val();
      const firebasePackages = Object.keys(packagesData).map((key) => ({
        id: key,
        ...packagesData[key],
      }));
      // Merge: Firebase packages + local packages (local fills gaps)
      const fbIds = new Set(firebasePackages.map((p) => p.id));
      const localOnly = getLocalPackages().filter((p) => !fbIds.has(p.id));
      return [...firebasePackages, ...localOnly];
    }

    // Firebase empty — return all local packages
    return getLocalPackages();
  } catch (error) {
    console.error("Error fetching packages, using local data:", error);
    return getLocalPackages();
  }
}

export async function getPackageById(id: string): Promise<Package | null> {
  try {
    const packageRef = ref(db, `packagesv2/${id}`);
    const snapshot = await get(packageRef);

    if (snapshot.exists()) {
      return { id, ...snapshot.val() };
    }

    // Fallback to local
    if (id in localPackages) {
      return { id, ...localPackages[id] } as Package;
    }

    return null;
  } catch (error) {
    console.error("Error fetching package, checking local:", error);
    if (id in localPackages) {
      return { id, ...localPackages[id] } as Package;
    }
    return null;
  }
}

export async function getTestimonials(): Promise<
  { name: string; quote: string; destination?: string; timeAgo?: string }[]
> {
  try {
    const testimonialsRef = ref(db, "testinomial");
    const snapshot = await get(testimonialsRef);
    let firebaseReviews: { name: string; quote: string }[] = [];
    if (snapshot.exists()) {
      const data = snapshot.val();
      if (Array.isArray(data)) {
        firebaseReviews = data.filter((item) => item && item.name && item.quote);
      } else if (typeof data === "object" && data !== null) {
        firebaseReviews = Object.values(data).filter(
          (item) =>
            item &&
            typeof item === "object" &&
            "name" in item &&
            "quote" in item,
        ) as { name: string; quote: string }[];
      }
    }
    // Merge: Firebase first, then local (deduplicate by name)
    const seen = new Set(firebaseReviews.map((r) => r.name));
    const localOnly = localReviews.filter((r) => !seen.has(r.name));
    return [...firebaseReviews, ...localOnly];
  } catch (error) {
    console.error("Error fetching testimonials, using local:", error);
    return localReviews;
  }
}
