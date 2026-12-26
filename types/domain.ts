/**
 * Types du domaine VESTORA (V1).
 *
 * NOTE : la V1 n'exploite aucune donnée financière réelle. Les interfaces
 * ci-dessous décrivent les données de démonstration affichées dans
 * l'interface et préparent le typage des phases suivantes.
 */

export type OpportunityCategory =
  | "prospection"
  | "vente"
  | "partenariat"
  | "mission";

export type OpportunityStatus = "demonstration";

export interface Opportunity {
  /** Identifiant préfixé « demo- » : une donnée de démonstration ne doit
   *  jamais être confondue avec une entité réelle. */
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly category: OpportunityCategory;
  /** Libellé de commission/marge, explicitement indicatif. */
  readonly commissionNote: string;
  readonly status: OpportunityStatus;
}

export type ActivityType = "commission" | "opportunite" | "systeme";
export type ActivityDirection = "in" | "neutral";

export interface ActivityItem {
  readonly id: string;
  readonly label: string;
  readonly type: ActivityType;
  readonly direction: ActivityDirection;
  /** Montant de démonstration (présent uniquement pour direction « in »). */
  readonly amount?: number;
  /** Libellé de date déjà formaté en français (données figées de démo). */
  readonly dateLabel: string;
}
