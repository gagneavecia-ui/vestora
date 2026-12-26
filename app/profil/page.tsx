import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/profile/sign-out-button";
import { ShieldIcon } from "@/components/ui/icons";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Profil",
};

/**
 * Profil — route protégée (middleware + vérification serveur).
 * Affiche l'état réel de la session Supabase Auth et la déconnexion.
 */
export default async function ProfilPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/connexion");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) redirect("/connexion?next=/profil");

  const email = user.email;
  const initial = email.charAt(0).toUpperCase();
  const memberSince = new Date(user.created_at).toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="animate-rise space-y-6">
      <section>
        <h1 className="font-display text-2xl font-semibold text-text">
          Profil
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Votre compte et la sécurité de votre session.
        </p>
      </section>

      <section className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-xl font-semibold text-gold">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-text">{email}</p>
          <p className="mt-1 text-xs text-muted">
            Membre depuis {memberSince}
          </p>
        </div>
      </section>

      <section className="space-y-2.5" aria-label="Sécurité du compte">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5">
          <ShieldIcon className="h-4.5 w-4.5 shrink-0 text-gold" />
          <div>
            <p className="text-sm font-medium text-text">Session sécurisée</p>
            <p className="mt-0.5 text-xs text-muted">
              Cookies httpOnly gérés par Supabase Auth.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface px-4 py-3.5">
          <p className="text-sm font-medium text-text">Données (V1)</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Aucune donnée financière réelle n&apos;est associée à votre compte
            dans cette version.
          </p>
        </div>
      </section>

      <SignOutButton />

      <p className="text-center text-[11px] text-muted">
        VESTORA v1.0.0 — Application web progressive
      </p>
    </div>
  );
}
