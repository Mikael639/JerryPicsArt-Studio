export const SUPPORTED_LANGS = ["fr", "en"];
export const DEFAULT_LANG = "fr";
export const LANG_COOKIE = "jp_lang";

export function normalizeLang(value) {
  if (typeof value === "string" && value.toLowerCase().startsWith("en")) {
    return "en";
  }
  return "fr";
}

export const NAV_LABELS = {
  fr: {
    "/": "Accueil",
    "/signature": "Signature",
    "/evenements": "Événements",
    "/mariage": "Mariage",
    "/entreprises": "Entreprises & lieux",
    "/a-propos": "À propos",
    "/contact": "Contact",
  },
  en: {
    "/": "Home",
    "/signature": "Signature",
    "/evenements": "Events",
    "/mariage": "Weddings",
    "/entreprises": "Corporate & Venues",
    "/a-propos": "About",
    "/contact": "Contact",
  },
};

export const UI_COPY = {
  fr: {
    nav: {
      ctaShort: "Devis",
      ctaLong: "Demander un devis",
      dateShort: "Ma date",
      dateLong: "Vérifier ma date",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      menuLabel: "Menu",
      closeLabel: "Fermer",
      servicesEyebrow: "Prestations",
      projectLabel: "Parlez-moi de votre projet",
      langLabel: "Langue",
    },
    footer: {
      tagline: "Le rendu d'un éditorial, la discrétion d'un invité.",
      availability: "Disponible en France et à l'international. Réponse sous 24 à 48 h.",
      pagesLabel: "Pages",
      pagesAria: "Pages du site",
      followLabel: "Suivre et écrire",
      legal: "Mentions légales",
      privacy: "Confidentialité",
      backToTop: "Retour en haut",
    },
    references: {
      title: "Ils sont passés devant mon objectif",
      columns: {
        artistes: "Artistes",
        personnalites: "Personnalités",
        mode: "Maisons, médias et lieux",
      },
    },
    offerCards: {
      recommended: "Recommandée",
      from: "À partir de",
    },
    faq: {
      defaultTitle: "Questions fréquentes",
    },
    testimonials: {
      defaultTitle: "Ce que disent mes clients",
    },
    contactBlock: {
      defaultTitle: "Parlons de votre projet",
      defaultText: "Quelques lignes suffisent pour démarrer. Réponse sous 24 à 48 h.",
      defaultLabel: "Demander un devis",
    },
    bridgeCta: {
      text: "Vous organisez un lancement ou une soirée ? Le même regard pour votre événement.",
      primary: "Pour votre événement",
      secondary: "… ou pour votre mariage",
    },
    series: {
      photosUnit: "photos",
      gridView: "Voir en grille",
      carouselView: "Voir en défilé",
      collapse: "Réduire la série",
      expandAll: (count) => `Voir les ${count} photos`,
      openPhoto: (alt) => `Ouvrir la photo : ${alt}`,
      prevPhotos: "Photos précédentes",
      nextPhotos: "Photos suivantes",
      placeholderContext: "[À FOURNIR : une phrase de contexte pour cette série]",
    },
    lightbox: {
      dialogLabel: "Visionneuse d'images",
      share: "Partager",
      shareAria: "Partager cette photo",
      sharing: "Partage en cours...",
      copied: "Lien copié !",
      shareUnavailable: "Partage indisponible",
      shareCancelled: "Partage annulé",
      close: "Fermer",
      prev: "Image précédente",
      next: "Image suivante",
      showPhoto: (title) => `Afficher ${title}`,
    },
    splash: {
      loading: "Chargement",
    },
  },
  en: {
    nav: {
      ctaShort: "Quote",
      ctaLong: "Request a quote",
      dateShort: "My date",
      dateLong: "Check my date",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menuLabel: "Menu",
      closeLabel: "Close",
      servicesEyebrow: "Services",
      projectLabel: "Tell me about your project",
      langLabel: "Language",
    },
    footer: {
      tagline: "Editorial craft, the discretion of a guest.",
      availability: "Available in France and worldwide. Reply within 24 to 48h.",
      pagesLabel: "Pages",
      pagesAria: "Site pages",
      followLabel: "Follow & contact",
      legal: "Legal notice",
      privacy: "Privacy policy",
      backToTop: "Back to top",
    },
    references: {
      title: "Seen through my lens",
      columns: {
        artistes: "Artists",
        personnalites: "Public Figures",
        mode: "Houses, Media & Venues",
      },
    },
    offerCards: {
      recommended: "Recommended",
      from: "From",
    },
    faq: {
      defaultTitle: "Frequently asked questions",
    },
    testimonials: {
      defaultTitle: "What my clients say",
    },
    contactBlock: {
      defaultTitle: "Let's talk about your project",
      defaultText: "A few lines are enough to get started. Reply within 24 to 48h.",
      defaultLabel: "Request a quote",
    },
    bridgeCta: {
      text: "Planning a launch or a private party? The same editorial eye for your event.",
      primary: "For your event",
      secondary: "… or for your wedding",
    },
    series: {
      photosUnit: "photos",
      gridView: "Grid view",
      carouselView: "Carousel view",
      collapse: "Show fewer photos",
      expandAll: (count) => `View all ${count} photos`,
      openPhoto: (alt) => `Open photo: ${alt}`,
      prevPhotos: "Previous photos",
      nextPhotos: "Next photos",
      placeholderContext: "[TO PROVIDE: a context sentence for this series]",
    },
    lightbox: {
      dialogLabel: "Image viewer",
      share: "Share",
      shareAria: "Share this photo",
      sharing: "Sharing...",
      copied: "Link copied!",
      shareUnavailable: "Sharing unavailable",
      shareCancelled: "Share cancelled",
      close: "Close",
      prev: "Previous image",
      next: "Next image",
      showPhoto: (title) => `Show ${title}`,
    },
    splash: {
      loading: "Loading",
    },
  },
};

export const HOME_PAGE_COPY = {
  fr: {
    heroTagline: "Chaque événement mérite sa couverture.",
    portraitsTitle: "Devant l'objectif",
    portraitsAlso: "Et aussi",
    heroTitle: "Photographe éditorial à Paris, de la Fashion Week à vos événements",
    heroSubtitle:
      "Le regard des défilés pour vos mariages, vos soirées et vos événements d'entreprise. Un accompagnement du premier rendez-vous à la livraison.",
    ctaPrimary: "Demander un devis",
    ctaSecondary: "Découvrir les univers",
    prevSlide: "Photo précédente",
    nextSlide: "Photo suivante",
    resumeSlide: "Relancer le diaporama",
    pauseSlide: "Mettre le diaporama en pause",
    showSlide: (title) => `Afficher ${title}`,
    heroLabels: {
      "Fashion Week & Celebrities": "Fashion Week",
      "Fashion Week": "Fashion Week",
      Events: "Événements",
      "Fashion Wedding": "Mariage",
      Mariage: "Mariage",
      Studio: "Studio",
      default: "Portfolio",
    },
    doorsEyebrow: "Prestations",
    doorsTitle: "Ce que je photographie.",
    universEyebrow: "Univers",
    universTitle: "Le travail, univers par univers.",
    doors: {
      evenements: {
        titre: "Événements",
        texte: "La même exigence que sur les défilés, pour vos lancements et vos soirées.",
        lien: "Voir les événements",
      },
      mariage: {
        titre: "Mariage",
        texte: "Le regard de la Fashion Week, pour votre mariage.",
        lien: "Voir le mariage",
      },
      entreprises: {
        titre: "Entreprises & lieux",
        texte: "Un photographe fiable à recommander à vos clients.",
        lien: "Voir l'offre entreprises",
      },
      signature: {
        titre: "Mode et Fashion Week",
        texte: "Vos défilés, éditoriaux et campagnes, avec le regard du podium.",
        lien: "Voir Signature",
      },
    },
    methodEyebrow: "Méthode",
    methodTitle: "Comment je travaille.",
    method: [
      {
        titre: "Repérage et brief",
        texte: "Nous définissons ensemble vos attentes, le lieu, le déroulé et l'usage des images.",
      },
      {
        titre: "Présence discrète le jour J",
        texte: "Je m'efface au milieu de vos invités pour garder des scènes naturelles.",
      },
      {
        titre: "Livraison soignée, dans les délais annoncés",
        texte: "Des images retouchées une à une, livrées dans une galerie privée.",
      },
    ],
    partnersEyebrow: "Partenaires",
    partnersTitle: "Ils nous font confiance.",
    statsEyebrow: "",
    statsTitle: "Mon parcours en chiffres",
    statsLink: "Découvrir mon parcours",
    testimonialsTitle: "Ils racontent",
    // Affiché tant qu'aucun avis n'est enregistré dans l'administration (version courte validée par le couple).
    contactTitle: "Parlons de votre projet",
    contactText: "Mariage, soirée ou événement d'entreprise : quelques lignes suffisent. Réponse sous 24 à 48 h.",
    aboutEyebrow: "À propos",
    aboutTitle: "Le regard des défilés, au service de vos moments.",
    aboutText:
      "Depuis 2022, je photographie la Fashion Week de Paris, des maisons de mode et des personnalités internationales. J’y ai appris à saisir la lumière, le mouvement et l’élégance en une fraction de seconde. C’est ce regard que j’apporte à vos mariages, vos soirées et vos événements d’entreprise : des images qui ont l’allure d’un éditorial, prises avec la discrétion d’un invité.",
    aboutCta: "Faire connaissance",
    aboutPortraitAlt: "Portrait de Jerry Matat, photographe JerryPicsArt",
    journalEyebrow: "Le Journal",
    journalTitle: "Les histoires derrière les images.",
    journalRead: "Lire l’histoire",
  },
  en: {
    heroTagline: "Every event deserves its cover.",
    portraitsTitle: "In front of the lens",
    portraitsAlso: "And also",
    heroTitle: "Editorial Photographer in Paris, from Fashion Week to Your Events",
    heroSubtitle:
      "A runway eye for your weddings, private parties and corporate events. Personal guidance from our first meeting to final delivery.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "Discover the collections",
    prevSlide: "Previous photo",
    nextSlide: "Next photo",
    resumeSlide: "Resume slideshow",
    pauseSlide: "Pause slideshow",
    showSlide: (title) => `Show ${title}`,
    heroLabels: {
      "Fashion Week & Celebrities": "Fashion Week",
      "Fashion Week": "Fashion Week",
      Events: "Events",
      "Fashion Wedding": "Weddings",
      Mariage: "Weddings",
      Studio: "Studio",
      default: "Portfolio",
    },
    doorsEyebrow: "Services",
    doorsTitle: "What I photograph.",
    universEyebrow: "Collections",
    universTitle: "The work, collection by collection.",
    doors: {
      evenements: {
        titre: "Events",
        texte: "The same standards as the runways, for your launches and private parties.",
        lien: "Explore events",
      },
      mariage: {
        titre: "Weddings",
        texte: "A Fashion Week eye for your wedding.",
        lien: "Explore weddings",
      },
      entreprises: {
        titre: "Corporate & Venues",
        texte: "A reliable photographer to recommend to your clients.",
        lien: "Explore corporate offer",
      },
      signature: {
        titre: "Fashion & Fashion Week",
        texte: "Your runway shows, editorials and campaigns, with the eye of the runway.",
        lien: "Explore Signature",
      },
    },
    methodEyebrow: "Method",
    methodTitle: "How I work.",
    method: [
      {
        titre: "Scouting & brief",
        texte: "We define your expectations, the venue, the schedule and image usage together.",
      },
      {
        titre: "Discreet presence on the day",
        texte: "I blend in among your guests to capture natural, unscripted moments.",
      },
      {
        titre: "Careful delivery, on schedule",
        texte: "Individually retouched images, delivered in a private online gallery.",
      },
    ],
    partnersEyebrow: "Partners",
    partnersTitle: "They trust us.",
    statsEyebrow: "",
    statsTitle: "My work in numbers",
    statsLink: "About my work",
    testimonialsTitle: "They tell their story",
    contactTitle: "Let's talk about your project",
    contactText: "Wedding, private party or corporate event: a few lines are enough. Reply within 24 to 48h.",
    aboutEyebrow: "About",
    aboutTitle: "A runway eye, in service of your moments.",
    aboutText:
      "Since 2022, I have been photographing Paris Fashion Week, fashion houses and international public figures. It taught me to capture light, movement and elegance in a fraction of a second. That is the eye I bring to your weddings, private parties and corporate events: images with the feel of an editorial, taken with the discretion of a guest.",
    aboutCta: "Get to know me",
    aboutPortraitAlt: "Portrait of Jerry Matat, JerryPicsArt photographer",
    journalEyebrow: "The Journal",
    journalTitle: "The stories behind the images.",
    journalRead: "Read the story",
  },
};

