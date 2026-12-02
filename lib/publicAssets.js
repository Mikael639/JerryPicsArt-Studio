// Adresse publique de Cloudflare R2, où sont rangés les fichiers du site (photos, logos, dossier B2B).
// Le projet ne garde plus de photos dans public/ : seulement le code et les icônes du site.
export const R2_PUBLIC_BASE = "https://pub-d4f9c0a9276b43b1a7234655d471e270.r2.dev";

// Fichier fixe du site (dossier « site/ » de R2), par exemple siteAsset("partners/unesco.png").
export function siteAsset(path) {
  return `${R2_PUBLIC_BASE}/site/${path}`;
}

// Dossier B2B d'origine (dossier « documents/ » de R2), utilisé tant qu'aucun autre n'a été envoyé depuis
// l'administration. L'adresse /dossier-b2b-jerrypicsart.pdf du site renvoie vers le dossier en cours (lib/b2bDeckStore.js).
export const B2B_DECK_FILE_URL = `${R2_PUBLIC_BASE}/documents/dossier-b2b-jerrypicsart.pdf`;
