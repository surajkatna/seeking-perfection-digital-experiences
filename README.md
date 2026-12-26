# Seeking Perfection — Digital Experiences

A lightweight static website built with **HTML, CSS and vanilla JavaScript**. Supabase integration is intentionally deferred until the client-provided template ZIPs have been reviewed and added.

## Project structure

- `index.html` — public landing page
- `assets/` — images and other static assets (keep `Heroimage.png` here)
- `css/` — styling and responsive visual system
- `js/` — interactions and page behaviour
- `pages/` — order, login, admin and client dashboard screens
- `w/` — dynamic public experience route placeholder
- `supabase/` — reserved for the later database schema and integration
- `_redirects` — static-host routing rules

## Run locally

Open `index.html` with VS Code Live Server. The landing page currently uses a remote wedding hero photograph as a visual fallback. Place your own `Heroimage.png` in `assets/` when ready; the next visual pass can switch the hero to that local asset.

## Current interactions

- Responsive mobile navigation
- Scroll progress indicator and glass navigation state
- Scroll-triggered section reveals
- Floating hero particles and petals
- Gentle desktop hero depth effect
- Button ripple feedback and subtle cursor sparkles
- Reduced-motion and touch-device handling

## Next phase

Add and inspect the 4–5 supplied template ZIPs, normalize their assets and page structure, then connect the resulting template library to Supabase Auth, Database, Storage and Row Level Security. No Supabase credentials are required for the current static preview.


## V15 template update
Two supplied New Year wishes templates have been added: Starlight 2027 (V3) and Sweet 2027 Scrapbook (V2). Wishes selector now lists the 5 existing wishes designs plus these 2 additions. Template gallery uses 4/3/2/1 responsive columns.


## V16 — mobile layout, template carousel and category pricing
- Wishes collection: ₹499; Proposal collection: ₹999; Wedding invitation collection: ₹1,499.
- Template selection is now a large slide-style preview with previous/next arrows and position dots; no individual template prices or payment choices appear in the template gallery.
- Category pricing is repeated in the final order summary only; checkout remains an enquiry/request flow and does not collect online payment.
- Supplied Heroimage.png and 4steps.png are used as section backgrounds; 4steps.png is no longer rendered as a foreground image. specialbackground.png is retained for the experiences scene.
- Mobile occasion cards use a consistent two-column grid and template previews stack cleanly on small screens.


## V17 — Public live template catalogue and alignment
- Replaced decorative mood/poster cards with six public live website previews.
- Proposal and wedding collections now each contain six designs.
- Added actual standalone responsive HTML/CSS/JS template pages for every catalog entry that previously had only a label.
- Template carousel now displays the selected website itself in an iframe; removed poster artwork as a substitute preview.
- Category pricing remains Wishes ₹499, Proposal ₹999 and Wedding ₹1,499. Removed the price label from the template-selection screen.
- Balanced the desktop/mobile occasion cards and template preview carousel.

### V21 preview update
Public template cards now calculate the template document's full rendered height and scale the entire page into the preview card. This prevents long template pages from showing only their first cropped viewport.


## V26 UI and responsive fixes
- Featured live website templates on the homepage now use a swipeable horizontal slider with previous/next controls rather than a grid.
- The mobile product/occasion showcase now contains six cards and uses an even two-column layout.
- The mobile category cards no longer single out the wedding card with a larger centered size.
- All three category prices (₹499 / ₹999 / ₹1,499) remain visible together in a compact three-column mobile row.
- Footer mobile columns are aligned, with the closing note centered full-width.
- Added a site favicon and removed references to unavailable bundled `.m4a` files that caused 404 errors; music can be added by the customer through their own upload flow.


V27: Added an eighth Thank You experience tile (mapped to Wishes), converted featured live templates to a horizontal snap carousel, and refined the three category pricing cards for desktop/mobile.

## V29 automated gift flow foundation
See `GIFT-FLOW-SETUP.md` and `supabase/schema-v29-gifts.sql`. This version captures the intended access rules (Wishes/Proposal use recipient DOB; Wedding is public) and prepares the order schema. Payment and automatic URL activation are intentionally not marked live until Supabase and a payment provider webhook are configured.


V32: Restored Step 2 preview sizing. Removed the forced 720px iframe width and kept the preview responsive with native iframe scrolling. Outer page scrolling remains native.


## Admin Control Centre (V33)
- Open `pages/admin.html` after signing in with an account whose `profiles.role` is `admin`.
- Run `supabase/admin-control-schema.sql` in the Supabase SQL editor after the base schema.
- The panel manages category prices, template metadata/visibility, orders and gift-link records, homepage copy, and store settings.
- The template folder slug must match an existing `templates/<slug>/index.html` folder for a real design to render. Adding metadata alone does not upload new HTML/CSS/JS files.
- Payment processing and automatic gift creation are not active until their secure Edge Functions/webhooks are connected.

