import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseRuntimeConfig } from "./config";

/**
 * Client Supabase navigateur (composants interactifs uniquement).
 *
 * Utilise exclusivement la clé publishable — RLS obligatoire côté base.
 * Les appelants doivent vérifier IS_SUPABASE_CONFIGURED avant usage.
 */
export function createSupabaseBrowserClient(): SupabaseClient {
  const config = getSupabaseRuntimeConfig();
  if (!config) {
    throw new Error(
      "Supabase n'est pas configuré : NEXT_PUBLIC_SUPABASE_URL et " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY sont requis.",
    );
  }
  return createBrowserClient(config.url, config.publishableKey);
}
