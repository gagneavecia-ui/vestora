-- ============================================================
-- VESTORA — Migration 0001 : fondations
-- Crée : profiles (1:1 avec auth.users), audit_logs (journal),
--        triggers d'approvisionnement et d'horodatage, RLS stricte.
-- Application : voir supabase/README.md (Dashboard ou CLI).
-- ============================================================

-- ------------------------------------------------------------
-- 1. Profils utilisateurs
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  locale text not null default 'fr',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is
  'Profils des membres VESTORA — correspondance 1:1 avec auth.users.';

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select to authenticated
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert to authenticated
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- ------------------------------------------------------------
-- 2. Journal d'audit des opérations sensibles
--    Écrit par le serveur uniquement. Aucune policy : la RLS refuse
--    tout accès direct depuis le client (service_role requis).
-- ------------------------------------------------------------
create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_logs_actor_created_idx
  on public.audit_logs (actor_id, created_at desc);

comment on table public.audit_logs is
  'Journal d audit — écritures serveur uniquement, accès client bloqué par RLS.';

alter table public.audit_logs enable row level security;

-- ------------------------------------------------------------
-- 3. Horodatage automatique updated_at
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 4. Création automatique du profil à l'inscription
--    (SECURITY DEFINER : la table cible n'est pas accessible en
--    écriture directe par le nouvel utilisateur — surface minimale.)
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
