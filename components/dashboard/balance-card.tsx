import { DemoBadge } from "@/components/ui/demo-badge";
import { formatAmount } from "@/lib/utils";
import { DEMO_BALANCE } from "@/services/demo";

/**
 * Carte héros du tableau de bord : solde disponible + commissions validées.
 * DONNÉES DE DÉMONSTRATION — marquage visuel obligatoire.
 */
export function BalanceCard() {
  return (
    <section
      aria-label="Solde et commissions (démonstration)"
      className="rounded-3xl border border-line bg-gradient-to-b from-surface-2 to-surface p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-widest text-muted uppercase">
            Solde disponible
          </p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-text">
            {formatAmount(DEMO_BALANCE.available)}
          </p>
          <p className="mt-2 text-sm text-muted">
            Commissions validées :{" "}
            <span className="font-medium text-gold-soft">
              {formatAmount(DEMO_BALANCE.validated)}
            </span>
          </p>
        </div>
        <DemoBadge />
      </div>
      <p className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
        Montants de démonstration sans devise — aucune valeur réelle. Le
        registre des commissions réelles sera activé dans une phase ultérieure,
        avec validation côté serveur.
      </p>
    </section>
  );
}
