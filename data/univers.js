import { UNIVERS_PHOTOS } from "./universPhotos";

// Univers : sélections courtes tirées de plusieurs shootings (annexe A du brief, sélection du 29 octobre 2026).
// Signature, Événements et Entreprises & lieux n'affichent que ces photos, dans cet ordre.
// Les photos viennent du Drive de Jerry et sont copiées sur R2 par scripts/import-univers.mjs.
const UNIVERS = [
  {
    page: "signature",
    slug: "defiles",
    court: { fr: "Défilés", en: "Runways" },
    titre: { fr: "Défilés & haute couture", en: "Runways & haute couture" },
    credits: "Georges Chakra · Elie Saab · Imane Ayissi · Amiri · KidSuper",
    contexte: {
      fr: "Les défilés de la Fashion Week et de la Haute Couture, du podium aux salons.",
      en: "Fashion Week and Haute Couture shows, from the runway to the salons.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1tN4RTkjo-8PvjEqdWCHFF47dAPI_sjXK", "Robe noire à traîne devant une grille, Semaine de la Haute Couture, Paris", "Black gown with a train in front of a gate, Haute Couture Week, Paris"],
      ["1JM0EFp4uNKKeTUy6ZtmO_F4E27eMYd10", "Robe noire sculptée au défilé Georges Chakra, Haute Couture, Paris", "Sculpted black gown at the Georges Chakra show, Haute Couture, Paris"],
      ["13PvRdltJ0pnPu-ivCQefRyVCuVTQSJWU", "Passage d'une robe verte sous les lustres, défilé Imane Ayissi, Haute Couture, Paris", "Green gown walking under chandeliers, Imane Ayissi show, Haute Couture, Paris"],
      ["1Nwg_SqEsJQmGgLAJaWqpaEV7b_sDeJSV", "Mannequin en tailleur sur le podium, Paris Fashion Week, mars 2026", "Model in a tailored suit on the runway, Paris Fashion Week, March 2026"],
      ["1fvZbabbBH7MzGmPZgSujgIJ2RsLYAVUc", "Silhouette en cuir sur le podium, Paris Fashion Week, mars 2026", "Leather look on the runway, Paris Fashion Week, March 2026"],
      ["1t7hp0xMd-Foyd_BRmRDbm4B6329uXfBS", "Passage en mouvement sur le podium, Paris Fashion Week, mars 2026", "Model in motion on the runway, Paris Fashion Week, March 2026"],
      ["1p_0HTpASuYRQ8LIK7IF5hsPIm3RiCaxi", "Manteau de fourrure dorée sur le podium, défilé à Paris", "Golden fur coat on the runway, fashion show in Paris"],
      ["1YmA3P77P7SI-1j7IdYoRrlq_TjEM3y1O", "Manteau léopard sous une pluie de neige, défilé D in Paris", "Leopard coat under falling snow, D in Paris show"],
      ["1CjxbDyoVF0NqmABkpfYhBcczopPtcJBy", "Silhouette blanche dans la fumée, défilé KidSuper, Paris", "White look in the smoke, KidSuper show, Paris"],
      ["1fzh6T61U-ShT_B57AQ4XCIdBWhp9CBgs", "Détail d'une boucle d'oreille dorée, Semaine de la Haute Couture, Paris", "Close-up of a gold earring, Haute Couture Week, Paris"],
      ["1OY-f6YZtWjRy4xfD88mJz5hmerGl8B14", "Robe de bal brodée dans un salon doré, Paris Fashion Week", "Embroidered ball gown in a gilded salon, Paris Fashion Week"],
      ["1Ab6VghmofMyNg5rSrKmpCK5uDKxc1TLf", "Silhouette devant une bibliothèque, défilé Amiri, Paris", "Model in front of a bookcase, Amiri show, Paris"],
      ["1Omk0BmjPe8qQSB7DuoXdkcDKuYTFFx3d", "Robe blanche sculptée, Semaine de la Haute Couture, Paris", "Sculpted white gown, Haute Couture Week, Paris"],
      ["1uEvmuufB3nK8AiGc3XTuJVQihJMTBCgd", "Deux silhouettes en pose longue, défilé D in Paris", "Two models in a long exposure, D in Paris show"],
    ],
  },
  {
    page: "signature",
    slug: "personnalites",
    court: { fr: "Personnalités", en: "Public figures" },
    titre: { fr: "Personnalités", en: "Public figures" },
    credits: "Michael Rainey Jr · Davido · Djany · Denzel Ward · Jerami Grant · Kristy Sarah",
    contexte: {
      fr: "Artistes, sportifs et invités, saisis au premier rang ou en coulisses.",
      en: "Artists, athletes and guests, caught front row or backstage.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1iE1HUOZyf9DrdHzV5FhpsxB6opX-GErW", "Denzel Ward au défilé Amiri, Paris", "Denzel Ward at the Amiri show, Paris"],
      ["17JxSRNuyYSEsltZnFSjG1bTMmrK-E7rG", "Portrait dans un fauteuil Chesterfield rouge, soirée Amiri, Paris", "Portrait in a red Chesterfield armchair, Amiri evening, Paris"],
      ["1w6vIu9BfXIVSWQt6OuhJnNHCKAh3h_Pb", "Michael Rainey Jr. interviewé pendant la Paris Fashion Week", "Michael Rainey Jr. interviewed during Paris Fashion Week"],
      ["1VtgRjLk59ymHGdPKFlXcKHgzeS0k-KMq", "Combinaison de pilote et montgolfières au défilé KidSuper, Paris", "Pilot jumpsuit and hot air balloons at the KidSuper show, Paris"],
      ["10DPyNB6bpgJ48SDswFLzsdf82vw1kZEM", "Jerami Grant au défilé KidSuper, Paris", "Jerami Grant at the KidSuper show, Paris"],
      ["15cdjHPLzWiPPs51gFUtWsZtgwJT9pf_V", "Davido dans une rue de Paris pendant la Fashion Week", "Davido on a Paris street during Fashion Week"],
      ["1ktyfuSMHhTBzbwcNBa_KP5VAlbZNXoLn", "Djany sur le tapis rouge de la cérémonie Les Flammes 2026", "Djany on the red carpet of the Les Flammes 2026 ceremony"],
      ["122oP75-C7r7UxG-NpBgsO52snShW6hyc", "Bouquet de fleurs rouges et coiffure afro, Paris Fashion Week, octobre 2025", "Red flowers and afro hairstyle, Paris Fashion Week, October 2025"],
      ["1Pm0P-5QgRaEjU7L-eoAjc5ckizCGGm0I", "Robe blanche devant une porte cochère, défilé Georges Chakra, Paris", "White gown in front of a carriage door, Georges Chakra show, Paris"],
      ["184XPapIAUOeU8Sryu2P7587M-fqE4Gbv", "Kristy Sarah en robe noire, Paris Fashion Week", "Kristy Sarah in a black dress, Paris Fashion Week"],
      ["1j0R9trRPN5pB1JI8oDzXAUsbh_3jEFn-", "Look rouge et rose face aux photographes, défilé Casablanca, Paris", "Red and pink look facing the photographers, Casablanca show, Paris"],
      ["15JDSHqzDElY3qpkh4f06iMsEJs8kTosp", "Robe beige ceinturée au défilé Elie Saab, Haute Couture, Paris", "Belted beige gown at the Elie Saab show, Haute Couture, Paris"],
      ["1rOWMjbwRrZnn3kWRf3zyj9s8HO-kXxH9", "Costume noir brodé au premier rang du défilé Amiri, Paris", "Embroidered black suit in the front row of the Amiri show, Paris"],
    ],
  },
  {
    page: "signature",
    slug: "editorial",
    court: { fr: "Éditorial", en: "Editorial" },
    titre: { fr: "Éditorial", en: "Editorial" },
    credits: "Magnum Online · InterContinental Paris",
    contexte: {
      fr: "Séries éditoriales, de la Côte d’Azur aux toits de Paris.",
      en: "Editorial series, from the French Riviera to the rooftops of Paris.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1d2a5atmgoJH-lC728PyUMc2yMKV3_mCp", "Robe de satin bleu déployée, série éditoriale à Paris", "Flowing blue satin dress, editorial series in Paris"],
      ["1t3HNEFcgkXt2dCH7MdnkRnZIwrOn81lX", "Robe de tulle verte dans un salon, série éditoriale à Paris", "Green tulle dress in a salon, editorial series in Paris"],
      ["1woJyoOl60UCLtxw74nuNF_cjClaR86-I", "Chemise jaune et voiture ancienne, série Magnum Online sur la Côte d'Azur", "Yellow shirt and vintage car, Magnum Online series on the French Riviera"],
      ["1T8wZg6qB2F4l6mdf54LClfcELWDsG4Wl", "Gilet ouvert face aux falaises, série Magnum Online sur la Côte d'Azur", "Open vest facing the cliffs, Magnum Online series on the French Riviera"],
      ["1uVaG9HJPZdWiRM1QuFn5rthJZ9vjLGZG", "Robe à pois sur fond bleu, portrait éditorial en studio", "Polka dot dress on a blue background, editorial studio portrait"],
      ["1UfhdNPBRY_x4o5-J6PQiqfyQYg_O1dB6", "Portrait en tissu wax et bracelets, série éditoriale Origines", "Portrait in wax fabric and bracelets, Origines editorial series"],
      ["1uDZXCcAoyeRqvhojBjIhe7lE1Wlx5_cZ", "Portrait en noir et blanc dans une boutique, série Little Africa, Paris", "Black and white portrait in a shop, Little Africa series, Paris"],
      ["1Kl9hpffVnm1a4x2fHZWQtoW3RXYh5b_N", "Robe noire et lunettes de soleil, série éditoriale en intérieur", "Black dress and sunglasses, indoor editorial series"],
      ["1YqTwogtf1Jzyfbaw56mMu_HC6YFtEn59", "Portrait aux yeux fermés sur fond bleu, série éditoriale en studio", "Portrait with eyes closed on a blue background, editorial studio series"],
      ["1epHpq_h4bHQhJdggeBDiUd_7yWBdNMoS", "Manteau de fourrure et lunettes rouges sur un balcon, Paris", "Fur coat and red sunglasses on a balcony, Paris"],
      ["1I_kJ-HA63Ge-mWCyGHRvod4j6Z7CmOrY", "Silhouette face aux falaises, série Magnum Online sur la Côte d'Azur", "Figure facing the cliffs, Magnum Online series on the French Riviera"],
      ["1xuyexb0dnGoLACo3Iv0HEHGukLGP2b8_", "Chemise jaune sous les palmiers, série Magnum Online sur la Côte d'Azur", "Yellow shirt under palm trees, Magnum Online series on the French Riviera"],
      ["1ZW68YG7hJp5_kbv6aS5GXu6py20ia1Uz", "Robe de satin bleu sous le ciel, série éditoriale", "Blue satin dress under the sky, editorial series"],
    ],
  },
  {
    page: "signature",
    slug: "campagnes",
    court: { fr: "Campagnes", en: "Campaigns" },
    titre: { fr: "Campagnes de marque", en: "Brand campaigns" },
    credits: "Galeries Lafayette · Printemps · Africa Now",
    contexte: {
      fr: "Images commandées par des enseignes et des marques, prêtes à publier.",
      en: "Images commissioned by retailers and brands, ready to publish.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1BVQcfOb8JgE_Ngnl7H2clcoLvzqwNrX0", "Olivia Yacé sur un toit de Paris, campagne Africa Now pour les Galeries Lafayette", "Olivia Yacé on a Paris rooftop, Africa Now campaign for Galeries Lafayette"],
      ["1EWAazGS7QHfq-Prbg6u2kesh7Twp5HzJ", "Olivia Yacé face à la tour Eiffel, campagne Africa Now, Galeries Lafayette", "Olivia Yacé facing the Eiffel Tower, Africa Now campaign, Galeries Lafayette"],
      ["1zTXICW3hWVtmN86PlsA8xQAn7b00TslA", "Olivia Yacé en noir et blanc, campagne Africa Now, Galeries Lafayette", "Olivia Yacé in black and white, Africa Now campaign, Galeries Lafayette"],
      ["1kZl2nn7ZsLxmDzdcL5C1snUKjSc4bE1i", "Robe rouge en mouvement, shooting Diaka Camara pour le Printemps, Paris", "Red dress in motion, Diaka Camara shoot for Printemps, Paris"],
      ["15qoJmgWk2pxyK7IHkRzwqdDa6e1Kz2Nn", "Robe rouge devant une fenêtre, shooting Diaka Camara pour le Printemps", "Red dress by a window, Diaka Camara shoot for Printemps"],
      ["1OJvm9_XY2xbE__APKD4V-YYoQZnL-5Kf", "Portrait en noir et blanc, shooting Diaka Camara pour le Printemps, Paris", "Black and white portrait, Diaka Camara shoot for Printemps, Paris"],
      ["1qDHleRl89AfxBmlHOtM6tcTsP259kbll", "Escarpins noirs, campagne pour une marque de chaussures", "Black pumps, campaign for a shoe brand"],
      ["1XTxsq2NN1co5XDuDeqAMoi3CSG9-BOmB", "Jambes et escarpins sur un canapé, campagne pour une marque de chaussures", "Legs and pumps on a sofa, campaign for a shoe brand"],
      ["15BwI_4AxqobLZzBm1ydcACYYBDfOWhE3", "Paire d'escarpins en reflet, photographie produit en studio", "Pair of pumps with their reflection, studio product photography"],
      ["161XgUsNazWe4YrBgBMmpihow-YWlKSoE", "Mule bordeaux sur un socle blanc, photographie produit en studio", "Burgundy mule on a white plinth, studio product photography"],
    ],
  },
  {
    page: "signature",
    slug: "sport",
    court: { fr: "Sport", en: "Sport" },
    titre: { fr: "Sport & vitesse", en: "Sport & speed" },
    credits: "Grand Prix de Monaco · Jubilé Robert Pirès · Thierry Henry · Samuel Eto’o",
    contexte: {
      fr: "Le Grand Prix de Monaco vu du ciel et les légendes du football au Jubilé Pirès.",
      en: "The Monaco Grand Prix from above, and football legends at the Pirès Jubilee.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["15HW6cU7mSmgJ4kpCIZxZsK3zpCkcpVWn", "Monoplace vue du ciel au bord de l'eau, Grand Prix de Monaco", "Formula car seen from above by the water, Monaco Grand Prix"],
      ["1D2SkmLzEw8CKV3BxpklLJi2gq3YvigC7", "Monoplace entre les arbres vue d'en haut, Grand Prix de Monaco", "Formula car between the trees seen from above, Monaco Grand Prix"],
      ["158oa40kQhtQdtBxNC0iV5KeIAQCg4udo", "Ligne droite du circuit vue du ciel, Grand Prix de Monaco", "Straight of the circuit seen from above, Monaco Grand Prix"],
      ["10f-B0qg1JW9sFqX-cd3LYT4mTpbZeIWz", "Denzel Ward, joueur de football américain, au défilé Amiri, Paris", "Denzel Ward, American football player, at the Amiri show, Paris"],
      ["1IYzmwOZXjtW4KodPqeu2BX87AI94soGF", "Samuel Eto'o et d'anciens internationaux sur la pelouse, Jubilé Robert Pirès", "Samuel Eto'o and former international players on the pitch, Robert Pirès Jubilee"],
      ["1o8SAZxbXStBBdUW2vRvnIJOm9HRdDiEJ", "Samuel Eto'o en discussion sur la pelouse, Jubilé Robert Pirès", "Samuel Eto'o talking on the pitch, Robert Pirès Jubilee"],
      ["1XkmBACuBUwY8w6yACV8Zq4JNSs0xf0Jq", "Samuel Eto'o et d'anciens internationaux avant le match, Jubilé Robert Pirès", "Samuel Eto'o and former international players before the match, Robert Pirès Jubilee"],
      ["1-lGFwdpq70K-bIeoI8HO67DfJS065Iui", "Joueur saluant le public au Jubilé Robert Pirès", "Player greeting the crowd at the Robert Pirès Jubilee"],
    ],
  },
  {
    page: "evenements",
    slug: "monaco-culture",
    court: { fr: "Monaco & Cannes", en: "Monaco & Cannes" },
    titre: { fr: "Luxe & international : Monaco et Cannes", en: "Luxury & international: Monaco and Cannes" },
    credits: "Concerto West Africa · VIP Experience with Concerto · Beluga × Monaco · Festival de Cannes",
    contexte: {
      fr: "Des invités VIP suivis au Grand Prix de Monaco et au Festival de Cannes, du yacht au tapis rouge.",
      en: "VIP guests followed at the Monaco Grand Prix and the Cannes Film Festival, from the yacht to the red carpet.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1pjp5Mqgr6kOHl1Kof7MgaFtAho7qsfY9", "Invités sur le pont d'un yacht, VIP Experience with Concerto au Grand Prix de Monaco", "Guests on the deck of a yacht, VIP Experience with Concerto at the Monaco Grand Prix"],
      ["13W8E9FXBnPUOEcXuo-73Wx7JxWUt2e5J", "DJ aux platines Beluga, VIP Experience with Concerto à Monaco", "DJ on the Beluga decks, VIP Experience with Concerto in Monaco"],
      ["1y1bwHk4EnQKF-x_CA-3YHP39ytHJrArI", "Plage privée et parasols sur la Croisette, pendant le Festival de Cannes", "Private beach and parasols on the Croisette, during the Cannes Film Festival"],
      ["1WjybF4T9ByHi38z_CUuvuENF-upmJP_b", "Yachts et ponton dans la baie de Cannes pendant le Festival", "Yachts and pontoon in the bay of Cannes during the Festival"],
      ["1JbYB0x08cKvMYrK0MvBiZ5ArToK1bBei", "La Croisette et ses palmiers pendant le Festival de Cannes", "The Croisette and its palm trees during the Cannes Film Festival"],
      ["168V86C9KNhocSVgBlrwubcLyFaTeCbbG", "Fauteuil club et lunettes noires, soirée Amiri, Paris", "Club armchair and black sunglasses, Amiri evening, Paris"],
      ["1s-v8PMyWmchCDHiKRn5FdCsbcq0Llj5i", "Diaka Camara lors de La Conversation Paris 2026", "Diaka Camara at La Conversation Paris 2026"],
    ],
  },
  {
    page: "evenements",
    slug: "diners",
    court: { fr: "Dîners & soirées", en: "Dinners & parties" },
    titre: { fr: "Dîners & soirées privées", en: "Dinners & private parties" },
    credits: "The Builders’ Tables · Mboa Paris · Nubiance × Sheek · Taptap Send",
    contexte: {
      fr: "Dîners privés et soirées de marque, de la table dressée aux invités.",
      en: "Private dinners and brand evenings, from the set table to the guests.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1YxWN4ekKzjNblonbAENwyAiLZf_tYv7U", "Robe ivoire face à la tour Eiffel, gala Mboa Paris 2025", "Ivory gown facing the Eiffel Tower, Mboa Paris 2025 gala"],
      ["15s4J5vPzjpKylH7Q1hTeNm7ce41AVnXd", "Longue table dressée, dîner The Builders' Tables, Paris", "Long set table, The Builders' Tables dinner, Paris"],
      ["1OaqAH4LrO_GvnLacxW7hrds5-vpBerIa", "Bougies et verres sur la table, dîner The Builders' Tables", "Candles and glasses on the table, The Builders' Tables dinner"],
      ["1u1uue8-mTm_oa1RW6acR4A9OLy-VKH3M", "Portrait d'une invitée en veste noire, au dîner The Builders' Tables, à Paris", "Portrait of a guest in a black jacket at The Builders' Tables dinner, Paris"],
      ["1ZcpSatnT_WO1wrGYjmG3ZlSdKl9O0Gz5", "Invités réunis dans un salon, dîner The Builders' Tables, Paris", "Guests gathered in a salon, The Builders' Tables dinner, Paris"],
      ["1oq7-HRQ7I_aPbZlWynaNNEujbYl5AWcD", "Deux invités devant une porte-fenêtre, dîner de mode Mboa Paris", "Two guests by a French window, Mboa Paris fashion dinner"],
      ["12nXZ1DruXOxyRvp1Qoqj1Nw8ScxXXTG5", "Arrivée d'un invité en noir, dîner de mode privé Mboa Paris", "A guest in black arriving, Mboa Paris private fashion dinner"],
      ["1zKmrCpWvvN1eOpUbPsAew8Tr8R1jHc_F", "Deux invités devant le décor rose, Pink Table de Taptap Send", "Two guests in front of the pink set, Taptap Send Pink Table"],
      ["1SMaGThrFmUy8CahKoDbfebB0viKNCqVh", "Portrait dans un salon aux murs rouges, soirée Beyond The Glow de Nubiance et Sheek", "Portrait in a red-walled salon, Beyond The Glow evening by Nubiance and Sheek"],
      ["1MOQpwPllmBSeJyzEdvw0TDpT8cI8Pwi8", "Assiette dressée vue du dessus, dîner Beyond The Glow, Nubiance et Sheek", "Plated dish seen from above, Beyond The Glow dinner, Nubiance and Sheek"],
      ["1pzfU4w035Dqgkd0ZhWZ52kWsR1IvlDfo", "Table de banquet aux banquettes rouges, dîner Beyond The Glow, Paris", "Banquet table with red benches, Beyond The Glow dinner, Paris"],
      ["1O5n8gg_Y4aqhvLzTWc838uYVcnHl-EYj", "Menu bordeaux sur une assiette en faïence, dîner Beyond The Glow", "Burgundy menu on an earthenware plate, Beyond The Glow dinner"],
      ["1cxaE4CLIO74PCPP3Rh7wU6uxhb7Q8-9C", "Menu et couverts dressés, dîner de mode privé Mboa Paris", "Menu and cutlery laid out, Mboa Paris private fashion dinner"],
      ["1rXT-i8rik0su2Rfk2mDU4497HT6Fs4_n", "Couvert et menu bordeaux, dîner Beyond The Glow de Nubiance et Sheek", "Place setting and burgundy menu, Beyond The Glow dinner by Nubiance and Sheek"],
      ["1W_wLodm8VIHDDDYQHQ1IAk66WakDmZO0", "Longue table sous une lumière rouge, dîner de mode privé Mboa Paris", "Long table under red light, Mboa Paris private fashion dinner"],
      ["1-BHyNXP2PIW2JihZV9LPEfBclEhFTiJJ", "Salle de banquet dressée avant l'arrivée des invités, dîner Beyond The Glow", "Banquet hall set before the guests arrive, Beyond The Glow dinner"],
    ],
  },
  {
    page: "evenements",
    slug: "scenes",
    court: { fr: "Scènes & tapis rouges", en: "Stages & red carpets" },
    titre: { fr: "Scènes & tapis rouges", en: "Stages & red carpets" },
    credits: "Fally Ipupa au Stade de France · Les Flammes · Rumba Royale · Joya",
    contexte: {
      fr: "Concerts, cérémonies et avant-premières, de la scène au tapis rouge.",
      en: "Concerts, ceremonies and premieres, from the stage to the red carpet.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1OtubjvA2ECnHOVJhAzHN6zIayOR-doYS", "Concert de Fally Ipupa au Stade de France, flammes sur scène", "Fally Ipupa concert at the Stade de France, flames on stage"],
      ["1JOQpLqlUTfJ7nvUP1RYS5kf3QcaIUX0R", "Djany sur le tapis rouge, cérémonie Les Flammes 2026", "Djany on the red carpet, Les Flammes 2026 ceremony"],
      ["1KHXRRG724QFUJCPcaH_GBEDN-_-DOYmh", "Artiste devant le mur de la cérémonie Les Flammes 2025", "Artist in front of the Les Flammes 2025 ceremony backdrop"],
      ["1LIye2k1qJX8n8vLl5jSRCh31XJ1Xe1mW", "Tapis rouge de l'avant-première du film Rumba Royale, Paris", "Red carpet at the Rumba Royale film premiere, Paris"],
      ["1oqkyKc6XBq-BBmTtom2tvnsPa4kTmWZy", "Duo sur le tapis rouge de l'avant-première Rumba Royale, Paris", "Duo on the red carpet at the Rumba Royale premiere, Paris"],
      ["1k_M8xEOuce6ZUz6lhyNqmTDI8jGNe0Qk", "Robe dorée dos nu dans un salon, soirée D in Paris", "Backless gold dress in a salon, D in Paris evening"],
      ["1qDnmoNx0Qbapcm-WabvrTSisc7_cnpK9", "Veste en tweed sur le tapis rouge de l'avant-première Joya, Paris", "Tweed jacket on the red carpet of the Joya premiere, Paris"],
      ["1MPzhHPW7RZaCUVK44jPHajWMNhEu2BaS", "Échange devant le rideau rouge, avant-première Joya, Paris", "Conversation in front of the red curtain, Joya premiere, Paris"],
      ["1J0AIMw0VPHYJy53I8zjeWiWbLRWd6XTz", "Deux artistes devant le mur de la cérémonie Les Flammes 2025", "Two artists in front of the Les Flammes 2025 ceremony backdrop"],
      ["1ia8NFRU_HgQMMbKAnlKre7SiEJxpWYH9", "Mise en scène lumineuse du concert de Fally Ipupa, Stade de France", "Light show at the Fally Ipupa concert, Stade de France"],
      ["12SVSVP9ZrZ80ePba4rWb_gFQeM7hspDM", "Duo sur scène lors du concert de Fally Ipupa, Stade de France", "Duo on stage at the Fally Ipupa concert, Stade de France"],
      ["1I0ngShEewpim4K31yrsT8Qma84QXaLC3", "Pose sur le tapis de la cérémonie Les Flammes 2025", "Posing on the carpet at the Les Flammes 2025 ceremony"],
    ],
  },
  {
    page: "entreprises",
    slug: "institutions",
    court: { fr: "Institutions", en: "Institutions" },
    titre: { fr: "Institutions, galas & conférences", en: "Institutions, galas & conferences" },
    credits: "UNESCO · Quai des futurs · Euridis · Africa Day · Manifeste",
    contexte: {
      fr: "Conférences, remises de diplômes et rencontres institutionnelles.",
      en: "Conferences, graduation ceremonies and institutional events.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1M8UNfQSlWujOkn-Rak1I3N80NboSg0XA", "Discours au pupitre de l'UNESCO, drapeaux de l'Union africaine et des Nations unies", "Speech at the UNESCO lectern, African Union and United Nations flags"],
      ["1F4cAPfwGAlYZYgkjBS8vE2lRAI6WV0UU", "Invité en costume lors de la rencontre Bâtir des ponts, à Paris", "Guest in a suit at the Bâtir des ponts meeting, Paris"],
      ["1pLMQcXgtTX0EMcQyQ65ejmBcIzlNSpJy", "Photo de groupe dans un jardin, à la rencontre Quai des futurs", "Group photo in a garden at the Quai des futurs meeting"],
      ["1x3nhnEvyOvIWJzFlAAJokPGqEPOx5nZV", "Étudiants diplômés au gala Euridis 2026", "Graduates at the Euridis 2026 gala"],
      ["11mUj87hxyrh_wc4VgjgJOrz4yry-AxLt", "Portrait d'un diplômé en toge et toque, au gala Euridis", "Portrait of a graduate in gown and cap at the Euridis gala"],
      ["1gL076LuO7DOte-Wf8q11CW-95WGOhZpb", "Prise de parole lors d'une rencontre Manifeste 2026, Paris", "Speaking at a Manifeste 2026 meeting, Paris"],
      ["1_baxTg6z5G4qjzRn9wJJNtK43O5Jhyl2", "Table ronde lors du Concerto VIP de l'Africa Day", "Round table at the Africa Day Concerto VIP"],
      ["1TMYQBq9IkQaKxm1TyB-j9bqt7hjlsRsG", "Entretien lors d'une présentation de livre, Paris", "Interview during a book presentation, Paris"],
      ["1cPl5TSDdiCsMXZFkEubpLYP8PVftaE8G", "Intervenant sur scène, micro en main, Africa Day", "Speaker on stage with a microphone, Africa Day"],
      ["19RWqsqwGZFkW6fD-rudXHicgKvDmXl3T", "Salle de conférence comble, Concerto VIP de l'Africa Day", "Packed conference room, Africa Day Concerto VIP"],
      ["1gvBhD-F6DfwsLhaNhYDBVKjNapfSvkMQ", "Poignée de main sur un perron, rencontre Quai des futurs", "Handshake on a front step, Quai des futurs meeting"],
      ["1TAlB7YmPVuXfFKDyUGTaMbvkN_MpleHs", "Échange entre deux invités dans un jardin, Quai des futurs", "Two guests talking in a garden, Quai des futurs"],
      ["1fy4AG6hGq7WWrx0jTqjteRQRtiHWeq5E", "Scène de l'UNESCO et rangée de drapeaux, conférence à Paris", "UNESCO stage and row of flags, conference in Paris"],
    ],
  },
  {
    page: "entreprises",
    slug: "marques-cannes",
    court: { fr: "Marques & équipes", en: "Brands & teams" },
    titre: { fr: "Marques & équipes", en: "Brands & teams" },
    credits: "Decathlon · Valéo · Espace Grand Paris · MLK Business",
    contexte: {
      fr: "Contenus de marque, portraits d’équipe et événements d’entreprise.",
      en: "Brand content, team portraits and corporate events.",
    },
    // [identifiant Google Drive, texte alternatif, texte alternatif en anglais]. La première photo est la couverture.
    photos: [
      ["1WKNlmllTG6-7uCZaK7pIG_zVNO5H9w15", "Portrait d'équipe en noir, shooting commercial pour Espace Grand Paris", "Team portrait in black, commercial shoot for Espace Grand Paris"],
      ["1tVsKf25eqW5L6Ob9_pGY7byW5ExzDdJD", "Portrait professionnel bras croisés, shooting commercial pour Espace Grand Paris", "Professional portrait with arms crossed, commercial shoot for Espace Grand Paris"],
      ["1uxiIzM9z_XnzpUSWN2wdwQNsRKjDbBz2", "Salle de convention éclairée, événement Decathlon organisé par Espace Grand Paris", "Lit convention hall, Decathlon event organised by Espace Grand Paris"],
      ["1uHouCUT7cnWV47hbGnmFppGLb0NWdNBa", "Photo d'équipe en chemises blanches dans un parc, Atelier A Concept", "Team photo in white shirts in a park, Atelier A Concept"],
      ["1kgoXaiybOld-sfCp4lNmi5TSiT865T0I", "Stand d'exposant au salon MLK Business, en mai 2026", "Exhibitor stand at the MLK Business fair, May 2026"],
      ["1S6d9rZAOtc-27J3FpmsnQEM32GrJ7GRe", "Intervenant sur scène lors d'une conférence Valeo, événement Espace Grand Paris", "Speaker on stage at a Valeo conference, Espace Grand Paris event"],
    ],
  },
];

