import { DemoBadge } from "@/components/ui/demo-badge";
import {
  InfoIcon,
  TrendUpIcon,
} from "@/components/ui/icons";
import { formatAmount } from "@/lib/utils";
import { DEMO_ACTIVITIES } from "@/services/demo";

/**
 * Liste des activités récentes — DONNÉES DE DÉMONSTRATION.
 * La liste réelle (évements vérifiés) arrivera avec le registre comptable.
 */
export function ActivityList() {
  return (
    <ul className="space-y-2.5">
      {DEMO_ACTIVITIES.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface px-4 py-3.5"
        >
          <span
            className={
              item.type === "commission"
                ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold"
                : "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted"
            }
          >
            {item.type === "commission" ? (
              <TrendUpIcon className="h-4.5 w-4.5" />
            ) : (
              <InfoIcon className="h-4.5 w-4.5" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text">
              {item.label}
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{item.dateLabel}</p>
          </div>
          {item.direction === "in" && item.amount !== undefined ? (
            <span className="shrink-0 text-sm font-semibold text-gold-soft">
              +{formatAmount(item.amount)}
            </span>
          ) : (
            <span className="shrink-0">
              <DemoBadge />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
