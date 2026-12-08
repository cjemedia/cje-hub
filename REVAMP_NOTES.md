# Website Revamp: Implementation Notes

Branch: `revamp/website-repositioning`. Source brief: Website Revamp Prompt (Ciara, 2026-12-07).
This is a strategic repositioning of the existing site, not a rebuild. All backend
functionality (auth, portal, bookings, payments, admin, Supabase data) is preserved.
No legacy pages were deleted.

## What changed

- **Homepage (`app/page.tsx`)** rebuilt to the brief: hero ("Where creativity meets
  strategy." with Ciara's existing authentic portrait `/images/cje19.png`), credibility
  strip, The World of CJE (four pathways), Meet Ciara J. ("Cool girls have cool jobs."),
  Selected Work (four featured projects with prominent results), Upcoming Experiences
  (live from the approved `events` table; past events drop off automatically),
  Stay Connected (Marketing Mondays, Cool Girls Have Cool Jobs, Lifestyle Diaries),
  final CTA ("Ready to Build?").
- **Removed unverified homepage stats** (50+ Brands Elevated, 100+ Happy Clients,
  25+ Events Hosted). Replaced with the two approved results from the brief.
- **Portfolio (`/work`)**: filterable by Marketing & Brand Strategy, Event Experiences,
  Speaking & Hosting. Editorial cards with circular image frames, role/host/location,
  reusable impact-metric component, category CTAs that prefill the inquiry form with
  the service type and source project (`/booking?type=...&project=...`).
- **New pages**: `/about`, `/experiences` (CJE Experiences with inquiry path),
  `/speaking` (formats, signature topics including "Beyond the Brand", speaking work).
- **Navigation**: Home, About, CJE Media, CJE Experiences, Speaking, The Branding Lab
  (external), Partnerships. Primary CTA: Let's Work Together. Client Portal kept.
- **Typography**: Antonio (headlines) + Montserrat (body) loaded via `next/font`,
  scoped to revamp pages via `font-display` / `font-body`. Portal screens keep Inter.
- **Portfolio data layer (`lib/portfolio.ts` + `lib/portfolio-data.ts`)**: reads published rows from the new
  `portfolio_projects` table with the browser client via the `fetchAllRows` helper. No seed fallback:
  an empty or missing table renders nothing. Admin reads/writes go through `/api/admin/portfolio`
  (service role client after the shared admin auth check); uploads use `/api/admin/portfolio/upload`.
- **Migration (`supabase/portfolio-projects-migration.sql`)**: creates
  `portfolio_projects` with RLS (public read of published rows, admin-only writes via
  `public.is_admin()`), seeds the ten approved projects. Safe to re-run.
- **Admin (`/admin/portfolio`)**: add/edit/delete/archive projects, categories, roles,
  hosts, locations, metrics (with approximate flag), external links, image upload
  (to the `event-images` storage bucket) or URL, alt text, homepage/result featuring,
  sort order, draft/published status. Sidebar link added.
- **Sitemap** updated with the new routes. Booking form now accepts a `project`
  parameter and prefills the inquiry notes.

## Missing assets (needed before production publish)

Client logos and official flyers were not in the repo. Cards render no image
block until a real asset is uploaded. Upload the real assets in
Admin → Portfolio (or drop files in `public/images/portfolio/` and set the URL):

- Logos: Southern Belle Beach Venue, Girls' Girls The Brand, Tight Squeeze Acai Bar,
  Collective Realty Co., NFL Hall of Fame College & Career Event
- Flyers: Houston Holiday Pilates Experience, Breathe & Bloom, Aligning with Purpose,
  Branding & Social Media Audit Workshop, Ladies in Business
- Credibility-strip logo artwork (brief references logos attached to an email;
  the strip renders only when logo assets exist in portfolio data, otherwise nothing)

## Decisions still needed from Ciara

1. **Tiffany blue**: brief uses `#bfe5ef` for portfolio sections and `#81D8D0`
   elsewhere. Both are in the patch. Confirm the official swatch(es).
2. **Typography**: brief says Antonio + Montserrat; older project instructions say
   Playfair Display. Patch follows the brief. Confirm font licensing.
3. **Metrics**: Southern Belle (3 tour bookings in one week) and Girls' Girls
   (~233% growth) are treated as approved per the brief. Confirm before publish.
4. **Legacy routes kept, not deleted**: `/coaching` (Purpose Accelerator vs Branding
   Lab decision), `/tools`, `/events` (now overlaps `/speaking`; consider redirecting
   or repurposing as the events listing), `/demos/*` (fictional demo pages with
   placeholder pricing; archive or noindex decision needed), `/airbnb-marketing`,
   `/connect-with-ascend`, `/business-resources`, `/content-days`, `/brand-strategy`.
5. **Security**: apply CJE Hub security Batch 1 before relying on admin write access
   for the portfolio table (the `is_admin()` role-escalation issue).

## Deploy in GitHub Codespaces

1. Open the repo in Codespaces on branch `revamp/website-repositioning`
   (or apply the patch: `git checkout -b revamp/website-repositioning && git apply cje-website-revamp.patch`).
2. `npm ci`
3. Copy env vars into `.env.local` (Supabase URL/anon key, service role, Resend, Stripe, Google).
4. Run `supabase/portfolio-projects-migration.sql` in the Supabase SQL editor.
5. `npm run build` then `npm run dev` and review at the forwarded port.
6. Push the branch; Vercel creates a preview deployment. Review the preview with Ciara.
7. Upload the missing logos/flyers in Admin → Portfolio on the preview, confirm metrics.
8. Merge to `main` only after Ciara approves the staging preview. Production deploys via Vercel.