// Légendes courtes (version abrégée des textes alternatifs), uniquement quand la photo nomme une personne, une maison
// ou un lieu. Même ordre que les photos de chaque univers ; une chaîne vide = pas de légende.
const LEGENDES = {
  "defiles": [
    "Semaine de la Haute Couture, Paris",
    "Défilé Georges Chakra, Haute Couture",
    "Défilé Imane Ayissi, Haute Couture",
    "Paris Fashion Week, mars 2026",
    "Paris Fashion Week, mars 2026",
    "Paris Fashion Week, mars 2026",
    "",
    "Défilé D in Paris",
    "Défilé KidSuper, Paris",
    "Semaine de la Haute Couture, Paris",
    "Paris Fashion Week",
    "Défilé Amiri, Paris",
    "Semaine de la Haute Couture, Paris",
    "Défilé D in Paris",
  ],
  "personnalites": [
    "Denzel Ward, défilé Amiri",
    "Soirée Amiri, Paris",
    "Michael Rainey Jr, Paris Fashion Week",
    "Défilé KidSuper, Paris",
    "Jerami Grant, défilé KidSuper",
    "Davido, Paris Fashion Week",
    "Djany, Les Flammes 2026",
    "Paris Fashion Week, octobre 2025",
    "Défilé Georges Chakra, Paris",
    "Kristy Sarah, Paris Fashion Week",
    "Défilé Casablanca, Paris",
    "Défilé Elie Saab, Haute Couture",
    "Défilé Amiri, Paris",
  ],
  "editorial": [
    "",
    "",
    "Magnum Online, Côte d'Azur",
    "Magnum Online, Côte d'Azur",
    "",
    "Série Origines",
    "Série Little Africa, Paris",
    "",
    "",
    "",
    "Magnum Online, Côte d'Azur",
    "Magnum Online, Côte d'Azur",
    "",
  ],
  "campagnes": [
    "Africa Now × Galeries Lafayette, avec Olivia Yacé",
    "Africa Now × Galeries Lafayette, avec Olivia Yacé",
    "Africa Now × Galeries Lafayette, avec Olivia Yacé",
    "Diaka Camara pour le Printemps",
    "Diaka Camara pour le Printemps",
    "Diaka Camara pour le Printemps",
    "",
    "",
    "",
    "",
  ],
  "sport": [
    "Grand Prix de Monaco",
    "Grand Prix de Monaco",
    "Grand Prix de Monaco",
    "Denzel Ward, défilé Amiri",
    "Jubilé Robert Pirès",
    "Jubilé Robert Pirès",
    "Jubilé Robert Pirès",
    "Jubilé Robert Pirès",
  ],
  "monaco-culture": [
    "VIP Experience with Concerto, Grand Prix de Monaco",
    "Beluga × Monaco",
    "Festival de Cannes",
    "Festival de Cannes",
    "Festival de Cannes",
    "Soirée Amiri, Paris",
    "La Conversation, Paris 2026",
  ],
  "diners": [
    "Gala Mboa Paris 2025",
    "The Builders' Tables",
    "The Builders' Tables",
    "The Builders' Tables",
    "The Builders' Tables",
    "Private Fashion Dinner, Mboa Paris",
    "Private Fashion Dinner, Mboa Paris",
    "Pink Table, Taptap Send",
    "Beyond The Glow, Nubiance × Sheek",
    "Beyond The Glow, Nubiance × Sheek",
    "Beyond The Glow, Nubiance × Sheek",
    "Beyond The Glow, Nubiance × Sheek",
    "Private Fashion Dinner, Mboa Paris",
    "Beyond The Glow, Nubiance × Sheek",
    "Private Fashion Dinner, Mboa Paris",
    "Beyond The Glow, Nubiance × Sheek",
  ],
  "scenes": [
    "Fally Ipupa, Stade de France",
    "Djany, Les Flammes 2026",
    "Les Flammes 2025",
    "Avant-première Rumba Royale",
    "Avant-première Rumba Royale",
    "Soirée D in Paris",
    "Avant-première Joya",
    "Avant-première Joya",
    "Les Flammes 2025",
    "Fally Ipupa, Stade de France",
    "Fally Ipupa, Stade de France",
    "Les Flammes 2025",
  ],
};

