import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";
import { BellIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Notifications",
};

/**
 * Notifications — état réel de la V1 : aucune notification active.
 * Le système de notifications (e-mails transactionnels, événements
 * métier) sera activé dans une phase ultérieure.
 */
export default function NotificationsPage() {
  return (
    <div className="animate-rise space-y-6">
      <section>
        <h1 className="font-display text-2xl font-semibold text-text">
          Notifications
        </h1>
      </section>
      <EmptyState
        icon={<BellIcon className="h-5 w-5" />}
        title="Aucune notification"
        description="Le système de notifications sera activé dans une phase ultérieure de VESTORA."
      />
    </div>
  );
}
