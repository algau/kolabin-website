# Kolabin Website — Design Spec

**Date:** 2026-05-17
**Status:** Draft for implementation
**Owner:** Aldrian Gautama

## 1. Context

Kolabin is a services company offering:

- **AI Implementation** — automation, agent deployment, AI workflows
- **Tech Solutions** — custom internal software (ERP, CRM) for businesses

This spec defines the marketing website at **kolabin.com** to drive lead generation, demonstrate capability, present productized offerings with pricing anchors, and build authority via content. The site is bilingual (Bahasa Indonesia / English), mobile-first, and visually modern-minimalist.

The primary target audience is **SME owners in Indonesia / SEA**. Tone is practical, ROI-focused, and accessible to non-engineering buyers while signaling technical credibility.

The owner must be able to **edit content and publish blog posts from anywhere** without involving a developer — handled by an embedded Sanity Studio at `/studio`.

## 2. Goals

1. Convert visitors into **booked consultations** (primary CTA on every page)
2. Build trust through **case studies** and clear **service descriptions**
3. Communicate value of two distinct service lines without confusing the buyer
4. Provide pricing anchors so prospects self-qualify before booking
5. Establish content surface (blog, FAQ) for SEO and ongoing inbound
6. Read excellently on mobile — most SME owners in SEA will visit from a phone

## 3. Non-goals

- E-commerce, account/login, gated content, or paywalls
- Customer dashboards, admin panels, or any in-product UI
- Multi-author CMS — content is authored as MDX files in-repo for v1
- Real-time chat / live agent. WhatsApp FAB satisfies this for v1.
- Newsletter platform integration (deferred to v1.1)

## 4. Tech stack

- **Framework:** Next.js 15 (App Router), TypeScript
- **Styling:** Tailwind CSS, shadcn/ui components, Lucide icons
- **i18n:** `next-intl` for routing, dictionaries, and date/number formatting
- **CMS:** **Sanity** (hosted) — Studio embedded at `/studio`, content delivered via GROQ queries. Free tier sufficient for this site.
- **Fonts:** Inter (variable) via `next/font/google`
- **Forms / Email:** Next.js Server Actions → Resend SDK for transactional email
- **Booking:** Cal.com embed (alternative: Calendly) on `/contact` and modal triggers
- **Messaging:** WhatsApp Click-to-Chat link (`wa.me/<number>`) with bilingual pre-filled message
- **Analytics:** Plausible (privacy-friendly, no cookie banner needed)
- **Hosting:** Vercel
- **Package manager:** pnpm
- **Linting / formatting:** ESLint + Prettier + Tailwind plugin

**Alternative if you prefer git-based content (no external service):** swap Sanity for **Keystatic**. Content lives as MDX/JSON in the repo, admin UI runs at `/keystatic`, edits commit to GitHub. Free, no DB, but requires the editor to have a GitHub account.

## 5. Site architecture

### 5.1 i18n routing

- Locales: `id` (default), `en`
- URL shape: `/[locale]/<path>`
- Root `/` redirects to user's locale based on cookie → Accept-Language header → fallback `id`
- Language toggle in nav and footer; preserves current path when switching

### 5.2 Route tree

```
/[locale]
  /                                    Home                    [Tier 1]
  /services                            Services overview        [Tier 1]
  /services/ai-implementation          AI Implementation detail [Tier 1]
  /services/tech-solutions             Tech Solutions detail    [Tier 1]
  /about                               About / Team             [Tier 1]
  /contact                             Contact + booking        [Tier 1]
  /work                                Case studies index       [Tier 2]
  /work/[slug]                         Case study detail        [Tier 2]
  /pricing                             Pricing                  [Tier 2]
  /blog                                Blog index               [Tier 3]
  /blog/[slug]                         Blog post                [Tier 3]
  /faq                                 FAQ                      [Tier 3]
```

**Tier definitions:**
- **Tier 1 (launch-blockers):** fully designed and polished with placeholder copy
- **Tier 2 (empty-state ready):** routes and components exist; render graceful empty states until real content lands
- **Tier 3 (optional MVP):** ship with one placeholder entry / five generic FAQs; can be hidden from nav if not ready

### 5.3 Folder layout

