// Récit d'une journée de mariage, dans l'ordre : photos retenues par moment (page Mariage).
// Les identifiants sont ceux des photos « Fashion Wedding » de l'administration ; une photo supprimée ou
// dépubliée disparaît simplement du récit. Dimensions et textes alternatifs sont fixés ici (la base ne les a pas).
// [À FOURNIR : 30 à 50 photos de mariage classées par moment, idéalement de 2 à 3 mariages.]
export const MARIAGE_CHAPITRES = {
  preparatifs: [
    { id: "02a73688-c8d6-40c5-96b5-67f500f1c341", width: 1024, height: 1536, alt: "Alliances posées dans leur écrin, préparatifs du mariage" },
    { id: "9c7480a9-3824-49bc-93e6-ba9133934e84", width: 1024, height: 1536, alt: "Silhouette de la mariée devant une fenêtre, en noir et blanc" },
    { id: "17140e7e-e7ea-463c-b43a-844521fdc536", width: 1024, height: 1536, alt: "Mains des mariés réunies, alliances visibles, en noir et blanc" },
    { id: "98d5d1e6-04a2-45b7-932a-f9213b674661", width: 1024, height: 1536, alt: "Les mains de la mariée autour de la nuque du marié, en noir et blanc" },
  ],
  ceremonie: [
    { id: "661df8d0-0992-4457-a57f-fb67fb283522", width: 1024, height: 1536, alt: "Cortège des mariés dans l'allée centrale de la cérémonie, vue d'en haut" },
    { id: "92097168-b1ce-4bd9-8a1c-0b42ee88346b", width: 1024, height: 1536, alt: "Baiser des mariés, mains sur leurs visages, gros plan" },
    { id: "4a483654-d804-4a85-aef5-0a63fb673f8e", width: 1024, height: 1536, alt: "Mariés front contre front sous le voile" },
  ],
  // Photos des traditions (dot, cérémonie coutumière) : à ajouter avec la sélection du Drive, dans l'administration.
  traditions: [],
  portrait: [
    { id: "a3c1892b-45b9-44ff-a99f-ee47b609ad03", width: 1024, height: 1536, alt: "Mariés enlacés dans un jardin, voile en mouvement" },
    { id: "7c776f0f-51d8-43bd-894e-99b4f3fff807", width: 1024, height: 683, alt: "Mariés sur un pont blanc dans un parc, en noir et blanc" },
    { id: "10713dcf-3c50-4d52-baf2-be9ec598e29b", width: 1024, height: 683, alt: "Mariés devant une voiture ancienne, en noir et blanc" },
    { id: "330c4fe5-8144-4f38-9d5a-738e91b2768e", width: 1024, height: 683, alt: "Mariés adossés à une voiture de collection blanche devant un château, en noir et blanc" },
    { id: "d239de93-22dc-410e-88a1-11642e1eca7d", width: 1024, height: 1536, alt: "Mariés complices devant une façade de château" },
    { id: "8e526e0f-15f9-4bc2-a718-a9bfa5f52ae1", width: 1024, height: 1536, alt: "Couple de mariés devant une voiture noire ancienne, à la tombée de la nuit" },
  ],
  cocktail: [
    { id: "e95dc8b3-650d-455e-b510-e6dff148b82a", width: 1024, height: 1536, alt: "Mariés sur un balcon intérieur sous un lustre" },
    { id: "2337361b-cf43-428e-a3f6-14a441693f0e", width: 1024, height: 683, alt: "Mariés dans un couloir aux cadres photo, en noir et blanc" },
    { id: "128c276f-2548-4d3e-a67b-164b21d2ae26", width: 2000, height: 1333, alt: "Tables de réception dressées sous la verrière, avec vue panoramique" },
    { id: "18f4dbfa-00a6-40ba-aef0-b0a170f26ffe", width: 2000, height: 1333, alt: "Table de réception élégante avant l'arrivée des invités" },
  ],
  soiree: [
    { id: "a335b25c-19aa-40c3-8e03-d97505a4bf4d", width: 1024, height: 1536, alt: "Silhouette des mariés devant un halo de lumière, soirée" },
    { id: "4e643a38-b900-4a5a-9eb6-b9c0e31e00d5", width: 2000, height: 1333, alt: "Salle de réception aux tables rondes, avec vue sur Paris" },
  ],
};
