import { JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from "../data/journal";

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
    cover: article.cover ? { src: article.cover.src, alt: pick(article.cover.alt, lang) } : null,
    paragraphs: (article.paragraphs?.[lang] || article.paragraphs?.fr || []).filter(Boolean),
    quote: article.quote?.text ? { text: pick(article.quote.text, lang), author: article.quote.author || "" } : null,
    photos: (article.photos || []).map((photo, index) => ({
      id: `${article.slug}-${index}`,
      src: photo.src,
      width: photo.width,
      height: photo.height,
      alt: pick(photo.alt, lang),
    })),
  };
}

export function getJournalArticle(slug, lang = "fr") {
  const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);
  return article ? localizeArticle(article, lang) : null;
}

// Articles bruts (avec leurs deux langues) pour l'accueil : un par catégorie (mariage, événement, marque),
// puis les suivants jusqu'à trois. Le navigateur choisit la langue à l'affichage.
export function pickHomeArticles(limit = 3) {
  const complete = JOURNAL_ARTICLES.filter((article) => article.cover?.src);
  const onePerCategory = JOURNAL_CATEGORIES.map((category) => complete.find((article) => article.category === category)).filter(Boolean);
  const others = complete.filter((article) => !onePerCategory.includes(article));
  return [...onePerCategory, ...others].slice(0, limit);
}

// Articles de mariage (page Mariage), au maximum trois.
export function pickWeddingArticles(limit = 3) {
  return JOURNAL_ARTICLES.filter((article) => article.category === "mariage" && article.cover?.src).slice(0, limit);
}

export function getAllJournalArticles() {
  return JOURNAL_ARTICLES;
}