export const PAGE_PATHS = { signature: "/signature", evenements: "/evenements", entreprises: "/entreprises" };

export function localize(value, lang) {
  if (!value || typeof value === "string") return value || "";
  return value[lang] || value.fr;
}

function withImages(univers) {
  const titre = univers.titre.fr;
  const images = univers.photos
    .map(([driveId, alt, altEn]) => ({ driveId, alt, altEn, ...UNIVERS_PHOTOS[driveId] }))
    .filter((photo) => photo.src)
    .map(({ driveId, alt, altEn, src, width, height }, index) => ({
      id: driveId,
      src,
      alt,
      altEn,
      caption: LEGENDES[univers.slug]?.[index] || "",
      width,
      height,
      title: titre,
    }));

  return {
    page: univers.page,
    slug: univers.slug,
    court: univers.court,
    titre: univers.titre,
    credits: univers.credits,
    contexte: univers.contexte,
    couverture: images[0] || null,
    images,
  };
}

// Les 10 univers tels qu'importés du Drive (annexe A), sans modification de l'administration.
export function getUniversList() {
  return UNIVERS.map(withImages);
}

// Applique les modifications faites depuis l'administration (textes, ordre, photos masquées,
// couverture, textes alternatifs) à un univers tel que renvoyé par getUniversList/withImages.
function toUniversImage(item) {
  return {
    id: item.id,
    src: item.src,
    alt: item.alt || "",
    caption: item.caption || "",
    width: item.width || undefined,
    height: item.height || undefined,
    title: "",
    added: true,
  };
}

