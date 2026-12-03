"use client";

import { useEffect, useState } from "react";
import { getOffersAdminAction, saveOffersAction } from "../../app/admin/photos/actions";

// Textes & réglages > Tarifs & FAQ : formules, note sous les tarifs, formules dans la durée (Entreprises), étapes
// « Comment ça se passe », « À la une » (Signature) et questions fréquentes, en français et en anglais.
const PAGES = [
  { id: "signature", label: "Signature", feature: true },
  { id: "entreprises", label: "Entreprises & lieux", longTerm: true },
  { id: "evenements", label: "Événements" },
  { id: "mariage", label: "Mariage" },
];
const LANGS = [
  { id: "fr", label: "Français" },
  { id: "en", label: "English" },
];

const inputClass = "w-full rounded-xl border border-line/25 bg-paper px-3 py-2 text-sm outline-none focus:border-accent";
const smallButton = "rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink disabled:opacity-40";
const pill = (active) =>
  `rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${active ? "bg-ink text-paper" : "border border-line/25 text-ink/70"}`;

function move(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function Field({ label, children, wide }) {
  return (
    <label className={`block space-y-1.5 ${wide ? "md:col-span-2" : ""}`}>
      <span className="text-xs uppercase tracking-[0.18em] text-ink/50">{label}</span>
      {children}
    </label>
  );
}

// Boutons Monter / Descendre / Retirer d'un élément de liste.
function ItemTools({ list, index, onChange }) {
  return (
    <div className="flex gap-1">
      <button type="button" className={smallButton} disabled={index === 0} onClick={() => onChange(move(list, index, -1))}>Monter</button>
      <button type="button" className={smallButton} disabled={index === list.length - 1} onClick={() => onChange(move(list, index, 1))}>Descendre</button>
      <button type="button" className={smallButton} onClick={() => window.confirm("Retirer cet élément ?") && onChange(list.filter((_, i) => i !== index))}>Retirer</button>
    </div>
  );
}

// fixedPage : affiché dans « Pages du site », l'éditeur ne montre qu'une page (sans les boutons de choix de page).
export default function AdminOffersEditor({ onStatus, onError, fixedPage }) {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(fixedPage || "signature");
  const [lang, setLang] = useState("fr");
  const [dirtyPages, setDirtyPages] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getOffersAdminAction().then((result) => (result.ok ? setData(result.data) : onError?.(result.message)));
  }, [onError]);

  if (!data) return <p className="text-sm text-ink/55">Chargement des tarifs…</p>;

  const current = data[page][lang];
  const config = PAGES.find((item) => item.id === page);

  function update(key, value) {
    setData({ ...data, [page]: { ...data[page], [lang]: { ...current, [key]: value } } });
    setDirtyPages((pages) => (pages.includes(page) ? pages : [...pages, page]));
  }

  async function save() {
    setIsSaving(true);
    onError?.("");
    onStatus?.("");
    const result = await saveOffersAction(page, data[page]);
    setIsSaving(false);
    if (!result.ok) return onError?.(result.message);
    setData({ ...data, [page]: result.data });
    setDirtyPages((pages) => pages.filter((item) => item !== page));
    onStatus?.(result.message);
  }

  return (
    <div className="space-y-6 rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6">
      <div className="space-y-4 border-b border-line/10 pb-4">
        <div>
          <h2 className="font-serif text-3xl">Tarifs &amp; questions fréquentes</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
            Une page à la fois : modifiez le français et l&apos;anglais, puis enregistrez. Si une version anglaise est vide,
            les textes anglais actuels restent affichés.
          </p>
        </div>
        <div className={`flex flex-wrap gap-2 ${fixedPage ? "hidden" : ""}`}>
          {PAGES.map((item) => (
            <button key={item.id} type="button" onClick={() => setPage(item.id)} className={pill(page === item.id)}>
              {item.label}
              {dirtyPages.includes(item.id) ? " •" : ""}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {LANGS.map((item) => (
              <button key={item.id} type="button" onClick={() => setLang(item.id)} className={pill(lang === item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {dirtyPages.includes(page) ? <span className="text-xs text-ink/55">Modifications non enregistrées</span> : null}
            <button
              type="button"
              onClick={save}
              disabled={isSaving}
              className="rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-widest text-paper transition hover:bg-accent disabled:opacity-50"
            >
              {isSaving ? "Enregistrement..." : `Enregistrer ${config.label}`}
            </button>
          </div>
        </div>
      </div>

      {/* En-tête : les premiers textes de la page, à côté de la grande photo. */}
      {current.intro ? (
        <section className="space-y-3">
          <h3 className="font-serif text-2xl">En-tête de la page</h3>
          <p className="text-sm text-ink/60">
            Les premiers textes de la page. La photo à côté se choisit dans Vitrine du site &gt; Pages du site. Un champ vide
            reprend le texte d&apos;origine.
          </p>
          <div className="grid gap-3 rounded-xl border border-line/15 bg-paper/50 p-4 md:grid-cols-2">
            {[
              ["eyebrow", "Petit titre (au-dessus du titre)", 60],
              ["title", "Titre", 160],
              ["ctaLabel", "Texte du bouton", 60],
            ].map(([key, label, max]) => (
              <Field key={key} label={label}>
                <input
                  value={current.intro[key] || ""}
                  maxLength={max}
                  onChange={(event) => update("intro", { ...current.intro, [key]: event.target.value })}
                  className={inputClass}
                />
              </Field>
            ))}
            {[
              ["lead", "Accroche (sous le titre)", 400],
              ["bridge", "Phrase de présentation", 600],
            ].map(([key, label, max]) => (
              <Field key={key} label={label} wide>
                <textarea
                  rows={2}
                  value={current.intro[key] || ""}
                  maxLength={max}
                  onChange={(event) => update("intro", { ...current.intro, [key]: event.target.value })}
                  className={inputClass}
                />
              </Field>
            ))}
          </div>
        </section>
      ) : null}

      {/* À la une (Signature) : la série mise en avant comme un sujet de couverture. */}
      {config.feature && current.feature ? (
        <section className="space-y-3">
          <h3 className="font-serif text-2xl">À la une</h3>
          <p className="text-sm text-ink/60">
            La photo se choisit dans Vitrine du site &gt; Pages du site &gt; « Signature · Photo À la une ».
          </p>
          <div className="grid gap-3 rounded-xl border border-line/15 bg-paper/50 p-4 md:grid-cols-2">
            {[
              ["eyebrow", "Petit titre (ex. À la une)", 60],
              ["title", "Titre", 160],
              ["credits", "Ligne de crédits", 200],
              ["linkLabel", "Texte du lien (ex. Voir la série)", 60],
            ].map(([key, label, max]) => (
              <Field key={key} label={label}>
                <input
                  value={current.feature[key] || ""}
                  maxLength={max}
                  onChange={(event) => update("feature", { ...current.feature, [key]: event.target.value })}
                  className={inputClass}
                />
              </Field>
            ))}
            <Field label="Texte" wide>
              <textarea
                rows={3}
                value={current.feature.text || ""}
                maxLength={600}
                onChange={(event) => update("feature", { ...current.feature, text: event.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Série vers laquelle mène le lien (identifiant, ex. campagnes)">
              <input
                value={current.feature.link || ""}
                maxLength={80}
                onChange={(event) => update("feature", { ...current.feature, link: event.target.value.trim().toLowerCase() })}
                className={inputClass}
              />
            </Field>
          </div>
        </section>
      ) : null}

      {/* Formules */}
      <section className="space-y-3">
        <h3 className="font-serif text-2xl">Formules</h3>
        <div className="grid gap-4 xl:grid-cols-3">
          {current.offers.map((offer, index) => {
            const setOffer = (patch) => update("offers", current.offers.map((item, i) => (i === index ? { ...item, ...patch } : item)));
            return (
              <div key={index} className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nom">
                    <input value={offer.titre} maxLength={60} onChange={(event) => setOffer({ titre: event.target.value })} className={inputClass} />
                  </Field>
                  <Field label="Prix (ex. 1 750 € ou Sur devis)">
                    <input value={offer.prix} maxLength={60} onChange={(event) => setOffer({ prix: event.target.value })} className={inputClass} />
                  </Field>
                </div>
                <Field label="Phrase de présentation (facultatif)">
                  <textarea rows={2} value={offer.description || ""} maxLength={300} onChange={(event) => setOffer({ description: event.target.value })} className={inputClass} />
                </Field>
                <Field label="Ce qui est inclus (une ligne par élément)">
                  <textarea
                    rows={6}
                    value={(offer.inclus || []).join("\n")}
                    onChange={(event) => setOffer({ inclus: event.target.value.split("\n") })}
                    className={inputClass}
                  />
                </Field>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={offer.miseEnAvant === true} onChange={(event) => setOffer({ miseEnAvant: event.target.checked })} />
                  Formule mise en avant
                </label>
                <ItemTools list={current.offers} index={index} onChange={(list) => update("offers", list)} />
              </div>
            );
          })}
        </div>
        <button type="button" className={smallButton} onClick={() => update("offers", [...current.offers, { titre: "", prix: "", inclus: [] }])}>
          Ajouter une formule
        </button>
        <Field label="Note sous les tarifs (options, TVA…)">
          <textarea rows={2} value={current.note} maxLength={600} onChange={(event) => update("note", event.target.value)} className={inputClass} />
        </Field>
      </section>

      {/* Travailler dans la durée (Entreprises) */}
      {config.longTerm ? (
        <section className="space-y-3">
          <h3 className="font-serif text-2xl">Travailler dans la durée</h3>
          {(current.longTerm || []).map((item, index) => {
            const setItem = (patch) => update("longTerm", current.longTerm.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
            return (
              <div key={index} className="grid gap-3 rounded-xl border border-line/15 bg-paper/50 p-4 md:grid-cols-4">
                <Field label="Nom">
                  <input value={item.titre} maxLength={60} onChange={(event) => setItem({ titre: event.target.value })} className={inputClass} />
                </Field>
                <Field label="Pour qui">
                  <input value={item.pourQui} maxLength={80} onChange={(event) => setItem({ pourQui: event.target.value })} className={inputClass} />
                </Field>
                <Field label="Contenu">
                  <input value={item.contenu} maxLength={240} onChange={(event) => setItem({ contenu: event.target.value })} className={inputClass} />
                </Field>
                <Field label="Prix">
                  <input value={item.prix} maxLength={80} onChange={(event) => setItem({ prix: event.target.value })} className={inputClass} />
                </Field>
                <div className="md:col-span-4">
                  <ItemTools list={current.longTerm} index={index} onChange={(list) => update("longTerm", list)} />
                </div>
              </div>
            );
          })}
          <button
            type="button"
            className={smallButton}
            onClick={() => update("longTerm", [...(current.longTerm || []), { titre: "", pourQui: "", contenu: "", prix: "" }])}
          >
            Ajouter une formule dans la durée
          </button>
        </section>
      ) : null}

      {/* Comment ça se passe */}
      <section className="space-y-3">
        <h3 className="font-serif text-2xl">Comment ça se passe (étapes)</h3>
        {(current.steps || []).map((item, index) => {
          const setItem = (patch) => update("steps", current.steps.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
          return (
            <div key={index} className="grid gap-3 rounded-xl border border-line/15 bg-paper/50 p-4 md:grid-cols-3">
              <Field label={`Étape ${String(index + 1).padStart(2, "0")}`}>
                <input value={item.titre} maxLength={80} onChange={(event) => setItem({ titre: event.target.value })} className={inputClass} />
              </Field>
              <label className="block space-y-1.5 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink/50">Texte</span>
                <textarea rows={2} value={item.texte || ""} maxLength={400} onChange={(event) => setItem({ texte: event.target.value })} className={inputClass} />
              </label>
              <div className="md:col-span-3">
                <ItemTools list={current.steps} index={index} onChange={(list) => update("steps", list)} />
              </div>
            </div>
          );
        })}
        <button type="button" className={smallButton} onClick={() => update("steps", [...(current.steps || []), { titre: "", texte: "" }])}>
          Ajouter une étape
        </button>
      </section>

      {/* Questions fréquentes */}
      <section className="space-y-3">
        <h3 className="font-serif text-2xl">Questions fréquentes</h3>
        {current.faq.map((item, index) => {
          const setItem = (patch) => update("faq", current.faq.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
          return (
            <div key={index} className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
              <Field label={`Question ${index + 1}`}>
                <input value={item.question} maxLength={240} onChange={(event) => setItem({ question: event.target.value })} className={inputClass} />
              </Field>
              <Field label="Réponse">
                <textarea rows={3} value={item.reponse} maxLength={1500} onChange={(event) => setItem({ reponse: event.target.value })} className={inputClass} />
              </Field>
              <ItemTools list={current.faq} index={index} onChange={(list) => update("faq", list)} />
            </div>
          );
        })}
        <button type="button" className={smallButton} onClick={() => update("faq", [...current.faq, { question: "", reponse: "" }])}>
          Ajouter une question
        </button>
      </section>
    </div>
  );
}
