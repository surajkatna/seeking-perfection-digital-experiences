-- Compatibility migration for the existing gift_orders table.
-- Safe to run more than once. Does not replace or recreate existing tables.
alter table public.gift_orders
  add column if not exists sender_name text,
  add column if not exists recipient_name text,
  add column if not exists occasion_date date,
  add column if not exists message text,
  add column if not exists secret_message text,
  add column if not exists access_mode text,
  add column if not exists recipient_dob_hash text,
  add column if not exists amount_paise integer,
  add column if not exists payment_provider text,
  add column if not exists provider_order_id text,
  add column if not exists provider_payment_id text,
  add column if not exists paid_at timestamptz;

-- Backfill values for rows created before this migration.
update public.gift_orders
set amount_paise = amount * 100
where amount_paise is null and amount is not null;

update public.gift_orders
set sender_name = coalesce(sender_name, customer_name),
    access_mode = coalesce(access_mode, case when category = 'wedding' then 'public' else 'dob' end)
where sender_name is null or access_mode is null;

create index if not exists gift_orders_provider_order_idx
  on public.gift_orders(provider_order_id);
create index if not exists gift_orders_payment_status_idx
  on public.gift_orders(payment_status);
