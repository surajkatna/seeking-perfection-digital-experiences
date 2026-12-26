# Seeking Perfection — Automated Gift Flow (V29 foundation)

## Intended customer experience

1. Customer selects Wishes (₹499), Proposal (₹999), or Wedding Invitation (₹1,499).
2. They choose only a template from that category and personalize it.
3. Wishes and Proposal require recipient DOB. That DOB is the gift unlock password in `DDMMYYYY` format. Wedding Invitation is public and has no password field.
4. After the payment provider confirms payment on the server, the system creates a gift record and unique URL under this same site, for example `/gift/7f3k9m2p`.
5. The URL is shown immediately on the success screen with Copy Link and WhatsApp Share actions. No customer dashboard, manual deployment, or manual delivery is intended.

## Important status in this ZIP

This ZIP prepares the frontend data capture and the Supabase database model. It does **not** pretend that payment is live: there is no payment provider configured yet, no Supabase project credentials, and no server-side payment webhook. The final checkout button is intentionally held at “Payment setup required” instead of falsely showing a successful payment or generating a fake public link.

The browser stores only a temporary draft in `sessionStorage`. It does not store the recipient's DOB in Supabase or publish a gift. In the next setup step, the DOB must be hashed inside a Supabase Edge Function using a server-side secret; never put the raw DOB or service-role key in browser JavaScript.

## Database foundation

Run `supabase/schema-v29-gifts.sql` in the Supabase SQL Editor in the next setup stage. It creates:
- `gift_orders`: category, exact price, template, personalization, payment state, access mode and unique gift slug.
- `gift_assets`: storage paths for uploaded photos, audio and generated preview images.
- Constraints that enforce ₹499 / ₹999 / ₹1,499 category pricing and public wedding access versus DOB-protected Wishes/Proposal.
- RLS with no public browser write/read policies. Edge Functions will own trusted writes and unlock verification.

## Remaining integration choices for the next stage

- Connect Supabase project URL and anon key in `js/config.js`.
- Choose and configure a payment provider that supports server-side order creation and signed webhook confirmation. Only a verified webhook may set `payment_status='paid'` and activate a gift.
- Add Edge Functions for create-payment, payment-webhook, create-gift, and verify/open-gift.
- Upload photos/music to Supabase Storage and generate a social preview image after payment.
- Add the final `/gift/:slug` route and the payment-success view that displays the actual URL.

## Access policy

- Wishes: password required; recipient DOB in `DDMMYYYY` format.
- Proposal: password required; recipient DOB in `DDMMYYYY` format.
- Wedding Invitation: public; no password required.

The DOB must be treated as a weak, guessable secret. In production, use rate limiting, generic error messages and a server-side hash. For stronger privacy, consider allowing a custom PIN instead of DOB later.
