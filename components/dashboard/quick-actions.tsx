import Link from "next/link";
import {
  BellIcon,
  BriefcaseIcon,
  WalletIcon,
} from "@/components/ui/icons";

const ACTIONS = [
  {
    href: "/opportunites",
    label: "Opportunités",
    icon: BriefcaseIcon,
  },
  {
    href: "/portefeuille",
    label: "Portefeuille",
    icon: WalletIcon,
  },
  {
    href: "/notifications",
    label: "Notifications",
    icon: BellIcon,
  },
] as const;

/** Accès rapides du tableau de bord. */
export function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {ACTIONS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-5 transition-colors hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-xs font-medium text-text">{label}</span>
        </Link>
      ))}
    </div>
  );
}
