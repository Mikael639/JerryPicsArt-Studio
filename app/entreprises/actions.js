"use server";

import { headers } from "next/headers";
import { sendB2bDeck, validateB2bRequest } from "../../lib/b2bLead";
import { createContactMessage } from "../../lib/contactStore";
import { consumeRateLimit } from "../../lib/rateLimit";
import { siteConfig } from "../../lib/siteConfig";

const MESSAGES = {
  fr: {
    invalidFields: "Veuillez corriger les champs signalés.",
    rateLimit: "Trop de tentatives. Veuillez réessayer dans quelques minutes.",
    sendError: `L'envoi est momentanément indisponible. Réessayez dans quelques minutes ou écrivez-moi à ${siteConfig.email}.`,
    success: "Merci ! Le dossier est prêt ci-dessous, et une copie arrive par e-mail d'ici quelques minutes (pensez à vérifier les indésirables).",
  },
  en: {
    invalidFields: "Please check the highlighted fields.",
    rateLimit: "Too many attempts. Please try again in a few minutes.",
    sendError: `Sending is temporarily unavailable. Please try again in a few minutes or email me at ${siteConfig.email}.`,
    success: "Thank you! The deck is ready below, and a copy will reach your inbox within a few minutes (please check your spam folder too).",
  },
};

const field = (formData, key) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
};

async function getClientIp() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return requestHeaders.get("x-real-ip")?.trim() || "unknown";
}

export async function requestB2bDeck(_previousState, formData) {
  const lang = field(formData, "lang") === "en" ? "en" : "fr";
  const msg = MESSAGES[lang];

  // Champ piège invisible : rempli seulement par les robots. On répond « envoyé » sans rien envoyer.
  if (field(formData, "website")) return { status: "success", message: msg.success, errors: {} };

  const validation = validateB2bRequest({
    lang,
    firstName: field(formData, "firstName"),
    company: field(formData, "company"),
    email: field(formData, "email"),
  });
  if (!validation.isValid) return { status: "error", message: msg.invalidFields, errors: validation.errors };

  const limiter = consumeRateLimit(`b2b:${await getClientIp()}`, { limit: 3, windowMs: 10 * 60 * 1000 });
  if (!limiter.allowed) return { status: "error", message: msg.rateLimit, errors: {} };

  // Trace de la demande dans l'administration (Messages), avant l'envoi : si l'e-mail échoue, Jerry voit quand même
  // qui a demandé le dossier. Une base indisponible ne bloque pas l'envoi (createContactMessage gère l'erreur).
  const { firstName, company, email, lang: requestLang } = validation.sanitized;
  await createContactMessage({
    name: firstName,
    email,
    company,
    serviceType: "Dossier B2B",
    preferredContact: "Email",
    project: `Demande du dossier B2B depuis la page Entreprises & lieux (PDF envoyé automatiquement par e-mail${
      requestLang === "en" ? ", visiteur anglophone" : ""
    }).`,
  });

  try {
    await sendB2bDeck(validation.sanitized);
    return { status: "success", message: msg.success, errors: {} };
  } catch (error) {
    console.error("B2B deck delivery failed", error);
    return { status: "error", message: msg.sendError, errors: {} };
  }
}
