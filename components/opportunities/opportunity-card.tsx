import { DemoBadge } from "@/components/ui/demo-badge";
import { CATEGORY_LABELS } from "@/services/demo";
import type { Opportunity } from "@/types/domain";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

/**
 * Carte d'opportunité (démonstration V1).
 * Le bouton d'engagement est volontairement désactivé : les candidatures
 * réelles seront activées en Phase 2, après validation du modèle
 * économique et mise en place du suivi serveur des activités.
 */
export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-gold-soft uppercase">
          {CATEGORY_LABELS[opportunity.category]}
        </span>
        <DemoBadge />
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-text">
        {opportunity.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {opportunity.summary}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-xs text-muted">{opportunity.commissionNote} (démo)</p>
        <button
          type="button"
          disabled
          title="Sera activé lors de la Phase 2 — candidatures réelles"
          className="cursor-not-allowed rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted"
        >
          Bientôt disponible
        </button>
      </div>
    </article>
  );
}
