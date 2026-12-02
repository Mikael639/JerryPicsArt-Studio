// Le Journal : un article par événement (un mariage, un événement, une marque ou une institution).
// Tant que cette liste est vide, aucune carte n'apparaît sur l'accueil ni sur la page Mariage, et aucune page
// /journal/... n'existe : on ajoute un article seulement quand Jerry a fourni son texte, sa citation et ses photos.
//
// Format d'un article (textes en français et en anglais) :
//
// {
//   slug: "mariage-versailles",                       // adresse de la page : /journal/mariage-versailles
//   category: "mariage",                              // "mariage" | "evenement" | "marque" | "institution"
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

// Études de cas (cahier « Entreprises & lieux », partie 6) : champs en plus du format ci-dessus.
//   description : texte pour Google (balise meta description)
//   card : étiquette, titre et texte des cartes « Études de cas » des pages Entreprises et Événements
//   sections : paragraphes avec intertitre ({ heading, text }) ; figures : la ligne des chiffres clés
//   quote.validated : la citation ne s'affiche qu'une fois validée par écrit par le client (passer à true).
//
// Photos : WebP de 2000 px sur Cloudflare R2 (journal/<slug>/) ; les tailles réduites sont fabriquées par /media.
const R2 = "https://pub-d4f9c0a9276b43b1a7234655d471e270.r2.dev";
const photo = (slug, number, width, height, fr, en) => ({
  src: `${R2}/journal/${slug}/${slug}-${String(number).padStart(2, "0")}.webp`,
  width,
  height,
  alt: { fr, en },
});

const TAPTAP = "taptap-send-fally-ipupa-stade-de-france";
const CONCERTO = "concerto-west-africa-monaco-cannes";
const AFRICA_DAY = "africa-day-conferences-masterclasses";

const L = [2000, 1333];
const P = [1333, 2000];

const taptapPhotos = [
  photo(TAPTAP, 1, ...L, "Gerbes d’étincelles au-dessus de la scène, concert de Fally Ipupa au Stade de France", "Sparks above the stage, Fally Ipupa concert at the Stade de France"),
  photo(TAPTAP, 2, ...P, "Flammes sur scène pendant le concert de Fally Ipupa au Stade de France", "Flames on stage during the Fally Ipupa concert at the Stade de France"),
  photo(TAPTAP, 3, ...L, "Le public au pied de la scène, concert de Fally Ipupa au Stade de France", "The crowd in front of the stage, Fally Ipupa concert at the Stade de France"),
  photo(TAPTAP, 4, ...L, "Foule et lumières dans le stade, concert de Fally Ipupa au Stade de France", "Crowd and lights in the stadium, Fally Ipupa concert at the Stade de France"),
  photo(TAPTAP, 5, ...P, "Fally Ipupa en costume noir et lunettes, sur scène au Stade de France", "Fally Ipupa in a black suit and sunglasses, on stage at the Stade de France"),
  photo(TAPTAP, 6, ...P, "Fally Ipupa et un invité sur scène devant les flammes, Stade de France", "Fally Ipupa and a guest on stage in front of the flames, Stade de France"),
  photo(TAPTAP, 7, ...L, "Spectateurs au premier rang, téléphones levés, concert de Fally Ipupa", "Front-row spectators with phones raised, Fally Ipupa concert"),
  photo(TAPTAP, 8, ...P, "Fally Ipupa bras ouverts devant le décor monumental, Stade de France", "Fally Ipupa with open arms in front of the monumental set, Stade de France"),
  photo(TAPTAP, 9, ...P, "Artiste en tenue fuchsia sur scène, concert de Fally Ipupa au Stade de France", "Artist in a fuchsia outfit on stage, Fally Ipupa concert at the Stade de France"),
  photo(TAPTAP, 10, ...P, "Duo sur scène devant le décor rouge et or, concert de Fally Ipupa", "Duo on stage in front of the red and gold set, Fally Ipupa concert"),
];

