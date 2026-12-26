# Sécurité VESTORA

## Principe central

Le dépôt GitHub est **public**. Aucun secret ne doit jamais y être publié :
ni dans le code, ni dans les commits, ni dans la documentation, ni dans
l'historique.

## Secrets et variables d'environnement

| Variable | Sensibilité | Emplacement autorisé |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Publique | `.env.local`, Vercel (prod + preview) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publique (clé publishable) | `.env.local`, Vercel (prod + preview) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secrète** | Vercel uniquement, côté serveur, Phase 2+ |

Règles :

- Les variables `NEXT_PUBLIC_*` sont inlinées dans le bundle navigateur :
  elles ne doivent contenir que des informations expressément publiques.
- La clé `service_role` contourne la RLS : elle ne vit que dans Vercel
  (Environment Variables), jamais dans le navigateur, jamais dans le dépôt,
  jamais dans une conversation.
- `.env.local` est ignoré par Git (`.env*` dans `.gitignore`, exception
  `!.env.example` pour le modèle sans valeurs réelles).

## Checklist anti-fuite avant chaque publication

```bash
# 1. Aucun fichier d'environnement suivi :
git ls-files | grep -E "\.env"          # ne doit lister que .env.example

# 2. Vérifier que .env.local est bien ignoré :
git check-ignore .env.local

# 3. Rechercher des motifs de secrets dans les fichiers suivis :
git grep -nE "github_pat_|vcp_|sb_secret_|service_role" -- . || echo "OK"

# 4. Vérifier l'historique du push à venir :
git log --oneline -5
```

Si un secret est accidentellement publié : **signaler l'incident et procéder
à la rotation immédiate** de la clé concernée. Supprimer le fichier du
dernier commit ne suffit pas — il reste dans l'historique Git.

## Authentification et sessions

- Supabase Auth, sessions dans des cookies **httpOnly** (`@supabase/ssr`) :
  aucun token JWT manipulé par le JavaScript applicatif.
- Le proxy (`proxy.ts`) revalide chaque session auprès du serveur Supabase
  (`auth.getUser()`), sans confiance aveugle dans le cookie.
- Routes sensibles protégées à deux niveaux : proxy + vérification
  serveur dans la page.
- Erreurs d'authentification volontairement génériques côté utilisateur
  (pas d'énumération de comptes, pas de détails techniques).

## Row Level Security

État actuel (`supabase/migrations/0001_fondations.sql`) :

- `profiles` : RLS activée, policies limitées au propriétaire
  (`auth.uid() = id`) pour SELECT/INSERT/UPDATE.
- `audit_logs` : RLS activée, **aucune policy** → aucun accès client
  direct ; écritures serveur uniquement (service_role, Phase 2+).
- Vérification recommandée après application : `select tablename,
  rowsecurity from pg_tables where schemaname='public';`

## Opérations financières (phases futures — règles non négociables)

- Registre comptable **append-only** : chaque commission est une écriture
  rattachable à un événement d'activité vérifiable.
- Soldes dérivés du registre, jamais mutés directement.
- Transactions PostgreSQL + verrouillage de lignes pour éviter les doubles
  crédits et les race conditions.
- Montants en `NUMERIC` (jamais de flottants), calculs exclusivement côté
  serveur — jamais dans le navigateur.
- Journalisation de chaque opération sensible dans `audit_logs`.
- Aucune commission financée par les dépôts de nouveaux membres ; aucune
  promesse de rendement.

## Service worker et cache

Le SW (`public/sw.js`) ne met en cache que les assets statiques immuables
(`/_next/static`, `/icons`). Pages HTML, requêtes API et origines externes
(Supabase) ne sont jamais interceptées : **aucune donnée privée ou
financière n'est mise en cache**.

## En-têtes HTTP

Configurés dans `next.config.ts` : `X-Content-Type-Options: nosniff`,
`X-Frame-Options: SAMEORIGIN`, `Referrer-Policy:
strict-origin-when-cross-origin`, `Permissions-Policy` restrictive.
(Une CSP stricte sera ajoutée lors d'une phase dédiée, avec audit des
styles/scripts inline.)
