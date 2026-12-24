import { NextResponse } from "next/server";
import { isCrawler, maintenanceResponse, readMaintenanceFlag } from "./lib/maintenance";

// Transmet le chemin de la page au layout (en-tête x-pathname).
// Sans cela, le layout ne sait pas qu'on est dans /admin : l'en-tête public s'afficherait dans l'administration
// et le mode maintenance bloquerait aussi l'accès à l'administration.
//
// Pendant la maintenance, les robots (Google, etc.) reçoivent une réponse « coupure temporaire » (503), qu'un layout ne
// peut pas envoyer. Le réglage n'est lu ici que pour eux : les visiteurs, eux, voient la page d'attente du layout.
export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const isPublicPage = !/^\/(admin|api|media)(\/|$)/.test(pathname);
  if (isPublicPage && isCrawler(request.headers.get("user-agent")) && (await readMaintenanceFlag())) {
    return maintenanceResponse();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:png|jpg|jpeg|svg|webp|pdf|ico|txt|xml)$).*)"],
};
