import { getSiteUrl, siteConfig, toAbsoluteUrl } from "./siteConfig";

// Données structurées (JSON-LD) : elles décrivent le site aux moteurs de recherche et aux assistants IA
// (Google, ChatGPT, Perplexity) avec des faits précis et toujours identiques d'une page à l'autre.

// Nom public partout ; le nom légal n'apparaît qu'en alternateName (même personne pour les moteurs).
const FOUNDER_NAME = siteConfig.publicName;
const STUDIO_ID = () => `${getSiteUrl()}/#studio`;
const FOUNDER_ID = () => `${getSiteUrl()}/#founder`;

// Zone d'intervention : même formulation partout (site, fiche Google, réseaux).
const AREA_SERVED = [
  { "@type": "City", name: "Paris" },
  { "@type": "AdministrativeArea", name: "Île-de-France" },
  { "@type": "Country", name: "France" },
  { "@type": "Place", name: "International" },
];

function absolute(src, fallback = "/opengraph-image") {
  const value = typeof src === "string" && src ? src : fallback;
  return /^https?:\/\//.test(value) ? value : toAbsoluteUrl(value);
}

export function founderJsonLd() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID(),
    name: FOUNDER_NAME,
    alternateName: siteConfig.legalName,
    givenName: "Jerry",
    familyName: "Matat",
    jobTitle: "Photographe",
    url: toAbsoluteUrl("/a-propos"),
    sameAs: siteConfig.socialLinks.map((link) => link.href),
    worksFor: { "@id": STUDIO_ID() },
  };
}

// Le site vu dans son ensemble : présent sur toutes les pages publiques.
export function siteJsonLd(lang = "fr") {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${getSiteUrl()}/#website`,
      name: siteConfig.name,
      url: getSiteUrl(),
      inLanguage: lang === "en" ? "en-US" : "fr-FR",
      description: siteConfig.description,
      publisher: { "@id": STUDIO_ID() },
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": STUDIO_ID(),
      name: siteConfig.name,
      url: getSiteUrl(),
      description: siteConfig.description,
      image: absolute(null),
      email: siteConfig.email,
      // Entreprise qui se déplace chez ses clients : on indique la ville de base, pas une adresse de boutique.
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      areaServed: AREA_SERVED,
      priceRange: "€€€",
      founder: { "@id": FOUNDER_ID() },
      sameAs: siteConfig.socialLinks.map((link) => link.href),
      knowsAbout: ["Photographie de mode", "Photographie de mariage", "Photographie d'événement"],
    },
    { "@context": "https://schema.org", ...founderJsonLd() },
  ];
}

// Photo principale d'une page : auteur et titulaire des droits clairement indiqués.
export function imageObjectJsonLd({ src, alt, name }) {
  if (!src) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: absolute(src),
    ...(alt ? { caption: alt, description: alt } : {}),
    ...(name ? { name } : {}),
    creator: { "@type": "Person", "@id": FOUNDER_ID(), name: FOUNDER_NAME },
    copyrightHolder: { "@type": "Organization", "@id": STUDIO_ID(), name: siteConfig.name },
    creditText: siteConfig.name,
    copyrightNotice: `© ${siteConfig.name}`,
    acquireLicensePage: toAbsoluteUrl("/contact"),
  };
}

// « 4 800 € » → 4800
function priceToNumber(value) {
  const digits = String(value || "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : null;
}

// Une prestation et ses formules (prix de départ) : utilisé par la page Mariage.
export function serviceOffersJsonLd({ name, serviceType, description, path, offers, lang = "fr" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${toAbsoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    inLanguage: lang === "en" ? "en-US" : "fr-FR",
    provider: { "@id": STUDIO_ID() },
    areaServed: AREA_SERVED,
    url: toAbsoluteUrl(path),
    offers: offers.map((offer) => {
      const price = priceToNumber(offer.prix);
      return {
        "@type": "Offer",
        name: offer.titre,
        // Phrase de présentation de la formule, sinon la liste de ce qui est inclus.
        ...(offer.description || offer.inclus?.length ? { description: offer.description || offer.inclus.join(" ; ") } : {}),
        url: toAbsoluteUrl(path),
        priceCurrency: "EUR",
        ...(price ? { priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "EUR" } } : {}),
        seller: { "@id": STUDIO_ID() },
      };
    }),
  };
}
