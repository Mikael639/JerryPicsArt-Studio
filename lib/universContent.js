import { readSetting, writeSetting } from "./siteSettings";

// Modifications des univers faites depuis l'administration : textes, ordre des photos,
// photos masquées, couverture choisie, textes alternatifs. Stockées à part de data/univers.js,
// qui reste la base importée depuis le Drive (scripts/import-univers.mjs).
const KEY = "content_univers";
const MAX_UNIVERS = 40;
const MAX_PHOTOS = 200;

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function textList(value, max) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string").slice(0, max) : [];
}

// Photos ajoutées depuis l'administration (envoi direct) : adresse publique R2, dimensions, texte alternatif.
function sanitizeAdded(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      id: text(item?.id, 80),
      src: text(item?.src, 500),
      storagePath: text(item?.storagePath, 300),
      width: Math.max(0, Math.min(10000, Math.round(Number(item?.width) || 0))),
      height: Math.max(0, Math.min(10000, Math.round(Number(item?.height) || 0))),
      alt: text(item?.alt, 160),
      caption: text(item?.caption, 120),
    }))
    .filter((item) => /^up-[a-z0-9-]{6,60}$/.test(item.id) && /^https:\/\//.test(item.src))
    .slice(0, MAX_PHOTOS);
}

// Photos importées du Drive dont l'image a été remplacée depuis l'administration : identifiant Drive → nouvelle image.
function sanitizeReplaced(value) {
  const out = {};
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [id, item] of Object.entries(value).slice(0, MAX_PHOTOS)) {
      const src = text(item?.src, 500);
      if (!id || id.length > 80 || !/^https:\/\//.test(src)) continue;
      out[id] = {
        src,
        storagePath: text(item?.storagePath, 300),
        width: Math.max(0, Math.min(10000, Math.round(Number(item?.width) || 0))),
        height: Math.max(0, Math.min(10000, Math.round(Number(item?.height) || 0))),
      };
    }
  }
  return out;
}

function sanitizeOverride(value) {
  const titre = text(value?.titre, 100);
  const credits = text(value?.credits, 160);
  const contexte = text(value?.contexte, 320);
  const cover = text(value?.cover, 80);
  const hidden = textList(value?.hidden, MAX_PHOTOS);
  const order = textList(value?.order, MAX_PHOTOS);

  const alt = {};
  if (value?.alt && typeof value.alt === "object" && !Array.isArray(value.alt)) {
    for (const [id, altText] of Object.entries(value.alt).slice(0, MAX_PHOTOS)) {
      const clean = text(altText, 160);
      if (typeof id === "string" && clean) alt[id] = clean;
    }
  }

  const added = sanitizeAdded(value?.added);
  const removed = textList(value?.removed, MAX_PHOTOS);
  // Photos importées du Drive venues d'un autre univers (« Déplacer vers… »).
  const adopted = [...new Set(textList(value?.adopted, MAX_PHOTOS))];
  const replaced = sanitizeReplaced(value?.replaced);

  const out = {};
  if (added.length) out.added = added;
  if (removed.length) out.removed = removed;
  if (adopted.length) out.adopted = adopted;
  if (Object.keys(replaced).length) out.replaced = replaced;
  if (titre) out.titre = titre;
  if (credits) out.credits = credits;
  if (contexte) out.contexte = contexte;
  if (cover) out.cover = cover;
  if (hidden.length) out.hidden = hidden;
  if (order.length) out.order = order;
  if (Object.keys(alt).length) out.alt = alt;
  return out;
}

function sanitizeOverrides(input) {
  const overrides = {};
  if (input && typeof input === "object" && !Array.isArray(input)) {
    for (const [slug, value] of Object.entries(input).slice(0, MAX_UNIVERS)) {
      if (!/^[a-z0-9-]{1,80}$/.test(slug)) continue;
      const clean = sanitizeOverride(value);
      if (Object.keys(clean).length) overrides[slug] = clean;
    }
  }
  return overrides;
}

// Toutes les modifications, par identifiant d'univers.
export async function getUniversOverrides() {
  const stored = await readSetting(KEY);
  return sanitizeOverrides(stored);
}

// Modifie un univers : les champs absents du patch restent inchangés, un champ vide l'efface
// (revient à la valeur de data/univers.js). Les patches successifs ne s'écrasent jamais entre eux
// (un enregistrement des textes ne touche pas l'ordre des photos, et inversement).
export async function updateUniversOverride(slug, patch) {
  if (!/^[a-z0-9-]{1,80}$/.test(String(slug || ""))) {
    throw new Error("Univers inconnu.");
  }

  const overrides = await getUniversOverrides();
  const merged = sanitizeOverride({ ...overrides[slug], ...patch });
  const next = { ...overrides };

  if (Object.keys(merged).length) {
    next[slug] = merged;
  } else {
    delete next[slug];
  }

  await writeSetting(KEY, next);
  return next[slug] || {};
}

// Déplace une photo d'un univers à un autre (administration, « Déplacer vers… »). Une photo importée du Drive
// est « adoptée » par l'univers d'arrivée (rien n'est copié) ; une photo envoyée depuis l'administration passe
// d'une liste `added` à l'autre. Son texte alternatif et son image remplacée la suivent.
// universList : univers tels qu'importés du Drive (getUniversList), pour retrouver l'univers d'origine.
export async function moveUniversPhoto(fromSlug, photoId, toSlug, universList) {
  const slugs = new Set(universList.map((univers) => univers.slug));
  if (!slugs.has(fromSlug) || !slugs.has(toSlug) || fromSlug === toSlug) throw new Error("Univers inconnu.");

  const overrides = await getUniversOverrides();
  const from = overrides[fromSlug] || {};
  const to = overrides[toSlug] || {};
  const addedItem = (from.added || []).find((item) => item.id === photoId);
  const home = universList.find((univers) => univers.images.some((image) => image.id === photoId))?.slug;
  if (!addedItem && !home) throw new Error("Photo introuvable.");

  const without = (list) => (list || []).filter((id) => id !== photoId);
  const withoutKey = (map) => Object.fromEntries(Object.entries(map || {}).filter(([id]) => id !== photoId));

  // Départ : la photo disparaît de l'univers (ordre, masquage, couverture, texte, image remplacée).
  const nextFrom = {
    ...from,
    added: (from.added || []).filter((item) => item.id !== photoId),
    adopted: without(from.adopted),
    hidden: without(from.hidden),
    order: without(from.order),
    cover: from.cover === photoId ? "" : from.cover,
    alt: withoutKey(from.alt),
    replaced: withoutKey(from.replaced),
  };

  // Arrivée : à la suite des photos de l'univers.
  const nextTo = { ...to, removed: without(to.removed) };
  if (addedItem) nextTo.added = [...(to.added || []), addedItem];
  // Retour dans son univers d'origine : plus besoin d'« adoption ».
  else if (home !== toSlug) nextTo.adopted = [...without(to.adopted), photoId];
  else nextTo.adopted = without(to.adopted);
  if (from.alt?.[photoId]) nextTo.alt = { ...to.alt, [photoId]: from.alt[photoId] };
  if (from.replaced?.[photoId]) nextTo.replaced = { ...to.replaced, [photoId]: from.replaced[photoId] };
  if (to.order?.length) nextTo.order = [...without(to.order), photoId];

  const next = { ...overrides, [fromSlug]: sanitizeOverride(nextFrom), [toSlug]: sanitizeOverride(nextTo) };
  for (const slug of [fromSlug, toSlug]) if (!Object.keys(next[slug]).length) delete next[slug];
  await writeSetting(KEY, next);
  return next;
}
