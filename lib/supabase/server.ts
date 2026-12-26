import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getSupabaseRuntimeConfig } from "./config";

/**
 * Client Supabase côté serveur (Server Components, Server Actions, routes).
 *
 * - La session vit dans des cookies httpOnly gérés par @supabase/ssr.
 * - Retourne null si Supabase n'est pas configuré sur l'environnement
 *   courant : les pages gèrent cet état de façon explicite et honnête.
 */
export async function createSupabaseServerClient(): Promise<
  SupabaseClient | null
> {
  const config = getSupabaseRuntimeConfig();
  if (!config) return null;

  const cookieStore = await cookies();

  return createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Appelé depuis un Server Component : impossible d'écrire des
          // cookies ici. Le proxy (proxy.ts) rafraîchit la session avant rendu.
        }
      },
    },
  });
}
