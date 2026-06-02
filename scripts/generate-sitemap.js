/**
 * Generate sitemap.xml with all pages including dynamic area & package pages
 * Usage: node scripts/generate-sitemap.js
 */
const fs = require("fs");
const path = require("path");

const BASE = "https://riotravelsindia.com";
const today = new Date().toISOString().split("T")[0];

// Static pages
const staticPages = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/packages", priority: "0.9", changefreq: "weekly" },
  { loc: "/taxi-services", priority: "0.9", changefreq: "weekly" },
  { loc: "/contact", priority: "0.8", changefreq: "monthly" },
];

// Load localities
// Read the TS source and extract slugs with a simple regex
const localitiesSrc = fs.readFileSync(
  path.join(__dirname, "..", "lib", "localities.ts"),
  "utf8"
);
const slugMatches = [...localitiesSrc.matchAll(/slug:\s*"([^"]+)"/g)];
const localitySlugs = slugMatches.map((m) => m[1]);

// Load package IDs from JSON files
const pkgDir = path.join(__dirname, "packages");
const pkgFiles = fs.readdirSync(pkgDir).filter((f) => f.endsWith(".json"));
let packageIds = [];
for (const f of pkgFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(pkgDir, f), "utf8"));
  packageIds.push(...Object.keys(data));
}

// Build XML
let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

// Static
for (const p of staticPages) {
  xml += `  <url>
    <loc>${BASE}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${
    p.loc === "/"
      ? `
    <image:image>
      <image:loc>${BASE}/logo.png</image:loc>
      <image:title>Rio Travels India — Best Travel Agency in Indirapuram, Ghaziabad</image:title>
    </image:image>`
      : ""
  }
  </url>
`;
}

// Area pages
for (const slug of localitySlugs) {
  xml += `  <url>
    <loc>${BASE}/areas/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;
}

// Package pages
for (const id of packageIds) {
  xml += `  <url>
    <loc>${BASE}/packages/${id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;
}

xml += `</urlset>\n`;

const outPath = path.join(__dirname, "..", "public", "sitemap.xml");
fs.writeFileSync(outPath, xml);
console.log(
  `✅ Sitemap generated with ${staticPages.length} static + ${localitySlugs.length} area + ${packageIds.length} package pages = ${staticPages.length + localitySlugs.length + packageIds.length} total URLs`
);
