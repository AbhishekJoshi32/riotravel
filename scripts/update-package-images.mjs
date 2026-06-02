/**
 * Update package images with destination-relevant photos from Wikimedia.
 * For each package, fetches the lead image of its Wikipedia article and
 * rewrites images[0] as a clean Special:FilePath URL (width 1280).
 *
 * Usage: node scripts/update-package-images.mjs
 */
import fs from "fs";
import path from "path";

const pkgDir = path.join(process.cwd(), "scripts", "packages");

// package id -> Wikipedia article title (chosen to be visually relatable)
const titleMap = {
  // Uttarakhand
  "adi-kailash-yatra": "Om Parvat",
  "gangotri-dham-yatra": "Gangotri",
  "yamunotri-dham-yatra": "Yamunotri",
  "char-dham-yatra": "Kedarnath Temple",
  "kedarnath-badrinath-do-dham": "Badrinath Temple",
  "rishikesh-adventure-weekend": "Rishikesh",
  "haridwar-rishikesh-pilgrimage": "Har Ki Pauri",
  "nainital-family-trip": "Nainital",
  "mussoorie-weekend": "Mussoorie",
  "auli-skiing": "Auli",
  "chopta-tungnath-trek": "Chopta",
  "jim-corbett-safari": "Jim Corbett National Park",
  "valley-of-flowers": "Valley of Flowers National Park",
  // Himachal
  "bir-billing-paragliding": "Bir, Himachal Pradesh",
  "dharamshala-mcleodganj": "McLeod Ganj",
  "manali-adventure": "Manali",
  "shimla-family": "Shimla",
  "kasol-kheerganga": "Kasol",
  "spiti-valley-expedition": "Spiti Valley",
  "dalhousie-khajjiar": "Khajjiar",
  "shimla-manali-combo": "Solang Valley",
  "kullu-manali-honeymoon": "Kullu",
  // Rajasthan
  "jaipur-pink-city": "Hawa Mahal",
  "khatu-shyam-darshan": "Khatushyamji",
  "udaipur-city-of-lakes": "Lake Pichola",
  "jaisalmer-desert-safari": "Jaisalmer Fort",
  "jodhpur-blue-city": "Mehrangarh",
  "pushkar-ajmer": "Pushkar",
  "mount-abu-retreat": "Mount Abu",
  "golden-triangle": "Amer Fort",
  // UP religious
  "agra-taj-mahal-weekend": "Taj Mahal",
  "mathura-vrindavan-darshan": "Prem Mandir",
  "agra-mathura-vrindavan-combo": "Krishna Janmasthan Temple Complex",
  "varanasi-spiritual": "Dashashwamedh Ghat",
  "ayodhya-ram-mandir": "Ram Mandir",
  "prayagraj-triveni-sangam": "Triveni Sangam",
  "varanasi-ayodhya-prayagraj": "Ghats in Varanasi",
  // Other destinations
  "goa-beach-holiday": "Baga Beach",
  "kerala-backwaters": "Kerala backwaters",
  "kashmir-paradise": "Dal Lake",
  "ladakh-adventure": "Pangong Tso",
  "amritsar-golden-temple": "Golden Temple",
  "darjeeling-gangtok": "Darjeeling",
  "meghalaya-shillong-cherrapunji": "Cherrapunji",
  "delhi-sightseeing-day": "India Gate",
  "same-day-agra": "Agra Fort",
  // service packages keep their existing (relatable) Unsplash images:
  // airport-transfer-igi, marriage-doli-service, corporate-cab-monthly
};

function filenameFromSource(src) {
  // thumb url: .../commons/thumb/x/xx/<FILENAME>/<width>px-...
  // plain url: .../commons/x/xx/<FILENAME>
  const decoded = decodeURIComponent(src);
  if (decoded.includes("/thumb/")) {
    const after = decoded.split("/thumb/")[1].split("/"); // [x, xx, FILENAME, widthpx-...]
    return after[2];
  }
  const after = decoded.split("/commons/")[1].split("/"); // [x, xx, FILENAME]
  return after[2];
}

async function fetchImage(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    title
  )}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "RioTravelsImageBot/1.0 (contact@riotravelsindia.com)" },
  });
  if (!res.ok) return null;
  const json = await res.json();
  const src =
    (json.originalimage && json.originalimage.source) ||
    (json.thumbnail && json.thumbnail.source);
  if (!src) return null;
  const filename = filenameFromSource(src);
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    filename
  )}?width=1280`;
}

async function main() {
  const files = fs.readdirSync(pkgDir).filter((f) => f.endsWith(".json"));
  const results = [];
  for (const file of files) {
    const full = path.join(pkgDir, file);
    const data = JSON.parse(fs.readFileSync(full, "utf8"));
    let changed = false;
    for (const id of Object.keys(data)) {
      if (!(id in titleMap)) continue;
      const imgUrl = await fetchImage(titleMap[id]);
      await new Promise((r) => setTimeout(r, 400)); // be polite to the API
      if (!imgUrl) {
        results.push(`SKIP (no image) ${id} <- ${titleMap[id]}`);
        continue;
      }
      data[id].images = [imgUrl];
      changed = true;
      results.push(`OK   ${id} <- ${titleMap[id]}`);
    }
    if (changed) fs.writeFileSync(full, JSON.stringify(data, null, 2) + "\n");
  }
  console.log(results.join("\n"));
}

main();
