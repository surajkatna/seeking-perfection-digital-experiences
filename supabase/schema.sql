-- Run in Supabase SQL Editor. Then manually set your own profile role to 'admin'.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null default 'client' check (role in ('admin','client')),
  created_at timestamptz not null default now()
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  template_key text unique not null,
  name text not null,
  occasion text not null,
  description text,
  preview_image text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  occasion text not null,
  template_key text not null default 'romantic-editorial',
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status text not null default 'draft' check (status in ('draft','published','paused','expired')),
  content jsonb not null default '{}'::jsonb,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.website_assets (
  id uuid primary key default gen_random_uuid(),
  website_id uuid not null references public.websites(id) on delete cascade,
  asset_type text not null check (asset_type in ('image','video','audio')),
  storage_path text not null,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  occasion text not null,
  package text not null,
  details text,
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','refunded','cancelled')),
  amount numeric(10,2),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles(id,email,full_name) values(new.id,new.email,coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict(id) do update set email=excluded.email;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.websites enable row level security;
alter table public.templates enable row level security;
alter table public.website_assets enable row level security;
alter table public.orders enable row level security;

create policy "profile self or admin read" on public.profiles for select to authenticated using (id=auth.uid() or public.is_admin());
create policy "admin manage profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "client reads own websites, admin reads all" on public.websites for select to authenticated using (client_id=auth.uid() or public.is_admin());
create policy "admin manages websites" on public.websites for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads published websites" on public.websites for select to anon, authenticated using (status='published' and (expires_at is null or expires_at > now()));
create policy "active templates are public" on public.templates for select to anon, authenticated using (is_active=true or public.is_admin());
create policy "admin manages templates" on public.templates for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "assets readable when parent website is readable" on public.website_assets for select to anon, authenticated using (exists(select 1 from public.websites w where w.id=website_id and (w.status='published' or w.client_id=auth.uid() or public.is_admin())));
create policy "admin manages assets" on public.website_assets for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "client reads own orders or admin reads all" on public.orders for select to authenticated using (client_id=auth.uid() or public.is_admin());
create policy "admin manages orders" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());

create index if not exists websites_client_id_idx on public.websites(client_id);
create index if not exists websites_status_idx on public.websites(status);
create index if not exists website_assets_website_id_idx on public.website_assets(website_id);

-- Storage bucket: create a private bucket named 'experience-media' in Supabase Storage.
-- Add storage policies separately after deciding whether client uploads are allowed.
