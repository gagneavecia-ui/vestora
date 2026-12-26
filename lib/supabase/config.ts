/**
 * Configuration d'exécution Supabase.
 *
 * Les variables NEXT_PUBLIC_* sont expressément destinées au navigateur.
 * Elles ne contiennent que l'URL du projet et la clé publishable
 * (équivalent public de la clé anon). AUCUNE clé secrète ne doit jamais
 * figurer ici — voir docs/securite.md.
 */

export interface SupabaseRuntimeConfig {
  readonly url: string;
  readonly publishableKey: string;
}

export function getSupabaseRuntimeConfig(): SupabaseRuntimeConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { url, publishableKey: key };
}

/**
 * Indicateur de configuration, utilisable côté serveur comme côté client
 * (les variables NEXT_PUBLIC_* sont inlinées à la compilation).
 */
export const IS_SUPABASE_CONFIGURED: boolean = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
