"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { requestB2bDeck } from "../../app/entreprises/actions";
import { trackEvent } from "../../lib/analytics";
import { B2B_DECK_PATH } from "../../lib/b2bDeck";
import { useLanguage } from "../LanguageProvider";

const inputClass =
  "w-full rounded-xl border border-line/20 bg-paper/80 px-4 py-3 text-ink outline-none transition focus:border-accent";

// Coupure réseau ou page ouverte pendant une mise à jour : un message plutôt qu'une page en erreur.
async function sendSafely(previousState, formData) {
  try {
    return await requestB2bDeck(previousState, formData);
  } catch (error) {
    console.error("B2B deck request failed", error);
    return { status: "error", message: formData.get("networkError"), errors: {} };
  }
}

// Demande du dossier B2B : prénom, entreprise, e-mail. Le dossier part par e-mail, Jerry reçoit les coordonnées.
export default function B2bDeckForm({ copy }) {
  const { lang } = useLanguage();
  const [state, formAction, pending] = useActionState(sendSafely, { status: "idle", message: "", errors: {} });
  const errors = state.errors || {};
  const formRef = useRef(null);

  // Un seul événement de mesure par envoi réussi, sans donnée personnelle.
  const reportedRef = useRef(null);
  useEffect(() => {
    if (state.status !== "success" || reportedRef.current === state) return;
    reportedRef.current = state;
    trackEvent("demande_dossier_b2b");
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", form_type: "dossier_b2b" });
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="space-y-4 rounded-xl border border-line/20 px-5 py-4 text-base leading-relaxed text-ink/80">
        <p>{state.message}</p>
        {/* Le visiteur n'attend pas l'e-mail : il peut ouvrir le dossier tout de suite (la demande est déjà enregistrée). */}
        <a
          href={B2B_DECK_PATH}
          target="_blank"
          rel="noopener"
          onClick={() => trackEvent("telechargement_dossier_b2b")}
          className="inline-flex items-center rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper transition hover:bg-ink/85"
        >
          {copy.downloadNow}
        </a>
      </div>
    );
  }

  // Envoi déclenché par nos soins : React 19 viderait sinon le formulaire même quand il est refusé.
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  const fields = [
    { name: "firstName", label: copy.firstName, autoComplete: "given-name", maxLength: 60 },
    { name: "company", label: copy.company, autoComplete: "organization", maxLength: 120 },
    { name: "email", label: copy.email, autoComplete: "email", maxLength: 160, type: "email" },
  ];

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} noValidate className="space-y-4">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="networkError" value={copy.networkError} />
      {/* Champ piège pour les robots : invisible et ignoré par les lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Site web
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {fields.map((field) => (
          <label key={field.name} className="space-y-2 text-left">
            <span className="text-[11px] uppercase tracking-[0.2em] text-ink/60">{field.label}</span>
            <input
              name={field.name}
              type={field.type || "text"}
              autoComplete={field.autoComplete}
              maxLength={field.maxLength}
              required
              aria-invalid={Boolean(errors[field.name])}
              className={inputClass}
            />
            {errors[field.name] ? <span className="block text-xs text-red-300">{errors[field.name]}</span> : null}
          </label>
        ))}
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-left text-xs leading-relaxed text-ink/55">
          {copy.privacy}{" "}
          <Link href="/confidentialite" className="underline underline-offset-4 hover:text-ink">
            {copy.privacyLink}
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-full border border-ink px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-60"
        >
          {pending ? copy.sending : copy.submit}
        </button>
      </div>

      {state.status === "error" && state.message ? (
        <p role="alert" className="text-left text-sm text-red-300">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
