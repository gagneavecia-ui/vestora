# Déploiement VESTORA

## Vercel

### 1. Connexion du dépôt (déploiement automatique)

Le projet Vercel est lié au dépôt GitHub `gagneavecia-ui/vestora`. Tout push
sur `main` déclenche un déploiement de production ; chaque pull request
génère un déploiement de preview.

À vérifier dans le Dashboard : **Project → Settings → Git** → Connected Git
Repository = `gagneavecia-ui/vestora`.

### 2. Variables d'environnement

**Project → Settings → Environment Variables** — à configurer pour les
environnements Production, Preview et Development :

| Variable | Valeur | Sensibilité |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase (`https://<ref>.supabase.co`) | Publique |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé publishable (`sb_publishable_…`) | Publique |

Aucune autre variable n'est requise pour la V1. La clé
`SUPABASE_SERVICE_ROLE_KEY` ne doit être ajoutée que si une phase future
l'exige, uniquement côté serveur.

### 3. Build

Aucune configuration spécifique : Next.js est détecté automatiquement
(`npm run build`). Le build passe sans secrets (l'application gère un état
« Supabase non configuré » de manière explicite).

### 4. Vérification post-déploiement

- URL de production répond `200` (page Accueil).
- `GET /manifest.webmanifest` → JSON valide.
- `GET /sw.js` → service worker servi.
- `/connexion` affiche le formulaire réel (Supabase configuré).

## Supabase

### 1. Appliquer la migration fondations

Voir `supabase/README.md` : SQL Editor (pas-à-pas) ou CLI. Crée `profiles`,
`audit_logs`, RLS et triggers.

### 2. Configurer l'authentification

- **Authentication → URL Configuration → Site URL** : URL de production
  Vercel.
- **Redirect URLs** : `http://localhost:3000/**` + `https://<prod>/**`.
- Providers : e-mail (activé). La confirmation e-mail est requise
  (`mailer_autoconfirm = false`) — réglage volontaire, à conserver.

### 3. Test de bout en bout

1. Créer un compte depuis `/connexion` (onglet « Créer un compte »).
2. Confirmer l'e-mail reçu.
3. Se connecter → redirection vers la page demandée.
4. Vérifier la création automatique du profil : `select * from profiles;`
5. Vérifier le refus d'accès anonyme : `select * from profiles;` en session
   anonyme → 0 ligne (RLS).

## CI GitHub Actions

`.github/workflows/ci.yml` — à chaque push/PR sur `main` :

1. `npm ci`
2. `npx tsc --noEmit` (TypeScript strict)
3. `npm run lint` (ESLint)
4. `npm run build` (build de production)

Le build ne nécessite aucun secret : la CI ne reçoit jamais de clés.
