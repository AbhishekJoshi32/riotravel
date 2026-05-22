/**
 * Merge all package JSON files into a single file for Firebase Console import.
 * Usage: node scripts/merge-packages.js
 * Then import the output at: Firebase Console > Realtime Database > ⋮ > Import JSON
 */
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "packages");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));

let all = {};
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  all = { ...all, ...data };
}

const outPath = path.join(__dirname, "firebase-import.json");
fs.writeFileSync(outPath, JSON.stringify({ packagesv2: all }, null, 2));
console.log(`✅ Merged ${Object.keys(all).length} packages → ${outPath}`);
console.log(`\nTo import:`);
console.log(`1. Go to https://console.firebase.google.com/project/rio-travels-india/database`);
console.log(`2. Click the ⋮ menu next to the root node`);
console.log(`3. Click "Import JSON"`);
console.log(`4. Select: scripts/firebase-import.json`);
