# Payment backend compatibility fix (V61)

This update aligns the existing Edge Functions with the current `public.gift_orders` table without replacing that table.

## Required order
1. Back up/export the current Supabase database before changing production.
2. Run `supabase/payment-schema-compatibility.sql` once in Supabase SQL Editor.
3. Verify the added columns exist (`sender_name`, `recipient_name`, `amount_paise`, `payment_provider`, `provider_order_id`, `provider_payment_id`, `paid_at`, etc.).
4. Configure Edge Function secrets (never put these in frontend files): `CASHFREE_CLIENT_ID`, `CASHFREE_CLIENT_SECRET`, `CASHFREE_ENV` (`sandbox` first), `PUBLIC_SITE_URL`, `DOB_HASH_PEPPER`, `INTERNAL_SYNC_TOKEN`, `GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_SHEET_ID`. Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions.
5. Deploy functions individually only after secrets are configured:
   - `supabase functions deploy create-payment`
   - `supabase functions deploy verify-payment`
   - `supabase functions deploy cashfree-webhook --no-verify-jwt`
   - `supabase functions deploy sync-payment-sheet --no-verify-jwt`
   - `supabase functions deploy create-client`
6. Test in Cashfree sandbox with a low-risk test order before switching `CASHFREE_ENV` to production.

## Important limitation
A successful payment currently records a paid order and reserves a gift slug. This patch does not implement the final HTML gift-page renderer or media upload pipeline. Do not describe the automatic gift URL as fully generated until that renderer and storage flow are implemented and tested. `gift_status` intentionally remains `pending` after payment to match the existing database CHECK constraint; it must only become `generated` after the renderer succeeds.
