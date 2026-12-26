import Link from "next/link";
import { VestoraLogo } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <div className="animate-rise flex min-h-[60vh] flex-col items-center justify-center space-y-5 text-center">
      <VestoraLogo className="h-10 w-10 text-gold" />
      <h1 className="font-display text-2xl font-semibold text-text">
        Page introuvable
      </h1>
      <p className="max-w-xs text-sm leading-relaxed text-muted">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="rounded-xl border border-gold/40 bg-gold/10 px-5 py-2.5 text-sm font-medium text-gold transition-colors hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
