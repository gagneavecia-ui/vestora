"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseIcon,
  HomeIcon,
  UserIcon,
  WalletIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Accueil", icon: HomeIcon },
  { href: "/opportunites", label: "Opportunités", icon: BriefcaseIcon },
  { href: "/portefeuille", label: "Portefeuille", icon: WalletIcon },
  { href: "/profil", label: "Profil", icon: UserIcon },
] as const;

/**
 * Navigation principale mobile-first : quatre sections fixes,
 * état actif doré, zones tactiles généreuses, safe area Android/iOS.
 */
export function BottomNav() {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid w-full max-w-2xl grid-cols-4">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1.5 py-3 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold",
                active ? "text-gold" : "text-muted hover:text-text",
              )}
            >
              <Icon className="h-[22px] w-[22px]" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
