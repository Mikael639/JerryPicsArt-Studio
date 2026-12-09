"use client";

import { useState } from "react";
import AdminVitrine from "./AdminVitrine";
import AdminOffersEditor from "./AdminOffersEditor";
import AdminUniversEditor from "./AdminUniversEditor";
import AdminSiteTextEditor from "./AdminSiteTextEditor";
import AdminAboutEditor from "./AdminAboutEditor";
import AdminContentEditor from "./AdminContentEditor";
import AdminClientsEditor from "./AdminClientsEditor";
import AdminB2bDeck from "./AdminB2bDeck";

// « Pages du site » : Jerry choisit une page et retrouve au même endroit tout ce qui la concerne (photos, textes,
// tarifs), en blocs repliés, dans l'ordre où ils apparaissent sur le site. Les éditeurs sont ceux de toujours :
// cette vue les range par page, sans rien changer à leur fonctionnement.

export const SITE_PAGES = [
  { id: "accueil", label: "Accueil", href: "/" },
  { id: "signature", label: "Signature", href: "/signature" },
  { id: "evenements", label: "Événements", href: "/evenements" },
  { id: "mariage", label: "Mariage", href: "/mariage" },
  { id: "entreprises", label: "Entreprises & lieux", href: "/entreprises" },
  { id: "a-propos", label: "À propos", href: "/a-propos" },
];

function Block({ title, hint, children }) {
  return (
    <details className="group rounded-2xl border border-line/20 bg-white/70 open:bg-white">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4 md:p-5">
        <span>
          <span className="block font-serif text-xl leading-tight md:text-2xl">{title}</span>
          {hint ? <span className="mt-1 block text-xs leading-snug text-ink/55 md:text-sm">{hint}</span> : null}
        </span>
        <span aria-hidden="true" className="mt-1 text-sm text-ink/40 transition group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="border-t border-line/10 p-4 md:p-5">{children}</div>
    </details>
  );
}

function LinkButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-line/25 px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-paper"
    >
      {children}
    </button>
  );
}

