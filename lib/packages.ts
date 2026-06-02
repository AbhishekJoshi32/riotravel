import { ref, get } from "firebase/database";
import { db } from "./firebase";
import { localPackages } from "./local-packages";
import { localReviews } from "./local-reviews";
import { packageImages } from "./package-images";

/**
 * Override a package's hero image with the self-hosted, destination-accurate
 * image in public/packages/ when one exists. This keeps images relatable and
 * reliable regardless of what (often generic) image Firebase holds.
 */
function withCuratedImage<T extends { id: string; images?: string[] }>(pkg: T): T {
  const curated = packageImages[pkg.id];
  if (curated) {
    const rest = (pkg.images || []).filter((src) => src !== curated);
    return { ...pkg, images: [curated, ...rest] };
  }
  return pkg;
}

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
  return Object.entries(localPackages).map(([key, val]) =>
    withCuratedImage({
      id: key,
      ...val,
    } as Package)
  );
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
      return [...firebasePackages.map(withCuratedImage), ...localOnly];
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
      return withCuratedImage({ id, ...snapshot.val() } as Package);
    }

    // Fallback to local
    if (id in localPackages) {
      return withCuratedImage({ id, ...localPackages[id] } as Package);
    }

    return null;
  } catch (error) {
    console.error("Error fetching package, checking local:", error);
    if (id in localPackages) {
      return withCuratedImage({ id, ...localPackages[id] } as Package);
    }
    return null;
  }
}

export interface SiteConfig {
  /** Homepage hero background image URL. Editable from Firebase: siteConfig/heroImage */
  heroImage?: string;
}

/**
 * Reads site-wide settings from Firebase `siteConfig`. Lets the owner change
 * things like the homepage hero image at any time without a code deploy.
 * Falls back to {} so callers can use their own local defaults.
 */
export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const cfgRef = ref(db, "siteConfig");
    const snapshot = await get(cfgRef);
    if (snapshot.exists()) {
      return snapshot.val() as SiteConfig;
    }
  } catch (error) {
    console.error("Error fetching site config, using defaults:", error);
  }
  return {};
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
