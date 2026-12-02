import { CASE_STUDIES, JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from "../data/journal";
import { readSetting } from "./siteSettings";

// Les articles du Journal et les études de cas vivent dans la base (site_settings, clé « content_journal ») :
// { articles: [...], caseStudies: { entreprises: [slugs], evenements: [slugs] } }, même format que data/journal.js.
// Modifiables directement dans Supabase ; visibles sur le site en 5 minutes au plus. Sans base (ou valeur absente),
// le contenu de data/journal.js sert de secours.
export const JOURNAL_SETTING_KEY = "content_journal";
const SLUG = /^[a-z0-9-]{1,120}$/;

async function loadJournal() {
  const stored = await readSetting(JOURNAL_SETTING_KEY);
  const articles = Array.isArray(stored?.articles)
    ? stored.articles.filter((article) => article && SLUG.test(article.slug || "") && article.title)
    : null;
  const caseStudies = stored?.caseStudies && typeof stored.caseStudies === "object" ? stored.caseStudies : null;
  return { articles: articles || JOURNAL_ARTICLES, caseStudies: caseStudies || CASE_STUDIES };
}

// Texte dans la langue demandée (français si la traduction manque).
function pick(value, lang) {
  if (!value || typeof value === "string") return value || "";
  return value[lang] || value.fr || "";
}

// Article prêt à l'affichage dans une langue : plus aucun objet { fr, en }.
export function localizeArticle(article, lang = "fr") {
  return {
    slug: article.slug,
    category: article.category,
    date: article.date || "",
    title: pick(article.title, lang),
    context: pick(article.context, lang),
    description: pick(article.description, lang) || pick(article.context, lang),
    cover: article.cover ? { src: article.cover.src, alt: pick(article.cover.alt, lang) } : null,
    paragraphs: (article.paragraphs?.[lang] || article.paragraphs?.fr || []).filter(Boolean),
    sections: (article.sections?.[lang] || article.sections?.fr || []).filter((section) => section?.text),
    figures: pick(article.figures, lang),
    // Une citation marquée « validated: false » attend l'accord écrit du client : elle ne s'affiche pas.
    quote:
      article.quote?.text && article.quote.validated !== false
        ? { text: pick(article.quote.text, lang), author: article.quote.author || "" }
        : null,
    photos: (article.photos || []).map((photo, index) => ({
      id: `${article.slug}-${index}`,
      src: photo.src,
      width: photo.width,
      height: photo.height,
      alt: pick(photo.alt, lang),
    })),
  };
}

export async function getJournalArticle(slug, lang = "fr") {
  const { articles } = await loadJournal();
  const article = articles.find((item) => item.slug === slug);
  return article ? localizeArticle(article, lang) : null;
}

// Articles bruts (avec leurs deux langues) pour l'accueil : un par catégorie (mariage, événement, marque),
// puis les suivants jusqu'à trois. Le navigateur choisit la langue à l'affichage.
export async function pickHomeArticles(limit = 3) {
  const { articles } = await loadJournal();
  const complete = articles.filter((article) => article.cover?.src);
  const onePerCategory = JOURNAL_CATEGORIES.map((category) => complete.find((article) => article.category === category)).filter(Boolean);
  const others = complete.filter((article) => !onePerCategory.includes(article));
  return [...onePerCategory, ...others].slice(0, limit);
}

// Articles de mariage (page Mariage), au maximum trois.
export async function pickWeddingArticles(limit = 3) {
  const { articles } = await loadJournal();
  return articles.filter((article) => article.category === "mariage" && article.cover?.src).slice(0, limit);
}

export async function getAllJournalArticles() {
  return (await loadJournal()).articles;
}

// Cartes « Études de cas » d'une page (« entreprises » ou « evenements ») : articles bruts, avec la photo,
// l'étiquette, le titre et le texte de la carte (deux langues, choisies à l'affichage).
export async function getCaseStudyCards(page) {
  const { articles, caseStudies } = await loadJournal();
  return (Array.isArray(caseStudies[page]) ? caseStudies[page] : [])
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article?.cover?.src && article.card)
    .map((article) => ({
      slug: article.slug,
      cover: article.cover,
      label: article.card.label,
      title: article.card.title,
      context: article.card.text,
    }));
}

// Témoignage client d'une page (cahier « Entreprises & lieux », partie 8) : la première citation validée parmi ses
// études de cas, dans la langue du visiteur. null tant qu'aucune citation n'est validée.
export async function getCaseStudyQuote(page, lang = "fr") {
  const { articles, caseStudies } = await loadJournal();
  for (const slug of Array.isArray(caseStudies[page]) ? caseStudies[page] : []) {
    const article = articles.find((item) => item.slug === slug);
    const quote = article ? localizeArticle(article, lang).quote : null;
    if (quote?.text) return quote;
  }
  return null;
}