export default function AdminSitePages({
  photos,
  content,
  setContent,
  homeCopy,
  setHomeCopy,
  onSaveHomeCopy,
  aboutCopy,
  onSaveAboutCopy,
  isSaving,
  onOpenHero,
  onOpenTab,
  onStatus,
  onError,
}) {
  const [page, setPage] = useState("accueil");
  const current = SITE_PAGES.find((item) => item.id === page);

  // Mêmes réglages que la Vitrine de la Photothèque, limités aux blocs demandés.
  const vitrine = (only, pageId) => (
    <AdminVitrine
      only={only}
      page={pageId}
      photos={photos}
      universList={content.universList}
      vitrine={content.vitrine}
      pageDefaults={content.pageDefaults}
      layout={content.layout}
      onLayoutSaved={(data) => setContent((value) => ({ ...value, layout: data.layout, universList: data.universList }))}
      onVitrineChange={(next) => setContent((value) => ({ ...value, vitrine: next }))}
      onOpenHero={onOpenHero}
      onStatus={onStatus}
      onError={onError}
    />
  );

  const univers = (mode) => (
    <AdminUniversEditor
      key={`${page}-${mode}`}
      mode={mode}
      page={page}
      initialUniversList={content.universList}
      onListChange={(universList) => setContent((value) => ({ ...value, universList }))}
      onStatus={onStatus}
      onError={onError}
    />
  );

  const offers = (
    <AdminOffersEditor key={page} fixedPage={page} onStatus={onStatus} onError={onError} />
  );

  const stats = (
    <AdminContentEditor kind="stats" initialItems={content.stats} onStatus={onStatus} onError={onError} />
  );

  const clients = (
    <AdminClientsEditor initialItems={content.clients || []} onStatus={onStatus} onError={onError} />
  );

  return (
    <div className="space-y-5">
      {/* Choix de la page : ruban glissant sur téléphone. */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto rounded-2xl border border-line/15 bg-white/75 p-2">
        {SITE_PAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPage(item.id)}
            aria-current={page === item.id ? "page" : undefined}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
              page === item.id
                ? "border-ink bg-ink text-paper"
                : "border-line/20 bg-paper/60 text-ink/70 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-3xl md:text-4xl">{current.label}</h2>
        <a
          href={current.href}
          target="_blank"
          rel="noreferrer"
          className="text-sm underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          Voir la page sur le site ↗
        </a>
      </div>

      {page === "accueil" ? (
        <div className="space-y-3">
          <Block title="Diaporama" hint="Les photos qui défilent en grand tout en haut (jusqu'à 10).">
            {vitrine(["hero"])}
          </Block>
          <Block title="Titres et textes de l'accueil" hint="Le grand titre, le texte des cartes et les titres de chaque section.">
            <AdminSiteTextEditor homeCopy={homeCopy} setHomeCopy={setHomeCopy} onSave={onSaveHomeCopy} isSaving={isSaving} />
          </Block>
          <Block title="Photos des cartes « Ce que je photographie »" hint="La photo de chaque carte qui mène vers une page.">
            {vitrine(["doors"])}
          </Block>
          <Block title="Couvertures des univers" hint="La photo de chaque univers dans « Le travail, univers par univers ».">
            {vitrine(["covers"])}
          </Block>
          <Block title="Ordre et affichage" hint="L'ordre des cartes, celles qui s'affichent, et l'ordre des univers.">
            {vitrine(["layout"])}
          </Block>
          <Block title="Logos « Ils nous font confiance »" hint="Les mêmes logos sur l'accueil, Événements et Entreprises & lieux.">
            {clients}
          </Block>
          <Block title="Mon parcours en chiffres" hint="La page À propos présente la liste complète.">
            {stats}
          </Block>
          <Block title="Témoignages « Ils racontent »" hint="Les témoignages se gèrent dans leur propre onglet.">
            <LinkButton onClick={() => onOpenTab("reviews")}>Ouvrir Témoignages & avis</LinkButton>
          </Block>
        </div>
      ) : null}

      {page === "signature" || page === "evenements" || page === "entreprises" ? (
        <div className="space-y-3">
          <Block title="Photos de la page" hint="La grande photo en haut, celle du menu (et « À la une » pour Signature).">
            {vitrine(["pages"], page)}
          </Block>
          <Block title="Textes, tarifs et questions" hint="L'en-tête de la page, les formules, les étapes et les questions fréquentes.">
            {offers}
          </Block>
          <Block title="Univers : les photos" hint="Ordre, masquer, remplacer, couverture, « Déplacer vers… ».">
            {univers("photos")}
          </Block>
          <Block title="Univers : les textes" hint="Titre, ligne « Avec » et phrase de contexte de chaque univers.">
            {univers("texts")}
          </Block>
          {page !== "signature" ? (
            <Block title="Logos « Ils nous ont fait confiance »" hint="Les mêmes logos sur l'accueil, Événements et Entreprises & lieux.">
              {clients}
            </Block>
          ) : null}
          {page === "entreprises" ? (
            <Block title="Dossier B2B (PDF)" hint="Le PDF envoyé par e-mail aux entreprises qui remplissent le formulaire.">
              <AdminB2bDeck onStatus={onStatus} onError={onError} />
            </Block>
          ) : null}
        </div>
      ) : null}

      {page === "mariage" ? (
        <div className="space-y-3">
          <Block title="Photos de la page" hint="La grande photo en haut et celle du menu.">
            {vitrine(["pages"], "mariage")}
          </Block>
          <Block title="Textes, tarifs et questions" hint="L'en-tête de la page, les formules, les étapes et les questions fréquentes.">
            {offers}
          </Block>
          <Block title="Journée de mariage" hint="Les photos et les textes de chaque moment, de 9 h à 22 h.">
            {vitrine(["wedding"])}
          </Block>
          <Block title="Vos traditions (en préparation)" hint="La dot et les cérémonies coutumières. Pas encore visible sur le site.">
            {vitrine(["traditions"])}
          </Block>
          <Block title="Témoignages « Ils racontent »" hint="Le texte et la photo de chaque couple se gèrent dans leur propre onglet.">
            <LinkButton onClick={() => onOpenTab("reviews")}>Ouvrir Témoignages & avis</LinkButton>
          </Block>
        </div>
      ) : null}

      {page === "a-propos" ? (
        <div className="space-y-3">
          <Block title="Photos, biographie, histoire et valeurs" hint="Les deux photos de Jerry et tous les textes de la page À propos.">
            <AdminAboutEditor aboutCopy={aboutCopy} onSave={onSaveAboutCopy} isSaving={isSaving} onStatus={onStatus} onError={onError} />
          </Block>
          <Block title="Chiffres" hint="Jusqu’à trois repères figurent aussi sur l’accueil.">
            {stats}
          </Block>
        </div>
      ) : null}
    </div>
  );
}
