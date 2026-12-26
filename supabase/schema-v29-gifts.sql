-- V29 gift-generation foundation. Run this in Supabase SQL Editor during the next setup step.
create extension if not exists pgcrypto;

create table if not exists public.gift_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null default ('SP-' || upper(substr(encode(gen_random_bytes(6),'hex'),1,10))),
  category text not null check (category in ('wishes','proposal','wedding')),
  template_slug text not null,
  sender_name text not null,
  recipient_name text not null,
  occasion_date date,
  message text,
  secret_message text,
  access_mode text not null check (access_mode in ('dob','public')),
  recipient_dob_hash text,
  amount_paise integer not null check (amount_paise in (49900,99900,149900)),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  payment_provider text,
  provider_order_id text,
  provider_payment_id text,
  gift_slug text unique,
  gift_status text not null default 'awaiting_payment' check (gift_status in ('awaiting_payment','active','disabled')),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  constraint category_price_match check (
    (category='wishes' and amount_paise=49900) or
    (category='proposal' and amount_paise=99900) or
    (category='wedding' and amount_paise=149900)
  ),
  constraint access_mode_match check (
    (category='wedding' and access_mode='public' and recipient_dob_hash is null) or
    (category in ('wishes','proposal') and access_mode='dob' and recipient_dob_hash is not null)
  )
);

create table if not exists public.gift_assets (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.gift_orders(id) on delete cascade,
  asset_kind text not null check (asset_kind in ('photo','audio','preview')),
  storage_path text not null,
  created_at timestamptz not null default now()
);

create index if not exists gift_orders_status_idx on public.gift_orders(payment_status,gift_status);
create index if not exists gift_orders_slug_idx on public.gift_orders(gift_slug);
create index if not exists gift_assets_order_idx on public.gift_assets(order_id);

alter table public.gift_orders enable row level security;
alter table public.gift_assets enable row level security;
-- Deliberately no anon insert/select policies. Browser clients must never be able to mark orders paid,
-- set gift slugs, or read DOB hashes. Supabase Edge Functions using service role will handle these operations.
