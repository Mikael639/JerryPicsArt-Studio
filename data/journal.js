// Le Journal : un article par événement (un mariage, un événement, une marque ou une institution).
// Tant que cette liste est vide, aucune carte n'apparaît sur l'accueil ni sur la page Mariage, et aucune page
// /journal/... n'existe : on ajoute un article seulement quand Jerry a fourni son texte, sa citation et ses photos.
//
// Format d'un article (textes en français et en anglais) :
//
// {
//   slug: "mariage-versailles",                       // adresse de la page : /journal/mariage-versailles
//   category: "mariage",                              // "mariage" | "evenement" | "marque"
//   date: "2026-06-12",                               // facultatif (AAAA-MM-JJ)
//   title: { fr: "Un mariage à Versailles", en: "A wedding in Versailles" },
//   context: { fr: "Église, château et soirée sous les lustres", en: "Church, château and an evening under chandeliers" },
//   cover: { src: "https://…", alt: { fr: "…", en: "…" } },     // photo de la carte et du haut de page
//   paragraphs: { fr: ["3 ou 4 paragraphes courts"], en: ["…"] },
//   quote: { text: { fr: "…", en: "…" }, author: "Prénoms, mariés à Lieu, 2026" },   // facultatif
//   photos: [{ src: "https://…", width: 1536, height: 1024, alt: { fr: "…", en: "…" } }],   // 15 à 25 photos
// }
//
// Pas de nom de client dans les textes ni les descriptions sans leur accord écrit.

export const JOURNAL_ARTICLES = [];

export const JOURNAL_CATEGORIES = ["mariage", "evenement", "marque"];
