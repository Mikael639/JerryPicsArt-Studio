import { HOME_PAGE_COPY } from "../../lib/i18n";

// Cartes « Ce que je photographie » de l'accueil : un texte par carte (vide = texte d'origine du site).
const DOORS = [
  { id: "signature", label: "Carte « Mode et Fashion Week »" },
  { id: "evenements", label: "Carte « Événements »" },
  { id: "mariage", label: "Carte « Mariage »" },
  { id: "entreprises", label: "Carte « Entreprises & lieux »" },
];

// Titres des sections de l'accueil, dans l'ordre de la page. Champ vide = texte d'origine du site.
const SECTION_GROUPS = [
  { label: "« Ce que je photographie »", fields: [["doorsEyebrow", "Petit titre"], ["doorsTitle", "Titre"]] },
  { label: "Univers", fields: [["universEyebrow", "Petit titre"], ["universTitle", "Titre"]] },
  {
    label: "À propos (aperçu)",
    fields: [["aboutEyebrow", "Petit titre"], ["aboutTitle", "Titre"], ["aboutText", "Texte", true], ["aboutCta", "Texte du lien"]],
  },
  { label: "Logos", fields: [["partnersEyebrow", "Petit titre"], ["partnersTitle", "Titre"]] },
  { label: "Chiffres", fields: [["statsEyebrow", "Petit titre"], ["statsTitle", "Titre"], ["statsLink", "Lien vers À propos"]] },
  { label: "Témoignages", fields: [["testimonialsTitle", "Titre"]] },
  { label: "Comment je travaille", fields: [["methodEyebrow", "Petit titre"], ["methodTitle", "Titre"]] },
  { label: "Journal", fields: [["journalEyebrow", "Petit titre"], ["journalTitle", "Titre"]] },
  { label: "Contact (bas de page)", fields: [["contactTitle", "Titre"], ["contactText", "Texte", true]] },
];

const fields = [
  { key: "heroTitle", label: "Titre principal de l'accueil (hero)", multiline: true },
  { key: "heroSubtitle", label: "Sous-titre de l'accueil (hero)", multiline: true },
];

export default function AdminSiteTextEditor({ homeCopy, setHomeCopy, onSave, isSaving }) {
  return (
    <form onSubmit={onSave} className="space-y-5 rounded-2xl border border-line/20 bg-white/65 p-5">
      <div>
        <h2 className="font-serif text-3xl">Textes du site</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
          Le titre, le sous-titre, le texte des cartes et les titres des sections de l&apos;accueil (version française).
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className={`space-y-2 ${field.multiline ? "md:col-span-2" : ""}`}>
            <span className="text-xs uppercase tracking-[0.18em] text-ink/50">{field.label}</span>
            {field.multiline ? (
              <textarea
                value={homeCopy[field.key] || ""}
                rows={4}
                onChange={(event) => setHomeCopy((current) => ({ ...current, [field.key]: event.target.value }))}
                className="w-full rounded-xl border border-line/25 bg-paper px-3 py-2 outline-none focus:border-accent"
              />
            ) : (
              <input
                value={homeCopy[field.key] || ""}
                onChange={(event) => setHomeCopy((current) => ({ ...current, [field.key]: event.target.value }))}
                className="w-full rounded-xl border border-line/25 bg-paper px-3 py-2 outline-none focus:border-accent"
              />
            )}
          </label>
        ))}
      </div>

      <div className="space-y-3 border-t border-line/10 pt-5">
        <h3 className="font-serif text-2xl">Cartes « Ce que je photographie »</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {DOORS.map((door) => (
            <label key={door.id} className="space-y-2">
              <span className="text-xs uppercase tracking-[0.18em] text-ink/50">{door.label}</span>
              <textarea
                rows={2}
                maxLength={160}
                value={homeCopy.doorTexts?.[door.id] ?? HOME_PAGE_COPY.fr.doors[door.id].texte}
                onChange={(event) =>
                  setHomeCopy((current) => ({
                    ...current,
                    doorTexts: { ...(current.doorTexts || {}), [door.id]: event.target.value },
                  }))
                }
                className="w-full rounded-xl border border-line/25 bg-paper px-3 py-2 outline-none focus:border-accent"
              />
            </label>
          ))}
        </div>
      </div>

      <details className="space-y-3 border-t border-line/10 pt-5">
        <summary className="cursor-pointer font-serif text-2xl">Titres des sections de l&apos;accueil</summary>
        <p className="mt-2 text-sm text-ink/60">Dans l&apos;ordre de la page. Un champ vidé reprend le texte d&apos;origine.</p>
        <div className="mt-4 space-y-4">
          {SECTION_GROUPS.map((group) => (
            <fieldset key={group.label} className="grid gap-3 rounded-xl border border-line/15 bg-paper/50 p-4 md:grid-cols-2">
              <legend className="px-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">{group.label}</legend>
              {group.fields.map(([key, label, multiline]) => (
                <label key={key} className={`space-y-1.5 ${multiline ? "md:col-span-2" : ""}`}>
                  <span className="text-xs text-ink/60">{label}</span>
                  <textarea
                    rows={multiline ? 3 : 1}
                    maxLength={600}
                    value={homeCopy.sections?.[key] ?? HOME_PAGE_COPY.fr[key] ?? ""}
                    onChange={(event) =>
                      setHomeCopy((current) => ({
                        ...current,
                        sections: { ...(current.sections || {}), [key]: event.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-line/25 bg-paper px-3 py-2 outline-none focus:border-accent"
                  />
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </details>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-full bg-ink px-5 py-2 text-sm uppercase tracking-[0.15em] text-paper disabled:opacity-60"
        >
          {isSaving ? "Enregistrement..." : "Enregistrer les textes"}
        </button>
        <a href="/" target="_blank" className="rounded-full border border-line/25 px-5 py-2 text-sm hover:border-ink">
          Voir l&apos;accueil
        </a>
      </div>
    </form>
  );
}
