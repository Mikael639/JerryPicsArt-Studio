import { NextResponse } from "next/server";
import { getB2bDeck } from "../../lib/b2bDeckStore";

// Adresse stable du dossier B2B (envoyée dans les e-mails) : renvoie vers le PDF en cours sur Cloudflare R2,
// remplaçable depuis l'administration (Textes & réglages > Dossier B2B). Redirection temporaire (307) : un
// navigateur ne garde pas l'ancienne destination quand le dossier change.
export const dynamic = "force-dynamic";

export async function GET() {
  const deck = await getB2bDeck();
  return NextResponse.redirect(deck.url, 307);
}
