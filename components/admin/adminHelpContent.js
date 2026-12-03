// Aide affichée en haut de chaque section de l'administration (composant AdminHelp).
// Pour chaque section : à quoi elle sert, où le résultat apparaît sur le site, et un conseil.
// where : liens vers les pages du site concernées (ouverts dans un nouvel onglet).

export const ADMIN_HELP = {
  overview: {
    title: "Vue d'ensemble",
    what: "Le tableau de bord : le nombre de photos, les demandes de devis en attente et un accès direct à chaque partie du site.",
    where: [],
    tip: "Cliquez sur une carte pour aller directement aux photos de la section correspondante.",
  },
  pages: {
    title: "Pages du site",
    what: "Tout ce qui concerne une page du site, rangé au même endroit : ses photos, ses textes, ses tarifs. Choisissez la page en haut, puis ouvrez le bloc voulu.",
    where: [{ label: "Accueil", href: "/" }],
    tip: "Les blocs sont dans l'ordre où ils apparaissent sur la page. « Voir la page sur le site » ouvre la page dans un nouvel onglet pour vérifier.",
  },
  photos: {
    title: "Photothèque",
    what: "Toutes vos photos, classées par page du site. Vous pouvez les modifier (titre, description, série), les masquer, les publier ou changer leur ordre en les faisant glisser.",
    where: [
      { label: "Signature", href: "/signature" },
      { label: "Événements", href: "/evenements" },
      { label: "Mariage", href: "/mariage" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "« Masquer » retire une photo du site sans la supprimer : vous pouvez la réafficher à tout moment. Une photo en « Brouillon » n'est visible que par vous.",
  },
  "photos:vitrine": {
    title: "Vitrine du site",
    what: "Les photos « choisies » qui représentent chaque page : la grande photo du haut, la couverture de chaque univers, la photo « À la une » de Signature, et les photos et textes de la journée de mariage.",
    where: [
      { label: "Accueil", href: "/" },
      { label: "Signature", href: "/signature" },
      { label: "Événements", href: "/evenements" },
    ],
    tip: "Changer une photo ici ne la supprime nulle part : elle reste dans la Photothèque.",
  },
  "photos:hero": {
    title: "Diaporama de l'accueil",
    what: "Les photos qui défilent en grand tout en haut de la page d'accueil.",
    where: [{ label: "Accueil", href: "/" }],
    tip: "Jusqu'à 10 photos. Choisissez des photos en format paysage et très fortes : c'est la première chose que voit un visiteur.",
  },
  "photos:univers": {
    title: "Photos des univers",
    what: "Les blocs de photos des pages Signature, Événements et Entreprises & lieux (par exemple « Éditorial » ou « Dîners & soirées privées »). Réordonnez, masquez, remplacez une photo ou déplacez-la vers un autre univers.",
    where: [
      { label: "Signature", href: "/signature#series" },
      { label: "Événements", href: "/evenements" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "« Déplacer vers… » envoie la photo dans un autre univers. Un univers qui n'a plus de photo disparaît du site, et réapparaît dès qu'on lui en redonne une.",
  },
  "photos:drafts": {
    title: "Brouillons",
    what: "Les photos importées mais pas encore publiées. Elles ne sont visibles que dans l'administration.",
    where: [],
    tip: "Vérifiez le titre et la description avant de cliquer sur « Publier ».",
  },
  upload: {
    title: "Ajouter des photos",
    what: "Pour mettre en ligne de nouvelles photos depuis votre ordinateur, ou les importer depuis Google Drive.",
    where: [],
    tip: "Choisissez la série et la page avant d'envoyer. Si « Publier » n'est pas coché, les photos arrivent en brouillon : elles ne seront visibles qu'après publication.",
  },
  messages: {
    title: "Demandes de devis",
    what: "Les messages envoyés par le formulaire de contact du site. Marquez leur avancement pour vous y retrouver (à traiter, répondre vite, répondu, archivé).",
    where: [{ label: "Formulaire de contact", href: "/contact" }],
    tip: "Une pastille rouge sur l'onglet indique le nombre de demandes encore à traiter.",
  },
  reviews: {
    title: "Témoignages & avis",
    what: "Les témoignages de vos clients (texte, nom et photo) et l'envoi d'invitations à laisser un avis sur Trustpilot.",
    where: [
      { label: "Accueil (« Ils racontent »)", href: "/" },
      { label: "Mariage", href: "/mariage" },
    ],
    tip: "La photo d'un témoignage s'affiche à côté de son texte sur Mariage, et en petit rond sur l'accueil. Ne publiez un témoignage ou une photo de client qu'avec son accord.",
  },
  journal: {
    title: "Journal",
    what: "Vos récits de projets : le contexte, ce que vous avez fait, les photos et le mot du client.",
    where: [
      { label: "Accueil (« Les histoires derrière les images »)", href: "/" },
      { label: "Événements", href: "/evenements" },
      { label: "Entreprises & lieux", href: "/entreprises" },
      { label: "Journal", href: "/journal" },
    ],
    tip: "Un récit n'apparaît sur le site que s'il a une photo de couverture et un titre.",
  },
  accueil: {
    title: "Page d'accueil",
    what: "Le grand titre et le sous-titre du haut de l'accueil, le texte des quatre cartes « Ce que je photographie » et les titres de chaque section de l'accueil.",
    where: [{ label: "Accueil", href: "/" }],
    tip: "Ces textes sont en français. Si vous videz une carte, son texte d'origine revient.",
  },
  "a-propos": {
    title: "Page À propos",
    what: "Votre biographie, votre histoire, vos valeurs et votre manifeste.",
    where: [{ label: "À propos", href: "/a-propos" }],
    tip: "Des phrases courtes se lisent mieux, surtout sur téléphone.",
  },
  chiffres: {
    title: "Chiffres",
    what: "Les repères de votre parcours (« Depuis 2022 », « 8 pays »…).",
    where: [
      { label: "Accueil (« Ce que dit mon parcours »)", href: "/" },
      { label: "À propos", href: "/a-propos" },
    ],
    tip: "Un chiffre à 0 n'est pas affiché. Les mots avant et après le chiffre s'écrivent dans « préfixe » et « suffixe ».",
  },
  series: {
    title: "Textes des séries",
    what: "Une phrase de contexte sous le titre de chaque série (le lieu, l'ambiance, la maison).",
    where: [{ label: "Pages des séries", href: "/collections" }],
    tip: "Laissez vide pour ne rien afficher sous une série.",
  },
  clients: {
    title: "Logos clients",
    what: "La bande de logos « Ils nous ont fait confiance » (« Ils nous font confiance » sur l'accueil).",
    where: [
      { label: "Accueil", href: "/" },
      { label: "Entreprises & lieux", href: "/entreprises" },
      { label: "Événements", href: "/evenements" },
    ],
    tip: "Uniquement des logos officiels, de préférence au format PNG à fond transparent. Un logo blanc est assombri automatiquement pour rester visible.",
  },
  tarifs: {
    title: "Tarifs & FAQ",
    what: "Les formules et leurs prix, les étapes « Comment ça se passe » et les questions fréquentes de chaque page. Pour Signature, aussi le bloc « À la une ».",
    where: [
      { label: "Signature", href: "/signature" },
      { label: "Événements", href: "/evenements" },
      { label: "Mariage", href: "/mariage" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "Une page à la fois : modifiez le français et l'anglais, puis enregistrez. Un prix qui commence par un chiffre s'affiche avec « À partir de » ; écrivez « Sur devis » si besoin.",
  },
  "dossier-b2b": {
    title: "Dossier B2B",
    what: "Le PDF de présentation envoyé automatiquement par e-mail aux entreprises qui remplissent le formulaire.",
    where: [{ label: "Entreprises & lieux", href: "/entreprises" }],
    tip: "Le nouveau PDF remplace l'ancien pour tous les prochains envois.",
  },
  univers: {
    title: "Textes des univers",
    what: "Le titre, les crédits (ligne « Avec ») et la phrase de contexte de chaque univers.",
    where: [
      { label: "Signature", href: "/signature#series" },
      { label: "Événements", href: "/evenements" },
      { label: "Entreprises & lieux", href: "/entreprises" },
    ],
    tip: "Pour les photos des univers (ordre, déplacement), allez dans Photothèque > Photos des univers.",
  },
  themes: {
    title: "Catégories & guide",
    what: "Les catégories du portfolio et la liste des pages du site.",
    where: [{ label: "Portfolio", href: "/collections" }],
    tip: "Les quatre catégories d'origine alimentent Signature, Événements, Mariage et Entreprises. Supprimer une catégorie ajoutée n'efface pas ses photos.",
  },
};
