# Seeking Perfection — Payment & Finance Setup (V55)

This package adds a Cashfree **sandbox-first** payment integration, server-side payment verification, a signed webhook, compliance information pages, and optional Google Sheets payment-row sync. It does not activate live payments automatically. Cashfree merchant approval, KYC, live credentials, and deployment are still required.

## 1. Deploy the static site

- Deploy this folder to Netlify with publish directory `.` (the root contains `index.html`).
- Set `PUBLIC_SITE_URL` later to the exact deployed HTTPS URL, without a trailing slash.
- Public Contact, Privacy, Refund & Cancellation, and Terms pages have been populated with the operator/contact details supplied for this build. Verify that both listed email addresses and the WhatsApp number are monitored and that the policies match your actual fulfilment and data practices before submitting for merchant review.
- Do not claim a phone number, legal entity, address, GSTIN, or registration that you do not have.

## 2. Apply the Supabase migration

Run the existing schema files in the order your project originally requires, including `schema-v29-gifts.sql`, then run:

`supabase/payment-finance-migration.sql`

This adds `gift_payload` and the private Google Sheets sync ledger. The migration also creates an expenses table, but it does not magically discover expenses; an authorised bank feed, invoice mailbox, or expense source must be connected for automated expense ingestion.

## 3. Cashfree sandbox credentials

In Cashfree Dashboard, use Sandbox API keys first. Do not put the Client Secret in `js/config.js`, HTML, GitHub, or any browser code.

Set Supabase Edge Function secrets (Dashboard → Edge Functions → Secrets, or Supabase CLI):

- `CASHFREE_CLIENT_ID`
- `CASHFREE_CLIENT_SECRET`
- `CASHFREE_ENV` = `sandbox` (switch to `production` only after Cashfree approves the merchant account)
- `PUBLIC_SITE_URL` = your deployed HTTPS site URL
- `DOB_HASH_PEPPER` = a long random secret (at least 32 random characters)
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only)

Deploy:

```bash
supabase functions deploy create-payment
supabase functions deploy verify-payment
supabase functions deploy cashfree-webhook --no-verify-jwt
```

Cashfree webhook URL:

`https://YOUR_PROJECT_REF.supabase.co/functions/v1/cashfree-webhook`

In Cashfree Sandbox, subscribe to payment success and failure events and set that URL. The webhook verifies Cashfree's HMAC signature before updating an order. The browser return page independently checks the order with Cashfree server-side; a browser redirect alone never marks an order paid.

## 4. Google Sheets payment sync (optional until credentials are added)

Create a Google Spreadsheet and a tab named exactly `Payments`. Put these headers in row 1:

`Paid At | Order Code | Category | Template | Sender | Recipient | Amount INR | Provider | Provider Payment ID | Status | Gift Path`

Create a Google Cloud service account with Google Sheets API enabled. Share the spreadsheet with the service account's `client_email` as Editor. Add these Supabase secrets:

- `GOOGLE_SERVICE_ACCOUNT_JSON` = complete service-account JSON (keep private)
- `GOOGLE_SHEET_ID` = the ID between `/d/` and `/edit` in the spreadsheet URL
- `INTERNAL_SYNC_TOKEN` = a separate long random secret

Deploy:

```bash
supabase functions deploy sync-payment-sheet --no-verify-jwt
```

Payment rows are appended after a verified successful payment. The sync ledger prevents normal webhook retries from creating duplicate rows. If Google Sheets is not configured, payments still remain in Supabase; sheet sync is skipped.

## 5. What is and is not automated in this package

- Payment order creation: wired to Cashfree Sandbox.
- Payment confirmation: signed webhook plus server-side order verification on return.
- Supabase order record: created before checkout; paid status only after provider confirmation.
- Payment Google Sheet row: implemented when Google service-account secrets and `Payments` tab are configured.
- Monthly totals / 70:30 split: can be calculated with spreadsheet formulas from payment and expense rows; this package does not yet create the dashboard formulas automatically.
- Expenses: an expenses table is prepared, but expenses cannot be auto-detected without a data source such as a bank feed, connected accounting app, or invoice/receipt mailbox. No source credentials or bank connector were supplied.
- Gift page renderer and asset delivery: not yet complete. The webhook reserves a unique gift slug and marks the paid order active, but this ZIP does not yet render every template from its saved personalisation payload or upload the selected local photos/audio. Do not advertise fully automatic gift delivery until that renderer and asset upload flow is implemented and tested.

## 6. Test before switching live

1. Deploy the functions and configure sandbox secrets.
2. Place a test order for each category and confirm the fixed price.
3. Test success, failure, user drop-off, duplicate webhook, and closing the browser after payment.
4. Confirm the order remains pending until Cashfree confirms it.
5. Confirm Google Sheet rows append once when configured.
6. Only after Cashfree merchant approval and successful end-to-end tests, set `CASHFREE_ENV=production` and use Live API credentials.

Never commit service-role keys, Cashfree secrets, Google service-account JSON, or internal sync tokens to GitHub.
