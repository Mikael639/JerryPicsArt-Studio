import { CASE_STUDIES, JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from "../data/journal";
import { JOURNAL_SETTING_KEY } from "./journal";
import { R2_PUBLIC_BASE } from "./publicAssets";
import { readSetting, writeSetting } from "./siteSettings";

// Administration du Journal (onglet « Journal ») : lecture du contenu complet et enregistrement après vérification.
// Le format est celui de data/journal.js ; l'enregistrement remplace toute la valeur « content_journal ».

const SLUG = /^[a-z0-9-]{1,120}$/;
const CASE_STUDY_PAGES = ["entreprises", "evenements"];

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// { fr, en } nettoyé ; null quand les deux langues sont vides.
function bilingual(value, max) {
  const fr = text(value?.fr, max);
  const en = text(value?.en, max);
  return fr || en ? { fr, en } : null;
}

// Seules les photos de Cloudflare R2 sont acceptées (pas d'adresse extérieure ni de fichier local).
function photoSrc(value) {
  const src = text(value, 500);
  return src.startsWith(`${R2_PUBLIC_BASE}/`) ? src : "";
}

function sanitizePhoto(photo) {
  const src = photoSrc(photo?.src);
  if (!src) return null;
  const width = Math.round(Number(photo.width)) || 0;
  const height = Math.round(Number(photo.height)) || 0;
  return {
    src,
    width: width > 0 ? width : 2000,
    height: height > 0 ? height : 1333,
    alt: bilingual(photo.alt, 300) || { fr: "", en: "" },
  };
}

function sanitizeSections(list) {
  return (Array.isArray(list) ? list : [])
    .map((section) => ({ heading: text(section?.heading, 160), text: text(section?.text, 4000) }))
    .filter((section) => section.text)
    .slice(0, 20);
}

function sanitizeParagraphs(list) {
  return (Array.isArray(list) ? list : []).map((paragraph) => text(paragraph, 4000)).filter(Boolean).slice(0, 20);
}

function sanitizeArticle(article) {
  const slug = text(article?.slug, 120).toLowerCase();
  const title = bilingual(article?.title, 200);
  if (!SLUG.test(slug) || !title?.fr) return null;

  const photos = (Array.isArray(article.photos) ? article.photos : []).map(sanitizePhoto).filter(Boolean).slice(0, 60);
  // La couverture est toujours l'une des photos de l'article (la première si celle choisie a été retirée).
  const cover = photos.find((photo) => photo.src === article.cover?.src) || photos[0] || null;
  const clean = {
    slug,
    category: JOURNAL_CATEGORIES.includes(article.category) ? article.category : "evenement",
    title,
  };

  const date = text(article.date, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) clean.date = date;
  const context = bilingual(article.context, 400);
  if (context) clean.context = context;
  const description = bilingual(article.description, 320);
  if (description) clean.description = description;

  const card = {
    label: bilingual(article.card?.label, 80),
    title: bilingual(article.card?.title, 120),
    text: bilingual(article.card?.text, 400),
  };
  if (card.title) clean.card = { label: card.label || { fr: "", en: "" }, title: card.title, text: card.text || { fr: "", en: "" } };

  if (cover) clean.cover = cover;

  const sections = { fr: sanitizeSections(article.sections?.fr), en: sanitizeSections(article.sections?.en) };
  if (sections.fr.length || sections.en.length) clean.sections = sections;
  const paragraphs = { fr: sanitizeParagraphs(article.paragraphs?.fr), en: sanitizeParagraphs(article.paragraphs?.en) };
  if (paragraphs.fr.length || paragraphs.en.length) clean.paragraphs = paragraphs;

  const figures = bilingual(article.figures, 300);
  if (figures) clean.figures = figures;

  const quoteText = bilingual(article.quote?.text, 800);
  if (quoteText) {
    // Une citation n'est publiée que cochée « validée par le client ».
    clean.quote = { validated: article.quote.validated === true, text: quoteText, author: text(article.quote.author, 160) };
  }

  clean.photos = photos;
  return clean;
}

export function sanitizeJournal(input) {
  const seen = new Set();
  const articles = (Array.isArray(input?.articles) ? input.articles : [])
    .map(sanitizeArticle)
    .filter((article) => article && !seen.has(article.slug) && seen.add(article.slug));

  const caseStudies = Object.fromEntries(
    CASE_STUDY_PAGES.map((page) => [
      page,
      [...new Set(Array.isArray(input?.caseStudies?.[page]) ? input.caseStudies[page] : [])].filter((slug) =>
        // Une carte d'étude de cas a besoin d'une photo de couverture et d'un titre de carte.
        articles.some((article) => article.slug === slug && article.cover && article.card)
      ),
    ])
  );
  return { articles, caseStudies };
}

export async function getJournalForAdmin() {
  const stored = await readSetting(JOURNAL_SETTING_KEY);
  if (Array.isArray(stored?.articles)) {
    return { articles: stored.articles, caseStudies: stored.caseStudies || { entreprises: [], evenements: [] } };
  }
  return { articles: JOURNAL_ARTICLES, caseStudies: CASE_STUDIES };
}

export async function saveJournal(input) {
  const journal = sanitizeJournal(input);
  await writeSetting(JOURNAL_SETTING_KEY, journal);
  return journal;
}