export function applyUniversOverride(univers, override) {
  if (!override) return univers;

  // Photos ajoutées depuis l'administration : à la suite de celles importées du Drive.
  let images = override.added?.length ? [...univers.images, ...override.added.map(toUniversImage)] : univers.images;
  // Photos importées du Drive : image remplacée, ou supprimée, depuis l'administration.
  if (override.replaced) {
    images = images.map((image) => {
      const replacement = override.replaced[image.id];
      return replacement
        ? { ...image, src: replacement.src, width: replacement.width || image.width, height: replacement.height || image.height }
        : image;
    });
  }
  if (override.removed?.length) {
    const removed = new Set(override.removed);
    images = images.filter((image) => !removed.has(image.id));
  }
  if (override.hidden?.length) {
    const hidden = new Set(override.hidden);
    images = images.filter((image) => !hidden.has(image.id));
  }
  if (override.order?.length) {
    const byId = new Map(images.map((image) => [image.id, image]));
    const ordered = override.order.map((id) => byId.get(id)).filter(Boolean);
    const rest = images.filter((image) => !override.order.includes(image.id));
    images = [...ordered, ...rest];
  }
  if (override.alt) {
    images = images.map((image) => (override.alt[image.id] ? { ...image, alt: override.alt[image.id], altEn: undefined } : image));
  }

  const couverture = (override.cover && images.find((image) => image.id === override.cover)) || images[0] || null;

  return {
    ...univers,
    titre: override.titre ? { fr: override.titre, en: univers.titre.en } : univers.titre,
    credits: override.credits || univers.credits,
    contexte: override.contexte ? { fr: override.contexte, en: univers.contexte.en } : univers.contexte,
    couverture,
    images,
  };
}

