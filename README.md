# Clouq Solutions — website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: enables contact-form email delivery
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`.

## Where things live

| What | File |
| --- | --- |
| Email, site URL, social links | `src/lib/site.ts` |
| Services / capabilities copy | `src/data/capabilities.ts` |
| Portfolio projects + status labels | `src/data/projects.ts` |
| Process, principles, **team placeholders**, form options | `src/data/content.ts` |
| Design tokens (colours, type scale) | `src/app/globals.css` |
| Logo (placeholder wordmark) | `src/components/layout/Logo.tsx` |
| Coded product previews | `src/components/work/Mockups.tsx` |
| Contact form server action | `src/app/contact/actions.ts` |

## Replacing placeholders

- **Logo** — add the SVG to `public/brand/` and swap the markup in `Logo.tsx`. Replace `src/app/favicon.ico`.
- **Team** — fill in names, designations, experience, skills, stack and links in `team` (`src/data/content.ts`). Add photos to `public/team/` and set `photo: "/team/name.jpg"`.
- **Social links** — set `site.social.linkedin` / `site.social.github`.
- **Project screenshots** — once a product exists, pass `image="/work/flowpilot.png"` to `ProductPreview`, set `status: "live"` and fill `links.demo` / `links.repo`.

## Contact form

The form validates in the browser and again on the server. Delivery uses the [Resend](https://resend.com) HTTP API (no SDK):

- `RESEND_API_KEY` — required to send
- `CONTACT_TO_EMAIL` — receiving inbox (defaults to clouqsolutions@gmail.com)
- `CONTACT_FROM_EMAIL` — a sender on a domain verified in Resend

Without `RESEND_API_KEY`, nothing is sent: the visitor is told so and offered a pre-filled email to clouqsolutions@gmail.com, plus a copy-to-clipboard option.
