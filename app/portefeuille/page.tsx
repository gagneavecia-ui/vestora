import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StatCard } from "@/components/ui/stat-card";
import { ShieldIcon } from "@/components/ui/icons";
import { formatAmount } from "@/lib/utils";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DEMO_BALANCE } from "@/services/demo";

export const metadata: Metadata = {
  title: "Portefeuille",
};

/**
 * Portefeuille — route protégée (middleware + vérification serveur ici,
 * par principe de défense en profondeur).
 *
 * V1 : structure de la section préparée, sans aucune fonctionnalité
 * financière opérationnelle. Les retraits, le registre comptable et les
 * transactions réelles sont explicitement hors périmètre (Phase 3).
 */
export default async function PortefeuillePage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/connexion");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/connexion?next=/portefeuille");

  return (
    <div className="animate-rise space-y-6">
      <section>
        <h1 className="font-display text-2xl font-semibold text-text">
          Portefeuille
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Vue d&apos;ensemble de vos commissions et de vos retraits futurs.
        </p>
      </section>

      <section aria-label="Aperçu du portefeuille (démonstration)">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <StatCard
            label="Solde disponible"
            value={formatAmount(DEMO_BALANCE.available)}
            demo
            hint="Donnée de démonstration"
          />
          <StatCard
            label="Commissions validées"
            value={formatAmount(DEMO_BALANCE.validated)}
            demo
            hint="Donnée de démonstration"
          />
          <StatCard
            label="Retraits traités"
            value="—"
            hint="Non opérationnel en V1"
          />
        </div>
      </section>

      <div className="rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-text">Demande de retrait</p>
          <button
            type="button"
            disabled
            title="Sera activé lors de la Phase 3, avec validation côté serveur"
            className="cursor-not-allowed rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted"
          >
            Phase 3
          </button>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Les retraits ne sont pas encore opérationnels. Le système de retrait
          exigera une validation serveur et un journal comptable fiable —
          aucune décision de montant ne sera jamais prise par le navigateur.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5">
        <ShieldIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
        <p className="text-xs leading-relaxed text-muted">
          Principes retenus pour les phases suivantes : registre comptable en
          écriture seule (append-only), transactions PostgreSQL, journalisation
          de chaque opération sensible. Aucune commission ne sera jamais
          financée par les dépôts de nouveaux membres.
        </p>
      </div>
    </div>
  );
}
