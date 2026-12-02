// Adresse publique de Cloudflare R2, où sont rangés les fichiers du site (photos, logos, dossier B2B).
// Le projet ne garde plus de photos dans public/ : seulement le code et les icônes du site.
export const R2_PUBLIC_BASE = "https://pub-d4f9c0a9276b43b1a7234655d471e270.r2.dev";

// Fichier fixe du site (dossier « site/ » de R2), par exemple siteAsset("partners/unesco.png").
export function siteAsset(path) {
  return `${R2_PUBLIC_BASE}/site/${path}`;
}

// Dossier B2B (dossier « documents/ » de R2). L'adresse /dossier-b2b-jerrypicsart.pdf du site y renvoie
// (next.config.mjs), pour que les liens déjà envoyés par e-mail restent valables.
export const B2B_DECK_FILE_URL = `${R2_PUBLIC_BASE}/documents/dossier-b2b-jerrypicsart.pdf`;
