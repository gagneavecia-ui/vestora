# AGENTS.md — Conventions VESTORA pour contributeurs (humains et agents)

## Stack

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS 4 ·
Supabase (Auth, PostgreSQL, RLS) · Vercel · PWA.

## Règles de code

- Server Components par défaut ; `"use client"` uniquement pour
  l'interactivité réelle.
- Typage strict, pas de `any`. Types du domaine dans `types/`.
- Validation systématique des entrées (zod) côté serveur.
- Pas de code mort, pas de duplication, pas de fonctionnalité simulée
  présentée comme opérationnelle.

## Règles de sécurité (dépôt PUBLIC)

- Jamais de secret dans le code, les commits, la documentation ou les
  messages de commit.
- `NEXT_PUBLIC_*` : uniquement des valeurs expressément publiques.
- `SUPABASE_SERVICE_ROLE_KEY` : jamais côté client, jamais dans le dépôt ;
  uniquement dans les variables Vercel, si une phase future l'exige.
- Avant tout push : vérifier `git ls-files` (aucun `.env*` réel), et
  rechercher les motifs de clés accidentels.

## Règles produit

- Toute donnée financière de démonstration est marquée « Démo »
  (`components/ui/demo-badge.tsx`).
- Ne jamais présenter un affichage comme une fonctionnalité opérationnelle.
- Aucune promesse de rendement ; aucune commission financée par les dépôts
  de nouveaux membres.
- Fonctionnalités financières : transactions PostgreSQL, registre en
  écriture seule, journalisation — décision du fondateur requise.

## Design

Premium Fintech / Luxury Minimalism : noir profond `#0a0a0b`, anthracite,
doré discret `#c8a24b`, blanc/gris. Mobile-first, animations discrètes,
respect de `prefers-reduced-motion`, focus visibles.

## Rapport d'intervention

A. Analyse (problème, cause, fichiers) · B. Intervention (modifications,
choix) · C. Vérifications réelles (tsc, lint, build) · D. État final ·
E. Prochaine étape.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