## V35 Admin responsive visual refresh
- Reworked the admin control room layout for desktop, tablet and mobile.
- Mobile navigation now uses a clean two-column grid instead of a clipped horizontal strip.
- Improved spacing, readable type scale, panels, forms, tables and responsive template rows.
- Preserved the existing admin IDs, tabs and JavaScript hooks.
\n\n## V36 Admin sign-in\nUse `pages/admin-login.html` for administrator authentication. There is no customer login or customer dashboard; customers receive a shareable gift link after purchase. Admin routes verify the authenticated user role from `profiles` and redirect unauthenticated/non-admin users to the admin sign-in page. Supabase browser config is in `js/config.js` and contains only the publishable key.\n
### V39 admin interface update
- Replaced the always-visible mobile admin navigation with a compact dropdown menu.
- Kept desktop admin navigation as a persistent sidebar.
- Recent orders and full orders remain real HTML tables on desktop; on narrow screens each table row becomes a labelled responsive record, with no horizontal slider or clipped columns.


## Supabase catalogue + admin permission repair (V40)

If the Admin Dashboard shows 0 designs or reports `permission denied for table gift_orders`, run `supabase/repair-admin-and-seed-catalogue.sql` once in the Supabase SQL Editor while signed in as the project owner. It grants the required authenticated table privileges, switches admin RLS checks to the existing `public.is_admin()` helper, seeds the 22 real entries from `templates.json`, and prints category counts (10 wishes, 6 proposal, 6 wedding).

## V42 — Template-specific personalization fields
- Step 3 now adapts its form to the selected template category/design.
- Wedding invitations request wedding date, ceremony time, venue, address and optional RSVP/family details; they do not request recipient DOB or a secret message.
- Proposal designs include optional proposal location and question fields, plus the private recipient DOB.
- Standard wishes keep the shorter wishes form; New Year designs additionally offer a New Year wish and a shared goal.
- Template-specific extra details are saved in the local pending-gift draft and shown in the final review summary.
- Photos and music remain optional.


## V43 — Two inspected royal wedding templates
- Added `the-royal-card` and `royal-radhika-invitation` with their original HTML, CSS and JavaScript.
- Added per-template form schemas based on the actual sections and interactions found in each supplied template.
- Run `supabase/add-two-royal-wedding-templates.sql` once to expose both designs in the live Supabase catalogue.
- The Royal Card form covers couple/family names, wedding date, venue/location, invitation wording, four function schedules and RSVP contact.
- Royal Heritage Invitation additionally covers muhurat, four itinerary events, dress-code note, RSVP deadline and up to six photo memories. Both source templates use their own built-in audio interaction, so the upload-song field is hidden for these designs.


## V44 — Live template preview scrolling
- Hides visible scrollbars inside embedded template previews while preserving mouse-wheel and touch scrolling.
- Keeps the complete original template page loaded in the preview rather than replacing it with a single-section mockup.


### V45 — Full-section template previews
Live template previews now bypass opening-cover screens where present, revealing the complete page flow. All original sections remain in document order and can be explored by scrolling inside the preview; scrollbars stay hidden. This is preview-only and does not alter the customer-facing template files.


## V46 — Category-first template collections

The homepage now shows one featured live template for Wishes, Proposal, and Wedding. Selecting a collection opens a modal slider populated from `templates.json` with only that category’s templates. Customers can navigate by arrows, dots, keyboard, or touch swipe, then choose a design to continue to the existing order flow. Catalogue counts are derived from the included manifest entries (10 wishes, 6 proposals, 8 weddings; 24 total).


## New Wishes template: Moonlit Rose 2027
- Added from the supplied NYV4 ZIP under `templates/moonlit-rose-2027/`.
- Added to the Wishes catalogue and template-specific personalization schema.
- Run `supabase/add-moonlit-rose-2027.sql` to add it to the live Supabase catalogue.
- The supplied NYV4 archive did not include the referenced `songs/` audio files or `couple.jpg`; those references remain fallbacks/placeholders and should be replaced/uploaded before production.


## V54 — Client-facing template UX finishing pass
Reviewed all 32 template HTML/CSS entry points and applied per-template finishing styles. Original template palettes, content, and JavaScript interactions are preserved; this pass focuses on responsive composition, readable typography, card rhythm, media sizing, accessible controls, and mobile layouts.


### New Year Wishes: Sakura Love Café 2027
- Template folder: `templates/sakura-love-cafe-2027/`
- Supabase catalogue migration: `supabase/add-sakura-love-cafe-2027.sql`
- Run that migration once in Supabase SQL Editor to make the template appear in the Wishes catalogue.
- The supplied ZIP did not include its referenced audio files, so the template is shipped with an empty music playlist rather than broken audio paths.
