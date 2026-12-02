"use client";

import { useEffect, useState } from "react";
import AdminSelect from "./AdminSelect";
import { Thumb } from "./AdminPhotoPicker";
import { getJournalAdminAction, saveJournalAction, uploadJournalPhotosAction } from "../../app/admin/photos/actions";
import { compressImageFile } from "../../lib/imageCompression";

// Onglet « Journal » : articles du Journal et études de cas (textes en français et en anglais, photos, citation
// client), et choix des cartes « Études de cas » des pages Entreprises et Événements. Rien n'est publié avant
// « Enregistrer ».
const CATEGORIES = [
  { value: "evenement", label: "Événement" },
  { value: "marque", label: "Marque" },
  { value: "institution", label: "Institution" },
  { value: "mariage", label: "Mariage" },
];
const PAGES = [
  { id: "entreprises", label: "Page Entreprises & lieux" },
  { id: "evenements", label: "Page Événements" },
];
const LANGS = [
  { id: "fr", label: "Français" },
  { id: "en", label: "English" },
];

const inputClass = "w-full rounded-xl border border-line/25 bg-paper px-3 py-2 text-sm outline-none focus:border-accent";
const smallButton = "rounded-full border border-line/25 px-3 py-1.5 text-xs hover:border-ink disabled:opacity-40";

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function Field({ label, children, wide }) {
  return (
    <label className={`block space-y-1.5 ${wide ? "md:col-span-2" : ""}`}>
      <span className="text-xs uppercase tracking-[0.18em] text-ink/50">{label}</span>
      {children}
    </label>
  );
}