// Photos importées du Drive déplacées d'un univers à un autre depuis l'administration (« Déplacer vers… ») :
// l'univers d'arrivée les liste dans `adopted`. Chaque photo quitte son univers d'origine et rejoint, à la suite,
// celui qui l'a adoptée. Sert aux pages du site comme à l'administration.
export function redistributeUniversImages(universList, overrides) {
  const target = new Map();
  for (const [slug, override] of Object.entries(overrides || {})) {
    for (const id of override?.adopted || []) target.set(id, slug);
  }
  if (!target.size) return universList;

  const byId = new Map(universList.flatMap((univers) => univers.images.map((image) => [image.id, image])));
  return universList.map((univers) => {
    const own = univers.images.filter((image) => (target.get(image.id) || univers.slug) === univers.slug);
    const ownIds = new Set(own.map((image) => image.id));
    const adopted = (overrides?.[univers.slug]?.adopted || [])
      .map((id) => byId.get(id))
      .filter((image) => image && !ownIds.has(image.id));
    if (own.length === univers.images.length && !adopted.length) return univers;
    const images = [...own, ...adopted];
    const couverture = images.find((image) => image.id === univers.couverture?.id) || images[0] || null;
    return { ...univers, images, couverture };
  });
}

export function withUniversOverrides(universList, overrides) {
  return redistributeUniversImages(universList, overrides).map((univers) =>
    applyUniversOverride(univers, overrides?.[univers.slug])
  );
}

