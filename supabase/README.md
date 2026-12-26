# Supabase — Migrations VESTORA

## Contenu

- `0001_fondations.sql` : tables `profiles` et `audit_logs`, RLS stricte,
  triggers de création de profil et d'horodatage automatique.

## Application via le Dashboard (recommandé pour démarrer)

1. Ouvrir [supabase.com/dashboard](https://supabase.com/dashboard) → projet.
2. **SQL Editor** → **New query**.
3. Coller l'intégralité de `migrations/0001_fondations.sql` → **Run**.
4. Vérifier dans **Table Editor** : `profiles` et `audit_logs` apparaissent,
   avec les boucliers RLS activés.

## Application via la CLI (alternative)

```bash
supabase link --project-ref <REF-PROJET>   # référencé dans Vercel/env uniquement
supabase db push
```

## Configuration post-migration (Authentication)

- **URL Configuration → Site URL** : URL de production Vercel (ex.
  `https://vestora.vercel.app` ou domaine final).
- **Redirect URLs** : ajouter `http://localhost:3000/**` (dev) et
  `https://<domaine-production>/**` (prod).

## Vérification RLS (à exécuter après application)

```sql
-- Doit renvoyer les deux tables avec rowsecurity = true :
select schemaname, tablename, rowsecurity
from pg_tables
where schemaname = 'public' and tablename in ('profiles', 'audit_logs');
```

## Règles de sécurité

- `audit_logs` : aucune policy → aucun accès client direct. Écritures via
  `service_role` côté serveur uniquement (Phase 2+).
- Toute table financière future (registre des commissions, retraits) devra :
  - être couverte par RLS dès sa création ;
  - être modifiée exclusivement par des fonctions PostgreSQL transactionnelles ;
  - ne jamais faire confiance à un montant calculé côté navigateur.
