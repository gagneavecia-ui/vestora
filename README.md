# VESTORA

**VESTORA — Premium Commercial Opportunities Platform**

Application web progressive (PWA) permettant aux membres de découvrir des
opportunités commerciales vérifiées et de suivre des commissions liées à des
activités réelles et vérifiables.

> **Avertissement** — VESTORA n'est pas un produit d'investissement et ne
> promet aucun rendement. Aucune commission n'est financée par les dépôts de
> nouveaux membres. Les commissions proviennent exclusivement d'activités
> commerciales réelles et vérifiées.

## Statut de la V1

| Inclus | Hors périmètre (phases ultérieures) |
| --- | --- |
| Authentification réelle (Supabase Auth, sessions httpOnly) | Paiements et dépôts |
| 4 sections : Accueil, Opportunités, Portefeuille, Profil | Retraits |
| PWA installable Android (manifest, icônes, cache strict) | Registre de commissions opérationnel |
| Fondations Supabase (migration SQL, RLS, journal d'audit) | Parrainage rémunéré |
| CI GitHub Actions (typecheck, lint, build) | Administration financière |

Les données financières affichées dans la V1 sont des **données de
démonstration**, marquées visuellement par un badge « Démo ». Aucune donnée
financière réelle n'est traitée ni stockée à ce stade.

## Stack technique

- **Next.js 16** (App Router) · **React 19** · **TypeScript strict**
- **Tailwind CSS 4** — design system Premium Fintech (noir profond,
  anthracite, doré discret)
- **Supabase** — Auth, PostgreSQL + RLS (clé publishable côté client
  uniquement)
- **Vercel** (déploiement) · **GitHub Actions** (CI)
- **PWA** — manifest, service worker à cache strictement limité aux assets
  statiques immuables

## Démarrage local

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs publiques
npm run dev                  # http://localhost:3000
```

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm start` | Serveur de production |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Vérification TypeScript stricte |

## Structure du projet

```
app/            Pages et routes (App Router)
components/     Composants réutilisables (layout, ui, dashboard…)
lib/            Clients et configuration (Supabase, utils)
services/       Sources de données métier (démo V1, réel en Phase 2+)
types/          Types TypeScript du domaine
public/         Ressources publiques et PWA (icônes, service worker)
supabase/       Migrations SQL et configuration (RLS)
docs/           Documentation technique
proxy.ts        Protection des routes au niveau serveur
```

## Sécurité — règles non négociables

- Le dépôt est **public** : aucun secret ne doit y être publié (voir
  `.gitignore`, `.env.example` et [docs/securite.md](docs/securite.md)).
- Les variables `NEXT_PUBLIC_*` ne contiennent que des informations
  expressément publiques (URL projet, clé publishable).
- Les clés secrètes (`SUPABASE_SERVICE_ROLE_KEY`…) vivent uniquement dans
  Vercel → Settings → Environment Variables.
- Toutes les tables sont couvertes par **Row Level Security**.
- Les opérations financières futures utiliseront des transactions PostgreSQL
  et un registre comptable en écriture seule ; jamais un calcul côté
  navigateur.

## Déploiement

Voir [docs/deploiement.md](docs/deploiement.md) — déploiement automatique
depuis `main`, variables d'environnement de production et de preview,
étapes de connexion Supabase.

## Roadmap

| Phase | Contenu |
| --- | --- |
| 1 (V1) | Socle applicatif, auth, navigation, PWA, fondations Supabase |
| 2 | Catalogue d'opportunités réel, soumission et validation d'activités |
| 3 | Registre de commissions, portefeuille réel, retraits, back-office |
| 4 | Notifications, PWA avancée, performances et accessibilité |

---

© VESTORA — Tous droits réservés.
