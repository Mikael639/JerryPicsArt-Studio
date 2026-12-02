"use client";

import { useEffect, useState } from "react";
import { createB2bDeckUploadAction, getB2bDeckAction, publishB2bDeckAction } from "../../app/admin/photos/actions";

// Textes & réglages > Dossier B2B : le PDF envoyé par e-mail aux entreprises qui le demandent (page Entreprises).
// Remplacer le fichier ici le met en ligne aussitôt ; l'adresse envoyée dans les e-mails ne change pas.
const SITE_PATH = "/dossier-b2b-jerrypicsart.pdf";

function formatSize(bytes) {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024)).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} Mo`;
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function AdminB2bDeck({ onStatus, onError }) {
  const [deck, setDeck] = useState(null);
  const [file, setFile] = useState(null);
  const [step, setStep] = useState("");

  useEffect(() => {
    getB2bDeckAction().then((result) => {
      if (result.ok) setDeck(result.data);
    });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!file) return;
    if (file.type !== "application/pdf") {
      onError?.("Choisissez un fichier PDF.");
      return;
    }
    onError?.("");
    onStatus?.("");
    try {
      setStep("Préparation…");
      const ticket = await createB2bDeckUploadAction();
      if (!ticket.ok) throw new Error(ticket.message);

      setStep("Envoi du PDF…");
      const upload = await fetch(ticket.data.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/pdf", "x-upsert": "true" },
        body: file,
      });
      if (!upload.ok) throw new Error("L'envoi du fichier a échoué. Vérifiez votre connexion et réessayez.");

      setStep("Mise en ligne…");
      const data = new FormData();
      data.set("path", ticket.data.path);
      const result = await publishB2bDeckAction(data);
      if (!result.ok) throw new Error(result.message);

      setDeck(result.data);
      setFile(null);
      event.target.reset();
      onStatus?.(result.message);
    } catch (error) {
      onError?.(error.message || "Le remplacement du dossier a échoué.");
    } finally {
      setStep("");
    }
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-serif text-2xl">Dossier B2B</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-ink/65">
          Le PDF envoyé par e-mail aux entreprises qui remplissent le formulaire de la page Entreprises &amp; lieux. Le
          nouveau fichier est en ligne dès l&apos;envoi, et le lien des e-mails déjà envoyés mène aussi au nouveau dossier.
        </p>
      </div>

      <div className="rounded-xl border border-line/15 bg-white/60 p-5 text-sm">
        <p className="font-semibold text-ink">Dossier en ligne</p>
        {deck ? (
          <p className="mt-1 text-ink/65">
            {deck.original
              ? "Dossier d'origine."
              : `Envoyé le ${formatDate(deck.updatedAt)}${deck.size ? `, ${formatSize(deck.size)}` : ""}.`}{" "}
            <a href={SITE_PATH} target="_blank" rel="noopener" className="underline underline-offset-4">
              Ouvrir le PDF
            </a>
          </p>
        ) : (
          <p className="mt-1 text-ink/45">Chargement…</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-ink">Remplacer par un nouveau PDF (30 Mo au plus)</span>
          <input
            type="file"
            accept="application/pdf"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
            className="block w-full text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={!file || Boolean(step)}
          className="rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper disabled:opacity-40"
        >
          {step || "Mettre en ligne"}
        </button>
      </form>
    </section>
  );
}