function move(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export default function AdminJournalEditor({ onStatus, onError }) {
  const [journal, setJournal] = useState(null);
  const [selected, setSelected] = useState("");
  const [lang, setLang] = useState("fr");
  const [newSlugs, setNewSlugs] = useState([]);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadStep, setUploadStep] = useState("");

  useEffect(() => {
    getJournalAdminAction().then((result) => {
      if (!result.ok) return onError?.(result.message);
      setJournal(result.data);
      setSelected(result.data.articles[0]?.slug || "");
    });
  }, [onError]);

  if (!journal) return <p className="text-sm text-ink/55">Chargement du Journal…</p>;

  const article = journal.articles.find((item) => item.slug === selected) || null;
  const isNew = article ? newSlugs.includes(article.slug) : false;

  function change(next) {
    setJournal(next);
    setIsDirty(true);
  }

  // Modifie l'article affiché : updater reçoit l'article et retourne sa nouvelle version.
  function updateArticle(updater) {
    change({ ...journal, articles: journal.articles.map((item) => (item.slug === selected ? updater(item) : item)) });
  }

  // Champ en deux langues (ex. ["card", "title"]) : seule la langue affichée est modifiée.
  function setText(path, value) {
    updateArticle((item) => {
      const next = structuredClone(item);
      let node = next;
      for (const key of path) node = node[key] ??= {};
      node[lang] = value;
      return next;
    });
  }

  function getText(path) {
    return path.reduce((node, key) => node?.[key], article)?.[lang] || "";
  }

  function addArticle() {
    const title = window.prompt("Titre du nouvel article (en français) :");
    if (!title?.trim()) return;
    let slug = slugify(title) || "article";
    while (journal.articles.some((item) => item.slug === slug)) slug = `${slug}-2`;
    change({
      ...journal,
      articles: [{ slug, category: "evenement", title: { fr: title.trim(), en: "" }, photos: [] }, ...journal.articles],
    });
    setNewSlugs((current) => [...current, slug]);
    setSelected(slug);
  }

  function renameSlug(value) {
    const slug = slugify(value);
    if (!slug || journal.articles.some((item) => item.slug === slug && item.slug !== selected)) return;
    change({ ...journal, articles: journal.articles.map((item) => (item.slug === selected ? { ...item, slug } : item)) });
    setNewSlugs((current) => current.map((item) => (item === selected ? slug : item)));
    setSelected(slug);
  }

  function deleteArticle() {
    if (!window.confirm(`Supprimer l'article « ${article.title?.fr} » ? Il disparaîtra du site après l'enregistrement.`)) return;
    change({
      articles: journal.articles.filter((item) => item.slug !== selected),
      caseStudies: Object.fromEntries(
        Object.entries(journal.caseStudies).map(([page, slugs]) => [page, slugs.filter((slug) => slug !== selected)])
      ),
    });
    setSelected(journal.articles.find((item) => item.slug !== selected)?.slug || "");
  }

  function setCaseStudies(page, slugs) {
    change({ ...journal, caseStudies: { ...journal.caseStudies, [page]: slugs } });
  }

  // Liste par langue (« sections » ou « paragraphs ») de l'article affiché.
  function listOf(key) {
    return article[key]?.[lang] || [];
  }

  function setList(key, list) {
    updateArticle((item) => ({ ...item, [key]: { fr: [], en: [], ...item[key], [lang]: list } }));
  }

  function setPhotos(photos) {
    updateArticle((item) => ({ ...item, photos }));
  }

  async function uploadPhotos(event) {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    if (!files.length) return;
    onError?.("");
    const added = [];
    try {
      // Une photo à la fois, réduite dans le navigateur : chaque envoi reste sous la limite de 4,5 Mo de Vercel.
      for (const [index, file] of files.entries()) {
        setUploadStep(`Envoi ${index + 1}/${files.length}…`);
        const { file: small } = await compressImageFile(file, { maxEdge: 2400, quality: 0.86 });
        const data = new FormData();
        data.set("slug", selected);
        data.append("files", small);
        const result = await uploadJournalPhotosAction(data);
        if (!result.ok) throw new Error(result.message);
        added.push(...result.data);
      }
      onStatus?.(`${added.length} photo(s) ajoutée(s). Écrivez leur description, puis enregistrez.`);
    } catch (error) {
      onError?.(error.message || "L'envoi des photos a échoué.");
    } finally {
      if (added.length) setPhotos([...(article.photos || []), ...added]);
      setUploadStep("");
    }
  }

  async function save() {
    setIsSaving(true);
    onError?.("");
    onStatus?.("");
    const result = await saveJournalAction(journal);
    setIsSaving(false);
    if (!result.ok) return onError?.(result.message);
    setJournal(result.data);
    if (!result.data.articles.some((item) => item.slug === selected)) setSelected(result.data.articles[0]?.slug || "");
    setNewSlugs([]);
    setIsDirty(false);
    onStatus?.(result.message);
  }

  const eligible = journal.articles.filter((item) => item.cover?.src && item.card?.title?.fr);
  const sections = article ? listOf("sections") : [];
  const paragraphs = article ? listOf("paragraphs") : [];
  const photos = article?.photos || [];

  return (
    <div className="space-y-6">
      {/* Barre d'enregistrement */}
      <div className="sticky top-2 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line/20 bg-white/90 p-4 backdrop-blur">
        <div className="flex gap-2">
          {LANGS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                lang === item.id ? "bg-ink text-paper" : "border border-line/25 text-ink/70"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {isDirty ? <span className="text-xs text-ink/55">Modifications non enregistrées</span> : null}
          <button
            type="button"
            onClick={save}
            disabled={isSaving || Boolean(uploadStep)}
            className="rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-widest text-paper transition hover:bg-accent disabled:opacity-50"
          >
            {isSaving ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>

      {/* Cartes « Études de cas » */}
      <section className="space-y-4 rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6">
        <div>
          <h2 className="font-serif text-3xl">Études de cas</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">
            Les cartes affichées sur les pages Entreprises et Événements, dans cet ordre. Seuls les articles qui ont une
            photo de couverture et un titre de carte peuvent y figurer. La citation client de la page Entreprises est la
            première citation validée de cette liste.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {PAGES.map((page) => {
            const slugs = journal.caseStudies[page.id] || [];
            const addable = eligible.filter((item) => !slugs.includes(item.slug));
            return (
              <div key={page.id} className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
                <p className="font-semibold">{page.label}</p>
                {slugs.length === 0 ? <p className="text-sm text-ink/50">Aucune carte : la section est masquée.</p> : null}
                {slugs.map((slug, index) => (
                  <div key={slug} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span>
                      {index + 1}. {journal.articles.find((item) => item.slug === slug)?.card?.title?.fr || slug}
                    </span>
                    <span className="flex gap-1">
                      <button type="button" className={smallButton} disabled={index === 0} onClick={() => setCaseStudies(page.id, move(slugs, index, -1))}>
                        Monter
                      </button>
                      <button type="button" className={smallButton} disabled={index === slugs.length - 1} onClick={() => setCaseStudies(page.id, move(slugs, index, 1))}>
                        Descendre
                      </button>
                      <button type="button" className={smallButton} onClick={() => setCaseStudies(page.id, slugs.filter((item) => item !== slug))}>
                        Retirer
                      </button>
                    </span>
                  </div>
                ))}
                {addable.length ? (
                  <AdminSelect
                    inline
                    value=""
                    onChange={(slug) => slug && setCaseStudies(page.id, [...slugs, slug])}
                    options={[
                      { value: "", label: "Ajouter une carte…" },
                      ...addable.map((item) => ({ value: item.slug, label: item.card.title.fr })),
                    ]}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Articles */}
      <section className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="space-y-2">
          <button
            type="button"
            onClick={addArticle}
            className="w-full rounded-full border border-ink px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-ink hover:text-paper"
          >
            Nouvel article
          </button>
          {journal.articles.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setSelected(item.slug)}
              className={`block w-full rounded-xl border px-3 py-2.5 text-left text-sm ${
                item.slug === selected ? "border-ink bg-white" : "border-line/15 bg-white/50 hover:border-line/40"
              }`}
            >
              <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/45">
                {CATEGORIES.find((category) => category.value === item.category)?.label}
              </span>
              {item.title?.fr || item.slug}
            </button>
          ))}
        </div>

        {article ? (
          <div className="space-y-6 rounded-2xl border border-line/20 bg-white/65 p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line/10 pb-4">
              <div>
                <h2 className="font-serif text-3xl">{article.title?.fr || "Sans titre"}</h2>
                <a href={`/journal/${article.slug}`} target="_blank" rel="noopener" className="text-xs text-ink/55 underline underline-offset-4">
                  /journal/{article.slug}
                </a>
              </div>
              <button type="button" onClick={deleteArticle} className="rounded-full border border-red-200 px-3 py-1.5 text-xs text-red-700 hover:bg-red-50">
                Supprimer l&apos;article
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Catégorie">
                <AdminSelect
                  inline
                  value={article.category}
                  onChange={(category) => updateArticle((item) => ({ ...item, category }))}
                  options={CATEGORIES}
                />
              </Field>
              <Field label="Date (facultatif)">
                <input type="date" value={article.date || ""} onChange={(event) => updateArticle((item) => ({ ...item, date: event.target.value }))} className={inputClass} />
              </Field>
              {isNew ? (
                <Field label="Adresse de la page (avant le premier enregistrement seulement)" wide>
                  <input key={article.slug} defaultValue={article.slug} onBlur={(event) => renameSlug(event.target.value)} className={inputClass} />
                </Field>
              ) : null}
              <Field label={`Titre (${lang})`} wide>
                <input value={getText(["title"])} maxLength={200} onChange={(event) => setText(["title"], event.target.value)} className={inputClass} />
              </Field>
              <Field label={`Chapeau sous le titre (${lang})`} wide>
                <textarea rows={2} value={getText(["context"])} maxLength={400} onChange={(event) => setText(["context"], event.target.value)} className={inputClass} />
              </Field>
              <Field label={`Description pour Google (${lang})`} wide>
                <textarea rows={2} value={getText(["description"])} maxLength={320} onChange={(event) => setText(["description"], event.target.value)} className={inputClass} />
              </Field>
            </div>

            <fieldset className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
              <legend className="px-1 text-sm font-semibold">Carte « Étude de cas » ({lang})</legend>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Étiquette (ex. Marque · Grande scène)">
                  <input value={getText(["card", "label"])} maxLength={80} onChange={(event) => setText(["card", "label"], event.target.value)} className={inputClass} />
                </Field>
                <Field label="Titre de la carte">
                  <input value={getText(["card", "title"])} maxLength={120} onChange={(event) => setText(["card", "title"], event.target.value)} className={inputClass} />
                </Field>
                <Field label="Texte de la carte" wide>
                  <textarea rows={2} value={getText(["card", "text"])} maxLength={400} onChange={(event) => setText(["card", "text"], event.target.value)} className={inputClass} />
                </Field>
              </div>
            </fieldset>

            <fieldset className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
              <legend className="px-1 text-sm font-semibold">Texte de l&apos;article ({lang})</legend>
              {sections.map((section, index) => (
                <div key={index} className="space-y-2 rounded-lg border border-line/10 bg-white/60 p-3">
                  <input
                    placeholder="Intertitre (ex. Le contexte)"
                    value={section.heading}
                    maxLength={160}
                    onChange={(event) => setList("sections", sections.map((item, i) => (i === index ? { ...item, heading: event.target.value } : item)))}
                    className={inputClass}
                  />
                  <textarea
                    rows={4}
                    value={section.text}
                    maxLength={4000}
                    onChange={(event) => setList("sections", sections.map((item, i) => (i === index ? { ...item, text: event.target.value } : item)))}
                    className={inputClass}
                  />
                  <div className="flex gap-1">
                    <button type="button" className={smallButton} disabled={index === 0} onClick={() => setList("sections", move(sections, index, -1))}>Monter</button>
                    <button type="button" className={smallButton} disabled={index === sections.length - 1} onClick={() => setList("sections", move(sections, index, 1))}>Descendre</button>
                    <button type="button" className={smallButton} onClick={() => setList("sections", sections.filter((_, i) => i !== index))}>Retirer</button>
                  </div>
                </div>
              ))}
              {paragraphs.map((paragraph, index) => (
                <div key={`p-${index}`} className="space-y-2">
                  <textarea
                    rows={4}
                    value={paragraph}
                    maxLength={4000}
                    onChange={(event) => setList("paragraphs", paragraphs.map((item, i) => (i === index ? event.target.value : item)))}
                    className={inputClass}
                  />
                  <button type="button" className={smallButton} onClick={() => setList("paragraphs", paragraphs.filter((_, i) => i !== index))}>Retirer ce paragraphe</button>
                </div>
              ))}
              <button type="button" className={smallButton} onClick={() => setList("sections", [...sections, { heading: "", text: "" }])}>
                Ajouter une partie
              </button>
            </fieldset>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label={`Chiffres clés (${lang}, ex. 1 journée · 600 photos)`} wide>
                <input value={getText(["figures"])} maxLength={300} onChange={(event) => setText(["figures"], event.target.value)} className={inputClass} />
              </Field>
            </div>

            <fieldset className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
              <legend className="px-1 text-sm font-semibold">Citation du client</legend>
              <Field label={`Citation (${lang})`}>
                <textarea rows={2} value={getText(["quote", "text"])} maxLength={800} onChange={(event) => setText(["quote", "text"], event.target.value)} className={inputClass} />
              </Field>
              <Field label="Auteur (nom, fonction ou organisation)">
                <input
                  value={article.quote?.author || ""}
                  maxLength={160}
                  onChange={(event) => updateArticle((item) => ({ ...item, quote: { ...item.quote, author: event.target.value } }))}
                  className={inputClass}
                />
              </Field>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={article.quote?.validated === true}
                  onChange={(event) => updateArticle((item) => ({ ...item, quote: { ...item.quote, validated: event.target.checked } }))}
                />
                Validée par écrit par le client : la citation est publiée sur le site
              </label>
            </fieldset>

            <fieldset className="space-y-3 rounded-xl border border-line/15 bg-paper/50 p-4">
              <legend className="px-1 text-sm font-semibold">Photos ({photos.length})</legend>
              <p className="text-xs text-ink/55">
                La photo marquée « Couverture » sert pour la carte et le haut de la page. Décrivez chaque photo dans les deux
                langues (pour Google et les personnes malvoyantes).
              </p>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {photos.map((photo, index) => {
                  const isCover = article.cover?.src === photo.src;
                  return (
                    <div key={photo.src} className={`space-y-2 rounded-lg border p-2 ${isCover ? "border-ink" : "border-line/15"} bg-white/60`}>
                      <div className="aspect-[3/2] overflow-hidden rounded-md bg-ink/5">
                        <Thumb src={photo.src} label="" />
                      </div>
                      <textarea
                        rows={2}
                        placeholder={`Description (${lang})`}
                        value={photo.alt?.[lang] || ""}
                        maxLength={300}
                        onChange={(event) =>
                          setPhotos(photos.map((item, i) => (i === index ? { ...item, alt: { ...item.alt, [lang]: event.target.value } } : item)))
                        }
                        className={inputClass}
                      />
                      <div className="flex flex-wrap gap-1">
                        <button
                          type="button"
                          className={smallButton}
                          disabled={isCover}
                          onClick={() => updateArticle((item) => ({ ...item, cover: photo }))}
                        >
                          {isCover ? "Couverture" : "Choisir en couverture"}
                        </button>
                        <button type="button" className={smallButton} disabled={index === 0} onClick={() => setPhotos(move(photos, index, -1))}>←</button>
                        <button type="button" className={smallButton} disabled={index === photos.length - 1} onClick={() => setPhotos(move(photos, index, 1))}>→</button>
                        <button type="button" className={smallButton} onClick={() => setPhotos(photos.filter((_, i) => i !== index))}>Retirer</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <label className="inline-flex cursor-pointer items-center gap-3 text-sm">
                <span className="rounded-full border border-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                  {uploadStep || "Ajouter des photos"}
                </span>
                <input type="file" accept="image/*" multiple disabled={Boolean(uploadStep)} onChange={uploadPhotos} className="hidden" />
              </label>
            </fieldset>
          </div>
        ) : (
          <p className="text-sm text-ink/55">Aucun article. Cliquez sur « Nouvel article ».</p>
        )}
      </section>
    </div>
  );
}
