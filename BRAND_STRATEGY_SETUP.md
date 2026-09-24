# Brand Strategy: Questionnaire + Strategy Builder

Private brand strategy system inside CJE Hub. Design follows `public/brand-is-you.html`
(cream, ink, tiffany, Anton + Caveat + Inter, notebook cards, sticky-note tabs).

## Deploy order

1. **Supabase SQL editor:** run `supabase/brand-strategy-migration.sql`
   (2 tables, RLS locked to service role, private `brand-strategy` storage bucket).
2. **Supabase SQL editor (optional):** run `supabase/brand-strategy-seed-dashi.sql`
   to create Dashi Jenkins' questionnaire with all pre-filled answers.
3. **Local:** `npm run verify` (types, copy rules, API auth audit, production build).
4. Push the branch, then merge to `main` for Vercel to deploy.

No new environment variables. It uses the existing `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` and
(optional) `NEXT_PUBLIC_SITE_URL`.

## Flow

| Step | Where | What happens |
|---|---|---|
| Create | Admin > Brand Strategy > New Questionnaire | Name, email, question set |
| Pre-fill | Pre-fill Questionnaire tab | Autosaves. Client sees these marked "Pre-filled for you" |
| Send | Copy client link | First copy marks it Sent. Link: `/brand-strategy/q/[token]` |
| Client fills | Private link | Autosaves every change, 8-step progress, required checks, confirmation screen |
| Submit | Client | Answers frozen in `submitted_answers`, private strategy draft created, email to media@ciarajevans.com |
| Build | Strategy Builder tab | CLIENT INPUT (locked) beside CJE STRATEGY (editable) for all 21 sections |
| Publish | Status: Draft > In Review > Final | Final creates `/brand-strategy/blueprint/[token]`. Nothing is sent automatically |
| PDF | Blueprint page > Download PDF | Browser print, Save as PDF |

## Editing copy

- Questions, section reminders and "Be ___" values: `lib/brand-strategy/questions.ts`
- Welcome, confirmation and Blueprint copy: `lib/brand-strategy/copy.ts`
- Strategy section list + guidance: `lib/brand-strategy/sections.ts`

Lines marked `NEW COPY` were written for the build and need Ciara J.'s review.

## Section text formatting (Strategy Builder)

- Blank line = new paragraph
- `- ` = bullet
- `## ` = small heading
- `> ` = large pull quote
