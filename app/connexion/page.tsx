import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { VestoraLogo } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Connexion",
};

/**
 * Connexion / inscription — authentification réelle via Supabase Auth.
 * Le formulaire lit le paramètre « next » : il est donc enveloppé dans
 * un Suspense (exigence de useSearchParams en rendu statique).
 */
export default function ConnexionPage() {
  return (
    <div className="animate-rise mx-auto w-full max-w-sm space-y-8 pt-6">
      <section className="text-center">
        <VestoraLogo className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 font-display text-2xl font-semibold tracking-[0.14em] text-text">
          VESTORA
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Connectez-vous pour accéder à votre portefeuille et à votre profil.
        </p>
      </section>

      <Suspense fallback={null}>
        <AuthForm />
      </Suspense>
    </div>
  );
}
