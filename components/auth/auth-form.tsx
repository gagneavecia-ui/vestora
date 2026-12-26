"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import {
  IS_SUPABASE_CONFIGURED,
} from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

/**
 * Formulaire d'authentification réel (Supabase Auth, e-mail + mot de passe).
 *
 * - Validation des entrées avec zod, côté client ET redondance serveur
 *   assurée par Supabase Auth.
 * - Aucune donnée sensible n'est stockée dans l'interface : la session
 *   est gérée par cookies httpOnly via @supabase/ssr.
 * - Messages d'erreur volontairement génériques : pas de détails
 *   techniques sensibles exposés à l'utilisateur.
 */

const credentialsSchema = z.object({
  email: z.email("Adresse e-mail invalide.").max(255),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
    .max(72, "Le mot de passe ne peut pas dépasser 72 caractères."),
});

type Mode = "connexion" | "inscription";

function friendlyAuthError(code: string | undefined): string {
  switch (code) {
    case "email_not_confirmed":
      return "Votre adresse e-mail n'est pas encore confirmée. Consultez votre boîte de réception et cliquez sur le lien de confirmation.";
    case "invalid_credentials":
      return "E-mail ou mot de passe incorrect.";
    case "user_already_exists":
      return "Un compte existe déjà avec cette adresse. Connectez-vous ou réinitialisez votre mot de passe.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Trop de tentatives. Réessayez dans quelques minutes.";
    case "weak_password":
      return "Le mot de passe est trop faible : au moins 8 caractères requis.";
    default:
      return "Opération impossible pour le moment. Vérifiez vos informations et réessayez.";
  }
}

export function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") ?? "/";

  const [mode, setMode] = useState<Mode>("connexion");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  if (!IS_SUPABASE_CONFIGURED) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 text-center">
        <p className="font-display text-lg font-semibold text-text">
          Authentification indisponible
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Supabase n&apos;est pas configuré sur cet environnement. Renseignez
          les variables d&apos;environnement (voir{" "}
          <span className="text-gold-soft">docs/deploiement.md</span>) pour
          activer la connexion réelle.
        </p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setInfo(null);

    const parsed = credentialsSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Données invalides.");
      return;
    }

    setPending(true);
    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "connexion") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (signInError) {
          setError(friendlyAuthError(signInError.code));
          return;
        }
        router.replace(nextPath.startsWith("/") ? nextPath : "/");
        router.refresh();
        return;
      }

      // Inscription
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          emailRedirectTo:
            typeof window !== "undefined" ? `${window.location.origin}/` : undefined,
        },
      });
      if (signUpError) {
        setError(friendlyAuthError(signUpError.code));
        return;
      }
      if (data.session) {
        // Confirmation e-mail désactivée sur le projet : session immédiate.
        router.replace(nextPath.startsWith("/") ? nextPath : "/");
        router.refresh();
        return;
      }
      setInfo(
        "Compte créé. Confirmez votre adresse e-mail via le message reçu pour activer la connexion.",
      );
      setMode("connexion");
    } catch {
      setError(
        "Erreur inattendue. Vérifiez votre connexion et réessayez.",
      );
    } finally {
      setPending(false);
    }
  }

  const inputClasses =
    "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-gold focus:outline-none disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-line bg-surface p-1.5">
        {(["connexion", "inscription"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError(null);
              setInfo(null);
            }}
            className={cn(
              "rounded-lg px-3 py-2.5 text-sm font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-gold",
              mode === m
                ? "bg-gold/15 text-gold"
                : "text-muted hover:text-text",
            )}
            aria-pressed={mode === m}
          >
            {m === "connexion" ? "Se connecter" : "Créer un compte"}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-xs font-medium tracking-wide text-muted uppercase"
        >
          Adresse e-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.com"
          className={inputClasses}
          disabled={pending}
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-xs font-medium tracking-wide text-muted uppercase"
        >
          Mot de passe
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={
              mode === "connexion" ? "current-password" : "new-password"
            }
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="8 caractères minimum"
            className={cn(inputClasses, "pr-12")}
            disabled={pending}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
            aria-label={
              showPassword
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
          >
            {showPassword ? (
              <EyeOffIcon className="h-5 w-5" />
            ) : (
              <EyeIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {error ? (
          <p className="rounded-xl border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        ) : null}
        {info ? (
          <p className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-gold-soft">
            {info}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-gold px-4 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending
          ? "Traitement…"
          : mode === "connexion"
            ? "Se connecter"
            : "Créer mon compte"}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-muted">
        Sessions sécurisées par cookies httpOnly. VESTORA ne partage jamais vos
        données et ne présente aucune promesse de rendement.
      </p>
    </form>
  );
}
