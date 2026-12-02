import { getEmailConfig, sendResendEmail } from "./contactEmail";
import { buildReference, formatDate, getB2bDeckCopy, renderB2bDeckEmail, renderOwnerEmail } from "./emailTemplates";
import { toAbsoluteUrl } from "./siteConfig";

// Demande du dossier B2B (page Entreprises & lieux) : prénom, entreprise, e-mail.
// Le visiteur reçoit le lien du PDF par e-mail, Jerry reçoit ses coordonnées.

import { B2B_DECK_PATH } from "./b2bDeck";

export { B2B_DECK_PATH };

const MESSAGES = {
  fr: {
    firstName: "Veuillez indiquer votre prénom.",
    company: "Veuillez indiquer votre entreprise.",
    email: "Adresse e-mail invalide.",
  },
  en: {
    firstName: "Please enter your first name.",
    company: "Please enter your company.",
    email: "Please enter a valid email address.",
  },
};

const clean = (value) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

export function validateB2bRequest(input) {
  const lang = input?.lang === "en" ? "en" : "fr";
  const msg = MESSAGES[lang];
  const firstName = clean(input?.firstName);
  const company = clean(input?.company);
  const email = clean(input?.email).toLowerCase();
  const errors = {};

  if (firstName.length < 2 || firstName.length > 60) errors.firstName = msg.firstName;
  if (company.length < 2 || company.length > 120) errors.company = msg.company;
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = msg.email;

  return { isValid: Object.keys(errors).length === 0, errors, sanitized: { lang, firstName, company, email } };
}

// Envoie d'abord le dossier au visiteur (c'est ce qu'il attend). La notification à Jerry suit : si elle échoue,
// le visiteur a quand même son dossier, et l'échec est noté dans les journaux du serveur.
export async function sendB2bDeck({ lang, firstName, company, email }) {
  const config = getEmailConfig();
  if (!config.apiKey) throw new Error("RESEND_API_KEY is missing.");

  const createdAt = new Date().toISOString();
  const pdfUrl = toAbsoluteUrl(B2B_DECK_PATH);
  const callUrl = toAbsoluteUrl("/contact?type=entreprise");
  const copy = getB2bDeckCopy(lang);

  await sendResendEmail({
    apiKey: config.apiKey,
    from: config.from,
    to: email,
    // L'adresse d'envoi n'a pas de boîte : si le visiteur répond, sa réponse va chez Jerry.
    replyTo: config.to,
    subject: copy.subject,
    text: [
      `${copy.hello} ${firstName},`,
      "",
      copy.intro,
      "",
      `${copy.button} : ${pdfUrl}`,
      "",
      `${copy.callText} ${copy.callLink} : ${callUrl}`,
      copy.replyHint,
      "",
      "Jerry Matat, JerryPicsArt",
    ].join("\n"),
    html: renderB2bDeckEmail({ firstName, pdfUrl, callUrl, sentOn: formatDate(createdAt, lang), lang }),
  });

  try {
    const reference = buildReference({ createdAt, id: email });
    const rows = [
      ["Entreprise", company],
      ["Demande", "Dossier B2B envoyé par e-mail"],
      ["Page", "Entreprises & lieux"],
      ...(lang === "en" ? [["Langue", "Anglais (répondre en anglais)"]] : []),
    ];
    await sendResendEmail({
      apiKey: config.apiKey,
      from: config.from,
      to: config.to,
      replyTo: email,
      subject: `[Dossier B2B] ${company} - ${firstName}`,
      text: [
        "Nouvelle demande du dossier B2B",
        "",
        `Prénom : ${firstName}`,
        `Entreprise : ${company}`,
        `E-mail : ${email}`,
        ...(lang === "en" ? ["Langue : anglais"] : []),
        "",
        "Le dossier lui a été envoyé automatiquement. Une relance sous quelques jours est une bonne occasion de proposer l'appel de 15 minutes.",
      ].join("\n"),
      html: renderOwnerEmail({
        name: `${firstName} (${company})`,
        email,
        phone: "",
        reference,
        sentOn: formatDate(createdAt, "fr"),
        qualification: "DOSSIER B2B",
        rows,
        project:
          "Le dossier B2B lui a été envoyé automatiquement. Une relance sous quelques jours est une bonne occasion de proposer l'appel de 15 minutes.",
      }),
    });
  } catch (error) {
    console.error("B2B deck owner notification failed", error);
  }
}
