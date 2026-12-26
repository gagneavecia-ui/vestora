import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  /** Lien d'action optionnel affiché à droite du titre. */
  href?: string;
  actionLabel?: string;
  className?: string;
}

/** En-tête de section : titre discret en capitales + action optionnelle. */
export function SectionHeader({
  title,
  href,
  actionLabel,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
        {title}
      </h2>
      {href && actionLabel ? (
        <Link
          href={href}
          className="text-xs font-medium text-gold transition-colors hover:text-gold-soft"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
