import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
}

/** État vide : utilisé quand une section n'a pas encore de contenu réel. */
export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-10 text-center">
      {icon ? (
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-2 text-gold">
          {icon}
        </div>
      ) : null}
      <p className="font-display text-lg font-semibold text-text">{title}</p>
      {description ? (
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
