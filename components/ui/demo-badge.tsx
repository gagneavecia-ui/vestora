import { cn } from "@/lib/utils";

/**
 * Badge « Démo » — marquage visuel obligatoire pour toute donnée
 * de démonstration affichée dans l'interface.
 */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-gold-soft uppercase",
        className,
      )}
    >
      Démo
    </span>
  );
}