```
src/
  app/
    [locale]/
      layout.tsx                  root locale layout (nav, footer, intl provider)
      page.tsx                    Home
      services/
        page.tsx                  Services overview
        ai-implementation/page.tsx
        tech-solutions/page.tsx
      about/page.tsx
      contact/page.tsx
      work/
        page.tsx                  Case studies index
        [slug]/page.tsx
      pricing/page.tsx
      blog/
        page.tsx
        [slug]/page.tsx
      faq/page.tsx
    api/
      contact/route.ts            Contact form handler (or use server action)
      revalidate/route.ts         Sanity webhook → revalidateTag()
    studio/[[...tool]]/page.tsx   Embedded Sanity Studio (separate from [locale])
    sitemap.ts
    robots.ts
  components/
    ui/                           shadcn primitives
    sections/                     Page section blocks (Hero, ServicesPreview, ...)
    layout/                       Nav, Footer, LanguageToggle, WhatsAppFAB, MobileNav
    portable-text/                Sanity Portable Text renderers (Image, Callout, Code, ...)
  sanity/
    schemas/                      All schema definitions (service, caseStudy, blogPost, ...)
    config.ts                     Sanity Studio config
    structure.ts                  Custom Studio navigation structure
  lib/
    sanity/
      client.ts                   Sanity client (server + browser)
      queries.ts                  GROQ queries
      image.ts                    @sanity/image-url helper
    i18n/                         next-intl config, locale helpers
    seo/                          metadata builder, JSON-LD helpers
    analytics.ts                  Plausible wrapper
  messages/
    id.json, en.json              UI strings (nav, footer, form labels — non-CMS UI text)
  styles/
    globals.css                   Tailwind base + design tokens
public/
  images/                         logos, og defaults, favicons (CMS uploads go to Sanity CDN)
  favicons/
```

## 6. Visual system

### 6.1 Color tokens

| Token | Value | Use |
|---|---|---|
| `ink` | `#0A0A0A` | Primary text, primary buttons, logo wordmark |
| `paper` | `#FFFFFF` | Default background |
| `cream` | `#FAFAF7` | Alt section background |
| `mute` | `#6B6B66` | Body secondary, captions |
| `line` | `#E8E8E3` | Borders, dividers |
| `accent` | `#2D5BFF` | Links, focus rings, accent highlights ("Kolabin Blue") |
| `accent-soft` | `#EEF1FF` | Accent backgrounds (badges, callouts) |
| `success` | `#0F8B7E` | Form success states |
| `danger` | `#C2410C` | Form error states |

Tailwind config extends `theme.colors.brand` with the above. shadcn `--background`, `--foreground`, `--primary`, etc., are remapped to these tokens in `globals.css`.

### 6.2 Typography

- Single family: **Inter** (variable), loaded via `next/font/google` with `display: 'swap'`
- Weights used: 400, 500, 600, 700
- Display sizes (clamp-based for fluid scaling):
  - h1: `clamp(2.5rem, 6vw, 4.5rem)`, weight 600, tracking `-0.025em`
  - h2: `clamp(2rem, 4vw, 3rem)`, weight 600, tracking `-0.02em`
  - h3: `clamp(1.25rem, 2vw, 1.5rem)`, weight 600
- Body: 1rem mobile, 1.125rem desktop, line-height 1.6, weight 400
- Eyebrow labels: `text-xs uppercase tracking-wider`, weight 500, color `mute`

### 6.3 Layout & spacing

- Container: `max-w-6xl mx-auto px-6 md:px-8`
- Section rhythm: `py-16 md:py-24 lg:py-32`
- Grid gaps: `gap-6 md:gap-8`
- Border radius: `rounded-md` (inputs), `rounded-xl` (cards), `rounded-full` (CTAs, pills)
- Shadows: minimal — only `shadow-sm` on hover-elevated cards. No drop shadows on hero or sections.

### 6.4 Components from shadcn

Generate: Button, Input, Textarea, Label, Card, Badge, Accordion, Tabs, Sheet, Dialog, Sonner (toast), Separator, Form (react-hook-form integration). Theme overrides go in `components.json` and CSS variables in `globals.css`.

### 6.5 Iconography

Lucide React. Set default stroke-width to 1.75 globally via wrapper component for refinement.

### 6.6 Motion

