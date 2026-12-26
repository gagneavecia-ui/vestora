# Architecture VESTORA

## Vue d'ensemble

Application **Next.js App Router** à page unique côté interface, pensée
mobile-first et installable comme PWA. Le rendu est majoritairement côté
serveur (Server Components) ; l'interactivité est limitée aux composants
réellement interactifs (`"use client"`).

## Arborescence

```
app/                    Pages (App Router)
  page.tsx              Accueil — tableau de bord (données démo marquées)
  opportunites/         Catalogue d'opportunités (démo V1)
  portefeuille/         Route protégée — structure du portefeuille
  profil/               Route protégée — session réelle, déconnexion
  connexion/            Authentification réelle (Supabase Auth)
  notifications/        État vide honnête (activable plus tard)
  manifest.ts           Web App Manifest (PWA)
  layout.tsx            Shell : TopBar + BottomNav + SW register
components/
  layout/               top-bar, bottom-nav, service-worker-register
  ui/                   primitives : icônes, badge démo, stat-card…
  dashboard/            balance-card, commissions-chart, quick-actions…
  opportunities/        opportunity-card
  auth/                 auth-form (client, zod, Supabase)
  profile/              sign-out-button (client)
lib/
  supabase/             config.ts, client.ts (navigateur), server.ts (RSC)
  utils.ts              cn(), formatAmount()
services/
  demo.ts               Données de démonstration (marquage obligatoire)
types/
  domain.ts             Types du domaine V1
public/
  sw.js                 Service worker (cache assets statiques uniquement)
  icons/                Icônes PWA (192, 512, maskable, apple)
supabase/
  migrations/           SQL versionné (0001 : profiles, audit_logs, RLS)
docs/                   architecture, sécurité, déploiement
proxy.ts               Protection des routes + rafraîchissement de session
```

## Flux de données

1. **V1 (démo)** : `services/demo.ts` → composants serveur → HTML. Les
   données sont statiques et marquées « Démo ».
2. **Phase 2+ (réel)** : `services/` interrogera Supabase via
   `lib/supabase/server.ts` (RSC) ou `client.ts` (interactions). Toute
   écriture financière passera par des fonctions PostgreSQL transactionnelles,
   jamais par le navigateur.

## Authentification

- **Supabase Auth** (e-mail + mot de passe), sessions via cookies httpOnly
  gérés par `@supabase/ssr`.
- `proxy.ts` : revalide l'utilisateur (`auth.getUser()`) à chaque
  requête pertinente, protège `/portefeuille` et `/profil`, et redirige un
  utilisateur connecté hors de `/connexion`.
- Les pages protégées refont la vérification côté serveur (défense en
  profondeur).
- Inscription : e-mail de confirmation obligatoire (réglage du projet
  Supabase, `mailer_autoconfirm = false`).

## Design system

| Token | Valeur | Usage |
| --- | --- | --- |
| `ink` | `#0a0a0b` | Fond noir profond |
| `surface` | `#131316` | Cartes |
| `surface-2` | `#1a1a1e` | Champs, tuiles |
| `line` | `rgba(255,255,255,0.08)` | Bordures |
| `gold` | `#c8a24b` | Accent doré discret |
| `gold-soft` | `#e3c882` | Texte d'accent |
| `text` | `#f4f4f5` | Texte principal |
| `muted` | `#9d9da4` | Texte secondaire |

Typographie : **Fraunces** (display : titres, montants) + **Inter** (texte),
via `next/font` (auto-hébergées). Animations discrètes (`.animate-rise`),
désactivées si `prefers-reduced-motion`. Navigation par onglets basse avec
`env(safe-area-inset-bottom)`.

## PWA

- `app/manifest.ts` : manifest complet (standalone, portrait, thème noir).
- `public/sw.js` : cache **exclusivement** `_next/static` et `/icons`
  (immuables). Pages HTML, requêtes API et cross-origin ne sont jamais
  interceptées — aucune donnée privée ou financière en cache.
- Aucune fonctionnalité hors ligne n'est annoncée en V1.

## Limites assumées de la V1

- Données financières de démonstration uniquement (badge « Démo »).
- Pas de paiements, retraits, registre de commissions, parrainage rémunéré
  ni administration financière — phases distinctes avec validation du
  fondateur.
- Notifications : page d'état vide, système non encore activé.
