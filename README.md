# Rio Travels India — Website

Next.js 15 + Tailwind CSS + Firebase Realtime Database.
Static export (`output: "export"`) deployed to Firebase Hosting.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev          # starts on http://localhost:3000
```

Requires `.env.local` in project root (see **Environment Variables** below).

---

## Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyCMmaNzfO9tuzwBQfdwxj3P8rc3zMsubSI"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="rio-travels-india.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_DATABASE_URL="https://rio-travels-india.firebaseio.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="rio-travels-india"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="rio-travels-india.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="421761447141"
NEXT_PUBLIC_FIREBASE_APP_ID="1:421761447141:web:3910737149918575"
```

These MUST also be added as **GitHub Secrets** (or Firebase environment config) for CI/CD deployments.

---

## Build & Deploy

```bash
npm run build        # generates static site in /out
firebase deploy      # pushes /out to Firebase Hosting
```

The GitHub Actions workflows in `.github/workflows/` auto-deploy on push to main and on PRs.

### Firebase Hosting Setup (first time)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # public dir = "out", single-page app = Yes
firebase deploy
```

### Custom Domain

Firebase Console > Hosting > Add custom domain > `riotravelsindia.com` > follow DNS instructions.

---

## Project Structure

```
app/
  page.tsx              # Homepage
  layout.tsx            # Root layout (global SEO, fonts, JSON-LD)
  globals.css           # Tailwind + CSS variables
  contact/page.tsx      # Contact page
  packages/
    page.tsx            # Packages listing
    [id]/page.tsx       # Package detail (dynamic)
  areas/
    [slug]/page.tsx     # Location-based SEO pages (dynamic, 98 localities)
  not-found.tsx         # Custom 404
  site.webmanifest      # PWA manifest

components/
  NavHeader.tsx         # Navigation bar
  Footer.tsx            # Footer with contact, links, areas served
  HeroSection.tsx       # Hero banner
  FeaturedPackages.tsx   # Featured packages grid (homepage)
  Packages.tsx          # Full packages grid
  PackageContext.tsx     # Selected package state
  ContactUs.tsx         # Contact form (EmailJS)
  GoogleRating.tsx      # Google rating display
  Testimonials.tsx      # Customer testimonials + Review JSON-LD
  FAQ.tsx               # FAQ accordion + FAQ JSON-LD
  LocalTrust.tsx        # Trust section with Google Maps
  WhyUsSection.tsx      # Services section
  BookNowModal.tsx      # Booking modal
  JsonLd.tsx            # All structured data schemas

lib/
  firebase.ts           # Firebase init
  packages.ts           # Package fetching (Firebase + local fallback)
  local-packages.ts     # 49 packages hardcoded (auto-generated)
  localities.ts         # 98 Delhi NCR localities for /areas pages
  email.ts              # EmailJS integration
  utils.ts              # Utilities

scripts/
  packages/             # Package data JSONs (source of truth for editing)
    01-uttarakhand.json
    02-himachal.json
    03-rajasthan.json
    04-up-religious.json
    05-other-destinations.json
  upload-packages.js    # Upload to Firebase (needs write access)
  merge-packages.js     # Merge JSONs → firebase-import.json
  generate-sitemap.js   # Regenerate sitemap.xml

public/
  sitemap.xml           # 150 URLs (auto-generated)
  robots.txt            # Crawler rules
  logo.png              # Site logo
