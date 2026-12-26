import Link from "next/link";
import { BellIcon, VestoraLogo } from "@/components/ui/icons";

/**
 * Barre supérieure : marque VESTORA + accès aux notifications.
 * Fixe, avec flou d'arrière-plan (Premium Fintech).
 */
export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-label="VESTORA — Accueil"
        >
          <VestoraLogo className="h-6 w-6 text-gold" />
          <span className="font-display text-lg font-semibold tracking-[0.18em] text-text">
            VESTORA
          </span>
        </Link>
        <Link
          href="/notifications"
          aria-label="Notifications"
          className="rounded-full border border-line bg-surface p-2.5 text-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <BellIcon className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