const concertoPhotos = [
  photo(CONCERTO, 1, ...L, "Invités sur le pont d’un yacht au coucher du soleil, Grand Prix de Monaco", "Guests on the deck of a yacht at sunset, Monaco Grand Prix"),
  photo(CONCERTO, 2, ...L, "Yacht au large de Monaco pendant le Grand Prix", "Yacht off the coast of Monaco during the Grand Prix"),
  photo(CONCERTO, 3, ...L, "Invités détendus sur le pont d’un yacht, Grand Prix de Monaco", "Guests relaxing on the deck of a yacht, Monaco Grand Prix"),
  photo(CONCERTO, 4, ...P, "DJ aux platines Beluga × Monaco à bord d’un yacht", "DJ at the Beluga × Monaco decks on board a yacht"),
  photo(CONCERTO, 5, 1600, 2000, "Toast devant l’enseigne lumineuse Beluga, soirée à Monaco", "A toast in front of the illuminated Beluga sign, evening in Monaco"),
  photo(CONCERTO, 6, ...P, "Couple d’invités en tenue de soirée sur un yacht, Monaco", "Guest couple in evening wear on a yacht, Monaco"),
  photo(CONCERTO, 7, ...L, "Invités en tenue blanche lors d’une soirée sur un yacht, Monaco", "Guests dressed in white at an evening on a yacht, Monaco"),
  photo(CONCERTO, 8, ...L, "Invités réunis sur un canapé à bord d’un yacht, Monaco", "Guests gathered on a sofa on board a yacht, Monaco"),
  photo(CONCERTO, 9, ...L, "Banderole du 79e Festival de Cannes, mai 2026", "Banner of the 79th Cannes Film Festival, May 2026"),
  photo(CONCERTO, 10, ...L, "Invités sous les parasols d’une plage privée, Festival de Cannes", "Guests under the parasols of a private beach, Cannes Film Festival"),
  photo(CONCERTO, 11, ...L, "Ponton et transats d’une plage privée sur la Croisette, Festival de Cannes", "Pontoon and sunbeds of a private beach on the Croisette, Cannes Film Festival"),
  photo(CONCERTO, 12, ...L, "Trois invités sur une plage privée pendant le Festival de Cannes", "Three guests on a private beach during the Cannes Film Festival"),
];

const africaDayPhotos = [
  photo(AFRICA_DAY, 1, ...L, "Salle de conférence comble pendant une table ronde, Africa Day", "Packed conference room during a panel, Africa Day"),
  photo(AFRICA_DAY, 2, ...L, "Table ronde sur scène, Africa Day", "Panel discussion on stage, Africa Day"),
  photo(AFRICA_DAY, 3, ...P, "Intervenant souriant, micro en main, Africa Day", "Smiling speaker holding a microphone, Africa Day"),
  photo(AFRICA_DAY, 4, ...L, "Échange entre deux intervenants à la tribune, Africa Day", "Two speakers talking at the panel table, Africa Day"),
  photo(AFRICA_DAY, 5, ...L, "Intervenants sur scène devant l’écran d’Africa Day", "Speakers on stage in front of the Africa Day screen"),
  photo(AFRICA_DAY, 6, ...L, "Deux intervenants en discussion pendant une table ronde, Africa Day", "Two speakers in discussion during a panel, Africa Day"),
  photo(AFRICA_DAY, 7, ...L, "Vue de la salle pendant une conférence, Africa Day", "View of the room during a conference, Africa Day"),
  photo(AFRICA_DAY, 8, ...P, "Salle et écrans vus depuis le fond, Africa Day", "The room and screens seen from the back, Africa Day"),
  photo(AFRICA_DAY, 9, ...L, "Tribune et public pendant une conférence, Africa Day", "Panel and audience during a conference, Africa Day"),
  photo(AFRICA_DAY, 10, ...P, "Intervenant assis, micro en main, devant le logo Africa Day", "Seated speaker holding a microphone in front of the Africa Day logo"),
];