- Section entrance: fade + 8px translate-y on scroll into view (Framer Motion `whileInView`, threshold 0.2, once)
- Hover: opacity and color transitions only, 150ms ease-out. No scale or shadow growth.
- Page transitions: default Next router behavior, no custom transitions in v1

## 7. Page blueprints

Each page below lists the section stack from top to bottom. All pages share Nav + Footer.

### 7.1 Home (`/[locale]/`)

1. **Nav** — logo left, links center (Services / Work / Pricing / Blog / About), language toggle + "Book a call" button right
2. **Hero** — eyebrow ("AI Implementation · Tech Solutions"), 2-line headline, 1-sentence sub, primary CTA ("Book free consultation") + secondary ("See our work")
3. **Trust strip** — placeholder logo row ("Trusted by teams at") with 5–6 monochrome client logos. Hidden via flag if no logos exist.
4. **Services preview** — two-card grid: "AI Implementation" and "Tech Solutions" with 3 sub-services each + "Learn more" link
5. **How we work** — 4-step process (Discover → Design → Build → Deploy) as a horizontal timeline on desktop, vertical on mobile
6. **Featured case studies** — up to 3 cards from `/work`. Falls back to "Coming soon" block when empty.
7. **Pricing teaser** — 3 tiers as compact cards with "starting from" prices + "See full pricing" link
8. **FAQ teaser** — 4 most relevant questions in accordion + "See all" link
9. **CTA band** — full-width section with single bold CTA: "Ready to start? Book a 30-min consultation."
10. **Footer**

### 7.2 Services overview (`/[locale]/services`)

1. **Page hero** — title, sub-headline, anchor links to the two service detail pages
2. **AI Implementation summary card** — 3-bullet value prop + sub-service list + "Learn more"
3. **Tech Solutions summary card** — same structure
4. **Process** — reuse "How we work" component from Home
5. **CTA band**

### 7.3 Services — AI Implementation (`/[locale]/services/ai-implementation`)

1. **Page hero** — title, eyebrow ("AI Implementation"), sub-headline
2. **What we deliver** — grid of sub-services (starting list, easily edited in `services.ts`): AI Automation, AI Agents, RAG / Knowledge Systems, AI Workflows, Model Fine-tuning, Integration with existing tools
3. **Use cases** — 3 short scenarios (customer support agent, internal knowledge search, sales pipeline automation) with outcome metrics
4. **Process** — same 4-step component
5. **FAQ excerpt** — 5 relevant questions (filtered from `/faq` by tag `ai`)
6. **CTA band**

### 7.4 Services — Tech Solutions (`/[locale]/services/tech-solutions`)

1. **Page hero**
2. **What we build** — grid (starting list, easily edited in `services.ts`): ERP systems, CRM systems, Internal dashboards, Workflow tools, API integrations, Custom platforms
3. **Use cases** — 3 short scenarios (inventory ERP, sales CRM, ops dashboard) with outcome framing
4. **Process** — same component
5. **FAQ excerpt** — tag `tech`
6. **CTA band**

### 7.5 About (`/[locale]/about`)

1. **Page hero** — short brand story (2–3 paragraphs): why Kolabin exists, what "kolaborasi" (collaboration) means in our practice
2. **Team grid** — placeholder portraits, name, role, 1-line bio. Sourced from `content/team.ts`.
3. **Values** — 3-card grid: Practical · Transparent · Long-term partnership
4. **CTA band**

### 7.6 Contact (`/[locale]/contact`)

1. **Page hero** — "Let's talk" headline, 1-sentence sub
2. **Two-column layout** (single column on mobile):
   - **Left:** contact form (Name, Company, Email, WhatsApp number, "What do you need?" textarea, optional budget range select, submit)
   - **Right:** booking embed (Cal.com inline, 30-min consultation slot) + WhatsApp link + email
3. **Office info** — address, hours (if applicable), placeholder map (static image, link out to Google Maps)

Form behavior: Server Action validates with Zod → sends email via Resend → returns success/error → Sonner toast. Submissions logged to console for v1; can be wired to a Sheet or DB later.

### 7.7 Case studies index (`/[locale]/work`)

1. **Page hero** — "Selected work" headline, sub
2. **Grid of case studies** — card per MDX entry showing thumbnail, client, 1-line outcome, tags
3. **Empty state** (when no entries): a polished block explaining "Case studies coming soon. Here's how we typically work" with the Process component and a CTA.