const STAT_TRANSLATIONS = {
  "Séries livrées": "Series delivered",
  "depuis 2020": "since 2020",
  "Événements couverts": "Events covered",
  "France et international": "France & worldwide",
  "Marques accompagnées": "Brands supported",
  "mode, mariage, lifestyle": "fashion, wedding, lifestyle",
  "à la Fashion Week de Paris et à la Haute Couture": "at Paris Fashion Week and Haute Couture",
  "Fashion Week de Paris et Haute Couture": "Paris Fashion Week and Haute Couture",
  "au Stade de France": "at the Stade de France",
  "événements couverts": "events covered",
  "maisons et marques, dont Galeries Lafayette, Printemps, Kering Eyewear, Decathlon et Imane Ayissi":
    "fashion houses and brands, including Galeries Lafayette, Printemps, Kering Eyewear, Decathlon and Imane Ayissi",
  "France, Monaco, Danemark, Espagne, Sénégal, Guinée, Cameroun, Pays-Bas":
    "France, Monaco, Denmark, Spain, Senegal, Guinea, Cameroon, the Netherlands",
  "personnalités internationales devant l'objectif": "international public figures in front of the lens",
  "les deux concerts de Fally Ipupa, pour Taptap Send": "both Fally Ipupa concerts, for Taptap Send",
  "au Stade de France, Fally Ipupa pour Taptap Send": "at the Stade de France, Fally Ipupa for Taptap Send",
};

const STAT_PREFIX_TRANSLATIONS = { "Depuis ": "Since " };
const STAT_SUFFIX_TRANSLATIONS = { " pays": " countries" };

export function translateStat(item, lang) {
  if (lang !== "en" || !item) return item;
  return {
    ...item,
    prefixe: STAT_PREFIX_TRANSLATIONS[item.prefixe] || item.prefixe,
    suffixe: STAT_SUFFIX_TRANSLATIONS[item.suffixe] || item.suffixe,
    libelle: STAT_TRANSLATIONS[item.libelle] || item.libelle,
    accueil: STAT_TRANSLATIONS[item.accueil] || item.accueil,
    precision: item.precision ? STAT_TRANSLATIONS[item.precision] || item.precision : item.precision,
  };
}

const SERIES_TITLE_EN = {
  "elie-saab-haute-couture": "Elie Saab Show, Haute Couture",
  "imane-ayissi-haute-couture": "Imane Ayissi Show, Haute Couture",
  "haute-couture-27-janvier-2026": "Haute Couture, January 27, 2026",
  "haute-couture-26-janvier-2026": "Haute Couture, January 26, 2026",
  "pfw-mars-2026": "Paris Fashion Week, March 6, 2026",
  "pfw-septembre-2025": "Paris Fashion Week, September 29, 2025",
  "pfw-octobre-2025": "Paris Fashion Week, October 1, 2025",
  "pfw-6-octobre-2025": "Paris Fashion Week, October 6, 2025",
  "pfw-mars-2025": "Paris Fashion Week, March 6, 2025",
  lemaire: "Lemaire Show, Paris Fashion Week",
  "pfw-celebrites": "Paris Fashion Week, Celebrities",
  amiri: "Amiri Show Guests",
  "michael-rainey-jr": "Michael Rainey Jr.",
  "les-flammes-2026": "Les Flammes 2026",
  "les-flammes-2025": "Les Flammes 2025",
  "joya-l-avant-premiere": "Joya L Premiere",
  "djany-lawson-paris": "Djany Lawson in Paris",
  "d-in-paris": "D in Paris",
  "soirees-a-paris": "Private Parties in Paris",
  mariages: "Wedding Selection",
  studio: "Portraits & Brand Content",
};

const SERIES_SEASON_EN = {
  "Haute Couture, 28 janvier 2026": "Haute Couture, January 28, 2026",
  "Haute Couture, 26 janvier 2026": "Haute Couture, January 26, 2026",
};

export function translateSerie(serie, lang) {
  if (lang !== "en" || !serie) return serie;
  return {
    ...serie,
    titre: SERIES_TITLE_EN[serie.slug] || serie.titre,
    saison: serie.saison ? SERIES_SEASON_EN[serie.saison] || serie.saison : serie.saison,
  };
}