export const JOURNAL_ARTICLES = [
  {
    slug: TAPTAP,
    category: "marque",
    title: {
      fr: "Fally Ipupa au Stade de France : deux concerts photographiés pour Taptap Send",
      en: "Fally Ipupa at the Stade de France: two concerts photographed for Taptap Send",
    },
    context: {
      fr: "Sponsor des deux concerts : espace VIP, pré-show et concert. Environ 600 photos, chaque date livrée dès le lendemain.",
      en: "Sponsor of both concerts: VIP area, pre-show and concert. Around 600 photos, each date delivered the very next day.",
    },
    description: {
      fr: "Couverture photo des deux concerts de Fally Ipupa au Stade de France pour le sponsor Taptap Send : espace VIP, pré-show et concert, 600 photos livrées au lendemain de chaque date.",
      en: "Photo coverage of Fally Ipupa’s two concerts at the Stade de France for the sponsor Taptap Send: VIP area, pre-show and concert, 600 photos delivered the day after each date.",
    },
    card: {
      label: { fr: "Marque · Grande scène", en: "Brand · Big stage" },
      title: { fr: "Taptap Send, Stade de France", en: "Taptap Send, Stade de France" },
      text: {
        fr: "Sponsor des deux concerts de Fally Ipupa : espace VIP, pré-show et concert. Environ 600 photos, chaque date livrée dès le lendemain.",
        en: "Sponsor of Fally Ipupa’s two concerts: VIP area, pre-show and concert. Around 600 photos, each date delivered the very next day.",
      },
    },
    cover: taptapPhotos[0],
    sections: {
      fr: [
        {
          heading: "Le contexte",
          text: "Pour les deux concerts de Fally Ipupa au Stade de France, Taptap Send faisait partie des sponsors de l’événement. La marque avait aménagé un espace VIP pour accueillir ses invités avant le show, et souhaitait garder une trace de tout ce qu’elle avait construit autour de ces deux soirées : son espace, ses invités, et le concert lui-même.",
        },
        {
          heading: "L’enjeu",
          text: "Un concert de cette ampleur fait parler pendant quelques heures, pas pendant des semaines. Taptap Send voulait publier dès le lendemain du premier concert, avant même le second. Les photos de la première date devaient donc être prêtes le lendemain, et le reste suivre au fil de l’eau.",
        },
        {
          heading: "Ce que j’ai fait",
          text: "Chaque soir, deux temps : le pré-show dans l’espace VIP (les invités, l’ambiance, les détails de la marque), puis le concert (la scène, la foule, les moments forts). La retouche se faisait dans la nuit, pour que l’équipe communication ait ses images dès le matin.",
        },
        {
          heading: "Ce que j’ai livré",
          text: "Environ 600 photos retouchées sur les deux dates, chaque série livrée au plus tard le lendemain.",
        },
        {
          heading: "Ce que le client en a fait",
          text: "Les images ont nourri les réseaux sociaux de la marque pendant et après les concerts, et les invités VIP les ont reprises sur leurs propres comptes.",
        },
      ],
      en: [
        {
          heading: "The context",
          text: "For Fally Ipupa’s two concerts at the Stade de France, Taptap Send was one of the event’s sponsors. The brand had set up a VIP area to welcome its guests before the show, and wanted to keep a record of everything it had built around these two evenings: its space, its guests and the concert itself.",
        },
        {
          heading: "The challenge",
          text: "A concert of this scale is talked about for a few hours, not for weeks. Taptap Send wanted to publish the day after the first concert, before the second one even took place. The photos of the first date therefore had to be ready the next day, with the rest following as they came.",
        },
        {
          heading: "What I did",
          text: "Each evening had two parts: the pre-show in the VIP area (the guests, the atmosphere, the brand details), then the concert (the stage, the crowd, the highlights). Retouching was done overnight, so that the communication team had its images first thing in the morning.",
        },
        {
          heading: "What I delivered",
          text: "Around 600 retouched photos across the two dates, each series delivered by the next day at the latest.",
        },
        {
          heading: "What the client did with them",
          text: "The images fed the brand’s social media during and after the concerts, and the VIP guests shared them on their own accounts.",
        },
      ],
    },
    figures: {
      fr: "2 concerts · environ 600 photos · livraison au lendemain de chaque date",
      en: "2 concerts · around 600 photos · delivery the day after each date",
    },
    quote: {
      validated: true,
      text: {
        fr: "Jerry a saisi chaque moment clé des deux concerts, avec une rapidité qui nous a permis de communiquer dès le lendemain. Ses photos nous ont fait revivre ces deux soirées.",
        en: "Jerry captured every key moment of both concerts, so quickly that we could communicate the very next day. His photos let us relive those two evenings.",
      },
      author: "Taptap Send",
    },
    photos: taptapPhotos,
  },
  {
    slug: CONCERTO,
    category: "evenement",
    title: {
      fr: "Grand Prix de Monaco et Festival de Cannes : photographe des invités VIP de Concerto West Africa",
      en: "Monaco Grand Prix and Cannes Film Festival: photographer for Concerto West Africa’s VIP guests",
    },
    context: {
      fr: "Les invités VIP suivis au Grand Prix de Monaco et au Festival de Cannes. 900 à 1 000 photos, livrées chaque lendemain matin.",
      en: "VIP guests followed at the Monaco Grand Prix and the Cannes Film Festival. 900 to 1,000 photos, delivered every next morning.",
    },
    description: {
      fr: "Accompagnement photo des clients VIP de l’agence Concerto West Africa pendant le Grand Prix de Monaco et le Festival de Cannes : 900 à 1 000 photos livrées chaque lendemain matin.",
      en: "Photo coverage of the agency Concerto West Africa’s VIP clients during the Monaco Grand Prix and the Cannes Film Festival: 900 to 1,000 photos delivered every next morning.",
    },
    card: {
      label: { fr: "Agence · Luxe", en: "Agency · Luxury" },
      title: { fr: "Concerto West Africa, Monaco et Cannes", en: "Concerto West Africa, Monaco and Cannes" },
      text: {
        fr: "Les invités VIP suivis au Grand Prix de Monaco et au Festival de Cannes. 900 à 1 000 photos, livrées chaque lendemain matin.",
        en: "VIP guests followed at the Monaco Grand Prix and the Cannes Film Festival. 900 to 1,000 photos, delivered every next morning.",
      },
    },
    cover: concertoPhotos[0],
    sections: {
      fr: [
        {
          heading: "Le contexte",
          text: "Concerto West Africa accompagne des clients VIP sur les grands rendez-vous internationaux. L’agence m’a confié la photographie de ses invités pendant le Grand Prix de Monaco, puis pendant le Festival de Cannes.",
        },
        {
          heading: "L’enjeu",
          text: "Suivre des personnalités sur des journées entières, d’un événement à l’autre, sans jamais les gêner. Et leur remettre chaque matin les images de la veille, pour qu’elles puissent partager leur séjour en temps réel.",
        },
        {
          heading: "Ce que j’ai fait",
          text: "J’ai accompagné les invités du matin au soir, sur leurs événements et leurs activités, en restant discret pour qu’ils se sentent à l’aise. Chaque soir, les photos de la journée étaient retouchées et livrées au plus tard le lendemain matin.",
        },
        {
          heading: "Ce que j’ai livré",
          text: "Grand Prix de Monaco : 500 à 600 photos sur 3 à 4 jours. Festival de Cannes : environ 400 photos sur 3 jours.",
        },
        {
          heading: "Ce que le client en a fait",
          text: "Les images ont été publiées sur Instagram et sur le site de l’agence, utilisées dans des documents destinés à ses partenaires, et reprises par les invités VIP sur leurs réseaux personnels (Instagram, LinkedIn, Facebook).",
        },
      ],
      en: [
        {
          heading: "The context",
          text: "Concerto West Africa looks after VIP clients at major international events. The agency entrusted me with photographing its guests during the Monaco Grand Prix, then during the Cannes Film Festival.",
        },
        {
          heading: "The challenge",
          text: "Following public figures for whole days, from one event to the next, without ever getting in their way. And handing them the previous day’s images every morning, so that they could share their stay in real time.",
        },
        {
          heading: "What I did",
          text: "I accompanied the guests from morning to night, at their events and activities, staying discreet so that they felt at ease. Every evening, the day’s photos were retouched and delivered by the next morning at the latest.",
        },
        {
          heading: "What I delivered",
          text: "Monaco Grand Prix: 500 to 600 photos over 3 to 4 days. Cannes Film Festival: around 400 photos over 3 days.",
        },
        {
          heading: "What the client did with them",
          text: "The images were published on Instagram and on the agency’s website, used in documents for its partners, and shared by the VIP guests on their personal accounts (Instagram, LinkedIn, Facebook).",
        },
      ],
    },
    figures: {
      fr: "2 événements internationaux · environ 7 jours d’accompagnement · 900 à 1 000 photos · livraison chaque lendemain matin",
      en: "2 international events · around 7 days of coverage · 900 to 1,000 photos · delivery every next morning",
    },
    quote: {
      validated: true,
      text: {
        fr: "Jerry sait s’adapter à tout. Il est efficace et se fait oublier, ce qui met nos invités parfaitement à l’aise.",
        en: "Jerry adapts to everything. He is efficient and blends into the background, which puts our guests completely at ease.",
      },
      author: "Concerto West Africa",
    },
    photos: concertoPhotos,
  },
  {
    slug: AFRICA_DAY,
    category: "institution",
    title: {
      fr: "Africa Day : couverture photo d’une journée de conférences et de masterclasses",
      en: "Africa Day: photo coverage of a day of conferences and masterclasses",
    },
    context: {
      fr: "Conférences, masterclasses et invités VIP suivis toute la journée à Sciences Po. Galerie complète livrée en 2 jours.",
      en: "Conferences, masterclasses and VIP guests followed all day long at Sciences Po. Full gallery delivered within 2 days.",
    },
    description: {
      fr: "Couverture photo d’Africa Day à Sciences Po, à Paris : conférences, masterclasses et suivi des invités VIP tout au long de la journée. Galerie complète livrée en 2 jours.",
      en: "Photo coverage of Africa Day at Sciences Po, Paris: conferences, masterclasses and VIP guests followed throughout the day. Full gallery delivered within 2 days.",
    },
    card: {
      label: { fr: "Institution", en: "Institution" },
      title: { fr: "Africa Day", en: "Africa Day" },
      text: {
        fr: "Conférences, masterclasses et invités VIP suivis toute la journée à Sciences Po. Galerie complète livrée en 2 jours.",
        en: "Conferences, masterclasses and VIP guests followed all day long at Sciences Po. Full gallery delivered within 2 days.",
      },
    },
    cover: africaDayPhotos[0],
    sections: {
      fr: [
        {
          heading: "Le contexte",
          text: "Africa Day réunit à Sciences Po, à Paris, le temps d’une journée, des dirigeants, des décideurs et des intervenants autour de l’avenir du continent africain, à travers des conférences et des masterclasses.",
        },
        {
          heading: "L’enjeu",
          text: "Au-delà de la couverture générale, l’organisation voulait une attention particulière portée aux invités, et surtout aux personnalités VIP : chacune devait être photographiée pendant son passage, sur sa conférence, sa masterclass et sa présence sur l’événement.",
        },
        {
          heading: "Ce que j’ai fait",
          text: "J’ai suivi le programme de la journée en gardant un œil sur les invités clés : les intervenants à la tribune, les échanges en masterclass, les rencontres entre deux sessions et l’ambiance générale de l’événement.",
        },
        {
          heading: "Ce que j’ai livré",
          text: "L’ensemble de la galerie, retouchée, remis en 2 jours après une journée très dense.",
        },
        {
          heading: "Ce que le client en a fait",
          text: "Les photos ont servi à la communication de l’événement sur les réseaux sociaux et le site, et les intervenants les ont partagées sur LinkedIn et Instagram.",
        },
      ],
      en: [
        {
          heading: "The context",
          text: "Africa Day brings together leaders, decision-makers and speakers for one day at Sciences Po, Paris, around the future of the African continent, through conferences and masterclasses.",
        },
        {
          heading: "The challenge",
          text: "Beyond general coverage, the organisers wanted particular attention paid to the guests, and above all to the VIP figures: each of them had to be photographed during their time there, at their conference, their masterclass and throughout the event.",
        },
        {
          heading: "What I did",
          text: "I followed the day’s programme while keeping an eye on the key guests: the speakers on stage, the exchanges in the masterclasses, the encounters between sessions and the overall atmosphere of the event.",
        },
        {
          heading: "What I delivered",
          text: "The full retouched gallery, handed over within 2 days after a very busy day.",
        },
        {
          heading: "What the client did with them",
          text: "The photos were used for the event’s communication on social media and its website, and the speakers shared them on LinkedIn and Instagram.",
        },
      ],
    },
    figures: {
      fr: "1 journée · conférences et masterclasses · galerie complète en 2 jours",
      en: "1 day · conferences and masterclasses · full gallery within 2 days",
    },
    quote: {
      validated: true,
      text: {
        fr: "Un travail efficace et d’une grande qualité, du début à la fin de la journée.",
        en: "Efficient, high-quality work from the beginning to the end of the day.",
      },
      author: "Africa Day",
    },
    photos: africaDayPhotos,
  },
];

// Ordre des cartes « Études de cas » : trois sur la page Entreprises, deux sur la page Événements.
export const CASE_STUDIES = {
  entreprises: [TAPTAP, CONCERTO, AFRICA_DAY],
  evenements: [TAPTAP, CONCERTO],
};

export const JOURNAL_CATEGORIES = ["mariage", "evenement", "marque", "institution"];