### 7.8 Case study detail (`/[locale]/work/[slug]`)

Driven by Sanity `caseStudy` document. Layout:

1. **Header** — client, project title, 1-line outcome, tags (service line, industry)
2. **Hero image** — placeholder screenshot or visual
3. **Body** — structured MDX: Challenge → Approach → Solution → Results (with metric callouts)
4. **Next case** — link to next/previous case study
5. **CTA band**

### 7.9 Pricing (`/[locale]/pricing`)

1. **Page hero** — "Transparent pricing" sub: "Project-based engagements. Prices are starting points; final scope is quoted after a discovery call."
2. **Tier grid** — 3 cards: Starter, Growth, Custom. Each card lists "starting from IDR X" + 4–6 included items + CTA ("Book a call to scope").
3. **Comparison table** — feature matrix across tiers (collapsible on mobile)
4. **FAQ excerpt** — pricing/billing-related questions
5. **CTA band**

### 7.10 Blog index (`/[locale]/blog`)

1. **Page hero** — "Insights" or "Blog"
2. **Post grid** — cards (cover, title, excerpt, date, tag)
3. **Empty state** — "First posts coming soon" block with newsletter signup placeholder (form non-functional in v1 — text only)

### 7.11 Blog post (`/[locale]/blog/[slug]`)

Driven by Sanity `blogPost` document. Layout:

1. **Header** — title, eyebrow tag, date, reading time, author
2. **Body** — Sanity Portable Text rendered with prose styles, code blocks with syntax highlighting (`shiki`), images served from Sanity CDN via `next/image`
3. **Author bio** — small block at end
4. **Related posts** — 3 cards
5. **CTA band**

### 7.12 FAQ (`/[locale]/faq`)

1. **Page hero**
2. **Search/filter** — input + tag chips (All · AI · Tech · Pricing · Process)
3. **Accordion list** — grouped by tag. Sourced from `content/faq.ts`.
4. **Still have questions?** — CTA band linking to contact

### 7.13 Shared components

- **Nav** — sticky on scroll with backdrop-blur, collapses to Sheet on mobile (hamburger → drawer with full menu + language toggle + CTA)
- **Footer** — 4-column grid (desktop): logo + tagline / Services / Company / Contact + socials. Language toggle, copyright, year.
- **WhatsAppFAB** — fixed bottom-right floating circle, visible on mobile, on all pages. Hidden when contact form is on screen.
- **CTA band** — reusable section: headline + primary CTA + optional secondary
- **PageHero** — reusable: eyebrow + h1 + sub + optional CTA pair
- **ProcessTimeline** — 4-step component, used on Home + Services pages
- **ServiceCard** — used on Home + Services overview
- **CaseStudyCard** — used on Home featured + Work index + Related
- **EmptyState** — props: title, body, optional CTA. Used on Work, Blog, Pricing fallbacks.

## 8. Content model (Sanity-driven)

All structured content lives in **Sanity**, queried at build/request time via GROQ. The Sanity Studio is embedded in this Next.js app at `/studio` (separate auth from the public site).

### 8.1 Sanity setup

- Sanity project + dataset (`production`) created via Sanity CLI
- Studio embedded using `next-sanity` + `sanity` packages
- Studio route protected by Sanity's own auth (Google / email login per editor)
- Schemas defined in `sanity/schemas/`
- Content delivered via GROQ queries in `lib/sanity/queries.ts`
- Image handling via `@sanity/image-url` — Sanity-hosted CDN, on-the-fly transforms

### 8.2 Bilingual strategy

Field-level translation: every translatable field is an object `{ id: string; en: string }`. Studio uses Sanity's [Internationalized Array](https://www.sanity.io/plugins/internationalized-array) plugin so editors see both language inputs side-by-side. Slugs are language-independent (shared between id/en versions).

### 8.3 Schemas

**`service`** (singleton-style; two documents: `ai-implementation`, `tech-solutions`)
- `slug`, `title` (i18n), `tagline` (i18n), `heroImage`
- `subServices`: array of `{ title (i18n), description (i18n), icon (string from Lucide names) }`
- `useCases`: array of `{ title (i18n), description (i18n), outcomeMetric (i18n, optional) }`

