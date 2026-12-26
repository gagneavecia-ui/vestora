"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOutIcon } from "@/components/ui/icons";
import { IS_SUPABASE_CONFIGURED } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

/** Déconnexion réelle via Supabase Auth, avec nettoyage de session. */
export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSignOut() {
    if (!IS_SUPABASE_CONFIGURED) return;
    setPending(true);
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.replace("/connexion");
      router.refresh();
    } catch {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending || !IS_SUPABASE_CONFIGURED}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-red-900/60 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
    >
      <LogOutIcon className="h-4.5 w-4.5" />
      {pending ? "Déconnexion…" : "Se déconnecter"}
    </button>
  );
}
