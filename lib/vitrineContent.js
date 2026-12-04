import { readSetting, writeSetting } from "./siteSettings";

// Photos de la vitrine choisies depuis l'administration (Photothèque › Vitrine du site) : la photo de chaque carte
// « Ce que je photographie » et la couverture de chaque univers sur l'accueil. Chaque choix garde seulement
// l'adresse de l'image et son texte alternatif : la photo peut venir de la photothèque comme des univers.
// Sans choix, le site garde la sélection automatique.
const KEY = "vitrine_photos";

export const VITRINE_DOORS = ["evenements", "signature", "mariage", "entreprises"];
// Pages à photo d'en-tête : « intro » (à droite du titre) et « menu » (aperçu du menu). Clé enregistrée : « page:emplacement ».
export const VITRINE_PAGES = ["signature", "evenements", "mariage", "entreprises"];
export const VITRINE_PAGE_SLOTS = ["intro", "menu"];
// Emplacements propres à une page : « une » = photo de la section « À la une » de Signature.
export const VITRINE_PAGE_EXTRA_SLOTS = { signature: ["une"] };
// Étapes de la journée de mariage (page Mariage) : leurs photos peuvent être remplacées par celles de l'administration.
export const WEDDING_CHAPTERS = ["preparatifs", "ceremonie", "traditions", "portrait", "cocktail", "soiree"];
const MAX_WEDDING_PHOTOS = 24;

function sanitizePhoto(value) {
  const src = typeof value?.src === "string" ? value.src.trim() : "";
  if (!src || src.length > 500 || !(src.startsWith("https://") || src.startsWith("/"))) return null;
  const alt = typeof value?.alt === "string" ? value.alt.trim().slice(0, 200) : "";
  const photo = { src, alt };
  // Dimensions facultatives (mesurées dans l'administration) : elles servent à bien disposer les photos du mariage.
  for (const key of ["width", "height"]) {
    const size = Math.round(Number(value?.[key]));
    if (size >= 1 && size <= 20000) photo[key] = size;
  }
  return photo;
}

function sanitizeWedding(value) {
  const out = {};
  for (const key of WEDDING_CHAPTERS) {
    const list = (Array.isArray(value?.[key]) ? value[key] : []).map(sanitizePhoto).filter(Boolean);
    if (list.length) out[key] = list.slice(0, MAX_WEDDING_PHOTOS);
  }
  return out;
}

// Textes d'une étape de la journée de mariage : { fr: { heure, titre, phrase }, en: { … } }. Un champ vide garde
// le texte d'origine du site (lib/i18n.js).
const WEDDING_TEXT_LIMITS = { heure: 40, titre: 120, phrase: 600 };

function sanitizeWeddingTexts(value) {
  const out = {};
  for (const key of WEDDING_CHAPTERS) {
    const entry = {};
    for (const lang of ["fr", "en"]) {
      const fields = {};
      for (const [field, max] of Object.entries(WEDDING_TEXT_LIMITS)) {
        const text = typeof value?.[key]?.[lang]?.[field] === "string" ? value[key][lang][field].trim().slice(0, max) : "";
        if (text) fields[field] = text;
      }
      if (Object.keys(fields).length) entry[lang] = fields;
    }
    if (Object.keys(entry).length) out[key] = entry;
  }
  return out;
}

// Étapes de la journée de mariage masquées sur le site (leurs photos et textes restent enregistrés).
function sanitizeWeddingHidden(value) {
  return WEDDING_CHAPTERS.filter((key) => Array.isArray(value) && value.includes(key));
}

function sanitizeGroup(value, isValidKey) {
  const out = {};
  for (const [key, photo] of Object.entries(value && typeof value === "object" ? value : {})) {
    const clean = isValidKey(key) ? sanitizePhoto(photo) : null;
    if (clean) out[key] = clean;
  }
  return out;
}

export function sanitizeVitrine(input) {
  return {
    doors: sanitizeGroup(input?.doors, (key) => VITRINE_DOORS.includes(key)),
    wedding: sanitizeWedding(input?.wedding),
    weddingTexts: sanitizeWeddingTexts(input?.weddingTexts),
    weddingHidden: sanitizeWeddingHidden(input?.weddingHidden),
    covers: sanitizeGroup(input?.covers, (key) => /^[a-z0-9-]{1,80}$/.test(key)),
    pages: sanitizeGroup(input?.pages, (key) => {
      const [page, slot, extra] = key.split(":");
      return (
        !extra &&
        VITRINE_PAGES.includes(page) &&
        (VITRINE_PAGE_SLOTS.includes(slot) || (VITRINE_PAGE_EXTRA_SLOTS[page] || []).includes(slot))
      );
    }),
  };
}

// Choix enregistrés, ou aucun choix si rien n'est réglé ou si la base est indisponible.
export async function getVitrine() {
  try {
    return sanitizeVitrine(await readSetting(KEY));
  } catch {
    return sanitizeVitrine(null);
  }
}

// kind : "doors", "covers" ou "pages" ; photo null = retour à la sélection automatique.
export async function setVitrinePhoto(kind, key, photo) {
  if (kind !== "doors" && kind !== "covers" && kind !== "pages") throw new Error("Emplacement inconnu.");
  const current = await getVitrine();
  const next = { ...current, [kind]: { ...current[kind] } };

  if (photo) next[kind][key] = photo;
  else delete next[kind][key];

  const clean = sanitizeVitrine(next);
  if (photo && !clean[kind][key]) throw new Error("Photo invalide.");
  await writeSetting(KEY, clean);
  return clean;
}

// Photos d'une étape de la journée de mariage ; `photos` vide ou null = retour aux photos d'origine.
export async function setVitrineWedding(chapter, photos) {
  if (!WEDDING_CHAPTERS.includes(chapter)) throw new Error("Étape inconnue.");
  const current = await getVitrine();
  const next = { ...current, wedding: { ...current.wedding } };

  if (Array.isArray(photos) && photos.length) next.wedding[chapter] = photos;
  else delete next.wedding[chapter];

  const clean = sanitizeVitrine(next);
  if (Array.isArray(photos) && photos.length && !clean.wedding[chapter]) throw new Error("Photos invalides.");
  await writeSetting(KEY, clean);
  return clean;
}

// Affiche ou masque une étape de la journée de mariage sur le site.
export async function setVitrineWeddingHidden(chapter, hidden) {
  if (!WEDDING_CHAPTERS.includes(chapter)) throw new Error("Étape inconnue.");
  const current = await getVitrine();
  const others = current.weddingHidden.filter((key) => key !== chapter);
  const clean = sanitizeVitrine({ ...current, weddingHidden: hidden ? [...others, chapter] : others });
  await writeSetting(KEY, clean);
  return clean;
}

// Textes d'une étape de la journée de mariage ; textes vides = retour aux textes d'origine.
export async function setVitrineWeddingTexts(chapter, texts) {
  if (!WEDDING_CHAPTERS.includes(chapter)) throw new Error("Étape inconnue.");
  const current = await getVitrine();
  const next = { ...current, weddingTexts: { ...current.weddingTexts, [chapter]: texts } };
  const clean = sanitizeVitrine(next);
  await writeSetting(KEY, clean);
  return clean;
}
