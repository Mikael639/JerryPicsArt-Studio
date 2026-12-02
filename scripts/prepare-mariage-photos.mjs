// Prépare les photos de la page Mariage à partir des originaux du Drive (Photos sites > Mariages).
//
// Usage : npm run prepare:mariage-photos -- "<dossier où sont les originaux>"
//
// Pour chaque photo listée dans data/mariagePhotos.mjs, le script :
//   1. retrouve l'original par son nom (dans le dossier et ses sous-dossiers, majuscules et extension sans importance) ;
//   2. le redresse, le réduit à 2000 pixels maximum et l'enregistre en WebP sous son nouveau nom
//      dans public/images/mariage/, avec trois tailles plus légères (480, 960 et 1600 pixels) pour les téléphones ;
//   3. note ses dimensions dans data/mariagePhotoSizes.json (une photo n'apparaît sur le site qu'une fois notée ici).
// On peut le relancer autant de fois que nécessaire : il remplace les fichiers existants.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "images", "mariage");
const sizesFile = path.join(root, "data", "mariagePhotoSizes.json");
// Tailles légères : le chargeur d'images (lib/imageLoader.js) choisit la plus petite qui convient à l'écran.
const SMALL_WIDTHS = [480, 960, 1600];
const IMAGE_FILE = /\.(jpe?g|png|webp|tiff?|heic)$/i;

const sourceDir = process.argv[2];
if (!sourceDir || !fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
  console.error('Indiquez le dossier des originaux : npm run prepare:mariage-photos -- "C:\\chemin\\vers\\Mariages"');
  process.exit(1);
}

// « WeddingJaya&StephaneDay2_JPA-321 » et « weddingjaya&stephaneday2_jpa-321.JPG » désignent la même photo.
const normalize = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

function listImages(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...listImages(full));
    else if (IMAGE_FILE.test(entry.name)) found.push(full);
  }
  return found;
}

const originals = new Map();
for (const file of listImages(sourceDir)) {
  const key = normalize(path.basename(file, path.extname(file)));
  if (!originals.has(key)) originals.set(key, file);
}

const { MARIAGE_PHOTOS } = await import(pathToFileURL(path.join(root, "data", "mariagePhotos.mjs")).href);
const sizes = fs.existsSync(sizesFile) ? JSON.parse(fs.readFileSync(sizesFile, "utf8")) : {};
fs.mkdirSync(outDir, { recursive: true });

let done = 0;
const missing = [];
for (const [section, photos] of Object.entries(MARIAGE_PHOTOS)) {
  for (const photo of photos) {
    const source = originals.get(normalize(photo.original));
    if (!source) {
      missing.push(`${section} : ${photo.original}`);
      continue;
    }
    const target = path.join(outDir, `${photo.file}.webp`);
    await sharp(source)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(target);
    for (const small of SMALL_WIDTHS) {
      fs.mkdirSync(path.join(outDir, String(small)), { recursive: true });
      await sharp(target)
        .resize({ width: small, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(outDir, String(small), `${photo.file}.webp`));
    }
    const { width, height } = await sharp(target).metadata();
    sizes[photo.file] = { width, height };
    done += 1;
    console.log(`OK  ${section.padEnd(12)} ${photo.file}.webp (${width} x ${height})`);
  }
}

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(sizesFile, JSON.stringify(sorted, null, 2) + "\n");

console.log(`\n${done} photo(s) préparée(s).`);
if (missing.length) {
  console.log(`\n${missing.length} original(aux) introuvable(s) dans « ${sourceDir} » :`);
  for (const line of missing) console.log(`  - ${line}`);
  process.exitCode = 2;
}
