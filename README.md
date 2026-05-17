# Kolabin Website

Marketing website for [Kolabin](https://kolabin.com) — AI Implementation and Tech Solutions for growing businesses.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui + Lucide icons
- next-intl (Bahasa Indonesia / English)
- Sanity CMS (Studio at `/studio`)
- Framer Motion
- Resend (contact form emails)
- Cal.com (booking embed)
- Plausible (analytics)
- Vercel (hosting)

## Development

```bash
pnpm install
cp .env.example .env.local   # fill in Sanity + Resend keys
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example` for all required vars.

Key vars:
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — from sanity.io/manage
- `NEXT_PUBLIC_SANITY_DATASET` — `production`
- `RESEND_API_KEY` — for contact form emails
- `NEXT_PUBLIC_CALCOM_LINK` — Cal.com embed URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — `628170008101`

## Content editing

Visit `/studio` in the browser to access Sanity Studio.

## Build & Deploy

```bash
pnpm build        # production build
pnpm typecheck    # TypeScript check
pnpm test         # unit tests
```

Deploy via Vercel — connect the GitHub repo and add env vars in Vercel dashboard.
