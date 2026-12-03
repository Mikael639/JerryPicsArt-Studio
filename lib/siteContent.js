import { references as defaultReferences } from "../data/references";
import { stats as defaultStats } from "../data/stats";
import { testimonials as defaultTestimonials } from "../data/testimonials";
import { clients as defaultClients } from "../data/clients";
import { PRESTATION_OPTIONS, REFERENCE_GROUPS } from "./contentOptions";
import { readSetting, writeSetting } from "./siteSettings";
import { R2_PUBLIC_BASE } from "./publicAssets";

// Contenus éditables depuis l'administration (avis, chiffres, références, contexte des séries).
// Tant que rien n'est enregistré, les valeurs par défaut du dossier data/ sont utilisées.

const KEYS = {
  testimonials: "content_testimonials",
  stats: "content_stats",
  references: "content_references",
  seriesNotes: "content_series_notes",
  clients: "content_clients",
};

const MAX_ITEMS = 80;

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function list(value) {
  return Array.isArray(value) ? value.slice(0, MAX_ITEMS) : [];
}

// Champs facultatifs, modifiables dans la base (site_settings, clé content_testimonials) :
// texteCourt (version courte pour l'accueil), texteEn, texteCourtEn et auteurEn (version anglaise du site).
function sanitizeTestimonials(input) {
  const allowed = PRESTATION_OPTIONS.map((option) => option.value);
  return list(input)
    .map((item) => {
      const clean = {
        texte: text(item?.texte, 600),
        auteur: text(item?.auteur, 120),
        prestation: allowed.includes(item?.prestation) ? item.prestation : "evenement",
      };
      for (const [key, max] of [["texteCourt", 300], ["texteEn", 600], ["texteCourtEn", 300], ["auteurEn", 120]]) {
        const value = text(item?.[key], max);
        if (value) clean[key] = value;
      }
      // Photo des personnes qui témoignent (page Mariage) : uniquement une photo du site (Cloudflare R2).
      const src = text(item?.photo?.src, 500);
      if (src.startsWith(`${R2_PUBLIC_BASE}/`)) {
        clean.photo = { src, alt: text(item.photo.alt, 200) };
        for (const key of ["width", "height"]) {
          const size = Math.round(Number(item.photo[key]));
          if (size >= 1 && size <= 20000) clean.photo[key] = size;
        }
      }
      return clean;
    })
    .filter((item) => item.texte && item.auteur);
}

// Avis dans la langue du visiteur ; short : version courte quand elle existe (accueil).
// En anglais, un avis sans traduction garde son texte français plutôt que de disparaître.
export function localizeTestimonials(items, lang, { short = false } = {}) {
  const en = lang === "en";
  return (items || []).map((item) => {
    const long = (en && item.texteEn) || item.texte;
    const brief = (en && item.texteCourtEn) || (!en || !item.texteEn ? item.texteCourt : "") || "";
    return {
      texte: short && brief ? brief : long,
      auteur: (en && item.auteurEn) || item.auteur,
      prestation: item.prestation,
      ...(item.photo ? { photo: item.photo } : {}),
    };
  });
}

// Grand texte d'un repère : un mot collé au chiffre reçoit une espace (« Depuis 2022 », « 8 pays »), un signe
// non (« 150+ »). Sans cela, l'enregistrement depuis l'administration (qui retire les espaces) donnerait « 8pays ».
function statPrefix(value) {
  const clean = text(value, 12);
  return /\p{L}$/u.test(clean) ? `${clean} ` : clean;
}

function statSuffix(value) {
  const clean = text(value, 24);
  return /^\p{L}/u.test(clean) ? ` ${clean}` : clean;
}

function sanitizeStats(input) {
  const rows = list(input);
  // Les anciens repères n'ont pas encore de légende courte. Récupérer la sélection éditoriale
  // du site, ou les premiers repères si l'auteur a déjà composé une liste entièrement personnelle.
  const legacyCaptions = new Map(defaultStats.filter((stat) => stat.accueil).map((stat) => [stat.libelle, stat.accueil]));
  if (!rows.some((item) => legacyCaptions.has(item?.libelle))) {
    const firstThree = rows.filter((item) => text(item?.libelle, 200) && Number(item.valeur) > 0).slice(0, 3);
    for (const item of firstThree) legacyCaptions.set(item.libelle, item.libelle);
  }
  return rows
    .map((item) => ({
      prefixe: statPrefix(item?.prefixe),
      valeur: Math.max(0, Math.min(1_000_000, Math.round(Number(item?.valeur) || 0))),
      suffixe: statSuffix(item?.suffixe),
      libelle: text(item?.libelle, 200),
      accueil: text(item?.accueil ?? legacyCaptions.get(item?.libelle), 200),
      precision: text(item?.precision, 80),
    }))
    .filter((item) => item.libelle);
}

function sanitizeReferences(input) {
  const groups = REFERENCE_GROUPS.map((group) => group.value);
  return list(input)
    .map((item) => {
      const groupe = groups.includes(item?.groupe) ? item.groupe : "personnalites";
      return {
        nom: text(item?.nom, 80),
        groupe,
        type: groupe === "mode" ? "maison" : "personnalite",
      };
    })
    .filter((item) => item.nom);
}

function sanitizeClients(input) {
  return list(input)
    .map((item) => {
      const logo = text(item?.logo, 500);
      return {
        name: text(item?.name, 80),
        logo: /^(https:\/\/|\/images\/)/.test(logo) ? logo : "",
        width: Math.max(0, Math.min(5000, Math.round(Number(item?.width) || 0))),
        height: Math.max(0, Math.min(5000, Math.round(Number(item?.height) || 0))),
        // Logo blanc sur fond transparent : assombri à l'affichage (voir lib/logoStyle.js).
        ...(item?.light === true ? { light: true } : {}),
      };
    })
    .filter((item) => item.name);
}

function sanitizeSeriesNotes(input) {
  const notes = {};
  if (input && typeof input === "object" && !Array.isArray(input)) {
    for (const [slug, value] of Object.entries(input).slice(0, 200)) {
      const contexte = text(value?.contexte ?? value, 240);
      if (/^[a-z0-9-]{1,80}$/.test(slug) && contexte) notes[slug] = { contexte };
    }
  }
  return notes;
}

const SANITIZERS = {
  testimonials: sanitizeTestimonials,
  stats: sanitizeStats,
  references: sanitizeReferences,
  seriesNotes: sanitizeSeriesNotes,
  clients: sanitizeClients,
};

export async function getTestimonials() {
  const stored = await readSetting(KEYS.testimonials);
  return stored === null ? defaultTestimonials : sanitizeTestimonials(stored);
}

export async function getStats() {
  const stored = await readSetting(KEYS.stats);
  return stored === null ? defaultStats : sanitizeStats(stored);
}

export async function getReferences() {
  const stored = await readSetting(KEYS.references);
  return stored === null ? defaultReferences : sanitizeReferences(stored);
}

export async function getClients() {
  const stored = await readSetting(KEYS.clients);
  return stored === null ? defaultClients : sanitizeClients(stored);
}

export async function getSeriesNotes() {
  const stored = await readSetting(KEYS.seriesNotes);
  return sanitizeSeriesNotes(stored);
}

// kind : "testimonials" | "stats" | "references" | "seriesNotes"
export async function updateSiteContent(kind, input) {
  if (!SANITIZERS[kind]) throw new Error("Type de contenu inconnu.");
  const clean = SANITIZERS[kind](input);
  await writeSetting(KEYS[kind], clean);
  return clean;
}
