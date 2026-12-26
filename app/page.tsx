import { BalanceCard } from "@/components/dashboard/balance-card";
import { ActivityList } from "@/components/dashboard/activity-list";
import { CommissionsChart } from "@/components/dashboard/commissions-chart";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DemoBadge } from "@/components/ui/demo-badge";
import { SectionHeader } from "@/components/ui/section-header";

/**
 * Accueil — tableau de bord V1.
 * Toutes les données financières affichées sont des données de
 * démonstration, marquées visuellement. Aucune donnée financière réelle
 * n'est traitée en V1 (voir docs/architecture.md, limites V1).
 */
export default function AccueilPage() {
  return (
    <div className="animate-rise space-y-7">
      <section>
        <p className="text-sm text-muted">Bienvenue</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-text">
          Votre espace VESTORA
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Des opportunités commerciales vérifiées. Des commissions liées à des
          activités réelles — jamais à des dépôts.
        </p>
      </section>

      <BalanceCard />

      <section aria-label="Historique des commissions (démonstration)">
        <div className="mb-3 flex items-center justify-between">
          <SectionHeader title="Historique des commissions" />
          <DemoBadge />
        </div>
        <div className="rounded-2xl border border-line bg-surface p-4">
          <CommissionsChart />
        </div>
      </section>

      <section aria-label="Accès rapides">
        <SectionHeader title="Accès rapides" className="mb-3" />
        <QuickActions />
      </section>

      <section aria-label="Activités récentes (démonstration)">
        <div className="mb-3 flex items-center justify-between">
          <SectionHeader title="Activités récentes" />
          <DemoBadge />
        </div>
        <ActivityList />
      </section>

      <p className="text-center text-[11px] leading-relaxed text-muted">
        Version 1 — données de démonstration. Aucune donnée financière réelle
        n&apos;est traitée ni stockée à ce stade.
      </p>
    </div>
  );
}