**`caseStudy`**
- `slug`, `client`, `title` (i18n), `oneLineOutcome` (i18n)
- `serviceLine` (reference to `service`), `industry` (string), `tags` (array of strings)
- `coverImage`, `publishedAt`, `featured` (boolean)
- `metrics`: array of `{ label (i18n), before (i18n), after (i18n) }`
- `body`: structured content using these block types:
  - `challenge` (rich text, i18n)
  - `approach` (rich text, i18n)
  - `solution` (rich text, i18n)
  - `results` (rich text, i18n)
  - `metricCallout` (label i18n, value i18n)
  - Standard rich-text blocks (paragraph, heading, image, list, code)

**`blogPost`**
- `slug`, `title` (i18n), `excerpt` (i18n)
- `publishedAt`, `author` (reference to `teamMember`), `tags` (array)
- `readingTime` (computed at query time from body word count)
- `coverImage`
- `body`: rich text (i18n) with image, callout, and code block types

**`teamMember`**
- `name`, `role` (i18n), `bio` (i18n), `photo`, `socials` (array of `{ platform, url }`)

**`pricingTier`** (3 documents: starter, growth, custom)
- `name` (i18n), `priceFrom` (number, IDR), `description` (i18n)
- `includedItems`: array of i18n strings
- `cta` (i18n), `order` (number for sort)
- `featureMatrix`: array of `{ label (i18n), included (boolean) }`

**`faqEntry`**
- `question` (i18n), `answer` (rich text, i18n), `tags` (array: `ai`, `tech`, `pricing`, `process`)

**`siteSettings`** (singleton)
- `whatsappNumber`, `whatsappMessageId` (i18n), `whatsappMessageEn` (i18n)
- `contactEmail`, `calcomLink`
- `clientLogos`: array of `{ name, image }` for Home trust strip
- `socialLinks`: array of `{ platform, url }`

### 8.4 Caching and revalidation

- Public pages fetch from Sanity with `next: { tags: ['<schemaName>'] }`
- Sanity webhook → `/api/revalidate` Next.js route → `revalidateTag()` on edits
- Pages render at request time with ISR fallback (`revalidate: 60` per page)
- Studio runs in draft mode using `@sanity/preview-kit` for live preview

### 8.5 Studio access

- `/studio` route shows Sanity Studio with full editing UI
- Editors invited via Sanity dashboard (Aldrian as Admin to start)
- Optional: hide `/studio` route from sitemap and add `noindex` meta

## 9. Forms, booking, and integrations

### 9.1 Contact form

- Built with `react-hook-form` + `zod` schema
- Submitted via Next Server Action
- Server validates → sends two emails via Resend:
  - Internal notification to `CONTACT_INBOX_EMAIL` (env var)
  - Auto-reply confirmation to submitter
- Returns `{ ok: true }` or `{ ok: false, error }` → Sonner toast on client
- Anti-spam: honeypot field + Cloudflare Turnstile (optional, behind env flag)

### 9.2 Booking

- Cal.com inline embed on `/contact`
- "Book a call" buttons in nav/CTAs open a Dialog containing the Cal.com embed (faster than full navigation)
- Fallback: if Cal.com env var not set, button links to `/contact#book`

### 9.3 WhatsApp

- Number: **+62 817 0008 101** (stored in Sanity `siteSettings.whatsappNumber`, env fallback `NEXT_PUBLIC_WHATSAPP_NUMBER`)
- FAB and footer link build `https://wa.me/628170008101?text=<pre-filled message localized>`
- **Pre-filled messages** (managed in Sanity, defaults below):
  - **ID:** `Halo Kolabin! 👋 Saya tertarik diskusi tentang [AI Implementation / Tech Solutions] untuk bisnis saya. Boleh atur sesi konsultasi singkat?`
  - **EN:** `Hi Kolabin! 👋 I'd like to explore how [AI Implementation / Tech Solutions] could fit my business. Could we schedule a quick chat?`
- Pre-fill is dynamic per page: on AI Implementation page the bracketed text becomes "AI Implementation"; on Tech Solutions it becomes "Tech Solutions"; on generic pages the brackets are removed and message reads "AI Implementation atau Tech Solutions" / "your AI or tech project"