export const PAGES_COPY = {
  signature: {
    fr: {
      eyebrow: "Signature",
      title: "Photographe de mode et Fashion Week à Paris : défilés, éditoriaux et campagnes",
      lead: "Des défilés de la Haute Couture aux campagnes des Galeries Lafayette, je photographie les maisons, les créateurs et les personnalités qui font la mode à Paris.",
      bridge: "Pour une collection, un lookbook, une campagne ou une saison de défilés.",
      ctaLabel: "Parler de votre projet",
      seriesLabel: "Voir les séries",
      coverTitles: "Haute Couture · Paris Fashion Week · Elie Saab · Georges Chakra · Amiri · Galeries Lafayette · Printemps",
      feature: {
        eyebrow: "À la une",
        title: "Africa Now, pour les Galeries Lafayette",
        text: "Une campagne pour l’opération Africa Now des Galeries Lafayette, avec Olivia Yacé, sur les toits de Paris et face à la tour Eiffel.",
        credits: "Photographie Jerry Matat · Paris · Galeries Lafayette, Africa Now",
        linkLabel: "Voir la série",
        link: "campagnes",
      },
      quote: "Mon travail, c’est donner à chaque événement l’allure d’une couverture de magazine.",
      offerTitle: "Travailler avec moi",
      offers: [
        {
          titre: "Défilés et Fashion Week",
          prix: "900 €",
          description: "Un défilé, une présentation ou toute une saison. Une sélection livrée au fil de la semaine pour la presse et vos réseaux.",
          inclus: ["Forfait saison"],
        },
        {
          titre: "Éditorial et lookbook",
          prix: "750 €",
          description: "Des séries pour votre collection, votre lookbook ou votre dossier de presse.",
          inclus: [],
        },
        {
          titre: "Campagne de marque",
          prix: "Sur devis",
          description: "Des images pour vos réseaux, votre site et vos points de vente, avec des droits d’usage écrits au contrat.",
          inclus: [],
        },
      ],
      offersNote:
        "Portrait d’artiste ou de créateur à partir de 400 €. Photo produit sur devis. TVA non applicable, article 293 B du CGI : le prix affiché est le prix payé.",
      processTitle: "Comment ça se passe",
      steps: [
        { titre: "Brief", texte: "Votre collection, votre moodboard et les usages prévus des images." },
        { titre: "Préparation", texte: "Lieu, lumière et planning de prise de vue." },
        { titre: "Prise de vue", texte: "Le regard du podium, une présence discrète en coulisses comme au premier rang." },
        { titre: "Livraison", texte: "Une sélection le soir même en option, la galerie complète dans le délai fixé au devis." },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Pouvez-vous couvrir toute une Fashion Week ?",
          reponse:
            "Oui, avec le forfait Saison, dès 900 € : plusieurs défilés, présentations ou événements sur la semaine, avec des images livrées au fil des jours.",
        },
        {
          question: "Quels droits d’usage pour une campagne ?",
          reponse:
            "Les usages sont écrits au contrat : réseaux sociaux, site, presse. La publicité payante, l’affichage et les usages de longue durée sont chiffrés à part.",
        },
        {
          question: "Photographiez-vous des personnalités ?",
          reponse: "Oui, régulièrement : artistes, sportifs et invités, au premier rang comme en coulisses, avec discrétion.",
        },
        {
          question: "Vous déplacez-vous hors de Paris ?",
          reponse:
            "Oui, en France et à l’international : 8 pays à ce jour. Le déplacement fait l’objet d’une ligne séparée sur le devis.",
        },
      ],
      contactTitle: "Une collection, un défilé, une campagne ?",
      contactText: "Racontez-moi votre projet en quelques lignes. Réponse sous 24 à 48 h.",
      contactLabel: "Parler de votre projet",
      otherLinks: [
        { prefix: "Vous organisez un événement ?", label: "Voir Événements", href: "/evenements" },
        { prefix: "Vous vous mariez ?", label: "Voir Mariage", href: "/mariage" },
      ],
    },
    en: {
      eyebrow: "Signature",
      title: "Fashion & Fashion Week Photographer in Paris: Runway Shows, Editorials & Campaigns",
      lead: "From Haute Couture shows to Galeries Lafayette campaigns, I photograph the houses, designers and public figures who make fashion in Paris.",
      bridge: "For a collection, a lookbook, a campaign or a season of shows.",
      ctaLabel: "Tell me about your project",
      seriesLabel: "See the series",
      coverTitles: "Haute Couture · Paris Fashion Week · Elie Saab · Georges Chakra · Amiri · Galeries Lafayette · Printemps",
      feature: {
        eyebrow: "Cover story",
        title: "Africa Now, for Galeries Lafayette",
        text: "A campaign for the Galeries Lafayette Africa Now operation, with Olivia Yacé, on the rooftops of Paris and facing the Eiffel Tower.",
        credits: "Photography Jerry Matat · Paris · Galeries Lafayette, Africa Now",
        linkLabel: "See the series",
        link: "campagnes",
      },
      quote: "My work is giving every event the look of a magazine cover.",
      offerTitle: "Working with me",
      offers: [
        {
          titre: "Runway shows & Fashion Week",
          prix: "900 €",
          description: "One show, a presentation or a whole season. A selection delivered throughout the week for the press and your social media.",
          inclus: ["Season package"],
        },
        {
          titre: "Editorial & lookbook",
          prix: "750 €",
          description: "Series for your collection, your lookbook or your press kit.",
          inclus: [],
        },
        {
          titre: "Brand campaign",
          prix: "On quote",
          description: "Images for your social media, your website and your stores, with usage rights written into the contract.",
          inclus: [],
        },
      ],
      offersNote:
        "Artist or designer portrait from 400 €. Product photography on quote. VAT not applicable, article 293 B of the French tax code: the price shown is the price paid.",
      processTitle: "How it works",
      steps: [
        { titre: "Brief", texte: "Your collection, your moodboard and how the images will be used." },
        { titre: "Preparation", texte: "Location, light and shooting schedule." },
        { titre: "Shooting", texte: "The eye of the runway, a discreet presence backstage as well as front row." },
        { titre: "Delivery", texte: "A same-night selection as an option, the full gallery within the time set in the quote." },
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        {
          question: "Can you cover a whole Fashion Week?",
          reponse:
            "Yes, with the Season package, from 900 €: several shows, presentations or events over the week, with images delivered day by day.",
        },
        {
          question: "What usage rights for a campaign?",
          reponse:
            "Usage is written into the contract: social media, website, press. Paid advertising, billboards and long-term usage are quoted separately.",
        },
        {
          question: "Do you photograph public figures?",
          reponse: "Yes, regularly: artists, athletes and guests, front row as well as backstage, with discretion.",
        },
        {
          question: "Do you travel outside Paris?",
          reponse: "Yes, in France and abroad: 8 countries so far. Travel is a separate line on the quote.",
        },
      ],
      contactTitle: "A collection, a show, a campaign?",
      contactText: "Tell me about your project in a few lines. Reply within 24 to 48h.",
      contactLabel: "Tell me about your project",
      otherLinks: [
        { prefix: "Planning an event?", label: "See Events", href: "/evenements" },
        { prefix: "Getting married?", label: "See Weddings", href: "/mariage" },
      ],
    },
  },
  evenements: {
    fr: {
      eyebrow: "Événements",
      clientsTitle: "Ils nous ont fait confiance",
      quote: "Un événement ne se rejoue pas. Je suis là pour qu'il ne s'oublie pas.",
      title: "Photographe événementiel à Paris : soirées, lancements, galas",
      lead: "L'énergie de vos événements, livrée à temps pour vos réseaux.",
      bridge:
        "Soirées privées, lancements, dîners de marque et avant-premières, à Paris, à Monaco et à Cannes. Le regard de la Fashion Week, une sélection prête le soir même.",
      ctaLabel: "Demander un devis",
      casesEyebrow: "Études de cas",
      casesTitle: "Deux événements, racontés",
      casesRead: "Lire le cas",
      worksLabel: "Voir les réalisations",
      audienceTitle: "Pour qui",
      audiences: [
        {
          titre: "Marques et agences",
          texte: "Lancements, dîners de marque, espaces VIP. Des images à vos couleurs, prêtes pour vos réseaux le lendemain.",
        },
        {
          titre: "Artistes, labels et productions",
          texte: "Concerts, cérémonies, tapis rouges et avant-premières. La scène comme les coulisses.",
        },
        {
          titre: "Soirées privées",
          texte: "Anniversaires, dîners et célébrations. Vos invités vivent le moment, je m’occupe de le garder.",
        },
      ],
      processTitle: "Comment ça se passe",
      steps: [
        {
          titre: "Brief",
          texte: "Un appel de 15 minutes pour le déroulé, les moments clés et les personnes à ne pas manquer.",
        },
        { titre: "Couverture", texte: "Une présence discrète, pensée pour que vos invités restent à l’aise." },
        {
          titre: "Sélection express",
          texte: "Les premières images retouchées le soir même, prêtes pour vos réseaux (option).",
        },
        { titre: "Galerie complète", texte: "En ligne sous 72 heures, droits d’usage écrits au contrat." },
      ],
      offerTitle: "Tarifs",
      offers: [
        {
          titre: "Prestige",
          prix: "1 750 €",
          description: "Pour les grands formats, à deux photographes.",
          inclus: ["Journée", "Deux photographes", "Sélection express"],
        },
        {
          titre: "Signature",
          prix: "1 300 €",
          miseEnAvant: true,
          description: "Pour un gala ou un événement en plusieurs temps forts, avec la sélection le soir même.",
          inclus: ["Journée jusqu’à 8 heures", "Sélection express le soir même"],
        },
        {
          titre: "Essentielle",
          prix: "650 €",
          description: "Pour une soirée, un lancement ou une avant-première.",
          inclus: ["Demi-journée jusqu’à 4 heures"],
        },
      ],
      pricingNote:
        "TVA non applicable, article 293 B du CGI : le prix affiché est le prix payé. Options : sélection express + 200 €, second photographe + 450 €.",
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Pouvez-vous livrer des photos pendant ou juste après l’événement ?",
          reponse:
            "Oui. Avec l’option sélection express, vous recevez une première sélection retouchée le soir même. Pour les événements sur plusieurs jours, je livre chaque matin les photos de la veille.",
        },
        {
          question: "Quels sont les délais de livraison ?",
          reponse: "La galerie complète est livrée en ligne sous 72 heures. La sélection express arrive le soir même.",
        },
        {
          question: "Combien d’images sont livrées ?",
          reponse:
            "Cela dépend de la durée et du rythme de l’événement. À titre d’exemple, environ 300 photos retouchées par concert pour Taptap Send au Stade de France, et 400 photos sur trois jours au Festival de Cannes.",
        },
        {
          question: "Quels sont les droits d’usage des images ?",
          reponse:
            "Vous les utilisez librement pour votre communication : réseaux sociaux, site, presse, documents internes. Ces usages sont écrits au contrat. La publicité payante et l’affichage se chiffrent à part.",
        },
        {
          question: "Travaillez-vous avec des personnalités ?",
          reponse:
            "Oui, régulièrement : artistes, invités VIP, dirigeants. Je reste discret et je respecte les demandes de chacun sur les photos publiées.",
        },
        {
          question: "Vous déplacez-vous en dehors de Paris ?",
          reponse:
            "Oui, en France et à l’international : Monaco, Cannes et 8 pays à ce jour. Les déplacements font l’objet d’une ligne séparée sur le devis.",
        },
        {
          question: "Comment se passe la facturation ?",
          reponse:
            "Un devis, un contrat et une facture pour chaque prestation. TVA non applicable, article 293 B du CGI : le prix affiché est le prix payé.",
        },
      ],
      contactTitle: "Parlons de votre événement",
      contactText: "Votre événement ne se jouera qu'une fois. Offrons-lui la couverture qu'il mérite. Réponse sous 24 à 48 h.",
      contactLabel: "Demander un devis",
    },
    en: {
      eyebrow: "Events",
      clientsTitle: "They trusted us",
      quote: "An event cannot be replayed. I am there so that it is never forgotten.",
      title: "Event Photographer in Paris: Parties, Launches & Galas",
      lead: "The energy of your events, delivered on time for your channels.",
      bridge:
        "Private parties, launches, brand dinners and premieres, in Paris, Monaco and Cannes. The eye of Fashion Week, a selection ready the same night.",
      ctaLabel: "Request a quote",
      casesEyebrow: "Case studies",
      casesTitle: "Two events, told in full",
      casesRead: "Read the case",
      worksLabel: "See the work",
      audienceTitle: "Who it is for",
      audiences: [
        {
          titre: "Brands and agencies",
          texte: "Launches, brand dinners, VIP areas. Images in your colours, ready for your channels the next day.",
        },
        {
          titre: "Artists, labels and productions",
          texte: "Concerts, ceremonies, red carpets and premieres. On stage as well as backstage.",
        },
        {
          titre: "Private parties",
          texte: "Birthdays, dinners and celebrations. Your guests live the moment, I take care of keeping it.",
        },
      ],
      processTitle: "How it works",
      steps: [
        {
          titre: "Brief",
          texte: "A 15-minute call about the schedule, the key moments and the people not to miss.",
        },
        { titre: "Coverage", texte: "A discreet presence, so that your guests stay at ease." },
        {
          titre: "Express selection",
          texte: "The first retouched images the same night, ready for your channels (option).",
        },
        { titre: "Full gallery", texte: "Online within 72 hours, usage rights written in the contract." },
      ],
      offerTitle: "Rates",
      offers: [
        {
          titre: "Prestige",
          prix: "1,750 €",
          description: "For large-scale events, with two photographers.",
          inclus: ["Full day", "Two photographers", "Express selection"],
        },
        {
          titre: "Signature",
          prix: "1,300 €",
          miseEnAvant: true,
          description: "For a gala or an event with several highlights, with the same-night selection.",
          inclus: ["Full day up to 8 hours", "Same-night express selection"],
        },
        {
          titre: "Essential",
          prix: "650 €",
          description: "For an evening event, a launch or a premiere.",
          inclus: ["Half-day up to 4 hours"],
        },
      ],
      pricingNote:
        "VAT not applicable, article 293 B of the French Tax Code: the price shown is the price you pay. Options: express selection + 200 €, second photographer + 450 €.",
      faqTitle: "Frequently asked questions",
      faq: [
        {
          question: "Can you deliver photos during or right after the event?",
          reponse:
            "Yes. With the express selection option, you receive a first retouched selection the same night. For events over several days, I deliver the previous day’s photos every morning.",
        },
        {
          question: "What are the delivery timelines?",
          reponse: "The full gallery is delivered online within 72 hours. The express selection arrives the same night.",
        },
        {
          question: "How many images are delivered?",
          reponse:
            "It depends on the length and pace of the event. For example, around 300 retouched photos per concert for Taptap Send at the Stade de France, and 400 photos over three days at the Cannes Film Festival.",
        },
        {
          question: "What are the image usage rights?",
          reponse:
            "You use them freely for your communication: social media, website, press, internal documents. These uses are written in the contract. Paid advertising and billboards are quoted separately.",
        },
        {
          question: "Do you work with public figures?",
          reponse:
            "Yes, regularly: artists, VIP guests, executives. I stay discreet and respect everyone’s wishes about the photos that are published.",
        },
        {
          question: "Do you travel outside Paris?",
          reponse:
            "Yes, in France and abroad: Monaco, Cannes and 8 countries so far. Travel is listed as a separate line on the quote.",
        },
        {
          question: "How does invoicing work?",
          reponse:
            "A quote, a contract and an invoice for every assignment. VAT not applicable, article 293 B of the French Tax Code: the price shown is the price you pay.",
        },
      ],
      contactTitle: "Let's talk about your event",
      contactText: "Your event will only happen once. Let's give it the coverage it deserves. Reply within 24 to 48h.",
      contactLabel: "Request a quote",
    },
  },
  mariage: {
    fr: {
      eyebrow: "Mariage",
      title: "Photographe de mariage haut de gamme à Paris",
      lead: "Votre mariage, photographié comme un éditorial.",
      bridge: "Le regard de la Fashion Week, pour votre mariage : lumière éditoriale, direction de pose naturelle, aucune image figée.",
      ctaLabel: "Vérifier ma date",
      quote: "Je cherche l'instant où l'on oublie l'objectif.",
      chapters: [
        { heure: "9 h", titre: "Les préparatifs", phrase: "Les derniers détails, les mains qui tremblent un peu, les rires avec vos proches." },
        { heure: "14 h", titre: "La cérémonie", phrase: "Le regard que vous échangez, celui que vous ne verrez qu'en photo." },
        {
          heure: "Vos traditions",
          titre: "La dot et la cérémonie coutumière",
          phrase:
            "Les tenues, les parures, les gestes transmis par vos familles. Je photographie vos traditions avec le même soin que le reste de la journée, qu’elles se tiennent le jour même ou à une autre date.",
        },
        { heure: "16 h", titre: "Le portrait", phrase: "Quelques minutes à deux, dirigées avec légèreté, sans pose figée." },
        { heure: "18 h", titre: "Le cocktail", phrase: "Vos invités, les retrouvailles, ce que vous n'aurez pas vu." },
        { heure: "22 h", titre: "La soirée", phrase: "L'ouverture de bal et l'énergie de la piste." },
      ],
      introLead:
        "Le jour J passe en un souffle. Entre l’organisation, la famille et les invités, vous ne verrez qu’une partie de votre propre mariage. Mes images sont là pour vous rendre le reste : les regards, les rires, les instants que personne n’a vus venir.",
      introPoints: [
        { question: "Vous avez peur d’avoir l’air figés ?", reponse: "Je vous dirige sans que vous le sentiez." },
        {
          question: "Vous craignez de rater l’entrée en salle ou la première danse ?",
          reponse: "Chaque formule précise jusqu’à quelle heure je reste.",
        },
        {
          question: "Vous voulez que vos peaux soient sublimées ?",
          reponse: "Chaque image est retouchée à la main, pour toutes les carnations.",
        },
      ],
      photographerEyebrow: "Le photographe",
      photographerTitle: "Pourquoi confier votre mariage à un photographe de mode ?",
      photographerText:
        "Depuis 2022, je photographie la Fashion Week de Paris, la haute couture et des personnalités internationales. Ce métier m’a appris à composer une image en une fraction de seconde, à magnifier une silhouette, une robe, une lumière. Le jour de votre mariage, je mets ce regard à votre service, avec une discrétion d’invité. Plus de 150 événements couverts, dans 8 pays.",
      photographerCta: "Faire connaissance",
      photographerPortraitAlt: "Portrait de Jerry Matat, photographe de mariage et de mode",
      storiesEyebrow: "Le Journal",
      storiesTitle: "Ils se sont dit oui.",
      storiesRead: "Lire leur histoire",
      fullWeddingTitle: "Un mariage en entier",
      fullWeddingText: "Le reportage complet d'un mariage au Sofitel Le Scribe, de la première à la dernière image.",
      experienceTitle: "Votre journée, avec moi",
      experienceLead: "Vous êtes accompagnés du début à la fin, pour vous projeter sereinement.",
      steps: [
        {
          titre: "Rencontre",
          texte: "Rendez-vous en visio ou en présentiel pour faire connaissance et comprendre votre histoire.",
        },
        {
          titre: "Préparation",
          texte: "Questionnaire, moodboard de vos envies, planning photo construit ensemble.",
        },
        {
          titre: "Jour J",
          texte: "Présence discrète, direction de pose naturelle, aucune image figée.",
        },
        {
          titre: "Livraison",
          texte: "Galerie en ligne privée, images retouchées une à une.",
        },
      ],
      packagesTitle: "Trois formules",
      offers: [
        {
          titre: "Prestige",
          prix: "4 800 €",
          inclus: [
            "Tout le Signature",
            "Second photographe",
            "Repérage du lieu",
            "Journée complète, jusqu’à la fin de soirée",
            "Photos retouchées illimitées",
            "20 photos le soir même pour vos réseaux",
            "Livre d’art et deux tirages d’art",
            "Galerie sous 2 semaines",
          ],
        },
        {
          titre: "Signature",
          prix: "3 400 €",
          miseEnAvant: true,
          inclus: [
            "Tout l’Essentiel",
            "Séance avant le mariage",
            "Moodboard et planning photo construit ensemble",
            "Environ 13 h de couverture, jusqu’à l’ouverture du bal",
            "Séance couple éditoriale le jour J",
            "650 photos retouchées minimum",
            "10 photos sous 3 jours",
            "Tirage d’art offert",
            "Galerie sous 3 semaines",
          ],
        },
        {
          titre: "Essentiel",
          prix: "2 300 €",
          inclus: [
            "Rendez-vous de préparation et questionnaire",
            "Environ 10 h de couverture, des préparatifs à l’entrée des mariés en salle",
            "Séance couple le jour J",
            "450 photos retouchées minimum",
            "Galerie en ligne sous 4 semaines",
          ],
        },
      ],
      offersNote:
        "Options : second photographe 900 €, livre photo 500 €, heure supplémentaire 250 €. TVA non applicable, article 293 B du CGI.",
      faqTitle: "Bon à savoir",
      faq: [
        {
          question: "Combien de temps à l’avance faut-il réserver ?",
          reponse:
            "Idéalement 9 à 12 mois avant, surtout pour un mariage entre mai et septembre, où les samedis partent vite. Pour une date plus proche, écrivez-moi quand même : il reste parfois des disponibilités.",
        },
        {
          question: "Comment réserver notre date ?",
          reponse:
            "Après un premier échange, je vous envoie un devis détaillé. Votre date est bloquée à la signature du contrat et au versement d’un acompte de 30 %. Le solde est réglé au plus tard le jour J, et le paiement en deux fois est possible.",
        },
        {
          question: "Couvrez-vous les mariages sur plusieurs jours (dot, mairie, église, soirée) ?",
          reponse:
            "Oui. Beaucoup de couples célèbrent en plusieurs temps : cérémonie traditionnelle, mairie, cérémonie religieuse, réception. Je construis avec vous une couverture sur mesure pour chaque moment, sur devis.",
        },
        {
          question: "Et si la soirée dure plus longtemps que prévu ?",
          reponse:
            "Les grands moments arrivent souvent tard : entrée des mariés, première danse, gâteau. Chaque formule précise jusqu’où je reste. Si la fête se prolonge, je reste avec vous, à 250 € l’heure supplémentaire.",
        },
        {
          question: "Quand recevrons-nous nos photos ?",
          reponse:
            "Selon la formule, la galerie complète arrive sous 4 semaines (Essentiel), 3 semaines (Signature) ou 2 semaines (Prestige). Avec Signature, vous recevez 10 photos sous 3 jours, et avec Prestige, 20 photos le soir même pour les partager.",
        },
        {
          question: "Nous ne sommes pas à l’aise devant l’objectif, est-ce un problème ?",
          reponse:
            "Pas du tout, c’est le cas de la plupart des couples. Je vous guide en douceur, et la séance avant le mariage (incluse dans Signature et Prestige) sert justement à vous mettre à l’aise. Ma retouche est travaillée à la main pour sublimer toutes les carnations.",
        },
        {
          question: "Vous déplacez-vous en dehors de Paris, ou à l’étranger ?",
          reponse:
            "Les déplacements sont inclus à Paris et en petite couronne ; au-delà, je les intègre au devis. J’ai déjà travaillé dans 8 pays, dont le Sénégal, la Guinée et le Cameroun : un mariage au pays ou à l’étranger est tout à fait possible.",
        },
        {
          question: "Proposez-vous aussi la vidéo ?",
          reponse:
            "Oui, en duo avec un vidéaste avec qui je travaille régulièrement, pour un rendu cohérent entre photo et film. Je vous fais une proposition sur devis.",
        },
      ],
      testimonialsTitle: "Ils racontent",
      // Témoignages : base de données (site_settings, clé content_testimonials), prestation « mariage ».
      contactTitle: "Votre date est-elle disponible ?",
      contactText: "Indiquez la date et le lieu de votre mariage. Réponse sous 24 à 48 h.",
      contactLabel: "Vérifier ma date",
    },
    en: {
      eyebrow: "Weddings",
      title: "Luxury & Editorial Wedding Photographer in Paris",
      lead: "Your wedding, photographed like an editorial.",
      bridge: "A Fashion Week eye for your wedding: editorial lighting, natural direction, never stiff or posed.",
      ctaLabel: "Check my date",
      quote: "I look for the moment when you forget the camera.",
      chapters: [
        { heure: "9 am", titre: "Getting ready", phrase: "The last details, hands trembling a little, laughter with your loved ones." },
        { heure: "2 pm", titre: "The ceremony", phrase: "The look you exchange, the one you will only ever see in a photograph." },
        {
          heure: "Your traditions",
          titre: "The dowry ceremony and customary rites",
          phrase:
            "The outfits, the jewellery, the gestures handed down by your families. I photograph your traditions with the same care as the rest of the day, whether they take place the same day or on another date.",
        },
        { heure: "4 pm", titre: "The portrait", phrase: "A few minutes for two, directed lightly, never stiff or posed." },
        { heure: "6 pm", titre: "The cocktail", phrase: "Your guests, the reunions, everything you did not get to see." },
        { heure: "10 pm", titre: "The evening", phrase: "The first dance and the energy of the dance floor." },
      ],
      introLead:
        "Your wedding day passes in a breath. Between the organisation, the family and the guests, you will only see part of your own wedding. My images are here to give you back the rest: the glances, the laughter, the moments nobody saw coming.",
      introPoints: [
        { question: "Afraid of looking stiff?", reponse: "I guide you without you feeling it." },
        {
          question: "Worried about missing the room entrance or the first dance?",
          reponse: "Every package states how late I stay.",
        },
        {
          question: "Want your skin to look its best?",
          reponse: "Every image is retouched by hand, for all skin tones.",
        },
      ],
      photographerEyebrow: "The photographer",
      photographerTitle: "Why entrust your wedding to a fashion photographer?",
      photographerText:
        "Since 2022, I have been photographing Paris Fashion Week, haute couture and international public figures. That work taught me to compose an image in a fraction of a second and to bring out a silhouette, a gown, a light. On your wedding day, I put that eye at your service, with a guest’s discretion. More than 150 events covered, in 8 countries.",
      photographerCta: "Get to know me",
      photographerPortraitAlt: "Portrait of Jerry Matat, wedding and fashion photographer",
      storiesEyebrow: "The Journal",
      storiesTitle: "They said yes.",
      storiesRead: "Read their story",
      fullWeddingTitle: "A full wedding",
      fullWeddingText: "The complete story of a wedding at the Sofitel Le Scribe, from the first image to the last.",
      experienceTitle: "Your day, with me",
      experienceLead: "You are guided from start to finish so you can enjoy every moment with peace of mind.",
      steps: [
        {
          titre: "First meeting",
          texte: "Video call or in-person meeting in Paris to get to know each other and understand your story.",
        },
        {
          titre: "Preparation",
          texte: "Questionnaire, bespoke moodboard and photo timeline built together.",
        },
        {
          titre: "Wedding day",
          texte: "Discreet presence, natural direction, no stiff poses.",
        },
        {
          titre: "Delivery",
          texte: "Private online gallery with individually retouched images.",
        },
      ],
      packagesTitle: "Three packages",
      offers: [
        {
          titre: "Prestige",
          prix: "4,800 €",
          inclus: [
            "Everything in Signature",
            "Second photographer",
            "Venue scouting",
            "Full day, until the end of the evening",
            "Unlimited retouched photos",
            "20 photos the same night for your social media",
            "Art book and two fine-art prints",
            "Online gallery within 2 weeks",
          ],
        },
        {
          titre: "Signature",
          prix: "3,400 €",
          miseEnAvant: true,
          inclus: [
            "Everything in Essentiel",
            "Pre-wedding couple session",
            "Moodboard and photo timeline built together",
            "About 13 hours of coverage, until the opening of the dance floor",
            "Editorial couple session on the wedding day",
            "At least 650 retouched photos",
            "10 photos within 3 days",
            "One fine-art print included",
            "Online gallery within 3 weeks",
          ],
        },
        {
          titre: "Essentiel",
          prix: "2,300 €",
          inclus: [
            "Preparation meeting and questionnaire",
            "About 10 hours of coverage, from the preparations to the couple’s entrance into the room",
            "Couple session on the wedding day",
            "At least 450 retouched photos",
            "Online gallery within 4 weeks",
          ],
        },
      ],
      offersNote:
        "Options: second photographer 900 €, photo book 500 €, extra hour 250 €. VAT not applicable, article 293 B of the French tax code.",
      faqTitle: "Good to know",
      faq: [
        {
          question: "How far in advance should we book?",
          reponse:
            "Ideally 9 to 12 months ahead, especially for a wedding between May and September, when Saturdays go fast. For a closer date, write to me anyway: some availability remains at times.",
        },
        {
          question: "How do we secure our date?",
          reponse:
            "After a first conversation, I send you a detailed quote. Your date is held once the contract is signed and a 30% deposit is paid. The balance is due by the wedding day at the latest, and payment in two instalments is possible.",
        },
        {
          question: "Do you cover multi-day weddings (dowry, town hall, church, evening)?",
          reponse:
            "Yes. Many couples celebrate in several stages: traditional ceremony, town hall, religious ceremony, reception. I build tailor-made coverage with you for each moment, on quote.",
        },
        {
          question: "What if the evening runs longer than planned?",
          reponse:
            "The big moments often come late: the couple’s entrance, the first dance, the cake. Each package states how late I stay. If the party goes on, I stay with you, at 250 € per extra hour.",
        },
        {
          question: "When will we receive our photos?",
          reponse:
            "Depending on the package, the full gallery arrives within 4 weeks (Essentiel), 3 weeks (Signature) or 2 weeks (Prestige). With Signature, you receive 10 photos within 3 days, and with Prestige, 20 photos the same night to share.",
        },
        {
          question: "We are not comfortable in front of the camera, is that a problem?",
          reponse:
            "Not at all, that is the case for most couples. I guide you gently, and the pre-wedding session (included in Signature and Prestige) is there precisely to put you at ease. My retouching is done by hand to bring out all skin tones.",
        },
        {
          question: "Do you travel outside Paris, or abroad?",
          reponse:
            "Travel is included in Paris and the inner suburbs; beyond that, I include it in the quote. I have already worked in 8 countries, including Senegal, Guinea and Cameroon: a wedding back home or abroad is entirely possible.",
        },
        {
          question: "Do you also offer video?",
          reponse:
            "Yes, together with a videographer I work with regularly, for a consistent look between photo and film. I will send you a proposal on quote.",
        },
      ],
      testimonialsTitle: "They tell their story",
      contactTitle: "Is your date available?",
      contactText: "Share your wedding date and venue. Reply within 24 to 48h.",
      contactLabel: "Check my date",
    },
  },
  entreprises: {
    fr: {
      eyebrow: "Entreprises & lieux",
      clientsTitle: "Ils nous ont fait confiance",
      quote: "Vos invités vivent le moment. Votre marque, elle, vit de ses images.",
      title: "Photographe pour événements d'entreprise et lieux de réception à Paris",
      lead: "Des images prêtes à publier, livrées sous 72 heures.",
      bridge:
        "Conférences, galas, lancements et lieux de réception, à Paris et à l’international. Déjà choisi par Decathlon, l’UNESCO, Kering Eyewear et le Sofitel Le Scribe.",
      ctaLabel: "Réserver un appel de 15 minutes",
      b2bCta: "Recevoir le dossier B2B",
      coverAlt: "Scène de la soirée des 50 ans de Decathlon, écran géant et salle éclairée en bleu et violet.",
      stakesTitle: "Un événement ne se rejoue pas. Ses images, si.",
      stakesText:
        "Vous investissez des semaines de préparation et un budget important. Les photos sont ce qui reste ensuite : sur LinkedIn, dans la presse, dans le rapport annuel.",
      stakes: [
        { titre: "Des photos qui arrivent trop tard", texte: "et l’événement est déjà oublié sur les réseaux." },
        { titre: "Un photographe qui gêne", texte: "vos invités ou vos intervenants." },
        { titre: "Des images inutilisables", texte: "floues ou sans droits d’usage clairs." },
        { titre: "Des moments manqués", texte: "le discours du dirigeant, la remise de prix." },
      ],
      stakesConclusion: "Mon travail, c’est qu’aucun de ces scénarios n’arrive.",
      agenciesTitle: "Pour les agences et entreprises",
      agenciesPoints: [
        "Un seul interlocuteur, du brief à la facture.",
        "Galerie sous 72 heures, sélection express le soir même en option.",
        "Droits d’usage écrits, facture conforme pour votre service achats.",
        "Contrat-cadre : tarif partenaire −10 % dès 5 prestations par an.",
      ],
      venuesTitle: "Pour les lieux et hôtels",
      venuesPoints: [
        "Un photographe que vous recommandez à vos clients sans risque : il connaît vos espaces et respecte vos équipes.",
        "Une sélection d’images de vos espaces après chaque événement, libre d’usage pour votre communication.",
        "Programme de résidence : une demi-journée par mois et une banque d’images chaque trimestre.",
      ],
      processTitle: "Comment ça se passe",
      steps: [
        { titre: "Brief", texte: "Objectifs, public, déroulé et usages prévus des images." },
        { titre: "Couverture", texte: "Une présence discrète, au service de vos équipes et de vos invités." },
        {
          titre: "Livraison",
          texte: "Images retouchées, livrées dans une galerie en ligne sous 72 heures. Sélection express le soir même en option.",
        },
        { titre: "Facture", texte: "Facture conforme pour votre service achats, droits d’usage écrits dans le contrat." },
      ],
      pricingTitle: "Tarifs",
      pricing: [
        { titre: "Prestige", prix: "1 750 €", inclus: ["Journée", "Deux photographes", "Sélection express"] },
        {
          titre: "Signature",
          prix: "1 300 €",
          miseEnAvant: true,
          inclus: ["Journée jusqu’à 8 heures", "Sélection express le soir même"],
        },
        { titre: "Essentielle", prix: "650 €", inclus: ["Demi-journée jusqu’à 4 heures"] },
      ],
      pricingNote:
        "TVA non applicable, article 293 B du CGI : le prix affiché est le prix payé. Options : sélection express + 200 €, second photographe + 450 €.",
      longTermTitle: "Travailler dans la durée",
      longTermLabels: { audience: "Pour qui", content: "Contenu", price: "Prix" },
      longTerm: [
        {
          titre: "Contrat-cadre",
          pourQui: "Agences",
          contenu: "Prix garantis 12 mois, priorité sur l’agenda",
          prix: "−10 % dès 5 prestations par an",
        },
        {
          titre: "Résidence lieu",
          pourQui: "Hôtels et lieux",
          contenu: "Une demi-journée par mois, banque d’images chaque trimestre",
          prix: "550 € par mois",
        },
        {
          titre: "Maison",
          pourQui: "Marques",
          contenu: "Deux demi-journées de contenu par mois, droits réseaux sociaux inclus",
          prix: "1 100 € par mois",
        },
        {
          titre: "Saison",
          pourQui: "Créateurs et artistes",
          contenu: "Forfait par Fashion Week ou série de dates",
          prix: "900 €",
        },
      ],
      longTermCta: "En parler en 15 minutes",
      guaranteesTitle: "Garanties",
      guarantees: [
        "Assurance responsabilité civile professionnelle",
        "Contrat pour chaque prestation",
        "Second photographe sur les grands formats",
        "Galerie livrée sous 72 heures, ou le soir même avec l’option express",
        "Droits d’usage écrits avant l’événement",
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Pouvez-vous travailler avec notre service achats ?",
          reponse: "Oui : devis, contrat et facture conformes, et référencement fournisseur si besoin.",
        },
        {
          question: "Qui détient les droits sur les photos ?",
          reponse:
            "Vous les utilisez librement pour votre communication, selon les usages écrits au contrat. Publicité payante et affichage sur devis.",
        },
        {
          question: "En combien de temps recevons-nous les photos ?",
          reponse:
            "Sous 72 heures dans une galerie en ligne, et le soir même pour une sélection si vous choisissez l’option express.",
        },
        {
          question: "Vous déplacez-vous hors de Paris ?",
          reponse:
            "Oui, en France et à l’international : j’ai déjà travaillé dans 8 pays. Le déplacement est chiffré au devis.",
        },
        {
          question: "Pourquoi n’y a-t-il pas de TVA ?",
          reponse: "Mon statut n’y est pas soumis (article 293 B du CGI) : le prix indiqué est le prix payé.",
        },
      ],
      brandTitle: "Portrait et contenu de marque",
      brandTextPrefix: "Portrait à partir de 400 €. Contenu de marque à partir de 750 €.",
      brandLinkLabel: "Demander un devis shooting",
      b2bBadge: "Dossier B2B",
      b2bEyebrow: "Document à partager",
      casesEyebrow: "Études de cas",
      casesTitle: "Trois événements, racontés",
      casesRead: "Lire le cas",
      b2bTitle: "Recevoir le dossier B2B",
      b2bText: "Nos formules, nos références et nos conditions, à partager avec vos équipes ou votre direction.",
      b2bForm: {
        firstName: "Prénom",
        company: "Entreprise",
        email: "E-mail professionnel",
        submit: "Recevoir le dossier",
        sending: "Envoi…",
        privacy:
          "Vos coordonnées servent uniquement à vous envoyer le dossier et à vous recontacter au sujet de vos événements.",
        privacyLink: "Politique de confidentialité",
        networkError: "La connexion a été interrompue. Vérifiez votre réseau et réessayez.",
      },
      contactTitle: "Parlons de vos événements",
      contactText: "Un appel de 15 minutes suffit pour cadrer votre besoin.",
      contactLabel: "Réserver un appel de 15 minutes",
    },
    en: {
      eyebrow: "Corporate & Venues",
      clientsTitle: "They trusted us",
      quote: "Your guests live the moment. Your brand lives on its images.",
      title: "Photographer for Corporate Events & Luxury Venues in Paris",
      lead: "Images ready to publish, delivered within 72 hours.",
      bridge:
        "Conferences, galas, launches and reception venues, in Paris and abroad. Already chosen by Decathlon, UNESCO, Kering Eyewear and the Sofitel Le Scribe.",
      ctaLabel: "Book a 15-minute call",
      b2bCta: "Get the B2B deck",
      coverAlt: "Stage at Decathlon’s 50th anniversary evening, giant screen and a room lit in blue and purple.",
      stakesTitle: "An event cannot be replayed. Its images can.",
      stakesText:
        "You invest weeks of preparation and a significant budget. The photos are what remains afterwards: on LinkedIn, in the press, in the annual report.",
      stakes: [
        { titre: "Photos that arrive too late", texte: "when the event is already forgotten on social media." },
        { titre: "A photographer who gets in the way", texte: "of your guests or your speakers." },
        { titre: "Unusable images", texte: "blurry, or without clear usage rights." },
        { titre: "Missed moments", texte: "the CEO’s speech, the award ceremony." },
      ],
      stakesConclusion: "My job is to make sure none of these scenarios happens.",
      agenciesTitle: "For agencies & companies",
      agenciesPoints: [
        "One single contact, from brief to invoice.",
        "Gallery within 72 hours, same-night express selection as an option.",
        "Written usage rights, an invoice that meets your procurement requirements.",
        "Framework agreement: partner rate −10% from 5 assignments per year.",
      ],
      venuesTitle: "For venues & hotels",
      venuesPoints: [
        "A photographer you can recommend to your clients with confidence: familiar with your spaces and respectful of your teams.",
        "A selection of images of your spaces after each event, free to use for your own communication.",
        "Residency programme: one half-day per month and an image bank every quarter.",
      ],
      processTitle: "How it works",
      steps: [
        { titre: "Brief", texte: "Objectives, audience, schedule and planned image usage." },
        { titre: "Coverage", texte: "A discreet presence supporting your teams and guests." },
        {
          titre: "Delivery",
          texte: "Retouched images delivered in an online gallery within 72 hours. Same-night express selection as an option.",
        },
        { titre: "Invoicing", texte: "An invoice that meets your procurement requirements, written usage rights in the contract." },
      ],
      pricingTitle: "Rates",
      pricing: [
        { titre: "Prestige", prix: "1,750 €", inclus: ["Full day", "Two photographers", "Express selection"] },
        {
          titre: "Signature",
          prix: "1,300 €",
          miseEnAvant: true,
          inclus: ["Full day up to 8 hours", "Same-night express selection"],
        },
        { titre: "Essential", prix: "650 €", inclus: ["Half-day up to 4 hours"] },
      ],
      pricingNote:
        "VAT not applicable, article 293 B of the French Tax Code: the price shown is the price you pay. Options: express selection + 200 €, second photographer + 450 €.",
      longTermTitle: "Working together over time",
      longTermLabels: { audience: "For", content: "What's included", price: "Price" },
      longTerm: [
        {
          titre: "Framework agreement",
          pourQui: "Agencies",
          contenu: "Prices guaranteed for 12 months, priority in the calendar",
          prix: "−10% from 5 assignments per year",
        },
        {
          titre: "Venue residency",
          pourQui: "Hotels and venues",
          contenu: "One half-day per month, an image bank every quarter",
          prix: "550 € per month",
        },
        {
          titre: "House",
          pourQui: "Brands",
          contenu: "Two half-days of content per month, social media rights included",
          prix: "1,100 € per month",
        },
        {
          titre: "Season",
          pourQui: "Designers and artists",
          contenu: "A package per Fashion Week or series of dates",
          prix: "900 €",
        },
      ],
      longTermCta: "Discuss it in 15 minutes",
      guaranteesTitle: "Guarantees",
      guarantees: [
        "Professional liability insurance",
        "Written contract for every assignment",
        "Second photographer for large-scale events",
        "Gallery delivered within 72 hours, or the same night with the express option",
        "Usage rights in writing before the event",
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        {
          question: "Can you work with our procurement department?",
          reponse: "Yes: compliant quote, contract and invoice, and supplier registration if needed.",
        },
        {
          question: "Who owns the rights to the photos?",
          reponse:
            "You use them freely for your communication, according to the usage written in the contract. Paid advertising and billboards are quoted separately.",
        },
        {
          question: "How quickly do we receive the photos?",
          reponse: "Within 72 hours in an online gallery, and a selection the same night if you choose the express option.",
        },
        {
          question: "Do you travel outside Paris?",
          reponse: "Yes, in France and abroad: I have already worked in 8 countries. Travel is included in the quote.",
        },
        {
          question: "Why is there no VAT?",
          reponse: "My status is not subject to it (article 293 B of the French Tax Code): the price shown is the price you pay.",
        },
      ],
      brandTitle: "Portraits & brand content",
      brandTextPrefix: "Portraits from 400 €. Brand content from 750 €.",
      brandLinkLabel: "Request a shoot quote",
      b2bBadge: "B2B Deck",
      b2bEyebrow: "Shareable document",
      casesEyebrow: "Case studies",
      casesTitle: "Three events, told in full",
      casesRead: "Read the case",
      b2bTitle: "Get the B2B deck",
      b2bText: "Our packages, references and terms, to share with your teams or your management.",
      b2bForm: {
        firstName: "First name",
        company: "Company",
        email: "Work email",
        submit: "Get the deck",
        sending: "Sending…",
        privacy: "Your details are only used to send you the deck and to follow up about your events.",
        privacyLink: "Privacy policy",
        networkError: "The connection was interrupted. Please check your network and try again.",
      },
      contactTitle: "Let's talk about your events",
      contactText: "A 15-minute call is enough to scope your needs.",
      contactLabel: "Book a 15-minute call",
    },
  },
  about: {
    fr: {
      eyebrowPrefix: "Derrière l'objectif,",
      quote: "Je photographie les gens et les moments qui font notre époque.",
      ctaPrimary: "Parler d'un projet",
      ctaSecondary: "Voir les séries Fashion Week",
      storyEyebrow: "Parcours",
      fwEyebrow: "De la Fashion Week à votre événement",
      fwTitle:
        "La Fashion Week impose trois réflexes : travailler vite, composer avec une lumière difficile, rester discret au milieu des personnalités.",
      fwText:
        "Ces réflexes servent chaque mariage et chaque événement d'entreprise : une image juste dès le premier déclenchement, sans jamais gêner vos invités.",
      manifestoEyebrow: "Manifeste",
      manifestoSecondary: "Voir les séries",
    },
    en: {
      eyebrowPrefix: "Behind the lens,",
      quote: "I photograph the people and moments that define our era.",
      ctaPrimary: "Discuss a project",
      ctaSecondary: "View Fashion Week series",
      storyEyebrow: "Background",
      fwEyebrow: "From Fashion Week to your event",
      fwTitle:
        "Fashion Week demands three reflexes: working fast, mastering challenging light, and staying discreet around public figures.",
      fwText:
        "Those reflexes serve every wedding and corporate event: capturing the right frame on the first shutter click, without ever intruding on your guests.",
      manifestoEyebrow: "Manifesto",
      manifestoSecondary: "View series",
      defaultAboutCopy: {
        headline: "I photograph the people and moments that matter.",
        subheadline:
          "An unexpected path and a distinct eye. JerryPicsArt builds photography at the crossroads of fashion, high-end weddings, events and public figures. Composed, precise imagery that never feels cold.",
        storyTitle: "Before the image, there was already attention to people.",
        storyParagraphs: [
          "Nothing predestined me for this. I worked in marketing and growth hacking. I learned to understand people, to read what moves them and what makes them choose. Without knowing it, I was already preparing.",
          "And then came that fire. Not a sudden revelation, but something that grew from within, like an obvious truth I had long ignored. Photography was not a backup plan. It was what I kept coming back to.",
          "Like on a basketball court, I gave it everything. I trained with discipline, sharpened my eye, and built a world at the border of fashion and luxury weddings, where aesthetics never sacrifice emotion.",
          "Today, my lens focuses on couples, public figures, intimate moments and larger stages. Behind every session, my conviction remains the same: everyone deserves to be seen with the same care, precision and humanity.",
        ],
        values: [
          {
            label: "Presence",
            text: "Seeing the person before the status, the attitude before the pose, the presence before the setting.",
          },
          {
            label: "Composure",
            text: "Crafting clean, controlled, editorial images without taking the life out of the moment.",
          },
          {
            label: "Emotion",
            text: "Preserving an honest trace, even when the frame takes on an editorial dimension.",
          },
        ],
        manifestoTitle: "Every person deserves to be seen with care.",
        manifestoText:
          "Couples, public figures, entrepreneurs, families or guests at an event: the setting changes, but the intention stays the same. Making an image that respects the person and elevates the moment.",
        convictionTitle: "Conviction",
        convictionText: "Status changes. Attention never does.",
      },
    },
  },
  contact: {
    fr: {
      eyebrow: "Contact",
      headline: "Parlons de votre projet.",
      lead: "Quelques lignes claires suffisent pour poser la bonne direction. Le formulaire ci-dessous reste la façon la plus simple d'ouvrir la conversation.",
      jumpToForm: "Aller au formulaire",
      requestEyebrow: "Demande",
      requestLead: "Plus le brief est précis, plus le retour peut être utile dès le premier message.",
      pricingPrefix:
        "Nos prestations démarrent à partir de 650 € pour les événements et de 2 300 € pour les mariages. Vous préférez écrire directement ?",
      faqEyebrow: "Questions fréquentes",
      faq: [
        {
          q: "Quels sont vos délais de livraison ?",
          a: "Pour un mariage, la galerie est livrée sous 3 à 4 semaines selon la formule. Pour un événement, une sélection express le soir même est possible en option, et la galerie complète est livrée sous 72 heures.",
        },
        {
          q: "Shootez-vous à l'étranger ?",
          a: "Oui. Paris est ma base, mais je me déplace régulièrement en France et à l'international. Les déplacements font l'objet d'une ligne séparée sur le devis.",
        },
        {
          q: "Comment est gérée la retouche ?",
          a: "Ma retouche se concentre sur la lumière, la colorimétrie et la force de l'image. Je ne dénature jamais les personnes.",
        },
      ],
      socialEyebrow: "Besoin d'une autre voie ?",
      socialTitle: "Suivre le travail au quotidien.",
    },
    en: {
      eyebrow: "Contact",
      headline: "Let's talk about your project.",
      lead: "A few clear lines are enough to set the right direction. The form below is the simplest way to start the conversation.",
      jumpToForm: "Go to form",
      requestEyebrow: "Inquiry",
      requestLead: "The more specific your brief, the more tailored my first reply will be.",
      pricingPrefix:
        "Our packages start from 650 € for events and 2,300 € for weddings. Prefer to write directly?",
      faqEyebrow: "Frequently asked questions",
      faq: [
        {
          q: "What are your delivery timelines?",
          a: "For a wedding, the gallery is delivered within 3 to 4 weeks depending on the package. For an event, a same-night express selection is available as an add-on, and the full gallery is delivered within 72 hours.",
        },
        {
          q: "Do you shoot abroad?",
          a: "Yes. Paris is my base, and I regularly travel across France and internationally. Travel expenses are listed as a separate line on the quote.",
        },
        {
          q: "How do you approach retouching?",
          a: "My retouching focuses on light, color grading and visual impact. I never over-process or alter how people naturally look.",
        },
      ],
      socialEyebrow: "Another way to connect?",
      socialTitle: "Follow the daily work.",
    },
  },
  legal: {
    fr: {
      title: "Mentions légales",
      sections: (siteConfig) => [
        {
          titre: "Éditeur du site",
          paragraphes: [
            `${siteConfig.legalName}, dit ${siteConfig.publicName} (nom commercial : ${siteConfig.name}).`,
            "Statut : entrepreneur individuel (micro-entreprise).",
            "SIRET : 978 685 006 00014.",
            "TVA non applicable, article 293 B du CGI.",
            "Adresse : 3 allée de Dordogne, 91300 Massy.",
            `E-mail : ${siteConfig.email}.`,
          ],
        },
        {
          titre: "Hébergeur",
          paragraphes: [
            "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (https://vercel.com).",
          ],
        },
        {
          titre: "Propriété intellectuelle",
          paragraphes: [
            "Toutes les photographies présentes sur ce site sont protégées par le droit d'auteur.",
            "Toute reproduction, représentation ou diffusion, même partielle, est interdite sans autorisation écrite préalable.",
          ],
        },
      ],
    },
    en: {
      title: "Legal Notice",
      sections: (siteConfig) => [
        {
          titre: "Site Publisher",
          paragraphes: [
            `${siteConfig.legalName}, known as ${siteConfig.publicName} (trade name: ${siteConfig.name}).`,
            "Legal status: Sole proprietorship (French micro-entreprise).",
            "SIRET: 978 685 006 00014.",
            "VAT not applicable, Article 293 B of the French General Tax Code (CGI).",
            "Address: 3 allée de Dordogne, 91300 Massy, France.",
            `Email: ${siteConfig.email}.`,
          ],
        },
        {
          titre: "Hosting Provider",
          paragraphes: [
            "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (https://vercel.com).",
          ],
        },
        {
          titre: "Intellectual Property",
          paragraphes: [
            "All photographs displayed on this website are protected by copyright law.",
            "Any reproduction, representation or distribution, in whole or in part, is prohibited without prior written permission.",
          ],
        },
      ],
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité",
      intro:
        "Cette page explique quelles données sont recueillies par le formulaire de contact, pourquoi, et comment exercer vos droits.",
      sections: (siteConfig) => [
        {
          titre: "Données collectées",
          paragraphes: [
            "Le formulaire de contact recueille : votre profil (particulier, lieu, agence, entreprise ou marque), votre nom et prénom, votre adresse e-mail, votre téléphone (obligatoire pour un mariage), le type de prestation, la date, le lieu, les prénoms des mariés, le nombre d’invités, les temps forts prévus pour votre mariage si vous les indiquez, votre budget indicatif, la manière dont vous m'avez connu et votre message.",
            "Le formulaire « Recevoir le dossier B2B » (page Entreprises & lieux) recueille votre prénom, le nom de votre entreprise et votre adresse e-mail, uniquement pour vous envoyer le dossier par e-mail et vous recontacter au sujet de vos événements.",
          ],
        },
        {
          titre: "Finalité",
          paragraphes: [
            "Ces données servent uniquement à répondre à votre demande et à vous adresser un devis. Elles ne sont jamais revendues.",
          ],
        },
        {
          titre: "Durée de conservation",
          paragraphes: [
            "Vos données sont conservées le temps nécessaire au traitement de votre demande, et au maximum 3 ans à compter de notre dernier échange.",
          ],
        },
        {
          titre: "Vos droits",
          paragraphes: [
            "Vous disposez d'un droit d'accès, de rectification et de suppression de vos données.",
            `Pour l'exercer, écrivez à ${siteConfig.email}.`,
          ],
        },
        {
          titre: "Avis clients (Trustpilot)",
          paragraphes: [
            "À l'issue d'une prestation, votre nom et votre adresse e-mail peuvent être utilisés pour vous envoyer un e-mail de remerciement et déclencher une demande d'avis sur votre expérience.",
            "Destinataire : Trustpilot (mis en copie de l'e-mail de remerciement afin d'adresser l'invitation à déposer un avis).",
            "Durée de conservation : le journal interne des invitations (nom, référence éventuelle de la prestation, date d'envoi et empreinte chiffrée non réversible de l'adresse e-mail pour éviter tout envoi en doublon) est conservé pendant 12 mois.",
          ],
        },
        {
          titre: "Mesure d'audience",
          paragraphes: [
            "Ce site utilise Vercel Analytics pour mesurer la fréquentation et certains clics (formulaire, dossier B2B). Cet outil ne dépose pas de cookie et ne permet pas de vous identifier.",
            "Il utilise aussi Google Tag Manager et Google Analytics, avec le « Consent Mode » de Google : sans votre accord, aucun cookie de mesure n'est déposé sur votre appareil et seules des mesures anonymes sont transmises.",
            "L'outil d'analyse de navigation Microsoft Clarity (cartes de chaleur, rejeu de sessions) ne se charge qu'avec votre accord. Les champs du formulaire de contact y sont masqués.",
            "Données concernées : pages visitées, durée de visite, type d'appareil et de navigateur, région approximative, provenance, déplacements, clics et défilements à l'écran. Finalités : mesurer l'audience et améliorer le site. Ces données ne sont pas vendues.",
            "Preuve de votre choix : lorsque vous acceptez ou refusez, le site enregistre le choix, la date, la version du texte affiché, la langue et un identifiant aléatoire propre à votre navigateur, sans nom, sans e-mail et sans adresse IP, afin de pouvoir justifier votre consentement. Vous pouvez le modifier à tout moment avec « Gérer mes cookies », en bas de page.",
          ],
        },
        {
          titre: "Cookies et durées",
          paragraphes: [
            "Toujours utilisé, sans accord préalable : jp_lang mémorise la langue choisie (1 an). Votre choix sur la mesure d'audience est gardé dans votre navigateur (jp_consent, jp_consent_at, jp_consent_id) et redemandé au bout de 6 mois.",
            "Google Analytics, seulement avec votre accord : _ga (distingue les visiteurs) et _ga_ suivi d'un identifiant (suit la visite en cours), jusqu'à 2 ans ; certains navigateurs raccourcissent cette durée.",
            "Microsoft Clarity, seulement avec votre accord : _clck (identifiant de visiteur, 1 an) et _clsk (regroupe les pages d'une même visite, 1 jour). Microsoft peut aussi déposer sur ses propres domaines les cookies CLID, MUID, MR, SM et ANONCHK, dont il fixe la durée.",
            "Pour retirer votre accord, utilisez « Gérer mes cookies » en bas de page. Les cookies déjà déposés peuvent être supprimés dans les réglages de votre navigateur.",
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      intro:
        "This page explains what personal data is collected through the contact form, why it is collected, and how to exercise your rights.",
      sections: (siteConfig) => [
        {
          titre: "Data Collected",
          paragraphes: [
            "The contact form collects: your profile (individual, venue, agency, company or brand), your full name, your email address, your phone number (required for a wedding), the type of assignment, the date, the location, the couple's first names, the number of guests, the planned wedding moments (if provided), your indicative budget, how you heard about me, and your message.",
            "The \"Get the B2B deck\" form (Corporate & Venues page) collects your first name, your company name and your email address, only to email you the deck and to follow up about your events.",
          ],
        },
        {
          titre: "Purpose",
          paragraphes: [
            "This data is used solely to reply to your inquiry and prepare a quote. It is never sold or shared with third parties.",
          ],
        },
        {
          titre: "Retention Period",
          paragraphes: [
            "Your data is kept for the time necessary to process your inquiry, and for a maximum of 3 years from our last exchange.",
          ],
        },
        {
          titre: "Your Rights",
          paragraphes: [
            "Under GDPR, you have the right to access, rectify and delete your personal data.",
            `To exercise these rights, write to ${siteConfig.email}.`,
          ],
        },
        {
          titre: "Client Reviews (Trustpilot)",
          paragraphes: [
            "Following a photography assignment, your name and email address may be used to send you a thank-you email and trigger an invitation to review your experience.",
            "Recipient: Trustpilot (copied on the thank-you email in order to send the review invitation).",
            "Retention period: the internal invitation log (name, optional assignment reference, send date and a one-way cryptographic hash of the email address to prevent duplicate invitations) is kept for 12 months.",
          ],
        },
        {
          titre: "Analytics",
          paragraphes: [
            "This website uses Vercel Analytics to measure traffic and key interactions (quote form, B2B PDF). This tool does not set tracking cookies and does not identify individual visitors.",
            "It also uses Google Tag Manager and Google Analytics with Google's Consent Mode: without your consent, no measurement cookie is placed on your device and only anonymous measurements are sent.",
            "The Microsoft Clarity browsing analysis tool (heatmaps, session replay) only loads with your consent. Contact form fields are masked in it.",
            "Data concerned: pages visited, visit duration, device and browser type, approximate region, source, movements, clicks and scrolling on screen. Purposes: measure audience and improve the site. This data is not sold.",
            "Proof of your choice: when you accept or decline, the site records the choice, the date, the version of the text shown, the language and a random identifier specific to your browser, with no name, no email and no IP address, so that your consent can be demonstrated. You can change it at any time with “Manage cookies”, at the bottom of the page.",
          ],
        },
        {
          titre: "Cookies and retention",
          paragraphes: [
            "Always used, without prior consent: jp_lang remembers your chosen language (1 year). Your analytics choice is stored in your browser (jp_consent, jp_consent_at, jp_consent_id) and asked again after 6 months.",
            "Google Analytics, only with your consent: _ga (distinguishes visitors) and _ga_ followed by an identifier (tracks the current visit), up to 2 years; some browsers shorten this period.",
            "Microsoft Clarity, only with your consent: _clck (visitor identifier, 1 year) and _clsk (groups the pages of one visit, 1 day). Microsoft may also set the CLID, MUID, MR, SM and ANONCHK cookies on its own domains, with durations it determines.",
            "To withdraw your consent, use “Manage cookies” at the bottom of the page. Cookies already set can be deleted in your browser settings.",
          ],
        },
      ],
    },
  },
};

export const CONTACT_FORM_COPY = {
  fr: {
    placeholder: "Choisir…",
    successBadge: "Demande envoyée",
    sendAnother: "Envoyer une autre demande",
    viewFashionWeek: "Voir les séries Fashion Week",
    projectQuestion: "Quel est votre projet ?",
    quoteTypeAria: "Type de devis",
    choosePrompt: "Choisissez votre projet pour afficher le formulaire adapté.",
    quoteRequestPrefix: "Demande de devis :",
    tellMeMore: "Parlez-moi de votre projet.",
    youAre: "Vous êtes",
    fullName: "Nom et prénom",
    email: "E-mail",
    phone: "Téléphone",
    optional: "Facultatif",
    locationPlaceholder: "Ville, salle, lieu…",
    budgetLabel: "Budget indicatif",
    sourceLabel: "Comment m'avez-vous connu ?",
    fiveWordsLabel: "Décrivez-moi votre événement en 5 mots",
    fiveWordsPlaceholder: "Cinq mots qui le résument",
    messageLabel: "Message",
    messagePlaceholder: "Ambiance recherchée, contraintes utiles, références…",
    consentPrefix: "J'accepte que mes données soient utilisées pour répondre à ma demande.",
    privacyLink: "Politique de confidentialité",
    submitIdle: "Envoyer la demande",
    submitPending: "Envoi…",
    replyTime: "Réponse sous 24 à 48 h.",
    messageLimit: "2 000 caractères maximum.",
    networkError: "L'envoi n'a pas abouti. Vérifiez votre connexion puis réessayez. Si cela continue, rechargez la page.",
    typeLabels: {
      mariage: {
        label: "Mariage",
        description: "Votre mariage, du premier rendez-vous à la galerie finale.",
        dateLabel: "Date du mariage",
        locationLabel: "Lieu de la réception",
      },
      evenement: {
        label: "Événement",
        description: "Soirée, lancement, gala ou avant-première.",
        dateLabel: "Date de l'événement",
        locationLabel: "Lieu",
      },
      entreprise: {
        label: "Événement d'entreprise",
        description: "Hôtels, lieux de réception, agences et entreprises.",
        dateLabel: "Date de l'événement",
        locationLabel: "Lieu",
      },
      contenu: {
        label: "Contenu de marque / shooting",
        description: "Portrait, shooting mode, contenu pour votre marque.",
        dateLabel: "Date souhaitée",
        locationLabel: "",
      },
    },
    fieldLabels: {
      coupleNames: "Prénoms des mariés",
      guests: "Nombre d'invités",
      weddingHighlights: "Temps forts prévus",
      formule: "Formule qui vous intéresse",
      secondPhotographer: "Second photographe",
      eventKind: "Type d'événement",
      duration: "Durée de couverture",
      express: "Sélection express le soir même",
      company: "Société",
      role: "Fonction",
      usage: "Usage des images",
      brand: "Marque ou projet",
      contentKind: "Type de prestation",
      volume: "Nombre de photos souhaité",
      place: "Lieu du shooting",
    },
    fieldPlaceholders: {
      coupleNames: "Ex. : Laura et Jonathan",
      company: "Nom de la société",
      role: "Facultatif",
      brand: "Nom de la marque ou du projet",
    },
    weddingHighlightsHint: "Facultatif. Vous pouvez cocher plusieurs cases.",
    optionTranslations: {},
  },
  en: {
    placeholder: "Select…",
    successBadge: "Inquiry sent",
    sendAnother: "Send another inquiry",
    viewFashionWeek: "View Fashion Week series",
    projectQuestion: "What is your project?",
    quoteTypeAria: "Quote type",
    choosePrompt: "Select your project type above to display the tailored form.",
    quoteRequestPrefix: "Quote request:",
    tellMeMore: "Tell me about your project.",
    youAre: "You are",
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    optional: "Optional",
    locationPlaceholder: "City, hotel, venue…",
    budgetLabel: "Indicative budget",
    sourceLabel: "How did you hear about me?",
    fiveWordsLabel: "Describe your event in 5 words",
    fiveWordsPlaceholder: "Five words that sum it up",
    messageLabel: "Message",
    messagePlaceholder: "Desired mood, schedule details, visual references…",
    consentPrefix: "I agree that my data will be used to reply to my inquiry.",
    privacyLink: "Privacy policy",
    submitIdle: "Send inquiry",
    submitPending: "Sending…",
    replyTime: "Reply within 24 to 48h.",
    messageLimit: "2,000 characters maximum.",
    networkError: "Your inquiry was not sent. Check your connection and try again. If it keeps happening, reload the page.",
    typeLabels: {
      mariage: {
        label: "Wedding",
        description: "Your wedding, from our first meeting to the final gallery.",
        dateLabel: "Wedding date",
        locationLabel: "Reception venue",
      },
      evenement: {
        label: "Event",
        description: "Private party, brand launch, gala or premiere.",
        dateLabel: "Event date",
        locationLabel: "Venue / Location",
      },
      entreprise: {
        label: "Corporate Event",
        description: "Luxury hotels, reception venues, agencies and companies.",
        dateLabel: "Event date",
        locationLabel: "Venue / Location",
      },
      contenu: {
        label: "Brand Content / Shoot",
        description: "Editorial portrait, fashion shoot, content for your brand.",
        dateLabel: "Preferred date",
        locationLabel: "",
      },
    },
    fieldLabels: {
      coupleNames: "Couple's first names",
      guests: "Number of guests",
      weddingHighlights: "Planned wedding moments",
      formule: "Package of interest",
      secondPhotographer: "Second photographer",
      eventKind: "Event type",
      duration: "Coverage duration",
      express: "Same-night express selection",
      company: "Company",
      role: "Role / Title",
      usage: "Image usage",
      brand: "Brand or project",
      contentKind: "Type of shoot",
      volume: "Desired number of photos",
      place: "Shoot location",
    },
    fieldPlaceholders: {
      coupleNames: "e.g. Laura and Jonathan",
      company: "Company name",
      role: "Optional",
      brand: "Brand or project name",
    },
    weddingHighlightsHint: "Optional. You can select more than one.",
    optionTranslations: {
      "Dot (mariage coutumier)": "Dowry (customary wedding)",
      "Mariage civil (mairie)": "Civil wedding (town hall)",
      Église: "Church ceremony",
      Soirée: "Evening reception",
      // Audiences
      "Particulier (mariage)": "Private client (wedding)",
      "Particulier (autre)": "Private client (other)",
      "Lieu ou hôtel": "Venue or hotel",
      "Agence événementielle": "Event agency",
      Entreprise: "Company",
      Marque: "Brand / Fashion house",
      // Guests
      "Moins de 50": "Under 50",
      "50 à 150": "50 to 150",
      "150 à 300": "150 to 300",
      "Plus de 300": "Over 300",
      // Formule
      Essentiel: "Essentiel",
      Signature: "Signature",
      Prestige: "Prestige",
      "Je ne sais pas encore": "Not sure yet",
      // Yes/No
      Oui: "Yes",
      Non: "No",
      "À discuter": "To be discussed",
      // Event kind
      "Soirée privée": "Private party",
      "Lancement de produit": "Product launch",
      Gala: "Gala",
      "Avant-première": "Premiere",
      "Fashion Week": "Fashion Week",
      Autre: "Other",
      // Duration
      "Demi-journée": "Half-day",
      Journée: "Full day",
      // Usage
      "Réseaux sociaux": "Social media",
      "Site internet": "Website",
      Presse: "Press / PR",
      Publicité: "Advertising",
      "Plusieurs usages": "Multiple usages",
      // Content kind
      Portrait: "Portrait",
      "Contenu de marque": "Brand content",
      "Shooting mode": "Fashion shoot",
      // Volume
      "Moins de 10": "Under 10",
      "10 à 30": "10 to 30",
      "Plus de 30": "Over 30",
      // Place
      Studio: "Studio",
      Extérieur: "Outdoor / On location",
      "Chez le client": "At client's premises",
      // Budget
      "Moins de 650 €": "Under 650 €",
      "650 à 1 500 €": "650 to 1,500 €",
      "1 500 à 2 500 €": "1,500 to 2,500 €",
      "2 500 à 3 500 €": "2,500 to 3,500 €",
      "Plus de 3 500 €": "Over 3,500 €",
      // Source
      Instagram: "Instagram",
      LinkedIn: "LinkedIn",
      Google: "Google",
      "Recommandation d'un lieu": "Venue recommendation",
      "Recommandation d'une agence": "Agency recommendation",
      "Bouche-à-oreille": "Word of mouth",
    },
  },
};


export const METADATA_COPY = {
  home: {
    fr: {
      title: "Photographe éditorial à Paris, mariage et événements | JerryPicsArt",
      description:
        "Photographe éditorial à Paris depuis la Fashion Week 2022 : mariages haut de gamme, soirées et événements d’entreprise. Plus de 150 événements couverts. Réponse sous 24 à 48 h.",
    },
    en: {
      title: "Editorial Photographer in Paris, Weddings & Events | JerryPicsArt",
      description:
        "Editorial photographer in Paris since Fashion Week 2022: luxury weddings, private parties and corporate events. More than 150 events covered. Reply within 24 to 48h.",
    },
  },
  signature: {
    fr: {
      title: "Photographe de mode et Fashion Week à Paris | JerryPicsArt",
      description:
        "Photographe de mode à Paris : défilés de la Fashion Week et de la Haute Couture, éditoriaux, campagnes pour les Galeries Lafayette et le Printemps. Sélection le soir même en option.",
    },
    en: {
      title: "Fashion & Fashion Week Photographer in Paris | JerryPicsArt",
      description:
        "Fashion photographer in Paris: Fashion Week and Haute Couture shows, editorials, campaigns for Galeries Lafayette and Printemps. Same-night selection as an option.",
    },
  },
  evenements: {
    fr: {
      title: "Photographe événementiel à Paris : soirées, lancements, galas",
      description:
        "Photographe pour vos soirées, lancements, dîners de marque et avant-premières à Paris, Monaco et Cannes. Sélection le soir même en option, galerie sous 72 heures. Dès 650 €.",
    },
    en: {
      title: "Event Photographer in Paris: Parties, Launches & Galas",
      description:
        "Photographer for your parties, launches, brand dinners and premieres in Paris, Monaco and Cannes. Same-night selection as an option, gallery within 72 hours. From 650 €.",
    },
  },
  mariage: {
    fr: {
      title: "Photographe de mariage haut de gamme à Paris | JerryPicsArt",
      description:
        "Votre mariage photographié comme un éditorial, des préparatifs à l’ouverture du bal. Mariages civils, religieux et traditionnels à Paris, en Île-de-France et à l’étranger. Formules dès 2 300 €.",
    },
    en: {
      title: "Luxury & Editorial Wedding Photographer in Paris | JerryPicsArt",
      description:
        "Your wedding photographed like an editorial, from the preparations to the opening of the dance floor. Civil, religious and traditional weddings in Paris, Île-de-France and abroad. Packages from 2,300 €.",
    },
  },
  entreprises: {
    fr: {
      title: "Photographe événementiel d'entreprise à Paris | JerryPicsArt",
      description:
        "Photographe pour séminaires, conférences, galas et lieux de réception à Paris. Galerie sous 72 heures, droits d'usage écrits. Decathlon, UNESCO, Kering Eyewear. À partir de 650 €.",
    },
    en: {
      title: "Corporate Event Photographer in Paris | JerryPicsArt",
      description:
        "Photographer for seminars, conferences, galas and reception venues in Paris. Gallery within 72 hours, written usage rights. Decathlon, UNESCO, Kering Eyewear. From 650 €.",
    },
  },
  about: {
    fr: {
      title: "À propos | JerryPicsArt, photographe éditorial à Paris",
      description:
        "Le parcours de JerryPicsArt, de la Fashion Week aux mariages et aux événements d'entreprise.",
    },
    en: {
      title: "About | JerryPicsArt, Editorial Photographer in Paris",
      description:
        "The background and journey of JerryPicsArt, from Paris Fashion Week to weddings and corporate events.",
    },
  },
  contact: {
    fr: {
      title: "Contact et devis | JerryPicsArt",
      description:
        "Demandez un devis pour votre mariage, votre événement ou votre événement d'entreprise à Paris. Réponse sous 24 à 48 h.",
    },
    en: {
      title: "Contact & Quote | JerryPicsArt",
      description:
        "Request a quote for your wedding, private party or corporate event in Paris. Reply within 24 to 48h.",
    },
  },
  legal: {
    fr: {
      title: "Mentions légales | JerryPicsArt",
      description: "Mentions légales du site JerryPicsArt, photographe éditorial à Paris.",
    },
    en: {
      title: "Legal Notice | JerryPicsArt",
      description: "Legal notice for the JerryPicsArt portfolio, editorial photographer in Paris.",
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité | JerryPicsArt",
      description: "Comment JerryPicsArt utilise les données recueillies par le formulaire de contact.",
    },
    en: {
      title: "Privacy Policy | JerryPicsArt",
      description: "How JerryPicsArt handles personal data collected through the contact form.",
    },
  },
};
