import type { ActivityItem, Opportunity } from "@/types/domain";

/**
 * Données de démonstration VESTORA (V1).
 *
 * RÈGLE ABSOLUE : tout ce fichier est explicitement marqué comme démo.
 * Aucune donnée financière réelle, aucune fausse transaction, aucune
 * promesse de rendement. Les montants sont des unités indicatives sans
 * devise, remplacées en Phase 2/3 par le registre comptable côté serveur.
 */

export const DEMO_BALANCE = {
  isDemo: true as const,
  available: 12480,
  validated: 8950,
};

export const DEMO_COMMISSIONS_SERIES = [
  { label: "S1", amount: 320 },
  { label: "S2", amount: 480 },
  { label: "S3", amount: 410 },
  { label: "S4", amount: 760 },
  { label: "S5", amount: 690 },
  { label: "S6", amount: 980 },
  { label: "S7", amount: 870 },
  { label: "S8", amount: 1240 },
] as const;

export const DEMO_ACTIVITIES: readonly ActivityItem[] = [
  {
    id: "demo-a1",
    label: "Commission — vente d'articles partenaires",
    type: "commission",
    direction: "in",
    amount: 1250,
    dateLabel: "21 déc.",
  },
  {
    id: "demo-a2",
    label: "Nouvelle opportunité : prospection locale",
    type: "opportunite",
    direction: "neutral",
    dateLabel: "19 déc.",
  },
  {
    id: "demo-a3",
    label: "Commission — rendez-vous B2B",
    type: "commission",
    direction: "in",
    amount: 800,
    dateLabel: "15 déc.",
  },
  {
    id: "demo-a4",
    label: "Session sécurisée — appareil vérifié",
    type: "systeme",
    direction: "neutral",
    dateLabel: "12 déc.",
  },
] as const;

export const DEMO_OPPORTUNITIES: readonly Opportunity[] = [
  {
    id: "demo-001",
    title: "Représentant commercial indépendant",
    summary:
      "Représenter des commerces partenaires auprès de votre réseau local et rapporter des commandes qualifiées.",
    category: "prospection",
    commissionNote: "Commission indicative : 5 % par commande validée",
    status: "demonstration",
  },
  {
    id: "demo-002",
    title: "Déstockage d'articles partenaires",
    summary:
      "Écouler des lots d'articles fournis par des partenaires vérifiés, avec suivi de traçabilité complet.",
    category: "vente",
    commissionNote: "Marge indicative : 2 500 par lot écoulé",
    status: "demonstration",
  },
  {
    id: "demo-003",
    title: "Programme d'affiliation boutiques",
    summary:
      "Recommander des boutiques partenaires et suivre vos conversions depuis un tableau de bord dédié.",
    category: "partenariat",
    commissionNote: "Prime indicative : 750 par nouveau client actif",
    status: "demonstration",
  },
  {
    id: "demo-004",
    title: "Enquêtes de satisfaction terrain",
    summary:
      "Réaliser des enquêtes rémunérées pour des marques partenaires, après validation de chaque réponse.",
    category: "mission",
    commissionNote: "Indemnité indicative : 400 par enquête validée",
    status: "demonstration",
  },
  {
    id: "demo-005",
    title: "Génération de rendez-vous B2B",
    summary:
      "Planifier des rendez-vous commerciaux pour des prestataires vérifiés et confirmés par les deux parties.",
    category: "prospection",
    commissionNote: "Commission indicative : 1 200 par rendez-vous honoré",
    status: "demonstration",
  },
] as const;

export const CATEGORY_LABELS: Record<Opportunity["category"], string> = {
  prospection: "Prospection",
  vente: "Vente",
  partenariat: "Partenariat",
  mission: "Mission",
};
