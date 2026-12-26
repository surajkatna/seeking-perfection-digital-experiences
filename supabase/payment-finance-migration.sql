-- Run once in Supabase SQL Editor after the existing schema.sql and schema-v29-gifts.sql.
-- Stores the complete personalization payload. Recipient DOB is never stored in plaintext.
alter table public.gift_orders add column if not exists gift_payload jsonb;

-- Idempotency ledger for Google Sheets payment sync.
create table if not exists public.payment_sheet_sync (
  order_code text primary key references public.gift_orders(order_code) on delete cascade,
  synced_at timestamptz not null default now()
);
alter table public.payment_sheet_sync enable row level security;
-- No browser policies: only the service-role Edge Function can access this table.

-- Optional expenses ledger. Payments can be automatic; expenses need a connected source/feed
-- (bank feed, invoice mailbox, or another provider) before they can be imported automatically.
create table if not exists public.business_expenses (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'manual_or_import',
  external_id text unique,
  expense_date date not null default current_date,
  vendor text not null,
  description text,
  category text,
  amount_paise integer not null check (amount_paise > 0),
  currency text not null default 'INR',
  status text not null default 'recorded' check (status in ('recorded','refunded','void')),
  receipt_url text,
  created_at timestamptz not null default now()
);
alter table public.business_expenses enable row level security;
