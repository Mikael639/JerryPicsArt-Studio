import { CASE_STUDIES, JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from "../data/journal";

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

// Cartes « Études de cas » d'une page (« entreprises » ou « evenements ») : articles bruts, avec la photo,
// l'étiquette, le titre et le texte de la carte (deux langues, choisies à l'affichage).
export function getCaseStudyCards(page) {
  return (CASE_STUDIES[page] || [])
    .map((slug) => JOURNAL_ARTICLES.find((article) => article.slug === slug))
    .filter((article) => article?.cover?.src && article.card)
    .map((article) => ({
      slug: article.slug,
      cover: article.cover,
      label: article.card.label,
      title: article.card.title,
      context: article.card.text,
    }));
}
