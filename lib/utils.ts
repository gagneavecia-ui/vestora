/**
 * Utilitaires partagés VESTORA.
 */

/** Concatène conditionnellement des classes CSS. */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formate un montant pour l'affichage (séparateurs fr-FR).
 * NOTE V1 : les montants affichés dans l'application sont des données
 * de démonstration. Aucune valeur financière réelle n'est traitée.
 */
export function formatAmount(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(value);
}
