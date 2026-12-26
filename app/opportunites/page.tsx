import type { Metadata } from "next";
import { OpportunityCard } from "@/components/opportunities/opportunity-card";
import { InfoIcon } from "@/components/ui/icons";
import { DEMO_OPPORTUNITIES } from "@/services/demo";

export const metadata: Metadata = {
  title: "Opportunités",
};

/**
 * Opportunités — V1 : liste de démonstration.
 * Les opportunités réelles seront publiées en Phase 2 après validation
 * du modèle économique et mise en place du suivi serveur des activités.
 */
export default function OpportunitesPage() {
  return (
    <div className="animate-rise space-y-6">
      <section>
        <h1 className="font-display text-2xl font-semibold text-text">
          Opportunités
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Découvrez des activités commerciales réelles et vérifiables, avec des
          commissions conditionnées à des résultats validés.
        </p>
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/5 px-4 py-3.5">
        <InfoIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
        <p className="text-xs leading-relaxed text-gold-soft">
          Les opportunités ci-dessous sont des démonstrations. Les candidatures
          et les opportunités réelles seront activées lors de la Phase 2.
        </p>
      </div>

      <section aria-label="Liste des opportunités (démonstration)">
        <div className="space-y-4">
          {DEMO_OPPORTUNITIES.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
            />
          ))}
        </div>
      </section>

      <p className="text-center text-[11px] leading-relaxed text-muted">
        VESTORA ne promet aucun rendement. Les commissions proviennent
        uniquement d&apos;activités commerciales réelles et vérifiées.
      </p>
    </div>
  );
}
