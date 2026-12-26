-- Seeking Perfection admin control centre (run after the existing schema.sql)
create table if not exists public.studio_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
create table if not exists public.studio_templates (
  id text primary key,
  category text not null check (category in ('wishes','proposal','wedding')),
  name text not null,
  slug text not null unique,
  description text default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.gift_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text,
  customer_email text,
  category text not null check (category in ('wishes','proposal','wedding')),
  template_slug text not null,
  amount integer not null check (amount >= 0),
  currency text not null default 'INR',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  payment_reference text,
  gift_slug text unique,
  gift_url text,
  gift_status text not null default 'pending' check (gift_status in ('pending','generated','disabled')),
  created_at timestamptz not null default now()
);
alter table public.studio_settings enable row level security;
alter table public.studio_templates enable row level security;
alter table public.gift_orders enable row level security;
-- Public can read active template catalogue and public config only.
drop policy if exists "Public read active templates" on public.studio_templates;
create policy "Public read active templates" on public.studio_templates for select using (is_active = true);
drop policy if exists "Admin manage templates" on public.studio_templates;
create policy "Admin manage templates" on public.studio_templates for all using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin')) with check (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'));
drop policy if exists "Public read storefront config" on public.studio_settings;
create policy "Public read storefront config" on public.studio_settings for select using (key in ('catalog','homepage','store'));
drop policy if exists "Admin manage settings" on public.studio_settings;
create policy "Admin manage settings" on public.studio_settings for all using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin')) with check (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'));
drop policy if exists "Admin read orders" on public.gift_orders;
create policy "Admin read orders" on public.gift_orders for select using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'));
drop policy if exists "Admin update orders" on public.gift_orders;
create policy "Admin update orders" on public.gift_orders for update using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin')) with check (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'));
-- Initial catalogue settings. Prices remain the agreed values.
insert into public.studio_settings(key,value) values
('catalog','{"prices":{"wishes":499,"proposal":999,"wedding":1499}}'::jsonb),
('homepage','{"headline":"A little world of their own.","script":"of their own.","description":"Choose a mood to begin with. Every design can be made personal with your names, photos, words and song.","footer":"Little websites for the feelings that deserve more than a message.","email":"","instagram":"","whatsapp":""}'::jsonb),
('store','{"brand":"Seeking Perfection","currency":"INR","privateAccess":"dob","weddingAccess":"public","deliveryNote":"Your little world is ready to share."}'::jsonb)
on conflict(key) do nothing;
-- Seed the catalogue from templates.json manually or through the admin's first-run seed button.
