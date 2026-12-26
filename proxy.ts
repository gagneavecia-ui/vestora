import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Protection des routes côté serveur (V1).
 *
 * - /portefeuille et /profil exigent une session authentifiée.
 * - /connexion redirige vers l'accueil si l'utilisateur est déjà connecté.
 * - La session est rafraîchie à chaque requête via les cookies httpOnly
 *   gérés par @supabase/ssr (aucun token exposé au JavaScript applicatif).
 */

const PROTECTED_PREFIXES = ["/portefeuille", "/profil"] as const;

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  // Supabase non configuré sur cet environnement : on laisse passer,
  // les pages concernées affichent elles-mêmes un état dégradé honnête.
  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // getUser() revalide le token JWT auprès de Supabase Auth (pas de
  // confiance aveugle dans le cookie).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (isProtected && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/connexion";
    redirectUrl.search = "";
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (pathname === "/connexion" && user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: [
    // Tout sauf les ressources statiques et le service worker.
    "/((?!_next|favicon.ico|sw.js|manifest.webmanifest|icons/|robots.txt).*)",
  ],
};
