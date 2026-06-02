/**
 * Convert commons.wikimedia.org/Special:FilePath URLs to direct
 * upload.wikimedia.org CDN thumbnail URLs (which are not rate-limited).
 *
 * Wikimedia path = /wikipedia/commons/thumb/{h0}/{h0h1}/{name}/1280px-{name}
 * where h0/h0h1 are the first chars of md5(name_with_underscores).
 *
 * Usage: node scripts/convert-image-urls.mjs
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";

const pkgDir = path.join(process.cwd(), "scripts", "packages");

function toUploadThumb(filePathUrl) {
  const m = filePathUrl.match(/Special:FilePath\/(.+?)(\?|$)/);
  if (!m) return null;
  const name = decodeURIComponent(m[1]).replace(/ /g, "_");
  const hash = crypto.createHash("md5").update(name, "utf8").digest("hex");
  const enc = encodeURIComponent(name);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash.slice(
    0,
    2
  )}/${enc}/1280px-${enc}`;
}

const files = fs.readdirSync(pkgDir).filter((f) => f.endsWith(".json"));
const log = [];
for (const file of files) {
  const full = path.join(pkgDir, file);
  const data = JSON.parse(fs.readFileSync(full, "utf8"));
  let changed = false;
  for (const id of Object.keys(data)) {
    const imgs = data[id].images || [];
    const newImgs = imgs.map((u) => {
      if (typeof u === "string" && u.includes("Special:FilePath")) {
        const converted = toUploadThumb(u);
        if (converted) {
          changed = true;
          log.push(`${id}`);
          return converted;
        }
      }
      return u;
    });
    data[id].images = newImgs;
  }
  if (changed) fs.writeFileSync(full, JSON.stringify(data, null, 2) + "\n");
}
console.log(`Converted ${log.length} image URLs to direct upload.wikimedia.org thumbs`);