### 9.4 Analytics

- Plausible script in root layout, only loaded in production
- Custom events: `cta_book_clicked`, `contact_submitted`, `whatsapp_clicked`, `language_toggled`, `case_study_viewed`
- No GA4, no Facebook Pixel in v1

## 10. SEO

- Per-page `generateMetadata` with locale-aware title, description, canonical, OG image
- `og:locale` set per locale; alternate language links via `alternates.languages`
- JSON-LD structured data:
  - `Organization` on root layout
  - `Service` on each service detail page
  - `Article` on blog posts
  - `BreadcrumbList` on nested pages
- Sitemap (`app/sitemap.ts`) generates entries for both locales
- `robots.ts` allows all in production, disallows all in preview deployments
- Default OG image: simple wordmark + tagline on cream background; per-post override via frontmatter

## 11. Accessibility

- All interactive elements have visible focus states using `ring-2 ring-accent`
- Color contrast: ink-on-paper ≥ 16:1; accent-on-paper ≥ 4.5:1 verified
- Headings hierarchical, never skipped
- Form labels always associated; errors announced via `aria-live`
- Language toggle uses native `lang` attribute on `<html>` switch
- Skip-to-content link in root layout
- Reduced motion: respect `prefers-reduced-motion` — all Framer Motion animations disabled

## 12. Performance budget

- LCP < 2.0s on Moto G4 / Fast 3G simulation
- CLS < 0.05 (achievable via `next/font` and explicit image dimensions)
- Total JS shipped on Home: < 150KB gzipped
- Images: `next/image` everywhere, AVIF + WebP, lazy by default, eager only for Hero
- No third-party scripts on public pages except Plausible and Cal.com (lazy-loaded only on Contact page). Sanity Studio is route-scoped to `/studio` and never loaded on public pages.

## 13. Deployment

- Vercel project, connected to GitHub repo
- Two environments: production (`kolabin.id`) and preview (per-PR)
- Env vars:
  - `RESEND_API_KEY`
  - `CONTACT_INBOX_EMAIL` = `hello@kolabin.com`
  - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `628170008101`
  - `NEXT_PUBLIC_CALCOM_LINK`
  - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` = `kolabin.com`
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`
  - `NEXT_PUBLIC_SANITY_DATASET` = `production`
  - `SANITY_API_READ_TOKEN` (for ISR + draft previews)
  - `SANITY_REVALIDATE_SECRET` (for webhook auth)
  - `TURNSTILE_SECRET_KEY` (optional)
- Domain: `kolabin.com`
- Image domains allowlist: `cdn.sanity.io`, self

## 14. Out of scope for v1

- Newsletter signup with provider (Mailchimp/Beehiiv)
- Live chat / chatbot widget (WhatsApp covers this)
- Authentication for end-users (Sanity Studio has its own auth)
- A/B testing framework
- Per-region pricing
- Dark mode toggle (palette is light-only by intent; can revisit)
- Customer portal / project status pages
- Multi-author workflows / approval queues in Sanity (single editor v1)

## 15. Open items requiring user input before launch

Confirmed:
- Domain: `kolabin.com`
- Contact email: `hello@kolabin.com`
- WhatsApp: `+62 817 0008 101`
- WhatsApp pre-fill messages (defaults in §9.3; editable in Sanity)

Still needed:
1. Cal.com (or Calendly) account link
2. Resend account + verified sending domain for `hello@kolabin.com`
3. Sanity project created (free tier)
4. Plausible account + `kolabin.com` configured
5. DNS pointing `kolabin.com` to Vercel
6. Real case studies (1 minimum for credible launch)
7. Final logo (wordmark works for v1; can swap a designed mark later)
8. Confirmed pricing tier numbers (currency, ranges)
9. Real team bios and photos for About page

## 16. Success criteria

- All Tier 1 pages render and pass Lighthouse mobile audit: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- Bilingual switching works on every page without state loss
- Contact form successfully sends test emails through Resend
- Booking embed loads and shows availability
- Site renders correctly on iPhone SE viewport (375px)
- All CTAs convert to either `/contact`, Cal.com booking, or WhatsApp — no dead clicks
- Sanity Studio at `/studio` loads, allows editing all schemas, and changes appear on the live site within 60s of publish (via webhook revalidation)