```

---

## How to Add / Edit Content

### Add a New Package

1. Open the appropriate JSON file in `scripts/packages/` (or create a new `06-xxx.json`)
2. Add a new entry following this structure:

```json
{
  "your-package-slug": {
    "title": "Package Title from Ghaziabad & Delhi NCR",
    "description": "SEO-rich description mentioning Indirapuram, Ghaziabad, Noida, Delhi NCR.",
    "duration": "3 Nights / 4 Days",
    "images": ["https://images.unsplash.com/photo-xxx?w=1280"],
    "price": {
      "Swift Dzire (4-seater)": { "capacity": 4, "total": 10000 },
      "Innova Crysta (6-seater)": { "capacity": 6, "total": 15000 }
    },
    "inclusions": ["Pickup & drop from Ghaziabad / Delhi NCR", "..."],
    "exclusions": ["Lunch & dinner", "..."],
    "itinerary": [
      { "day": 1, "title": "Day Title", "description": "Day description." }
    ]
  }
}
```

3. Regenerate the local packages file:

```bash
node -e "
const fs=require('fs'), path=require('path');
const dir='scripts/packages';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json'));
let all={};
for(const f of files) Object.assign(all, JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
fs.writeFileSync('lib/local-packages.ts',
  'import { Package } from \"./packages\";\n\nexport const localPackages: Record<string, Omit<Package, \"id\">> = '+JSON.stringify(all,null,2)+' as unknown as Record<string, Omit<Package, \"id\">>;\n');
console.log('Updated lib/local-packages.ts with '+Object.keys(all).length+' packages');
"
```

4. Regenerate sitemap:

```bash
node scripts/generate-sitemap.js
```

5. Rebuild & deploy:

```bash
npm run build && firebase deploy
```

**IMPORTANT:** Package slug (the JSON key) must:
- Be lowercase with hyphens (e.g., `"manali-honeymoon"`)
- NOT contain `.`, `#`, `$`, `/`, `[`, `]` (Firebase restriction)
- Be unique across all JSON files

### Edit an Existing Package

1. Find it in `scripts/packages/*.json`
2. Edit title, description, pricing, itinerary, etc.
3. Re-run the regenerate command above (step 3)
4. Rebuild & deploy

### Upload Packages to Firebase (so they're editable from Firebase Console)

If you have Firebase write access:

```bash
node scripts/merge-packages.js    # creates scripts/firebase-import.json
```

Then in Firebase Console:
1. Go to **Realtime Database**
2. Click the `packagesv2` node (or root if it doesn't exist)
3. Click **⋮** > **Import JSON**
4. Select `scripts/firebase-import.json`

After import, packages are editable directly in Firebase Console — changes reflect on the live site after rebuild.

### Add a New Review / Testimonial

Testimonials are stored in Firebase under `testinomial` (yes, that's the key in the DB).

**Via Firebase Console:**
1. Go to Realtime Database > `testinomial`
2. Add a new child with:
   ```json
   { "name": "Customer Name", "quote": "Their review text here." }
   ```

The website fetches and displays these automatically. Review JSON-LD is generated from them for Google rich snippets.

### Add a New Service Area (Locality Page)

1. Open `lib/localities.ts`
2. Add to the `localities` array:

```ts
{ slug: "your-area-slug", name: "Area Name", city: "City", region: "State" },
```

3. Regenerate sitemap:

```bash
node scripts/generate-sitemap.js
```

4. Rebuild & deploy. A new page is auto-generated at `/areas/your-area-slug` with:
   - Unique H1, title, meta description, keywords
   - SEO content mentioning the area
   - Popular routes & pricing
   - CTA links to packages & contact

### Edit Homepage Content

- **Hero section:** `components/HeroSection.tsx`
- **Services/Why Us:** `components/WhyUsSection.tsx`
- **Featured packages:** `components/FeaturedPackages.tsx` (shows first packages from DB)
- **Google rating:** `components/GoogleRating.tsx`
- **Testimonials:** `components/Testimonials.tsx` (fetched from Firebase `testinomial`)
- **FAQ:** `components/FAQ.tsx` (questions & answers + JSON-LD)
- **Local trust/map:** `components/LocalTrust.tsx`
- **SEO prose section:** `app/page.tsx` (line ~64 onwards)
- **Services JSON-LD:** `app/page.tsx` (the `homepageServices` array)

### Edit Global SEO / Metadata

- **Title, description, keywords, OpenGraph, Twitter, geo tags:** `app/layout.tsx` (the `metadata` export)
- **JSON-LD schemas:** `components/JsonLd.tsx`
- **Robots.txt:** `public/robots.txt`
- **Sitemap:** run `node scripts/generate-sitemap.js` (auto-generated)
- **Web manifest:** `app/site.webmanifest`

### Edit Contact Info

Phone, address, email appear in:
- `components/NavHeader.tsx` (header bar)
- `components/Footer.tsx` (footer)
- `components/JsonLd.tsx` (LocalBusiness schema)
- `app/areas/[slug]/page.tsx` (area pages)

Search for `98112 44451` or `869-A` to find all instances.

### Edit Navigation

- **Desktop & mobile nav links:** `components/NavHeader.tsx`
- **Footer links:** `components/Footer.tsx`

---

## SEO Features Built In

| Feature | Location |
|---------|----------|
| 7 JSON-LD schemas | `components/JsonLd.tsx` + page-level |
| OpenGraph + Twitter cards | Every page's `metadata` |
| Geo tags + hreflang | `app/layout.tsx` |
| 98 programmatic locality pages | `app/areas/[slug]/page.tsx` |
| 150-URL sitemap | `public/sitemap.xml` (auto-generated) |
| Robots.txt | `public/robots.txt` |
| Semantic HTML | `<address>`, `aria-label`, rich `alt` text |
| Internal linking | FAQ, related packages, area pages |
| Preconnect / DNS-prefetch | `app/layout.tsx` |
| Web manifest (PWA) | `app/site.webmanifest` |

---

## Validation Status

| Check | Result |
|-------|--------|
| TypeScript (`tsc --noEmit`) | 0 errors |
| ESLint (`next lint`) | 0 warnings, 0 errors |
| All routes (/, /packages, /contact, /packages/[id], /areas/[slug]) | 200 OK |
| Package count | 50 (1 Firebase + 49 local) |
| Area pages | 98 localities |
| Sitemap URLs | 150 |

---

## Tech Stack

- **Framework:** Next.js 15.5 (App Router, static export)
- **Styling:** Tailwind CSS v4
- **Database:** Firebase Realtime Database
- **Email:** EmailJS
- **Icons:** Lucide React
- **Hosting:** Firebase Hosting
- **CI/CD:** GitHub Actions (`.github/workflows/`)
