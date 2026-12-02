// Insère des données structurées (JSON-LD) dans la page. Accepte un objet ou une liste ; ignore les valeurs vides.
// Le « < » est échappé pour qu'un texte ne puisse jamais fermer la balise script.
export default function JsonLd({ data }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!items.length) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(items).replace(/</g, "\\u003c") }}
    />
  );
}
