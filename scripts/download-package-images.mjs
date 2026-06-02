/**
 * Download each package's curated image into public/packages/<id>.jpg so the
 * site self-hosts them (no Wikimedia hotlinking / rate-limit / stale-Firebase issues).
 *
 * Reads the current images[0] from the package JSON files as the source.
 * Usage: node scripts/download-package-images.mjs
 */
import fs from "fs";
import path from "path";

const pkgDir = path.join(process.cwd(), "scripts", "packages");
const outDir = path.join(process.cwd(), "public", "packages");
fs.mkdirSync(outDir, { recursive: true });

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(url, dest, attempt = 1) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Referer: "https://riotravelsindia.com/" },
  });
  if (res.status === 429 && attempt <= 5) {
    const wait = attempt * 4000;
    console.log(`  429, backing off ${wait}ms (attempt ${attempt})`);
    await sleep(wait);
    return download(url, dest, attempt + 1);
  }
  if (!res.ok) return { ok: false, status: res.status };
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return { ok: true, status: 200, bytes: buf.length };
}

const files = fs.readdirSync(pkgDir).filter((f) => f.endsWith(".json"));
const all = {};
for (const f of files) Object.assign(all, JSON.parse(fs.readFileSync(path.join(pkgDir, f), "utf8")));

const ids = Object.keys(all);
let ok = 0;
const failed = [];
for (const id of ids) {
  const src = (all[id].images || [])[0];
  if (!src) { failed.push(`${id} (no source)`); continue; }
  const dest = path.join(outDir, `${id}.jpg`);
  try {
    const r = await download(src, dest);
    if (r.ok) { ok++; console.log(`OK   ${id}  (${Math.round(r.bytes / 1024)}KB)`); }
    else { failed.push(`${id} (${r.status})`); console.log(`FAIL ${id}  ${r.status}`); }
  } catch (e) {
    failed.push(`${id} (${e.message})`);
    console.log(`ERR  ${id}  ${e.message}`);
  }
  await sleep(1500);
}
console.log(`\nDownloaded ${ok}/${ids.length}.`);
if (failed.length) console.log("Failed:\n" + failed.join("\n"));
