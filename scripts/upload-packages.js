/**
 * Upload packages to Firebase Realtime Database
 * Usage: node scripts/upload-packages.js
 * Reads all JSON files from scripts/packages/ and uploads to packagesv2
 */
const { initializeApp } = require("firebase/app");
const { getDatabase, ref, set } = require("firebase/database");
const fs = require("fs");
const path = require("path");

const firebaseConfig = {
  apiKey: "AIzaSyCMmaNzfO9tuzwBQfdwxj3P8rc3zMsubSI",
  authDomain: "rio-travels-india.firebaseapp.com",
  databaseURL: "https://rio-travels-india.firebaseio.com",
  projectId: "rio-travels-india",
  storageBucket: "rio-travels-india.firebasestorage.app",
  messagingSenderId: "421761447141",
  appId: "1:421761447141:web:3910737149918575",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function main() {
  const dir = path.join(__dirname, "packages");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));

  let allPackages = {};
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    allPackages = { ...allPackages, ...data };
  }

  const count = Object.keys(allPackages).length;
  console.log(`Uploading ${count} packages to Firebase...`);

  await set(ref(db, "packagesv2"), allPackages);
  console.log(`✅ Successfully uploaded ${count} packages!`);
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Upload failed:", err);
  process.exit(1);
});
