import { PAGES_COPY } from "./i18n";
import { readSetting, writeSetting } from "./siteSettings";

// Tarifs et questions fréquentes des pages Entreprises, Événements et Mariage, modifiables depuis l'administration
// (Textes & réglages > Tarifs & FAQ). Rangés dans la base (site_settings, clé « content_offers ») :
// { [page]: { fr: { offers, note, faq, longTerm }, en: { … } } }. Une page ou une langue jamais enregistrée garde
// les textes de lib/i18n.js.
const SETTING_KEY = "content_offers";

// Pour chaque page : nom des champs dans lib/i18n.js (les pages n'utilisent pas toutes les mêmes noms).
export const OFFER_PAGES = {
  entreprises: { label: "Entreprises & lieux", offersKey: "pricing", noteKey: "pricingNote", longTerm: true },
  evenements: { label: "Événements", offersKey: "offers", noteKey: "pricingNote", longTerm: false },
  mariage: { label: "Mariage", offersKey: "offers", noteKey: "offersNote", longTerm: false },
};
const LANGS = ["fr", "en"];

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function sanitizeOffer(offer) {
  const clean = { titre: text(offer?.titre, 60), prix: text(offer?.prix, 60) };
  if (!clean.titre) return null;
  const description = text(offer.description, 300);
  if (description) clean.description = description;
  if (offer.miseEnAvant === true) clean.miseEnAvant = true;
  clean.inclus = (Array.isArray(offer.inclus) ? offer.inclus : []).map((item) => text(item, 160)).filter(Boolean).slice(0, 15);
  return clean;
}

function sanitizeLang(input, withLongTerm) {
  const clean = {
    offers: (Array.isArray(input?.offers) ? input.offers : []).map(sanitizeOffer).filter(Boolean).slice(0, 6),
    note: text(input?.note, 600),
    faq: (Array.isArray(input?.faq) ? input.faq : [])
      .map((item) => ({ question: text(item?.question, 240), reponse: text(item?.reponse, 1500) }))
      .filter((item) => item.question && item.reponse)
      .slice(0, 20),
  };
  if (withLongTerm) {
    clean.longTerm = (Array.isArray(input?.longTerm) ? input.longTerm : [])
      .map((item) => ({
        titre: text(item?.titre, 60),
        pourQui: text(item?.pourQui, 80),
        contenu: text(item?.contenu, 240),
        prix: text(item?.prix, 80),
      }))
      .filter((item) => item.titre)
      .slice(0, 8);
  }
  return clean;
}

// Textes actuels de lib/i18n.js, au format de l'administration.
function defaultsFor(page, lang) {
  const config = OFFER_PAGES[page];
  const copy = PAGES_COPY[page][lang];
  return {
    offers: copy[config.offersKey] || [],
    note: copy[config.noteKey] || "",
    faq: copy.faq || [],
    ...(config.longTerm ? { longTerm: copy.longTerm || [] } : {}),
  };
}

// Textes d'une page prêts pour l'affichage : ceux de lib/i18n.js, remplacés par ceux de la base s'il y en a.
export async function loadPageCopy(page, lang) {
  const config = OFFER_PAGES[page];
  const base = PAGES_COPY[page][lang] || PAGES_COPY[page].fr;
  const stored = (await readSetting(SETTING_KEY))?.[page]?.[PAGES_COPY[page][lang] ? lang : "fr"];
  if (!config || !stored) return base;
  return {
    ...base,
    [config.offersKey]: stored.offers?.length ? stored.offers : base[config.offersKey],
    [config.noteKey]: stored.note ?? base[config.noteKey],
    faq: stored.faq?.length ? stored.faq : base.faq,
    ...(config.longTerm ? { longTerm: stored.longTerm?.length ? stored.longTerm : base.longTerm } : {}),
  };
}

// Administration : les trois pages, deux langues, avec les textes actuels quand rien n'a encore été enregistré.
export async function getOffersForAdmin() {
  const stored = (await readSetting(SETTING_KEY)) || {};
  return Object.fromEntries(
    Object.keys(OFFER_PAGES).map((page) => [
      page,
      Object.fromEntries(LANGS.map((lang) => [lang, stored[page]?.[lang] || defaultsFor(page, lang)])),
    ])
  );
}

export async function saveOffersPage(page, input) {
  if (!OFFER_PAGES[page]) throw new Error("Page inconnue.");
  const clean = Object.fromEntries(LANGS.map((lang) => [lang, sanitizeLang(input?.[lang], OFFER_PAGES[page].longTerm)]));
  if (!clean.fr.offers.length) throw new Error("Gardez au moins une formule en français.");
  const stored = (await readSetting(SETTING_KEY)) || {};
  await writeSetting(SETTING_KEY, { ...stored, [page]: clean });
  return clean;
}