// Univers d'une page (« signature », « evenements », « entreprises »), dans l'ordre d'affichage.
// Sans les modifications de l'administration : lib/loadUnivers.js les applique pour les pages du site.
export function getUniversForPage(page) {
  return getUniversList()
    .filter((univers) => univers.page === page)
    .filter((univers) => univers.images.length);
}

// Accueil : une couverture par univers, chacune mène à l'univers sur sa page.
export function getUniversCovers() {
  return getUniversList()
    .filter((univers) => univers.couverture)
    .map((univers) => ({
      slug: univers.slug,
      href: `${PAGE_PATHS[univers.page]}#${univers.slug}`,
      titre: univers.titre,
      cover: univers.couverture,
    }));
}

// Une photo des univers retrouvée par son identifiant Drive (double page, portraits...).
export function getUniversPhoto(driveId, lang = "fr") {
  for (const univers of getUniversList()) {
    const photo = univers.images.find((image) => image.id === driveId);
    if (photo) return localizePhotoAlt(photo, lang);
  }
  return null;
}

// Texte alternatif dans la langue du visiteur : l'anglais quand il existe, sinon le français.
// Un texte modifié dans l'administration (en français) efface la traduction, pour ne pas afficher l'ancienne.
export function localizePhotoAlt(photo, lang) {
  if (!photo || lang !== "en" || !photo.altEn) return photo;
  return { ...photo, alt: photo.altEn };
}

export function localizeUniversAlts(univers, lang) {
  if (lang !== "en") return univers;
  return {
    ...univers,
    couverture: localizePhotoAlt(univers.couverture, lang),
    images: univers.images.map((image) => localizePhotoAlt(image, lang)),
  };
}
