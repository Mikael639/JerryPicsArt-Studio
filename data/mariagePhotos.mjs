// Photos de la page Mariage, choisies par Jerry (cahier de décembre 2026, section 5).
// Chaque photo : « original » = nom du fichier dans le Drive (Photos sites > Mariages), « file » = nouveau nom
// descriptif (sans accent, sans nom de client), « alt » = texte alternatif français et anglais.
// La première photo d'une étape est la photo principale (la grande).
//
// Une photo ne s'affiche que lorsqu'elle a été préparée : `npm run prepare:mariage-photos -- <dossier des originaux>`
// convertit en WebP, renomme dans public/images/mariage/ et note les dimensions dans data/mariagePhotoSizes.json.

export const MARIAGE_PHOTOS = {
  // Grande photo d'ouverture de la page Mariage.
  couverture: [
    {
      original: "WeddingJaya&StephaneDay2_JPA-321",
      file: "mariage-paris-couple-portrait-tendresse-jardin",
      alt: {
        fr: "Portrait des mariés enlacés dans un jardin, la mariée en robe brodée de perles tenant un bouquet de roses rouges.",
        en: "Portrait of the newlyweds embracing in a garden, the bride in a pearl-embroidered gown holding a bouquet of red roses.",
      },
    },
  ],
  // Carte « Mariage » de l'accueil.
  accueil: [
    {
      original: "WeddingArielle&Malik_JPA-374",
      file: "mariage-portrait-couple-tonnelle-jardin-ete",
      alt: {
        fr: "Les mariés sous une tonnelle végétale en plein été, la mariée en robe de bal tenant un bouquet orangé.",
        en: "The newlyweds under a leafy arbour in midsummer, the bride in a ball gown holding an orange bouquet.",
      },
    },
  ],
  preparatifs: [
    {
      original: "WeddingJaya&StephaneDay2_JPA-43",
      file: "mariage-preparatifs-alliances-ecrin-noir-et-blanc",
      alt: {
        fr: "Des mains ouvrent l'écrin des alliances pendant les préparatifs, en noir et blanc.",
        en: "Hands open the ring box during the preparations, in black and white.",
      },
    },
    {
      original: "WeddingJaya&StephaneDay2_JPA-628",
      file: "mariage-preparatifs-robe-de-mariee-brodee-perles",
      alt: {
        fr: "Détail de la robe de mariée brodée de perles, la main de la mariée posée sur le bustier.",
        en: "Detail of the pearl-embroidered wedding gown, the bride's hand resting on the bodice.",
      },
    },
    {
      original: "Frantz&Victoria-JPA-47",
      file: "mariage-preparatifs-details-chaussures-parfum-alliances",
      alt: {
        fr: "Chaussures de la mariée, flacon de parfum personnalisé, alliances et faire-part disposés dans la lumière du matin.",
        en: "The bride's shoes, a personalised perfume bottle, rings and invitations laid out in the morning light.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-1161",
      file: "mariage-mariee-de-dos-robe-corset-noir-et-blanc",
      alt: {
        fr: "La mariée de dos, robe à corset et peigne de perles, contre son futur époux, en noir et blanc.",
        en: "The bride from behind, in a corset gown and pearl comb, against her groom, in black and white.",
      },
    },
  ],
  ceremonie: [
    {
      original: "WeddingOlivier&Anneday2_JPA-432",
      file: "mariage-eglise-sortie-des-maries-vue-plongeante",
      alt: {
        fr: "Sortie des mariés dans l'allée de l'église sous les applaudissements des invités, vue d'en haut, en noir et blanc.",
        en: "The newlyweds leaving down the church aisle to the guests' applause, seen from above, in black and white.",
      },
    },
    {
      original: "WeddingOlivier&Anneday2_JPA-350",
      file: "mariage-eglise-ceremonie-religieuse-vue-ensemble",
      alt: {
        fr: "Vue d'ensemble d'une cérémonie religieuse depuis la tribune, les mariés devant l'autel et les invités debout.",
        en: "Overview of a religious ceremony from the gallery, the couple before the altar and the guests standing.",
      },
    },
    {
      original: "WeddingtheAmegees_JPA-268",
      file: "mariage-ceremonie-laique-baiser-sous-un-saule",
      alt: {
        fr: "Premier baiser des mariés lors d'une cérémonie laïque en plein air, sous un saule pleureur.",
        en: "The newlyweds' first kiss at an outdoor civil ceremony, beneath a weeping willow.",
      },
    },
    {
      original: "WeddingOlivier&Anneday2_JPA-494",
      file: "mariage-maries-parvis-eglise-noir-et-blanc",
      alt: {
        fr: "Les mariés sur le parvis de l'église après la cérémonie, la mariée les yeux fermés et souriante.",
        en: "The newlyweds on the church forecourt after the ceremony, the bride smiling with her eyes closed.",
      },
    },
  ],
  traditions: [
    {
      original: "WeddingTraditionnelOritse&Danielle_JPA-561",
      file: "mariage-traditionnel-africain-maries-tenues-coutumieres",
      alt: {
        fr: "Les mariés en tenues traditionnelles ocre et rouge, couronnes tressées et colliers de perles, lors de leur cérémonie coutumière.",
        en: "The newlyweds in traditional ochre and red outfits, braided crowns and bead necklaces, at their customary ceremony.",
      },
    },
    {
      original: "WeddingTraditionnelOritse&Danielle_JPA-75",
      file: "mariage-traditionnel-mariee-couronne-parures-portrait",
      alt: {
        fr: "Portrait de la mariée souriante, coiffée d'une couronne tressée et parée de colliers traditionnels.",
        en: "Portrait of the smiling bride, wearing a braided crown and traditional necklaces.",
      },
    },
    {
      original: "WeddingTraditionnelOritse&Danielle_JPA-571",
      file: "mariage-traditionnel-maries-enlaces-bord-de-lac",
      alt: {
        fr: "Les mariés enlacés en tenues traditionnelles ocre et rouge, couronnes tressées, au bord d'un lac.",
        en: "The newlyweds embracing in traditional ochre and red outfits and braided crowns, beside a lake.",
      },
    },
    {
      original: "DotSC_JPA-8",
      file: "mariage-traditionnel-gateau-coeur-dore-sourire",
      alt: {
        fr: "Le profil d'une femme souriante vu à travers un cœur doré découpé dans un gâteau de mariage.",
        en: "The profile of a smiling woman seen through a gilded heart cut into a wedding cake.",
      },
    },
  ],
  portrait: [
    {
      original: "WeddingOlivier&Anneday2_JPA-146",
      file: "mariage-versailles-baiser-escalier-voile-long",
      alt: {
        fr: "Baiser des mariés sur les marches du Grand Trianon à Versailles, le long voile étalé sur la pierre, lors de leur séance photo de couple.",
        en: "The newlyweds kissing on the steps of the Grand Trianon in Versailles, the long veil spread over the stone, during their couple session.",
      },
    },
    {
      original: "WeddingOlivier&Anneday2_JPA-51",
      file: "mariage-versailles-voiture-ancienne-allee-arbres",
      alt: {
        fr: "Les mariés s'embrassent debout dans une voiture de collection décapotable, dans une longue allée d'arbres taillés du parc de Versailles.",
        en: "The newlyweds kiss standing in a vintage convertible, along a long avenue of clipped trees in the Versailles park.",
      },
    },
    {
      original: "WeddingOlivier&Anneday2_JPA-207",
      file: "mariage-versailles-portrait-couple-facade-chateau",
      alt: {
        fr: "Les mariés se regardent devant une porte-fenêtre sculptée du domaine de Versailles, le voile tombant jusqu'au sol.",
        en: "The newlyweds look at each other in front of a carved French window at the Versailles estate, the veil falling to the floor.",
      },
    },
    {
      original: "WeddingSarah&Fabien_JPA-207",
      file: "mariage-portrait-couple-voiture-luxe-allee-platanes",
      alt: {
        fr: "Les mariés posés contre le capot d'une voiture de luxe, sous une allée de platanes.",
        en: "The newlyweds posed against the bonnet of a luxury car, beneath an avenue of plane trees.",
      },
    },
    {
      original: "WeddingKaren&Alan_JPA-223",
      file: "mariage-portrait-couple-editorial-costume-vert",
      alt: {
        fr: "Portrait éditorial des mariés, le marié en costume vert embrassant la main de la mariée.",
        en: "Editorial portrait of the newlyweds, the groom in a green suit kissing the bride's hand.",
      },
    },
    {
      original: "WeddingPamela&Ludovic_JPA-690",
      file: "mariage-portrait-couple-pont-jardin-noir-et-blanc",
      alt: {
        fr: "Les mariés enlacés sur un pont blanc au-dessus d'un étang, en noir et blanc.",
        en: "The newlyweds embracing on a white bridge over a pond, in black and white.",
      },
    },
  ],
  cocktail: [
    {
      original: "WeddingLauriane&Ruben_JPA-1176",
      file: "mariage-mariee-eclat-de-rire-bouquet-noir-et-blanc",
      alt: {
        fr: "La mariée éclate de rire derrière son bouquet de roses blanches, entourée de ses invités, en noir et blanc.",
        en: "The bride bursts out laughing behind her bouquet of white roses, surrounded by her guests, in black and white.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-1164",
      file: "mariage-maries-complicite-rire-reception",
      alt: {
        fr: "Les mariés se regardent en riant, le marié en costume rayé et foulard orange.",
        en: "The newlyweds look at each other laughing, the groom in a striped suit and orange scarf.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-1177",
      file: "mariage-cocktail-marie-fou-rire-invites-noir-et-blanc",
      alt: {
        fr: "Le marié éclate de rire au milieu des invités, lors de la réception, en noir et blanc.",
        en: "The groom bursts out laughing among the guests at the reception, in black and white.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-525",
      file: "mariage-cocktail-maries-bar-verre-de-vin-noir-et-blanc",
      alt: {
        fr: "Les mariés au bar de la réception, un verre de vin à la main, devant une bibliothèque, en noir et blanc.",
        en: "The newlyweds at the reception bar, glass of wine in hand, in front of a bookcase, in black and white.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-510",
      file: "mariage-cocktail-maries-comptoir-bar-bibliotheque",
      alt: {
        fr: "Les mariés complices au comptoir d'un bar en bois, sous un lustre, pendant le cocktail.",
        en: "The newlyweds at the counter of a wooden bar, beneath a chandelier, during the cocktail hour.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-495",
      file: "mariage-cocktail-mariee-bouquet-roses-blanches-couloir",
      alt: {
        fr: "La mariée cache son sourire derrière un bouquet de roses blanches, contre son époux, dans un couloir aux cadres photo.",
        en: "The bride hides her smile behind a bouquet of white roses, leaning on her husband, in a corridor of framed photographs.",
      },
    },
  ],
  soiree: [
    {
      original: "WeddingJaya&StephaneDay2_JPA-555",
      file: "mariage-premiere-danse-salle-de-reception-lustre",
      alt: {
        fr: "Première danse des mariés sous un grand lustre drapé de fleurs blanches, en noir et blanc.",
        en: "The newlyweds' first dance beneath a large chandelier draped with white flowers, in black and white.",
      },
    },
    {
      original: "WeddingLauriane&Ruben_JPA-627",
      file: "mariage-entree-des-maries-salle-de-reception",
      alt: {
        fr: "Entrée des mariés main dans la main dans la salle de réception, sous un lustre de cristal.",
        en: "The newlyweds entering the reception room hand in hand, beneath a crystal chandelier.",
      },
    },
    {
      original: "WeddingJaya&StephaneDay2_JPA-584",
      file: "mariage-soiree-maries-silhouette-contre-jour",
      alt: {
        fr: "Les mariés enlacés en contre-jour devant un cercle de lumière, en noir et blanc.",
        en: "The newlyweds embracing in silhouette against a circle of light, in black and white.",
      },
    },
    {
      original: "WeddingKaren&Alan_JPA-311",
      file: "mariage-soiree-maries-reflet-miroir-dore",
      alt: {
        fr: "Le reflet des mariés dans un miroir doré, le marié embrassant le cou de la mariée.",
        en: "The newlyweds' reflection in a gilded mirror, the groom kissing the bride's neck.",
      },
    },
    {
      original: "WeddingCivilThePoueny's_JPA-626",
      file: "mariage-soiree-gateau-deux-etages-tour-eiffel-nuit",
      alt: {
        fr: "Le gâteau de mariage à deux étages et deux flûtes de champagne, devant la Tour Eiffel illuminée de nuit.",
        en: "The two-tier wedding cake and two champagne flutes, in front of the Eiffel Tower lit up at night.",
      },
    },
    {
      original: "WeddingJaya&StephaneDay2_JPA-132",
      file: "mariage-soiree-entree-mariee-allee-glycines-invites",
      alt: {
        fr: "La mariée et son accompagnateur s'avancent sur un tapis blanc sous des guirlandes de glycines, entourés d'invités qui applaudissent.",
        en: "The bride and her escort walk along a white carpet beneath garlands of wisteria, surrounded by applauding guests.",
      },
    },
  ],
  // Photo d'accompagnement de « La parole d'un couple » (lot des contenus à fournir : témoignage de Jerry).
  parole: [
    {
      original: "WeddingJaya&StephaneDay2_JPA-598",
      file: "mariage-maries-front-contre-front-noir-et-blanc",
      alt: {
        fr: "Les mariés front contre front en contre-jour, la main du marié posée sur l'épaule de la mariée.",
        en: "The newlyweds forehead to forehead in silhouette, the groom's hand resting on the bride's shoulder.",
      },
    },
  ],
};
