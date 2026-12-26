import { cn } from "@/lib/utils";
import { DemoBadge } from "./demo-badge";

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  /** Affiche le badge « Démo » à côté du libellé. */
  demo?: boolean;
  className?: string;
}

/** Carte statistique compacte (solde, commissions, etc.). */
export function StatCard({
  label,
  value,
  hint,
  demo = false,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface p-4",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <p className="text-[11px] font-medium tracking-widest text-muted uppercase">
          {label}
        </p>
        {demo ? <DemoBadge /> : null}
      </div>
      <p className="mt-2 font-display text-2xl font-semibold text-text">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
