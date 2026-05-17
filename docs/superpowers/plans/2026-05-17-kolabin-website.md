# Kolabin Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual (ID/EN), mobile-first marketing website for Kolabin at kolabin.com with Sanity CMS, contact form, booking integration, and SEO foundations — phased by content tier so we can launch Tier 1 even before Tier 2/3 content exists.

**Architecture:** Next.js 15 App Router with locale-prefixed routing (`/[locale]/...`) via `next-intl`. Public site is a server-rendered marketing surface; CMS is Sanity Studio embedded at `/studio` in the same Next.js app. All content schemas use field-level i18n (`{ id, en }`). Public pages fetch from Sanity with tag-based ISR; Sanity webhook calls `/api/revalidate` to refresh. Contact form runs as a Server Action that sends two emails via Resend (internal notification + auto-reply). WhatsApp FAB and Cal.com embed handle the lower-friction conversion paths.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Lucide icons, next-intl, Sanity (`next-sanity`, `sanity`, `@sanity/image-url`), Framer Motion, React Hook Form, Zod, Resend, Cal.com embed, Plausible, Vitest, React Testing Library, Playwright, pnpm.

**Spec:** `docs/superpowers/specs/2026-05-17-kolabin-website-design.md`

---

## File Structure

```
src/
  app/
    [locale]/
      layout.tsx                Locale-scoped layout (nav + footer + IntlProvider)
      page.tsx                  Home
      services/
        page.tsx                  Services overview
        ai-implementation/page.tsx
        tech-solutions/page.tsx
      about/page.tsx
      contact/
        page.tsx                  Contact + booking
        actions.ts                Server Action: submitContact()
      work/
        page.tsx                  Case studies index
        [slug]/page.tsx           Case study detail
      pricing/page.tsx
      blog/
        page.tsx                  Blog index
        [slug]/page.tsx           Blog post detail
      faq/page.tsx
    studio/[[...tool]]/page.tsx Embedded Sanity Studio
    api/
      revalidate/route.ts       Sanity webhook handler
    layout.tsx                  Root layout (html, body, fonts, analytics)
    sitemap.ts
    robots.ts
    globals.css                 Tailwind + design tokens
  components/
    ui/                         shadcn primitives (button, input, sheet, etc.)
    layout/
      Nav.tsx
      MobileNav.tsx
      Footer.tsx
      LanguageToggle.tsx
      WhatsAppFAB.tsx
    sections/
      PageHero.tsx
      CTABand.tsx
      EmptyState.tsx
      ServiceCard.tsx
      ProcessTimeline.tsx
      CaseStudyCard.tsx
      TrustStrip.tsx
      PricingCard.tsx
    contact/
      ContactForm.tsx
      BookingEmbed.tsx
    portable-text/
      components.tsx            Custom renderers for Portable Text (image, callout, code, metricCallout)
      shiki.ts                  Syntax highlighting helper
  sanity/
    schemas/
      siteSettings.ts
      service.ts
      caseStudy.ts
      blogPost.ts
      teamMember.ts
      pricingTier.ts
      faqEntry.ts
      i18nString.ts             Reusable i18n object type
      i18nText.ts               Reusable i18n rich text type
      index.ts                  Schema registry
    config.ts
    structure.ts                Studio sidebar structure
  lib/
    sanity/
      client.ts                 Sanity client (read + draft)
      queries.ts                GROQ queries
      image.ts                  imageUrlBuilder helper
      types.ts                  TS types for query results
    i18n/
      config.ts                 Locale list + default
      request.ts                next-intl request config
      navigation.ts             Locale-aware Link/router wrappers
      whatsapp.ts               Pre-fill message builder
    seo/
      metadata.ts               buildMetadata() helper
      json-ld.ts                Organization, Service, Article JSON-LD
    contact/
      schema.ts                 Zod schema for contact form
      send.ts                   Resend send helpers
    analytics.ts                Plausible event helpers
  messages/
    id.json                     UI strings (nav, buttons, form labels)
    en.json
tests/
  unit/
    lib/i18n/whatsapp.test.ts
    lib/contact/schema.test.ts
    lib/sanity/image.test.ts
    lib/seo/metadata.test.ts
  component/
    LanguageToggle.test.tsx
    MobileNav.test.tsx
    ContactForm.test.tsx
  e2e/
    home.spec.ts
    contact.spec.ts
    language-toggle.spec.ts
playwright.config.ts
vitest.config.ts
.env.example
README.md
```

---

## Phase 0 — Project Foundation

### Task 1: Bootstrap Next.js project with TypeScript + Tailwind + pnpm

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx` (temporary), `src/app/globals.css`, `.gitignore`, `.npmrc`

- [ ] **Step 1: Initialize project**

Run:
```bash
cd "C:\Claude\Landing page"
pnpm create next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --eslint --no-turbopack --use-pnpm
```
When prompted to overwrite the existing files (`.gitignore`, etc.), say yes — the spec lives in `docs/` which is outside the create-next-app touchpoints.

- [ ] **Step 2: Verify dev server runs**

Run:
```bash
pnpm dev
```
Expected: server starts on http://localhost:3000 with the default Next.js page. Stop the server (Ctrl+C).

- [ ] **Step 3: Append `.superpowers/` to `.gitignore`**

Add a line `.superpowers/` to `.gitignore` (the visual-companion artefacts directory should not be committed).

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: bootstrap Next.js + TS + Tailwind project"
```

---

### Task 2: Install core dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install runtime dependencies**

```bash
pnpm add next-intl@^3 next-sanity@^9 sanity@^3 @sanity/image-url @sanity/vision @portabletext/react react-hook-form @hookform/resolvers zod resend framer-motion lucide-react class-variance-authority clsx tailwind-merge tailwindcss-animate
```

- [ ] **Step 2: Install dev dependencies**

```bash
pnpm add -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @playwright/test prettier prettier-plugin-tailwindcss @types/node
pnpm exec playwright install --with-deps chromium
```

- [ ] **Step 3: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "chore: add runtime + dev dependencies"
```

---

### Task 3: Configure design tokens in Tailwind

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Replace `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", md: "2rem" },
      screens: { "2xl": "1152px" },
    },
    extend: {
      colors: {
        brand: {
          ink: "#0A0A0A",
          paper: "#FFFFFF",
          cream: "#FAFAF7",
          mute: "#6B6B66",
          line: "#E8E8E3",
          accent: "#2D5BFF",
          "accent-soft": "#EEF1FF",
          success: "#0F8B7E",
          danger: "#C2410C",
        },
        // shadcn alias mapping (overridden via CSS vars in globals.css)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.025em",
        tighter: "-0.02em",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate, require("@tailwindcss/typography")],
};

export default config;
```

- [ ] **Step 2: Install typography plugin**

```bash
pnpm add -D @tailwindcss/typography
```

- [ ] **Step 3: Replace `src/app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 4%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 4%;
    --primary: 0 0% 4%;
    --primary-foreground: 0 0% 100%;
    --secondary: 60 7% 97%;
    --secondary-foreground: 0 0% 4%;
    --muted: 60 7% 97%;
    --muted-foreground: 60 3% 42%;
    --accent: 226 100% 59%;
    --accent-foreground: 0 0% 100%;
    --border: 60 7% 90%;
    --input: 60 7% 90%;
    --ring: 226 100% 59%;
    --destructive: 17 75% 40%;
    --destructive-foreground: 0 0% 100%;
    --radius: 0.75rem;
  }

  * { @apply border-border; }
  html { scroll-behavior: smooth; }
  body { @apply bg-brand-paper text-brand-ink antialiased; }

  h1, h2, h3, h4 { @apply tracking-tightest; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
}

@layer utilities {
  .eyebrow { @apply text-xs font-medium uppercase tracking-[0.08em] text-brand-mute; }
}
```

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.ts src/app/globals.css package.json pnpm-lock.yaml
git commit -m "feat: configure Kolabin design tokens in Tailwind"
```

---

### Task 4: Set up Inter font and root layout

**Files:**
- Modify: `src/app/layout.tsx`
- Delete: `src/app/page.tsx` (will be re-added under `[locale]/` later)

- [ ] **Step 1: Replace `src/app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kolabin.com"),
  title: { default: "Kolabin", template: "%s · Kolabin" },
  description: "AI Implementation and custom tech solutions for growing businesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Delete the default `src/app/page.tsx`**

We'll move the homepage under `[locale]/` in Task 7.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git rm src/app/page.tsx
git commit -m "feat: configure Inter font and root layout"
```

---

### Task 5: Configure Vitest + RTL

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Modify: `package.json` (add scripts)

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    globals: true,
    include: ["tests/unit/**/*.test.{ts,tsx}", "tests/component/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

- [ ] **Step 2: Create `tests/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 3: Add scripts to `package.json`**

In the `"scripts"` block add:
```json
"test": "vitest run",
"test:watch": "vitest",
"test:e2e": "playwright test",
"typecheck": "tsc --noEmit"
```

- [ ] **Step 4: Create a smoke test**

Create `tests/unit/smoke.test.ts`:
```ts
import { describe, it, expect } from "vitest";

describe("smoke", () => {
  it("runs", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 5: Run tests**

```bash
pnpm test
```
Expected: 1 passed.

- [ ] **Step 6: Commit**

```bash
git add vitest.config.ts tests/setup.ts tests/unit/smoke.test.ts package.json pnpm-lock.yaml
git commit -m "chore: configure Vitest + RTL"
```

---

## Phase 1 — i18n & Locale Routing

### Task 6: Configure next-intl with locale routing

**Files:**
- Create: `src/lib/i18n/config.ts`
- Create: `src/lib/i18n/navigation.ts`
- Create: `src/lib/i18n/request.ts`
- Create: `src/middleware.ts`
- Create: `src/messages/id.json`
- Create: `src/messages/en.json`
- Modify: `next.config.ts`

- [ ] **Step 1: Create `src/lib/i18n/config.ts`**

```ts
export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
```

- [ ] **Step 2: Create `src/lib/i18n/navigation.ts`**

```ts
import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { locales } from "./config";

export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({ locales });
```

- [ ] **Step 3: Create `src/lib/i18n/request.ts`**

```ts
import { getRequestConfig } from "next-intl/server";
import { isLocale } from "./config";

export default getRequestConfig(async ({ locale }) => {
  if (!isLocale(locale)) {
    throw new Error(`Unknown locale: ${locale}`);
  }
  return {
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 4: Create `src/middleware.ts`**

```ts
import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "@/lib/i18n/config";

export default createMiddleware({
  locales,
  defaultLocale,
  localeDetection: true,
});

export const config = {
  matcher: ["/((?!api|_next|studio|.*\\..*).*)"],
};
```

- [ ] **Step 5: Update `next.config.ts`**

Replace contents with:
```ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
};

export default withNextIntl(nextConfig);
```

- [ ] **Step 6: Create starter message files**

`src/messages/id.json`:
```json
{
  "nav": {
    "services": "Layanan",
    "work": "Karya",
    "pricing": "Harga",
    "blog": "Blog",
    "about": "Tentang",
    "contact": "Kontak",
    "bookCall": "Book konsultasi"
  },
  "footer": {
    "rights": "Semua hak dilindungi.",
    "tagline": "AI Implementation dan solusi teknologi untuk bisnis yang berkembang."
  },
  "common": {
    "learnMore": "Pelajari lebih lanjut",
    "getStarted": "Mulai sekarang",
    "comingSoon": "Segera hadir"
  }
}
```

`src/messages/en.json`:
```json
{
  "nav": {
    "services": "Services",
    "work": "Work",
    "pricing": "Pricing",
    "blog": "Blog",
    "about": "About",
    "contact": "Contact",
    "bookCall": "Book a call"
  },
  "footer": {
    "rights": "All rights reserved.",
    "tagline": "AI Implementation and tech solutions for growing businesses."
  },
  "common": {
    "learnMore": "Learn more",
    "getStarted": "Get started",
    "comingSoon": "Coming soon"
  }
}
```

- [ ] **Step 7: Commit**

```bash
git add src/lib/i18n src/middleware.ts src/messages next.config.ts
git commit -m "feat: configure next-intl with id/en locales"
```

---

### Task 7: Create locale layout and a temporary Home page

**Files:**
- Create: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Create `src/app/[locale]/layout.tsx`**

```tsx
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
```

- [ ] **Step 2: Create `src/app/[locale]/page.tsx` (temporary)**

```tsx
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("nav");
  return (
    <main className="container py-20">
      <h1 className="text-4xl font-semibold">Kolabin</h1>
      <p className="mt-4 text-brand-mute">{t("services")}</p>
    </main>
  );
}
```

- [ ] **Step 3: Verify locale routing**

```bash
pnpm dev
```
Visit:
- http://localhost:3000/ → should redirect to `/id` or `/en` based on browser headers
- http://localhost:3000/id → renders "Kolabin" + "Layanan"
- http://localhost:3000/en → renders "Kolabin" + "Services"

Stop the server.

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]
git commit -m "feat: add locale layout and temporary home page"
```

---

### Task 8: WhatsApp pre-fill builder (TDD)

**Files:**
- Create: `tests/unit/lib/i18n/whatsapp.test.ts`
- Create: `src/lib/i18n/whatsapp.ts`

- [ ] **Step 1: Write the failing test**

`tests/unit/lib/i18n/whatsapp.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { buildWhatsAppLink, buildPrefillMessage } from "@/lib/i18n/whatsapp";

const NUMBER = "628170008101";

describe("buildPrefillMessage", () => {
  it("uses ID template for id locale", () => {
    const msg = buildPrefillMessage({ locale: "id", serviceContext: "ai" });
    expect(msg).toContain("Halo Kolabin");
    expect(msg).toContain("AI Implementation");
  });

  it("uses EN template for en locale", () => {
    const msg = buildPrefillMessage({ locale: "en", serviceContext: "tech" });
    expect(msg).toContain("Hi Kolabin");
    expect(msg).toContain("Tech Solutions");
  });

  it("uses generic phrasing when service context is generic", () => {
    const id = buildPrefillMessage({ locale: "id", serviceContext: "generic" });
    const en = buildPrefillMessage({ locale: "en", serviceContext: "generic" });
    expect(id).toContain("AI Implementation atau Tech Solutions");
    expect(en).toContain("AI or tech project");
  });
});

describe("buildWhatsAppLink", () => {
  it("builds a wa.me URL with encoded text", () => {
    const link = buildWhatsAppLink({
      number: NUMBER,
      locale: "en",
      serviceContext: "ai",
    });
    expect(link).toMatch(/^https:\/\/wa\.me\/628170008101\?text=/);
    expect(decodeURIComponent(link.split("text=")[1])).toContain("AI Implementation");
  });

  it("strips non-digits from the number", () => {
    const link = buildWhatsAppLink({
      number: "+62 817 0008 101",
      locale: "id",
      serviceContext: "generic",
    });
    expect(link).toMatch(/^https:\/\/wa\.me\/628170008101\?/);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
pnpm test
```
Expected: FAIL with "module not found".

- [ ] **Step 3: Implement `src/lib/i18n/whatsapp.ts`**

```ts
import type { Locale } from "./config";

export type ServiceContext = "ai" | "tech" | "generic";

const TEMPLATES: Record<Locale, Record<ServiceContext, string>> = {
  id: {
    ai: "Halo Kolabin! 👋 Saya tertarik diskusi tentang AI Implementation untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
    tech: "Halo Kolabin! 👋 Saya tertarik diskusi tentang Tech Solutions untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
    generic: "Halo Kolabin! 👋 Saya tertarik diskusi tentang AI Implementation atau Tech Solutions untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
  },
  en: {
    ai: "Hi Kolabin! 👋 I'd like to explore how AI Implementation could fit my business. Could we schedule a quick chat?",
    tech: "Hi Kolabin! 👋 I'd like to explore how Tech Solutions could fit my business. Could we schedule a quick chat?",
    generic: "Hi Kolabin! 👋 I'd like to explore how your AI or tech project services could fit my business. Could we schedule a quick chat?",
  },
};

export function buildPrefillMessage(opts: {
  locale: Locale;
  serviceContext: ServiceContext;
  override?: string;
}): string {
  return opts.override ?? TEMPLATES[opts.locale][opts.serviceContext];
}

export function buildWhatsAppLink(opts: {
  number: string;
  locale: Locale;
  serviceContext: ServiceContext;
  override?: string;
}): string {
  const digits = opts.number.replace(/\D/g, "");
  const text = buildPrefillMessage(opts);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
pnpm test
```
Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add tests/unit/lib/i18n/whatsapp.test.ts src/lib/i18n/whatsapp.ts
git commit -m "feat(i18n): WhatsApp pre-fill builder with bilingual templates"
```

---

## Phase 2 — Sanity CMS Foundation

### Task 9: Create Sanity project and embed Studio

**Files:**
- Create: `sanity.config.ts`
- Create: `sanity.cli.ts`
- Create: `src/sanity/structure.ts`
- Create: `src/sanity/schemas/index.ts`
- Create: `src/app/studio/[[...tool]]/page.tsx`
- Create: `src/app/studio/[[...tool]]/layout.tsx`
- Modify: `.env.example`, `.env.local`

- [ ] **Step 1: Create Sanity project**

Tell the user to run `pnpm sanity init` themselves (interactive — needs Sanity login), or create the project via [sanity.io/manage](https://www.sanity.io/manage). Capture the project ID; dataset name should be `production`.

- [ ] **Step 2: Create `.env.example`**

```
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=

# Resend
RESEND_API_KEY=
CONTACT_INBOX_EMAIL=hello@kolabin.com

# WhatsApp + Cal.com
NEXT_PUBLIC_WHATSAPP_NUMBER=628170008101
NEXT_PUBLIC_CALCOM_LINK=

# Plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=kolabin.com
```

Copy `.env.example` to `.env.local` and fill in the Sanity values.

- [ ] **Step 3: Create `src/sanity/schemas/index.ts` (empty registry for now)**

```ts
import type { SchemaTypeDefinition } from "sanity";

export const schemaTypes: SchemaTypeDefinition[] = [];
```

- [ ] **Step 4: Create `src/sanity/structure.ts`**

```ts
import type { StructureBuilder } from "sanity/structure";

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("caseStudy").title("Case Studies"),
      S.documentTypeListItem("blogPost").title("Blog Posts"),
      S.divider(),
      S.documentTypeListItem("teamMember").title("Team"),
      S.documentTypeListItem("pricingTier").title("Pricing Tiers"),
      S.documentTypeListItem("faqEntry").title("FAQ"),
    ]);
```

- [ ] **Step 5: Create `sanity.config.ts`**

```ts
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { structure } from "./src/sanity/structure";
import { schemaTypes } from "./src/sanity/schemas";

export default defineConfig({
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes },
});
```

- [ ] **Step 6: Create `sanity.cli.ts`**

```ts
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  },
});
```

- [ ] **Step 7: Create `src/app/studio/[[...tool]]/layout.tsx`**

```tsx
export const metadata = { robots: { index: false } };
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

- [ ] **Step 8: Create `src/app/studio/[[...tool]]/page.tsx`**

```tsx
"use client";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

- [ ] **Step 9: Verify Studio loads**

```bash
pnpm dev
```
Visit http://localhost:3000/studio → expect the Sanity Studio shell. Log in. Stop the server.

- [ ] **Step 10: Commit**

```bash
git add sanity.config.ts sanity.cli.ts src/sanity src/app/studio .env.example
git commit -m "feat(sanity): embed Sanity Studio at /studio with empty schemas"
```

---

### Task 10: Define reusable i18n schema types

**Files:**
- Create: `src/sanity/schemas/i18nString.ts`
- Create: `src/sanity/schemas/i18nText.ts`
- Modify: `src/sanity/schemas/index.ts`

- [ ] **Step 1: Create `src/sanity/schemas/i18nString.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "i18nString",
  title: "Localized String",
  type: "object",
  fields: [
    defineField({ name: "id", title: "Bahasa Indonesia", type: "string", validation: (r) => r.required() }),
    defineField({ name: "en", title: "English", type: "string", validation: (r) => r.required() }),
  ],
  preview: {
    select: { id: "id", en: "en" },
    prepare: ({ id, en }) => ({ title: id || en || "(empty)" }),
  },
});
```

- [ ] **Step 2: Create `src/sanity/schemas/i18nText.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "i18nText",
  title: "Localized Long Text",
  type: "object",
  fields: [
    defineField({ name: "id", title: "Bahasa Indonesia", type: "text", rows: 4 }),
    defineField({ name: "en", title: "English", type: "text", rows: 4 }),
  ],
});
```

- [ ] **Step 3: Update `src/sanity/schemas/index.ts`**

```ts
import type { SchemaTypeDefinition } from "sanity";
import i18nString from "./i18nString";
import i18nText from "./i18nText";

export const schemaTypes: SchemaTypeDefinition[] = [i18nString, i18nText];
```

- [ ] **Step 4: Commit**

```bash
git add src/sanity/schemas
git commit -m "feat(sanity): add i18nString and i18nText reusable types"
```

---

### Task 11: Define siteSettings schema (singleton)

**Files:**
- Create: `src/sanity/schemas/siteSettings.ts`
- Modify: `src/sanity/schemas/index.ts`

- [ ] **Step 1: Create `src/sanity/schemas/siteSettings.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "whatsappNumber", title: "WhatsApp number (digits only)", type: "string", initialValue: "628170008101" }),
    defineField({ name: "whatsappMessageId", title: "WhatsApp pre-fill (ID)", type: "text", rows: 3 }),
    defineField({ name: "whatsappMessageEn", title: "WhatsApp pre-fill (EN)", type: "text", rows: 3 }),
    defineField({ name: "contactEmail", title: "Contact email", type: "string", initialValue: "hello@kolabin.com" }),
    defineField({ name: "calcomLink", title: "Cal.com link", type: "url" }),
    defineField({
      name: "clientLogos",
      title: "Client logos (Home trust strip)",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "name", type: "string", title: "Client name", validation: (r) => r.required() },
          { name: "image", type: "image", title: "Logo (monochrome SVG/PNG)", options: { hotspot: false } },
        ],
        preview: { select: { title: "name", media: "image" } },
      }],
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "platform", type: "string", options: { list: ["instagram", "linkedin", "twitter", "youtube", "tiktok"] } },
          { name: "url", type: "url" },
        ],
      }],
    }),
  ],
});
```

- [ ] **Step 2: Register in `src/sanity/schemas/index.ts`**

Add the import and add `siteSettings` to the array:
```ts
import siteSettings from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [i18nString, i18nText, siteSettings];
```

- [ ] **Step 3: Verify in Studio**

`pnpm dev`, open `/studio`, click "Site Settings" — expect a singleton form. Save with the WhatsApp number `628170008101` and email `hello@kolabin.com`. Stop server.

- [ ] **Step 4: Commit**

```bash
git add src/sanity/schemas
git commit -m "feat(sanity): siteSettings singleton schema"
```

---

### Task 12: Define service schema

**Files:**
- Create: `src/sanity/schemas/service.ts`
- Modify: `src/sanity/schemas/index.ts`

- [ ] **Step 1: Create `src/sanity/schemas/service.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "slug",
      type: "slug",
      options: { source: (doc) => (doc as any).title?.en ?? "service" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "title", type: "i18nString", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "i18nString" }),
    defineField({ name: "heroImage", type: "image", options: { hotspot: true } }),
    defineField({
      name: "subServices",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "title", type: "i18nString" },
          { name: "description", type: "i18nString" },
          { name: "icon", type: "string", description: "Lucide icon name (e.g. 'Bot', 'Workflow')" },
        ],
        preview: { select: { id: "title.id", en: "title.en" }, prepare: ({ id, en }) => ({ title: id || en }) },
      }],
    }),
    defineField({
      name: "useCases",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "title", type: "i18nString" },
          { name: "description", type: "i18nText" },
          { name: "outcomeMetric", type: "i18nString" },
        ],
        preview: { select: { id: "title.id", en: "title.en" }, prepare: ({ id, en }) => ({ title: id || en }) },
      }],
    }),
  ],
  preview: { select: { id: "title.id", en: "title.en" }, prepare: ({ id, en }) => ({ title: id || en }) },
});
```

- [ ] **Step 2: Register in `src/sanity/schemas/index.ts`** (add `service`)

- [ ] **Step 3: Verify in Studio** — create two documents with slugs `ai-implementation` and `tech-solutions`. Fill the title and tagline fields in both languages. Save.

- [ ] **Step 4: Commit**

```bash
git add src/sanity/schemas
git commit -m "feat(sanity): service schema with sub-services and use cases"
```

---

### Task 13: Define teamMember, pricingTier, faqEntry schemas

**Files:**
- Create: `src/sanity/schemas/teamMember.ts`
- Create: `src/sanity/schemas/pricingTier.ts`
- Create: `src/sanity/schemas/faqEntry.ts`
- Modify: `src/sanity/schemas/index.ts`

- [ ] **Step 1: Create `src/sanity/schemas/teamMember.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "teamMember",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "i18nString" }),
    defineField({ name: "bio", type: "i18nText" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "socials",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "platform", type: "string", options: { list: ["linkedin", "twitter", "github", "email"] } },
          { name: "url", type: "string" },
        ],
      }],
    }),
    defineField({ name: "order", type: "number", description: "Sort order on About page" }),
  ],
  preview: { select: { title: "name", media: "photo" } },
});
```

- [ ] **Step 2: Create `src/sanity/schemas/pricingTier.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "pricingTier",
  type: "document",
  fields: [
    defineField({ name: "name", type: "i18nString", validation: (r) => r.required() }),
    defineField({ name: "priceFrom", type: "number", description: "Starting price in IDR" }),
    defineField({ name: "description", type: "i18nString" }),
    defineField({
      name: "includedItems",
      type: "array",
      of: [{ type: "i18nString" }],
    }),
    defineField({ name: "cta", type: "i18nString" }),
    defineField({ name: "order", type: "number", description: "Display order, lowest first" }),
    defineField({ name: "featured", type: "boolean", description: "Highlight as recommended" }),
    defineField({
      name: "featureMatrix",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "label", type: "i18nString" },
          { name: "included", type: "boolean", initialValue: true },
        ],
      }],
    }),
  ],
  orderings: [{ name: "order", title: "Order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { id: "name.id", en: "name.en", price: "priceFrom" }, prepare: ({ id, en, price }) => ({ title: id || en, subtitle: price ? `IDR ${price.toLocaleString()}` : "" }) },
});
```

- [ ] **Step 3: Create `src/sanity/schemas/faqEntry.ts`**

```ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "faqEntry",
  type: "document",
  fields: [
    defineField({ name: "question", type: "i18nString", validation: (r) => r.required() }),
    defineField({
      name: "answer",
      type: "object",
      fields: [
        { name: "id", type: "array", of: [{ type: "block" }] },
        { name: "en", type: "array", of: [{ type: "block" }] },
      ],
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
      options: { list: [
        { title: "AI", value: "ai" },
        { title: "Tech", value: "tech" },
        { title: "Pricing", value: "pricing" },
        { title: "Process", value: "process" },
      ] },
    }),
    defineField({ name: "order", type: "number" }),
  ],
  orderings: [{ name: "order", title: "Order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { id: "question.id", en: "question.en" }, prepare: ({ id, en }) => ({ title: id || en }) },
});
```

- [ ] **Step 4: Register all three in `src/sanity/schemas/index.ts`**

- [ ] **Step 5: Commit**

```bash
git add src/sanity/schemas
git commit -m "feat(sanity): teamMember, pricingTier, faqEntry schemas"
```

---

### Task 14: Define caseStudy and blogPost schemas

**Files:**
- Create: `src/sanity/schemas/caseStudy.ts`
- Create: `src/sanity/schemas/blogPost.ts`
- Modify: `src/sanity/schemas/index.ts`

- [ ] **Step 1: Create `src/sanity/schemas/caseStudy.ts`**

```ts
import { defineType, defineField } from "sanity";

const localizedBody = {
  type: "array" as const,
  of: [
    { type: "block" as const },
    { type: "image" as const, options: { hotspot: true }, fields: [{ name: "alt", type: "string" }] },
    {
      type: "object" as const,
      name: "metricCallout",
      title: "Metric callout",
      fields: [
        { name: "label", type: "string" },
        { name: "value", type: "string" },
      ],
      preview: { select: { title: "label", subtitle: "value" } },
    },
  ],
};

export default defineType({
  name: "caseStudy",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: (doc) => (doc as any).title?.en ?? "case" }, validation: (r) => r.required() }),
    defineField({ name: "client", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", type: "i18nString", validation: (r) => r.required() }),
    defineField({ name: "oneLineOutcome", type: "i18nString" }),
    defineField({ name: "serviceLine", type: "reference", to: [{ type: "service" }] }),
    defineField({ name: "industry", type: "string" }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "featured", type: "boolean", description: "Show on home page" }),
    defineField({
      name: "metrics",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "label", type: "i18nString" },
          { name: "before", type: "i18nString" },
          { name: "after", type: "i18nString" },
        ],
      }],
    }),
    defineField({
      name: "body",
      type: "object",
      fields: [
        { name: "challenge_id", title: "Challenge (ID)", ...localizedBody },
        { name: "challenge_en", title: "Challenge (EN)", ...localizedBody },
        { name: "approach_id", title: "Approach (ID)", ...localizedBody },
        { name: "approach_en", title: "Approach (EN)", ...localizedBody },
        { name: "solution_id", title: "Solution (ID)", ...localizedBody },
        { name: "solution_en", title: "Solution (EN)", ...localizedBody },
        { name: "results_id", title: "Results (ID)", ...localizedBody },
        { name: "results_en", title: "Results (EN)", ...localizedBody },
      ],
    }),
  ],
  preview: { select: { title: "title.en", subtitle: "client", media: "coverImage" } },
});
```

- [ ] **Step 2: Create `src/sanity/schemas/blogPost.ts`**

```ts
import { defineType, defineField } from "sanity";

const localizedBody = {
  type: "array" as const,
  of: [
    { type: "block" as const },
    { type: "image" as const, options: { hotspot: true }, fields: [{ name: "alt", type: "string" }] },
    {
      type: "object" as const,
      name: "codeBlock",
      title: "Code block",
      fields: [
        { name: "language", type: "string", options: { list: ["ts", "tsx", "js", "json", "bash", "python"] } },
        { name: "code", type: "text", rows: 8 },
      ],
      preview: { select: { title: "language", subtitle: "code" } },
    },
    {
      type: "object" as const,
      name: "callout",
      title: "Callout",
      fields: [
        { name: "tone", type: "string", options: { list: ["info", "warn", "tip"] } },
        { name: "text", type: "text", rows: 3 },
      ],
      preview: { select: { title: "tone", subtitle: "text" } },
    },
  ],
};

export default defineType({
  name: "blogPost",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: (doc) => (doc as any).title?.en ?? "post" }, validation: (r) => r.required() }),
    defineField({ name: "title", type: "i18nString", validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "i18nString" }),
    defineField({ name: "publishedAt", type: "datetime", validation: (r) => r.required() }),
    defineField({ name: "author", type: "reference", to: [{ type: "teamMember" }] }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "body_id", title: "Body (ID)", ...localizedBody }),
    defineField({ name: "body_en", title: "Body (EN)", ...localizedBody }),
  ],
  preview: { select: { title: "title.en", subtitle: "publishedAt", media: "coverImage" } },
  orderings: [{ name: "published", title: "Published date, newest", by: [{ field: "publishedAt", direction: "desc" }] }],
});
```

- [ ] **Step 3: Register both in `src/sanity/schemas/index.ts`**

- [ ] **Step 4: Verify in Studio** that all 7 document types appear in the sidebar.

- [ ] **Step 5: Commit**

```bash
git add src/sanity/schemas
git commit -m "feat(sanity): caseStudy and blogPost schemas with portable text"
```

---

### Task 15: Sanity client + image helper + base queries

**Files:**
- Create: `src/lib/sanity/client.ts`
- Create: `src/lib/sanity/image.ts`
- Create: `src/lib/sanity/queries.ts`
- Create: `src/lib/sanity/types.ts`
- Create: `tests/unit/lib/sanity/image.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/unit/lib/sanity/image.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { urlForImage } from "@/lib/sanity/image";

describe("urlForImage", () => {
  it("returns a Sanity CDN URL", () => {
    const url = urlForImage({ _ref: "image-abc-100x100-png", _type: "image" }).width(400).url();
    expect(url).toContain("cdn.sanity.io");
    expect(url).toContain("w=400");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
pnpm test
```
Expected: FAIL (module not found).

- [ ] **Step 3: Create `src/lib/sanity/client.ts`**

```ts
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-05-01",
  useCdn: true,
  perspective: "published",
});

export const sanityServerClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-05-01",
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_READ_TOKEN,
});
```

- [ ] **Step 4: Create `src/lib/sanity/image.ts`**

```ts
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { sanityClient } from "./client";

const builder = imageUrlBuilder(sanityClient);

export function urlForImage(source: SanityImageSource) {
  return builder.image(source);
}
```

- [ ] **Step 5: Mock env in test**

Add at the top of `tests/setup.ts`:
```ts
import "@testing-library/jest-dom/vitest";

process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test123";
process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
```

- [ ] **Step 6: Run test**

```bash
pnpm test
```
Expected: PASS.

- [ ] **Step 7: Create `src/lib/sanity/queries.ts`**

```ts
import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  whatsappNumber, whatsappMessageId, whatsappMessageEn, contactEmail, calcomLink,
  "clientLogos": clientLogos[]{name, image},
  "socialLinks": socialLinks[]{platform, url}
}`;

export const allServicesQuery = groq`*[_type == "service"] | order(slug.current asc){
  "slug": slug.current, title, tagline, heroImage,
  subServices, useCases
}`;

export const serviceBySlugQuery = groq`*[_type == "service" && slug.current == $slug][0]{
  "slug": slug.current, title, tagline, heroImage, subServices, useCases
}`;

export const featuredCaseStudiesQuery = groq`*[_type == "caseStudy" && featured == true] | order(publishedAt desc)[0...3]{
  "slug": slug.current, client, title, oneLineOutcome, coverImage, tags
}`;

export const allCaseStudiesQuery = groq`*[_type == "caseStudy"] | order(publishedAt desc){
  "slug": slug.current, client, title, oneLineOutcome, coverImage, tags, industry,
  "serviceLine": serviceLine->slug.current
}`;

export const caseStudyBySlugQuery = groq`*[_type == "caseStudy" && slug.current == $slug][0]{
  ..., "slug": slug.current, "serviceLine": serviceLine->{title, "slug": slug.current}
}`;

export const allBlogPostsQuery = groq`*[_type == "blogPost"] | order(publishedAt desc){
  "slug": slug.current, title, excerpt, publishedAt, coverImage, tags,
  "author": author->{name, photo}
}`;

export const blogPostBySlugQuery = groq`*[_type == "blogPost" && slug.current == $slug][0]{
  ..., "slug": slug.current, "author": author->{name, role, photo, bio}
}`;

export const teamQuery = groq`*[_type == "teamMember"] | order(order asc){
  name, role, bio, photo, socials
}`;

export const pricingTiersQuery = groq`*[_type == "pricingTier"] | order(order asc){
  name, priceFrom, description, includedItems, cta, featured, featureMatrix
}`;

export const faqQuery = groq`*[_type == "faqEntry"] | order(order asc){
  _id, question, answer, tags
}`;

export const faqByTagQuery = groq`*[_type == "faqEntry" && $tag in tags] | order(order asc){
  _id, question, answer, tags
}`;
```

- [ ] **Step 8: Create `src/lib/sanity/types.ts`**

```ts
export type LocalizedString = { id: string; en: string };
export type LocalizedText = { id: string; en: string };

export type SanityImage = {
  _type: "image";
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number };
};

export type SiteSettings = {
  whatsappNumber: string;
  whatsappMessageId?: string;
  whatsappMessageEn?: string;
  contactEmail: string;
  calcomLink?: string;
  clientLogos?: Array<{ name: string; image?: SanityImage }>;
  socialLinks?: Array<{ platform: string; url: string }>;
};

export type SubService = { title: LocalizedString; description: LocalizedString; icon?: string };
export type UseCase = { title: LocalizedString; description: LocalizedText; outcomeMetric?: LocalizedString };

export type Service = {
  slug: string;
  title: LocalizedString;
  tagline?: LocalizedString;
  heroImage?: SanityImage;
  subServices?: SubService[];
  useCases?: UseCase[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: LocalizedString;
  oneLineOutcome?: LocalizedString;
  coverImage?: SanityImage;
  industry?: string;
  tags?: string[];
  serviceLine?: { slug: string; title?: LocalizedString };
  publishedAt?: string;
  featured?: boolean;
  metrics?: Array<{ label: LocalizedString; before: LocalizedString; after: LocalizedString }>;
  body?: Record<string, unknown>;
};

export type BlogPost = {
  slug: string;
  title: LocalizedString;
  excerpt?: LocalizedString;
  publishedAt: string;
  tags?: string[];
  coverImage?: SanityImage;
  author?: { name: string; role?: LocalizedString; photo?: SanityImage; bio?: LocalizedText };
  body_id?: unknown[];
  body_en?: unknown[];
};

export type TeamMember = {
  name: string;
  role?: LocalizedString;
  bio?: LocalizedText;
  photo?: SanityImage;
  socials?: Array<{ platform: string; url: string }>;
};

export type PricingTier = {
  name: LocalizedString;
  priceFrom?: number;
  description?: LocalizedString;
  includedItems?: LocalizedString[];
  cta?: LocalizedString;
  featured?: boolean;
  featureMatrix?: Array<{ label: LocalizedString; included: boolean }>;
};

export type FaqEntry = {
  _id: string;
  question: LocalizedString;
  answer: { id?: unknown[]; en?: unknown[] };
  tags?: string[];
};
```

- [ ] **Step 9: Commit**

```bash
git add src/lib/sanity tests/unit/lib/sanity tests/setup.ts
git commit -m "feat(sanity): client, image helper, GROQ queries, TS types"
```

---

### Task 16: Revalidation webhook

**Files:**
- Create: `src/app/api/revalidate/route.ts`

- [ ] **Step 1: Create the route**

```ts
import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type Body = { _type: string; slug?: { current?: string } };

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<Body>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }
    if (!body?._type) {
      return NextResponse.json({ message: "Missing _type" }, { status: 400 });
    }

    revalidateTag(body._type);
    if (body.slug?.current) {
      revalidateTag(`${body._type}:${body.slug.current}`);
    }
    return NextResponse.json({ revalidated: true, type: body._type });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
```

- [ ] **Step 2: Document the webhook in `README.md` (create if missing)**

Add a section:
```
## Sanity Webhook

In sanity.io/manage → GROQ-powered webhook:
- URL: https://kolabin.com/api/revalidate
- Dataset: production
- Trigger: Create/Update/Delete on all documents
- Filter: _type in ["siteSettings", "service", "caseStudy", "blogPost", "teamMember", "pricingTier", "faqEntry"]
- Projection: { _type, slug }
- HTTP method: POST
- Secret: matches SANITY_REVALIDATE_SECRET env var
```

- [ ] **Step 3: Commit**

```bash
git add src/app/api/revalidate README.md
git commit -m "feat(sanity): revalidation webhook handler"
```

---

## Phase 3 — Layout & Shared Components

### Task 17: Add shadcn UI primitives

**Files:**
- Create: `components.json`
- Create: many `src/components/ui/*.tsx` files

- [ ] **Step 1: Initialize shadcn**

```bash
pnpm dlx shadcn@latest init -d
```
When prompted, choose:
- Style: New York
- Base color: Neutral
- CSS variables: yes

- [ ] **Step 2: Add the components we'll need**

```bash
pnpm dlx shadcn@latest add button input textarea label card badge accordion tabs sheet dialog sonner separator form select
```

- [ ] **Step 3: Verify the components exist** under `src/components/ui/`.

- [ ] **Step 4: Commit**

```bash
git add components.json src/components/ui src/lib/utils.ts
git commit -m "feat(ui): add shadcn primitives"
```

---

### Task 18: Build Nav and MobileNav

**Files:**
- Create: `src/components/layout/Nav.tsx`
- Create: `src/components/layout/MobileNav.tsx`
- Create: `tests/component/MobileNav.test.tsx`

- [ ] **Step 1: Write the failing test**

`tests/component/MobileNav.test.tsx`:
```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { MobileNav } from "@/components/layout/MobileNav";

const messages = { nav: { services: "Services", work: "Work", pricing: "Pricing", blog: "Blog", about: "About", contact: "Contact", bookCall: "Book a call" } };

describe("MobileNav", () => {
  it("opens and shows nav links when trigger is clicked", async () => {
    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <MobileNav locale="en" />
      </NextIntlClientProvider>
    );
    await user.click(screen.getByRole("button", { name: /menu/i }));
    expect(await screen.findByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Book a call")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
pnpm test MobileNav
```
Expected: FAIL.

- [ ] **Step 3: Create `src/components/layout/MobileNav.tsx`**

```tsx
"use client";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Link } from "@/lib/i18n/navigation";
import { LanguageToggle } from "./LanguageToggle";
import type { Locale } from "@/lib/i18n/config";

const NAV_LINKS = [
  { key: "services", href: "/services" },
  { key: "work", href: "/work" },
  { key: "pricing", href: "/pricing" },
  { key: "blog", href: "/blog" },
  { key: "about", href: "/about" },
] as const;

export function MobileNav({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menu">
          <Menu className="h-5 w-5" strokeWidth={1.75} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full bg-brand-paper">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav className="mt-12 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.key} href={link.href} onClick={() => setOpen(false)} className="text-2xl font-semibold tracking-tightest">
              {t(link.key)}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 inline-flex items-center justify-center rounded-full bg-brand-ink px-6 py-3 text-brand-paper">
            {t("bookCall")}
          </Link>
          <div className="mt-8"><LanguageToggle locale={locale} /></div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
```

(LanguageToggle is built in Task 19. For tests to pass now, create a stub.)

- [ ] **Step 4: Stub LanguageToggle**

`src/components/layout/LanguageToggle.tsx`:
```tsx
"use client";
import type { Locale } from "@/lib/i18n/config";
export function LanguageToggle({ locale }: { locale: Locale }) {
  return <div data-testid="lang-toggle">{locale}</div>;
}
```

- [ ] **Step 5: Run test**

```bash
pnpm test MobileNav
```
Expected: PASS.

- [ ] **Step 6: Create `src/components/layout/Nav.tsx`**

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { LanguageToggle } from "./LanguageToggle";
import { MobileNav } from "./MobileNav";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/config";

const NAV_LINKS = [
  { key: "services", href: "/services" },
  { key: "work", href: "/work" },
  { key: "pricing", href: "/pricing" },
  { key: "blog", href: "/blog" },
  { key: "about", href: "/about" },
] as const;

export function Nav({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-line/60 bg-brand-paper/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tightest text-brand-ink">kolabin</Link>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.key} href={link.href} className="text-sm text-brand-mute transition-colors hover:text-brand-ink">
              {t(link.key)}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle locale={locale} />
          <Button asChild className="rounded-full bg-brand-ink text-brand-paper hover:bg-brand-ink/90">
            <Link href="/contact">{t("bookCall")}</Link>
          </Button>
        </div>
        <div className="md:hidden">
          <MobileNav locale={locale} />
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add src/components/layout tests/component/MobileNav.test.tsx
git commit -m "feat(layout): Nav and MobileNav with locale-aware links"
```

---

### Task 19: LanguageToggle component

**Files:**
- Modify: `src/components/layout/LanguageToggle.tsx`
- Create: `tests/component/LanguageToggle.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

vi.mock("@/lib/i18n/navigation", () => ({
  usePathname: () => "/services",
  useRouter: () => ({ replace: vi.fn() }),
}));

describe("LanguageToggle", () => {
  it("shows the two locales", () => {
    render(<LanguageToggle locale="id" />);
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("EN")).toBeInTheDocument();
  });

  it("marks current locale active", () => {
    render(<LanguageToggle locale="id" />);
    expect(screen.getByText("ID")).toHaveAttribute("aria-current", "true");
  });
});
```

- [ ] **Step 2: Replace `src/components/layout/LanguageToggle.tsx`**

```tsx
"use client";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="inline-flex items-center gap-1 text-xs">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded px-2 py-1 uppercase tracking-wider transition-colors",
              active ? "bg-brand-ink text-brand-paper" : "text-brand-mute hover:text-brand-ink"
            )}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 3: Run tests**

```bash
pnpm test LanguageToggle MobileNav
```
Expected: PASS (both).

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/LanguageToggle.tsx tests/component/LanguageToggle.test.tsx
git commit -m "feat(layout): LanguageToggle preserves pathname when switching locale"
```

---

### Task 20: Footer and WhatsAppFAB

**Files:**
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/WhatsAppFAB.tsx`

- [ ] **Step 1: Create `src/components/layout/Footer.tsx`**

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { LanguageToggle } from "./LanguageToggle";
import type { Locale } from "@/lib/i18n/config";

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <footer className="border-t border-brand-line/60 bg-brand-cream">
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tightest">kolabin</Link>
            <p className="mt-3 max-w-xs text-sm text-brand-mute">{t("footer.tagline")}</p>
          </div>
          <FooterCol heading={t("nav.services")} links={[
            { href: "/services/ai-implementation", label: "AI Implementation" },
            { href: "/services/tech-solutions", label: "Tech Solutions" },
          ]} />
          <FooterCol heading={t("nav.about")} links={[
            { href: "/about", label: t("nav.about") },
            { href: "/work", label: t("nav.work") },
            { href: "/blog", label: t("nav.blog") },
          ]} />
          <FooterCol heading={t("nav.contact")} links={[
            { href: "/contact", label: t("nav.bookCall") },
            { href: "mailto:hello@kolabin.com", label: "hello@kolabin.com", external: true },
          ]} />
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-line pt-6 text-xs text-brand-mute md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Kolabin. {t("footer.rights")}</span>
          <LanguageToggle locale={locale} />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, links }: { heading: string; links: { href: string; label: string; external?: boolean }[] }) {
  return (
    <div>
      <h3 className="eyebrow mb-3">{heading}</h3>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} className="text-brand-mute hover:text-brand-ink">{l.label}</a>
            ) : (
              <Link href={l.href} className="text-brand-mute hover:text-brand-ink">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/layout/WhatsAppFAB.tsx`**

```tsx
"use client";
import { usePathname } from "@/lib/i18n/navigation";
import { buildWhatsAppLink, type ServiceContext } from "@/lib/i18n/whatsapp";
import type { Locale } from "@/lib/i18n/config";

function detectContext(pathname: string): ServiceContext {
  if (pathname.includes("/services/ai-implementation")) return "ai";
  if (pathname.includes("/services/tech-solutions")) return "tech";
  return "generic";
}

export function WhatsAppFAB({ locale, number }: { locale: Locale; number: string }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/contact")) return null;
  const href = buildWhatsAppLink({ number, locale, serviceContext: detectContext(pathname ?? "") });
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.1.55 4.14 1.6 5.94L2 22l4.27-1.12a9.86 9.86 0 0 0 5.77 1.84h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2zm5.83 13.94c-.25.69-1.45 1.32-2 1.36-.51.04-1.15.05-1.86-.12-.43-.1-1-.32-1.71-.62-3.01-1.3-4.98-4.33-5.13-4.53-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.37.8-.37.2 0 .4.01.58.01.18.01.43-.07.67.51.25.59.85 2.05.92 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.46.54-.15.15-.31.31-.13.61.18.3.8 1.32 1.71 2.13 1.17 1.04 2.16 1.37 2.46 1.52.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.13.07.74-.18 1.43z"/></svg>
    </a>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Footer.tsx src/components/layout/WhatsAppFAB.tsx
git commit -m "feat(layout): Footer and WhatsAppFAB with dynamic pre-fill"
```

---

### Task 21: Update locale layout to include Nav, Footer, WhatsAppFAB

**Files:**
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Replace the locale layout**

```tsx
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFAB } from "@/components/layout/WhatsAppFAB";
import { isLocale, locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "628170008101";

  return (
    <NextIntlClientProvider messages={messages}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-brand-paper"
      >
        Skip to content
      </a>
      <Nav locale={locale} />
      <main id="main" className="min-h-[calc(100vh-4rem)]">{children}</main>
      <Footer locale={locale} />
      <WhatsAppFAB locale={locale} number={waNumber} />
      <Toaster richColors closeButton position="bottom-center" />
    </NextIntlClientProvider>
  );
}
```

- [ ] **Step 2: Verify**

```bash
pnpm dev
```
Visit `/id` — see nav, footer, WhatsApp FAB. Switch language. Stop server.

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/layout.tsx
git commit -m "feat(layout): wire Nav, Footer, WhatsAppFAB into locale layout"
```

---

### Task 22: Shared section components (PageHero, CTABand, EmptyState, TrustStrip, ProcessTimeline)

**Files:**
- Create: `src/components/sections/PageHero.tsx`
- Create: `src/components/sections/CTABand.tsx`
- Create: `src/components/sections/EmptyState.tsx`
- Create: `src/components/sections/TrustStrip.tsx`
- Create: `src/components/sections/ProcessTimeline.tsx`

- [ ] **Step 1: Create `PageHero.tsx`**

```tsx
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

type CTA = { label: string; href: string; variant?: "primary" | "secondary" };

export function PageHero({ eyebrow, title, sub, ctas, align = "left" }: {
  eyebrow?: string; title: string; sub?: string; ctas?: CTA[]; align?: "left" | "center";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  return (
    <section className="container py-16 md:py-28">
      <div className={`max-w-3xl ${alignClass}`}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-tightest md:text-6xl">{title}</h1>
        {sub && <p className="mt-5 text-lg text-brand-mute md:text-xl">{sub}</p>}
        {ctas && ctas.length > 0 && (
          <div className={`mt-8 flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
            {ctas.map((c, i) => (
              <Button key={i} asChild size="lg" variant={c.variant === "secondary" ? "outline" : "default"} className={c.variant === "secondary" ? "rounded-full" : "rounded-full bg-brand-ink text-brand-paper hover:bg-brand-ink/90"}>
                <Link href={c.href}>{c.label} {c.variant !== "secondary" && <ArrowRight className="ml-1 h-4 w-4" strokeWidth={1.75} />}</Link>
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `CTABand.tsx`**

```tsx
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";

export function CTABand({ title, sub, primary, secondary }: {
  title: string; sub?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-brand-ink py-20 text-brand-paper md:py-28">
      <div className="container text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tightest md:text-5xl">{title}</h2>
        {sub && <p className="mx-auto mt-4 max-w-xl text-brand-paper/70">{sub}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="rounded-full bg-brand-paper text-brand-ink hover:bg-brand-paper/90">
            <Link href={primary.href}>{primary.label}</Link>
          </Button>
          {secondary && (
            <Button asChild variant="outline" size="lg" className="rounded-full border-brand-paper/30 bg-transparent text-brand-paper hover:bg-brand-paper/10">
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `EmptyState.tsx`**

```tsx
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";

export function EmptyState({ title, body, cta }: {
  title: string; body: string; cta?: { label: string; href: string };
}) {
  return (
    <section className="container py-20 text-center md:py-28">
      <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-brand-line p-12">
        <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">{title}</h2>
        <p className="mt-3 text-brand-mute">{body}</p>
        {cta && (
          <Button asChild className="mt-6 rounded-full bg-brand-ink text-brand-paper hover:bg-brand-ink/90">
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create `TrustStrip.tsx`**

```tsx
import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";
import type { SanityImage } from "@/lib/sanity/types";

export function TrustStrip({ heading, logos }: {
  heading: string;
  logos: Array<{ name: string; image?: SanityImage }>;
}) {
  if (!logos || logos.length === 0) return null;
  return (
    <section className="border-y border-brand-line/60 bg-brand-cream py-10">
      <div className="container">
        <p className="eyebrow text-center">{heading}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-70">
          {logos.map((logo) => logo.image && (
            <Image
              key={logo.name}
              src={urlForImage(logo.image).height(40).url()}
              alt={logo.name}
              width={120}
              height={40}
              className="h-8 w-auto object-contain grayscale"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create `ProcessTimeline.tsx`**

```tsx
import { Search, Layout, Hammer, Rocket } from "lucide-react";

type Step = { title: string; description: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> };

export function ProcessTimeline({ heading, steps }: { heading: string; steps?: Step[] }) {
  const defaultSteps: Step[] = [
    { title: "Discover", description: "Understand your business, constraints, and goals.", icon: Search },
    { title: "Design", description: "Map the solution and pick the right tech.", icon: Layout },
    { title: "Build", description: "Iterate with you in the loop.", icon: Hammer },
    { title: "Deploy", description: "Ship, monitor, and hand over.", icon: Rocket },
  ];
  const list = steps ?? defaultSteps;
  return (
    <section className="container py-20 md:py-28">
      <h2 className="max-w-xl text-3xl font-semibold tracking-tightest md:text-4xl">{heading}</h2>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
        {list.map((step, i) => (
          <div key={step.title} className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent-soft text-brand-accent">
              <step.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="eyebrow mt-4">Step {i + 1}</p>
            <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-brand-mute">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/sections
git commit -m "feat(sections): PageHero, CTABand, EmptyState, TrustStrip, ProcessTimeline"
```

---

### Task 23: ServiceCard, CaseStudyCard, PricingCard

**Files:**
- Create: `src/components/sections/ServiceCard.tsx`
- Create: `src/components/sections/CaseStudyCard.tsx`
- Create: `src/components/sections/PricingCard.tsx`

- [ ] **Step 1: Create `ServiceCard.tsx`**

```tsx
import { Link } from "@/lib/i18n/navigation";
import { ArrowRight } from "lucide-react";

export function ServiceCard({ title, tagline, items, href, learnMoreLabel }: {
  title: string; tagline: string; items: string[]; href: string; learnMoreLabel: string;
}) {
  return (
    <Link href={href} className="group block rounded-2xl border border-brand-line bg-brand-paper p-8 transition-all hover:border-brand-ink">
      <h3 className="text-2xl font-semibold tracking-tightest">{title}</h3>
      <p className="mt-2 text-brand-mute">{tagline}</p>
      <ul className="mt-6 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-brand-ink/80">
            <span className="h-1 w-1 rounded-full bg-brand-accent" />{item}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand-accent">
        {learnMoreLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
      </span>
    </Link>
  );
}
```

- [ ] **Step 2: Create `CaseStudyCard.tsx`**

```tsx
import Image from "next/image";
import { Link } from "@/lib/i18n/navigation";
import { urlForImage } from "@/lib/sanity/image";
import type { CaseStudy } from "@/lib/sanity/types";
import type { Locale } from "@/lib/i18n/config";

export function CaseStudyCard({ study, locale }: { study: CaseStudy; locale: Locale }) {
  return (
    <Link href={`/work/${study.slug}`} className="group block">
      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-brand-cream">
        {study.coverImage && (
          <Image
            src={urlForImage(study.coverImage).width(800).url()}
            alt={study.title[locale]}
            width={800} height={500}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        )}
      </div>
      <p className="eyebrow mt-4">{study.client}</p>
      <h3 className="mt-1 text-lg font-semibold tracking-tightest">{study.title[locale]}</h3>
      {study.oneLineOutcome && (
        <p className="mt-1 text-sm text-brand-mute">{study.oneLineOutcome[locale]}</p>
      )}
    </Link>
  );
}
```

- [ ] **Step 3: Create `PricingCard.tsx`**

```tsx
import { Link } from "@/lib/i18n/navigation";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import type { PricingTier } from "@/lib/sanity/types";

export function PricingCard({ tier, locale, ctaHref }: { tier: PricingTier; locale: Locale; ctaHref: string }) {
  return (
    <div className={cn(
      "rounded-2xl border p-8",
      tier.featured ? "border-brand-ink bg-brand-ink text-brand-paper" : "border-brand-line bg-brand-paper"
    )}>
      <h3 className="text-xl font-semibold tracking-tightest">{tier.name[locale]}</h3>
      {tier.priceFrom != null && (
        <p className="mt-2 text-3xl font-semibold">
          <span className={cn("text-sm font-normal", tier.featured ? "text-brand-paper/60" : "text-brand-mute")}>
            {locale === "id" ? "Mulai dari" : "Starting from"}
          </span>
          <br />IDR {tier.priceFrom.toLocaleString()}
        </p>
      )}
      {tier.description && (
        <p className={cn("mt-4 text-sm", tier.featured ? "text-brand-paper/70" : "text-brand-mute")}>{tier.description[locale]}</p>
      )}
      <ul className="mt-6 space-y-3 text-sm">
        {(tier.includedItems ?? []).map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={2} />
            <span>{item[locale]}</span>
          </li>
        ))}
      </ul>
      <Link
        href={ctaHref}
        className={cn(
          "mt-8 block rounded-full px-6 py-3 text-center text-sm font-medium",
          tier.featured ? "bg-brand-paper text-brand-ink hover:bg-brand-paper/90" : "bg-brand-ink text-brand-paper hover:bg-brand-ink/90"
        )}
      >
        {tier.cta?.[locale] ?? (locale === "id" ? "Diskusikan project" : "Discuss project")}
      </Link>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/sections
git commit -m "feat(sections): ServiceCard, CaseStudyCard, PricingCard"
```

---

## Phase 4 — Tier 1 Pages

### Task 24: Build the Home page

**Files:**
- Replace: `src/app/[locale]/page.tsx`
- Create: `src/components/sections/HomeHero.tsx`

- [ ] **Step 1: Create `HomeHero.tsx`**

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HomeHero() {
  const t = useTranslations();
  return (
    <section className="container py-20 md:py-32">
      <p className="eyebrow">AI Implementation · Tech Solutions</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tightest md:text-7xl">
        AI agents and internal systems<br className="hidden md:block" /> that actually ship.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-brand-mute md:text-xl">
        Kolabin designs, builds, and deploys automation, AI agents, and custom platforms (ERP, CRM) for growing businesses.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild size="lg" className="rounded-full bg-brand-ink text-brand-paper hover:bg-brand-ink/90">
          <Link href="/contact">{t("nav.bookCall")} <ArrowRight className="ml-1 h-4 w-4" strokeWidth={1.75} /></Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-full">
          <Link href="/work">{t("nav.work")}</Link>
        </Button>
      </div>
    </section>
  );
}
```

> NOTE: For v1 the hero copy is hardcoded English headline because we want exact control over wording across locales. Add ID and EN headlines as two separate translation keys (`home.heroTitle`, `home.heroSub`) in `messages/id.json` and `messages/en.json`, then replace the literal strings with `t("home.heroTitle")`. Do this step explicitly:

- [ ] **Step 2: Add hero copy keys to message files**

In `src/messages/id.json` add under root:
```json
"home": {
  "heroEyebrow": "AI Implementation · Tech Solutions",
  "heroTitle": "Agen AI dan sistem internal yang siap pakai.",
  "heroSub": "Kolabin merancang, membangun, dan mendeploy automation, agen AI, serta platform custom (ERP, CRM) untuk bisnis yang berkembang.",
  "trustHeading": "Dipercaya oleh tim di",
  "processHeading": "Cara kami bekerja",
  "servicesHeading": "Apa yang kami kerjakan",
  "caseStudiesHeading": "Pilihan karya",
  "pricingHeading": "Mulai dari mana",
  "faqHeading": "Pertanyaan umum",
  "finalCtaTitle": "Siap mulai?",
  "finalCtaSub": "Atur konsultasi 30 menit, gratis."
}
```

In `src/messages/en.json` add:
```json
"home": {
  "heroEyebrow": "AI Implementation · Tech Solutions",
  "heroTitle": "AI agents and internal systems that actually ship.",
  "heroSub": "Kolabin designs, builds, and deploys automation, AI agents, and custom platforms (ERP, CRM) for growing businesses.",
  "trustHeading": "Trusted by teams at",
  "processHeading": "How we work",
  "servicesHeading": "What we build",
  "caseStudiesHeading": "Selected work",
  "pricingHeading": "Start here",
  "faqHeading": "Common questions",
  "finalCtaTitle": "Ready to start?",
  "finalCtaSub": "Book a free 30-minute consultation."
}
```

Update `HomeHero.tsx` to use `t("home.heroEyebrow")`, `t("home.heroTitle")`, `t("home.heroSub")`.

- [ ] **Step 3: Replace `src/app/[locale]/page.tsx`**

```tsx
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeHero } from "@/components/sections/HomeHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { CTABand } from "@/components/sections/CTABand";
import { EmptyState } from "@/components/sections/EmptyState";
import { sanityClient } from "@/lib/sanity/client";
import { siteSettingsQuery, allServicesQuery, featuredCaseStudiesQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { SiteSettings, Service, CaseStudy } from "@/lib/sanity/types";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const [settings, services, featured] = await Promise.all([
    sanityClient.fetch<SiteSettings>(siteSettingsQuery, {}, { next: { tags: ["siteSettings"] } }),
    sanityClient.fetch<Service[]>(allServicesQuery, {}, { next: { tags: ["service"] } }),
    sanityClient.fetch<CaseStudy[]>(featuredCaseStudiesQuery, {}, { next: { tags: ["caseStudy"] } }),
  ]);

  const loc = locale as Locale;

  return (
    <>
      <HomeHero />
      <TrustStrip heading={t("home.trustHeading")} logos={settings?.clientLogos ?? []} />

      <section className="container py-20 md:py-28">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tightest md:text-5xl">{t("home.servicesHeading")}</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {(services ?? []).map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.title[loc]}
              tagline={s.tagline?.[loc] ?? ""}
              items={(s.subServices ?? []).slice(0, 4).map((ss) => ss.title[loc])}
              href={`/services/${s.slug}`}
              learnMoreLabel={t("common.learnMore")}
            />
          ))}
        </div>
      </section>

      <ProcessTimeline heading={t("home.processHeading")} />

      <section className="container py-20 md:py-28">
        <h2 className="text-3xl font-semibold tracking-tightest md:text-5xl">{t("home.caseStudiesHeading")}</h2>
        {featured && featured.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featured.map((cs) => <CaseStudyCard key={cs.slug} study={cs} locale={loc} />)}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState
              title={t("common.comingSoon")}
              body={loc === "id" ? "Case studies akan segera tampil di sini." : "Case studies will appear here soon."}
              cta={{ label: t("nav.bookCall"), href: "/contact" }}
            />
          </div>
        )}
      </section>

      <CTABand
        title={t("home.finalCtaTitle")}
        sub={t("home.finalCtaSub")}
        primary={{ label: t("nav.bookCall"), href: "/contact" }}
      />
    </>
  );
}
```

- [ ] **Step 4: Run dev server, verify Home renders for both locales**

`pnpm dev`. Visit `/id` and `/en`. Stop server.

- [ ] **Step 5: Commit**

```bash
git add src/app/[locale]/page.tsx src/components/sections/HomeHero.tsx src/messages
git commit -m "feat(home): Home page with all sections, bilingual"
```

---

### Task 25: Services overview page

**Files:**
- Create: `src/app/[locale]/services/page.tsx`

- [ ] **Step 1: Create the page**

```tsx
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";
import { sanityClient } from "@/lib/sanity/client";
import { allServicesQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Service } from "@/lib/sanity/types";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const loc = locale as Locale;
  const services = await sanityClient.fetch<Service[]>(allServicesQuery, {}, { next: { tags: ["service"] } });

  return (
    <>
      <PageHero
        eyebrow={t("nav.services")}
        title={loc === "id" ? "Dua jalur layanan, satu tujuan: bisnis Anda berjalan lebih lancar." : "Two service lines, one outcome: your business runs better."}
        sub={loc === "id" ? "AI Implementation atau Tech Solutions — pilih yang paling sesuai dengan kebutuhan Anda saat ini." : "AI Implementation or Tech Solutions — pick the one that fits your needs today."}
      />
      <section className="container pb-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {(services ?? []).map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.title[loc]}
              tagline={s.tagline?.[loc] ?? ""}
              items={(s.subServices ?? []).slice(0, 6).map((ss) => ss.title[loc])}
              href={`/services/${s.slug}`}
              learnMoreLabel={t("common.learnMore")}
            />
          ))}
        </div>
      </section>
      <ProcessTimeline heading={loc === "id" ? "Bagaimana kami bekerja" : "How we work"} />
      <CTABand
        title={loc === "id" ? "Diskusikan project Anda" : "Let's discuss your project"}
        primary={{ label: t("nav.bookCall"), href: "/contact" }}
      />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/services/page.tsx
git commit -m "feat(services): services overview page"
```

---

### Task 26: AI Implementation detail page

**Files:**
- Create: `src/app/[locale]/services/ai-implementation/page.tsx`
- Create: `src/components/sections/ServiceDetail.tsx`

- [ ] **Step 1: Create `ServiceDetail.tsx`** (reusable for both service detail pages)

```tsx
import { getTranslations } from "next-intl/server";
import { PageHero } from "./PageHero";
import { ProcessTimeline } from "./ProcessTimeline";
import { CTABand } from "./CTABand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { sanityClient } from "@/lib/sanity/client";
import { serviceBySlugQuery, faqByTagQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Service, FaqEntry } from "@/lib/sanity/types";
import { PortableText } from "@portabletext/react";

export async function ServiceDetail({ slug, locale, faqTag }: { slug: string; locale: Locale; faqTag: string }) {
  const [service, faqs] = await Promise.all([
    sanityClient.fetch<Service>(serviceBySlugQuery, { slug }, { next: { tags: ["service", `service:${slug}`] } }),
    sanityClient.fetch<FaqEntry[]>(faqByTagQuery, { tag: faqTag }, { next: { tags: ["faqEntry"] } }),
  ]);
  const t = await getTranslations();

  if (!service) {
    return <div className="container py-20">Service not configured. Add it in Sanity Studio.</div>;
  }

  return (
    <>
      <PageHero eyebrow={service.title[locale]} title={service.tagline?.[locale] ?? service.title[locale]} />

      <section className="container pb-20">
        <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">
          {locale === "id" ? "Apa yang kami kerjakan" : "What we deliver"}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(service.subServices ?? []).map((ss, i) => (
            <div key={i} className="rounded-xl border border-brand-line p-6">
              <h3 className="font-semibold">{ss.title[locale]}</h3>
              <p className="mt-2 text-sm text-brand-mute">{ss.description[locale]}</p>
            </div>
          ))}
        </div>
      </section>

      {service.useCases && service.useCases.length > 0 && (
        <section className="container pb-20">
          <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">
            {locale === "id" ? "Studi kasus penggunaan" : "Use cases"}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.useCases.map((uc, i) => (
              <div key={i} className="rounded-xl bg-brand-cream p-6">
                <h3 className="font-semibold">{uc.title[locale]}</h3>
                <p className="mt-2 text-sm text-brand-mute">{uc.description[locale]}</p>
                {uc.outcomeMetric && <p className="mt-3 text-sm font-medium text-brand-accent">{uc.outcomeMetric[locale]}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <ProcessTimeline heading={locale === "id" ? "Proses kami" : "Our process"} />

      {faqs && faqs.length > 0 && (
        <section className="container pb-20">
          <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">
            {locale === "id" ? "FAQ" : "FAQ"}
          </h2>
          <Accordion type="single" collapsible className="mt-8 max-w-2xl">
            {faqs.map((faq) => (
              <AccordionItem key={faq._id} value={faq._id}>
                <AccordionTrigger className="text-left">{faq.question[locale]}</AccordionTrigger>
                <AccordionContent>
                  <div className="prose prose-sm max-w-none">
                    <PortableText value={(faq.answer[locale] as any[]) ?? []} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      <CTABand title={locale === "id" ? "Tertarik diskusi project?" : "Want to discuss a project?"}
        primary={{ label: t("nav.bookCall"), href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Create the AI page**

`src/app/[locale]/services/ai-implementation/page.tsx`:
```tsx
import { setRequestLocale } from "next-intl/server";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import type { Locale } from "@/lib/i18n/config";

export default async function AiImplementationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServiceDetail slug="ai-implementation" locale={locale as Locale} faqTag="ai" />;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/services/ai-implementation src/components/sections/ServiceDetail.tsx
git commit -m "feat(services): AI Implementation detail page"
```

---

### Task 27: Tech Solutions detail page

**Files:**
- Create: `src/app/[locale]/services/tech-solutions/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { setRequestLocale } from "next-intl/server";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import type { Locale } from "@/lib/i18n/config";

export default async function TechSolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServiceDetail slug="tech-solutions" locale={locale as Locale} faqTag="tech" />;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/services/tech-solutions
git commit -m "feat(services): Tech Solutions detail page"
```

---

### Task 28: About page

**Files:**
- Create: `src/app/[locale]/about/page.tsx`

- [ ] **Step 1: Create the page**

```tsx
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { sanityClient } from "@/lib/sanity/client";
import { teamQuery } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";
import type { Locale } from "@/lib/i18n/config";
import type { TeamMember } from "@/lib/sanity/types";

const VALUES = {
  id: [
    { title: "Praktis", body: "Kami fokus ke hasil yang bisa dipakai, bukan demo cantik." },
    { title: "Transparan", body: "Harga, timeline, dan progress jelas dari awal." },
    { title: "Partner jangka panjang", body: "Kami stay setelah deploy — bukan ghosting." },
  ],
  en: [
    { title: "Practical", body: "We focus on outcomes that actually get used, not pretty demos." },
    { title: "Transparent", body: "Pricing, timelines, and progress are clear from day one." },
    { title: "Long-term partner", body: "We stay after deploy — no ghosting." },
  ],
};

const STORY = {
  id: "Kolabin lahir dari satu pertanyaan sederhana: bagaimana bisnis bisa mengadopsi AI tanpa harus jadi perusahaan AI? Kami membangun otomasi, agen AI, dan sistem internal yang bekerja di latar belakang — supaya tim Anda fokus pada hal yang penting. Nama 'Kolabin' berasal dari 'kolaborasi' — karena software terbaik dibangun bareng penggunanya.",
  en: "Kolabin started from a simple question: how can a business adopt AI without becoming an AI company? We build automation, AI agents, and internal systems that work in the background — so your team can focus on what matters. The name 'Kolabin' comes from 'kolaborasi' (collaboration) — because the best software is built with its users, not for them.",
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const team = await sanityClient.fetch<TeamMember[]>(teamQuery, {}, { next: { tags: ["teamMember"] } });

  return (
    <>
      <PageHero
        eyebrow={loc === "id" ? "Tentang Kolabin" : "About Kolabin"}
        title={loc === "id" ? "Software yang berpikir, dibangun bareng tim Anda." : "Software that thinks, built with your team."}
        sub={STORY[loc]}
      />

      {team && team.length > 0 && (
        <section className="container pb-20">
          <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">
            {loc === "id" ? "Tim" : "Team"}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            {team.map((m) => (
              <div key={m.name}>
                {m.photo && (
                  <Image
                    src={urlForImage(m.photo).width(240).height(240).url()}
                    alt={m.name}
                    width={240} height={240}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                )}
                <p className="mt-3 font-semibold">{m.name}</p>
                {m.role && <p className="text-sm text-brand-mute">{m.role[loc]}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container pb-20">
        <h2 className="text-2xl font-semibold tracking-tightest md:text-3xl">
          {loc === "id" ? "Nilai kami" : "Our values"}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUES[loc].map((v) => (
            <div key={v.title} className="rounded-xl bg-brand-cream p-6">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-brand-mute">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABand title={loc === "id" ? "Mari kolaborasi" : "Let's collaborate"}
        primary={{ label: loc === "id" ? "Hubungi kami" : "Get in touch", href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/about
git commit -m "feat(about): About page with team grid and values"
```

---

### Task 29: Contact form schema and Server Action (TDD)

**Files:**
- Create: `src/lib/contact/schema.ts`
- Create: `tests/unit/lib/contact/schema.test.ts`
- Create: `src/lib/contact/send.ts`
- Create: `src/app/[locale]/contact/actions.ts`

- [ ] **Step 1: Write the failing test**

`tests/unit/lib/contact/schema.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/contact/schema";

describe("contactSchema", () => {
  it("accepts a valid submission", () => {
    const result = contactSchema.safeParse({
      name: "Aldrian",
      email: "aldrian@example.com",
      company: "Kolabin",
      whatsapp: "628170008101",
      message: "I'd like to discuss AI for my ops team.",
      budget: "10-25m",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = contactSchema.safeParse({
      name: "Aldrian", email: "not-an-email", message: "Hi there from a prospect",
    });
    expect(result.success).toBe(false);
  });

  it("requires message of at least 10 chars", () => {
    const result = contactSchema.safeParse({
      name: "Aldrian", email: "a@b.co", message: "short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects honeypot when filled", () => {
    const result = contactSchema.safeParse({
      name: "Aldrian", email: "a@b.co", message: "A long enough message for sure.",
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run test, expect FAIL**

```bash
pnpm test schema
```

- [ ] **Step 3: Create `src/lib/contact/schema.ts`**

```ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  company: z.string().optional(),
  whatsapp: z.string().optional(),
  message: z.string().min(10, "Tell us a little more"),
  budget: z.enum(["<10m", "10-25m", "25-50m", "50m+", "unsure"]).optional(),
  // Honeypot: should always be empty
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
```

- [ ] **Step 4: Run tests, expect PASS**

- [ ] **Step 5: Create `src/lib/contact/send.ts`**

```ts
import { Resend } from "resend";
import type { ContactInput } from "./schema";

const resend = new Resend(process.env.RESEND_API_KEY);
const INBOX = process.env.CONTACT_INBOX_EMAIL ?? "hello@kolabin.com";
const FROM = "Kolabin <hello@kolabin.com>";

export async function sendContactEmails(input: ContactInput, locale: "id" | "en") {
  const subject = locale === "id"
    ? `Pesan baru dari ${input.name}${input.company ? ` (${input.company})` : ""}`
    : `New inquiry from ${input.name}${input.company ? ` (${input.company})` : ""}`;

  const internalHtml = `
    <h2>${subject}</h2>
    <p><strong>Name:</strong> ${escape(input.name)}</p>
    <p><strong>Email:</strong> ${escape(input.email)}</p>
    ${input.company ? `<p><strong>Company:</strong> ${escape(input.company)}</p>` : ""}
    ${input.whatsapp ? `<p><strong>WhatsApp:</strong> ${escape(input.whatsapp)}</p>` : ""}
    ${input.budget ? `<p><strong>Budget:</strong> ${escape(input.budget)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap">${escape(input.message)}</p>
  `;

  const replyHtml = locale === "id"
    ? `<p>Hi ${escape(input.name)},</p><p>Terima kasih sudah menghubungi Kolabin. Tim kami akan membalas dalam 1×24 jam kerja.</p><p>Salam,<br/>Tim Kolabin</p>`
    : `<p>Hi ${escape(input.name)},</p><p>Thanks for reaching out to Kolabin. We'll get back to you within 1 business day.</p><p>Best,<br/>The Kolabin team</p>`;

  await Promise.all([
    resend.emails.send({ from: FROM, to: INBOX, subject, html: internalHtml, replyTo: input.email }),
    resend.emails.send({
      from: FROM,
      to: input.email,
      subject: locale === "id" ? "Pesan Anda diterima — Kolabin" : "We got your message — Kolabin",
      html: replyHtml,
    }),
  ]);
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
```

- [ ] **Step 6: Create `src/app/[locale]/contact/actions.ts`**

```ts
"use server";
import { contactSchema } from "@/lib/contact/schema";
import { sendContactEmails } from "@/lib/contact/send";

export async function submitContact(formData: FormData, locale: "id" | "en") {
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.flatten().fieldErrors };
  }
  try {
    await sendContactEmails(parsed.data, locale);
    return { ok: true as const };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to send";
    return { ok: false as const, error: { _form: [message] } };
  }
}
```

- [ ] **Step 7: Commit**

```bash
git add src/lib/contact src/app/[locale]/contact/actions.ts tests/unit/lib/contact
git commit -m "feat(contact): zod schema + Resend send + server action (TDD)"
```

---

### Task 30: Contact form component + page

**Files:**
- Create: `src/components/contact/ContactForm.tsx`
- Create: `src/components/contact/BookingEmbed.tsx`
- Create: `src/app/[locale]/contact/page.tsx`
- Create: `tests/component/ContactForm.test.tsx`

- [ ] **Step 1: Write component test**

`tests/component/ContactForm.test.tsx`:
```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact/ContactForm";

const action = vi.fn(async () => ({ ok: true as const }));

describe("ContactForm", () => {
  it("shows validation errors on empty submit", async () => {
    const user = userEvent.setup();
    render(<ContactForm locale="en" action={action} labels={LABELS} />);
    await user.click(screen.getByRole("button", { name: /send/i }));
    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(action).not.toHaveBeenCalled();
  });

  it("calls action with valid data", async () => {
    const user = userEvent.setup();
    render(<ContactForm locale="en" action={action} labels={LABELS} />);
    await user.type(screen.getByLabelText(/name/i), "Aldrian");
    await user.type(screen.getByLabelText(/email/i), "a@b.co");
    await user.type(screen.getByLabelText(/message/i), "Hello there from a prospect");
    await user.click(screen.getByRole("button", { name: /send/i }));
    await waitFor(() => expect(action).toHaveBeenCalled());
    const fd = action.mock.calls[0][1] as FormData;
    expect(fd.get("name")).toBe("Aldrian");
    expect(fd.get("locale")).toBe("en");
  });
});

const LABELS = {
  name: "Name", email: "Email", company: "Company (optional)", whatsapp: "WhatsApp (optional)",
  message: "Message", budget: "Budget range", submit: "Send", success: "Thanks — we'll be in touch",
  errorGeneric: "Something went wrong",
  budgetOptions: { "<10m": "< IDR 10m", "10-25m": "IDR 10–25m", "25-50m": "IDR 25–50m", "50m+": "IDR 50m+", "unsure": "Not sure yet" },
};
```

- [ ] **Step 2: Create `src/components/contact/ContactForm.tsx`**

```tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { contactSchema, type ContactInput } from "@/lib/contact/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/config";

export type ContactLabels = {
  name: string; email: string; company: string; whatsapp: string; message: string; budget: string;
  submit: string; success: string; errorGeneric: string;
  budgetOptions: Record<"<10m" | "10-25m" | "25-50m" | "50m+" | "unsure", string>;
};

type ActionResult = { ok: true } | { ok: false; error: Record<string, string[] | undefined> };

export function ContactForm({ locale, action, labels }: {
  locale: Locale;
  action: (prev: unknown, formData: FormData) => Promise<ActionResult>;
  labels: ContactLabels;
}) {
  const [isPending, startTransition] = useTransition();
  const form = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { website: "" } });

  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit((data) => {
        const fd = new FormData();
        fd.append("locale", locale);
        Object.entries(data).forEach(([k, v]) => v != null && fd.append(k, String(v)));
        startTransition(async () => {
          const result = await action(null, fd);
          if (result.ok) {
            toast.success(labels.success);
            trackEvent("contact_submitted", { locale });
            form.reset();
          } else {
            toast.error(labels.errorGeneric);
          }
        });
      })}
      noValidate
    >
      <input type="text" tabIndex={-1} aria-hidden {...form.register("website")} className="hidden" />

      <div>
        <Label htmlFor="name">{labels.name}</Label>
        <Input id="name" {...form.register("name")} />
        {form.formState.errors.name && <p className="mt-1 text-xs text-brand-danger">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="email">{labels.email}</Label>
          <Input id="email" type="email" {...form.register("email")} />
          {form.formState.errors.email && <p className="mt-1 text-xs text-brand-danger">{form.formState.errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="company">{labels.company}</Label>
          <Input id="company" {...form.register("company")} />
        </div>
      </div>

      <div>
        <Label htmlFor="whatsapp">{labels.whatsapp}</Label>
        <Input id="whatsapp" {...form.register("whatsapp")} placeholder="+62..." />
      </div>

      <div>
        <Label htmlFor="budget">{labels.budget}</Label>
        <select
          id="budget"
          {...form.register("budget")}
          className="mt-1 block w-full rounded-md border border-brand-line bg-brand-paper px-3 py-2 text-sm"
        >
          <option value="">—</option>
          {Object.entries(labels.budgetOptions).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="message">{labels.message}</Label>
        <Textarea id="message" rows={5} {...form.register("message")} />
        {form.formState.errors.message && <p className="mt-1 text-xs text-brand-danger">{form.formState.errors.message.message}</p>}
      </div>

      <Button type="submit" className="w-full rounded-full bg-brand-ink text-brand-paper hover:bg-brand-ink/90 md:w-auto" disabled={isPending}>
        {labels.submit}
      </Button>
    </form>
  );
}
```

> NOTE: `trackEvent` from `@/lib/analytics` is created in Task 39. For Step 3 to compile now, either stub `trackEvent` locally or comment out the line and re-enable it after Task 39. Simpler: create a minimal stub now.

- [ ] **Step 3: Create analytics stub so the form compiles**

`src/lib/analytics.ts`:
```ts
export function trackEvent(_name: string, _props?: Record<string, string | number | boolean>) {
  // expanded in Task 39
}
```
(Task 39 will overwrite this file with the real implementation.)

- [ ] **Step 4: Run component tests**

```bash
pnpm test ContactForm
```
Expected: PASS.

- [ ] **Step 5: Create `src/components/contact/BookingEmbed.tsx`**

```tsx
"use client";
import { useEffect, useRef } from "react";

export function BookingEmbed({ calLink }: { calLink?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!calLink || !ref.current) return;
    let cancelled = false;
    import("@calcom/embed-react").then(({ default: Cal }) => {
      if (cancelled || !ref.current) return;
      // @ts-expect-error Cal API
      Cal("inline", { elementOrSelector: ref.current, calLink, config: { layout: "month_view" } });
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [calLink]);
  if (!calLink) {
    return (
      <div className="rounded-xl border border-dashed border-brand-line p-8 text-sm text-brand-mute">
        Booking embed not configured yet. Set NEXT_PUBLIC_CALCOM_LINK to enable.
      </div>
    );
  }
  return <div ref={ref} className="min-h-[640px] w-full overflow-hidden rounded-xl border border-brand-line" />;
}
```

- [ ] **Step 6: Install Cal.com embed**

```bash
pnpm add @calcom/embed-react
```

- [ ] **Step 7: Adjust `src/app/[locale]/contact/actions.ts` to take locale from FormData**

Replace the file contents with:
```ts
"use server";
import { contactSchema } from "@/lib/contact/schema";
import { sendContactEmails } from "@/lib/contact/send";
import { isLocale } from "@/lib/i18n/config";

export async function submitContact(_prev: unknown, formData: FormData) {
  const rawLocale = formData.get("locale");
  const locale = typeof rawLocale === "string" && isLocale(rawLocale) ? rawLocale : "id";
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.flatten().fieldErrors };
  }
  try {
    await sendContactEmails(parsed.data, locale);
    return { ok: true as const };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to send";
    return { ok: false as const, error: { _form: [message] } };
  }
}
```

- [ ] **Step 8: Create `src/app/[locale]/contact/page.tsx`**

```tsx
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm, type ContactLabels } from "@/components/contact/ContactForm";
import { BookingEmbed } from "@/components/contact/BookingEmbed";
import { submitContact } from "./actions";
import type { Locale } from "@/lib/i18n/config";

const LABELS: Record<Locale, ContactLabels> = {
  id: {
    name: "Nama", email: "Email", company: "Perusahaan (opsional)", whatsapp: "WhatsApp (opsional)",
    message: "Pesan", budget: "Estimasi budget",
    submit: "Kirim pesan", success: "Terkirim — kami akan balas segera.",
    errorGeneric: "Gagal mengirim. Coba lagi atau hubungi via WhatsApp.",
    budgetOptions: { "<10m": "< IDR 10jt", "10-25m": "IDR 10–25jt", "25-50m": "IDR 25–50jt", "50m+": "IDR 50jt+", "unsure": "Belum yakin" },
  },
  en: {
    name: "Name", email: "Email", company: "Company (optional)", whatsapp: "WhatsApp (optional)",
    message: "Message", budget: "Estimated budget",
    submit: "Send message", success: "Sent — we'll be in touch soon.",
    errorGeneric: "Failed to send. Try again or reach us on WhatsApp.",
    budgetOptions: { "<10m": "< IDR 10m", "10-25m": "IDR 10–25m", "25-50m": "IDR 25–50m", "50m+": "IDR 50m+", "unsure": "Not sure yet" },
  },
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations();
  const calLink = process.env.NEXT_PUBLIC_CALCOM_LINK;

  return (
    <>
      <PageHero
        eyebrow={t("nav.contact")}
        title={loc === "id" ? "Mari diskusikan project Anda." : "Let's talk about your project."}
        sub={loc === "id" ? "Isi form di bawah atau pilih jadwal konsultasi yang cocok." : "Fill the form below or pick a consultation time that fits."}
      />
      <section className="container pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tightest">{loc === "id" ? "Kirim pesan" : "Send a message"}</h2>
            <div className="mt-6">
              <ContactForm locale={loc} action={submitContact} labels={LABELS[loc]} />
            </div>
            <div className="mt-8 space-y-2 text-sm text-brand-mute">
              <p><strong className="text-brand-ink">Email:</strong> hello@kolabin.com</p>
              <p><strong className="text-brand-ink">WhatsApp:</strong> +62 817 0008 101</p>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tightest" id="book">{loc === "id" ? "Book langsung" : "Book directly"}</h2>
            <div className="mt-6"><BookingEmbed calLink={calLink} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 9: Verify**

```bash
pnpm dev
```
Visit `/id/contact` and `/en/contact` — form renders, validation works. (Form submission will fail without `RESEND_API_KEY`; that's expected at this stage.)

- [ ] **Step 10: Commit**

```bash
git add src/components/contact src/app/[locale]/contact tests/component/ContactForm.test.tsx package.json pnpm-lock.yaml
git commit -m "feat(contact): contact form, Cal.com booking embed, server action wiring"
```

---

## Phase 5 — Tier 2 Pages

### Task 31: Case studies index with empty state

**Files:**
- Create: `src/app/[locale]/work/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { EmptyState } from "@/components/sections/EmptyState";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";
import { sanityClient } from "@/lib/sanity/client";
import { allCaseStudiesQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { CaseStudy } from "@/lib/sanity/types";

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations();
  const studies = await sanityClient.fetch<CaseStudy[]>(allCaseStudiesQuery, {}, { next: { tags: ["caseStudy"] } });

  return (
    <>
      <PageHero
        eyebrow={t("nav.work")}
        title={loc === "id" ? "Pilihan karya kami" : "Selected work"}
        sub={loc === "id" ? "Project nyata dari klien yang sudah ship." : "Real projects shipped with our clients."}
      />
      {studies && studies.length > 0 ? (
        <section className="container pb-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((cs) => <CaseStudyCard key={cs.slug} study={cs} locale={loc} />)}
          </div>
        </section>
      ) : (
        <>
          <EmptyState
            title={t("common.comingSoon")}
            body={loc === "id" ? "Sambil menunggu, ini cara kami biasanya bekerja." : "While we prepare these, here's how we typically work."}
          />
          <ProcessTimeline heading={loc === "id" ? "Proses kami" : "Our process"} />
        </>
      )}
      <CTABand title={loc === "id" ? "Mau jadi case study selanjutnya?" : "Want to be the next case study?"}
        primary={{ label: t("nav.bookCall"), href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/work/page.tsx
git commit -m "feat(work): case studies index with graceful empty state"
```

---

### Task 32: Case study detail page with Portable Text

**Files:**
- Create: `src/components/portable-text/components.tsx`
- Create: `src/app/[locale]/work/[slug]/page.tsx`

- [ ] **Step 1: Create Portable Text renderers**

```tsx
import Image from "next/image";
import type { PortableTextComponents } from "@portabletext/react";
import { urlForImage } from "@/lib/sanity/image";

export const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-12 text-2xl font-semibold tracking-tightest md:text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-xl font-semibold tracking-tightest">{children}</h3>,
    normal: ({ children }) => <p className="mt-4 leading-relaxed text-brand-ink/90">{children}</p>,
    blockquote: ({ children }) => <blockquote className="mt-6 border-l-4 border-brand-accent pl-4 italic text-brand-mute">{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => (
      <a href={value?.href} className="text-brand-accent underline underline-offset-4" target="_blank" rel="noopener noreferrer">{children}</a>
    ),
  },
  types: {
    image: ({ value }) => (
      <div className="my-8 overflow-hidden rounded-xl">
        <Image src={urlForImage(value).width(1200).url()} alt={value.alt ?? ""} width={1200} height={675} className="h-auto w-full" />
      </div>
    ),
    metricCallout: ({ value }) => (
      <div className="my-6 rounded-xl bg-brand-accent-soft p-6">
        <p className="eyebrow text-brand-accent">{value.label}</p>
        <p className="mt-1 text-2xl font-semibold">{value.value}</p>
      </div>
    ),
    callout: ({ value }) => (
      <div className="my-6 rounded-xl border border-brand-line bg-brand-cream p-6">
        <p className="text-sm">{value.text}</p>
      </div>
    ),
    codeBlock: ({ value }) => (
      <pre className="my-6 overflow-x-auto rounded-xl bg-brand-ink p-4 text-sm text-brand-paper"><code>{value.code}</code></pre>
    ),
  },
};
```

- [ ] **Step 2: Create case study detail page**

```tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PortableText } from "@portabletext/react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { portableTextComponents } from "@/components/portable-text/components";
import { sanityClient } from "@/lib/sanity/client";
import { caseStudyBySlugQuery, allCaseStudiesQuery } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";
import type { Locale } from "@/lib/i18n/config";
import type { CaseStudy } from "@/lib/sanity/types";

export async function generateStaticParams() {
  const all = await sanityClient.fetch<CaseStudy[]>(allCaseStudiesQuery);
  return (all ?? []).flatMap((cs) =>
    (["id", "en"] as const).map((locale) => ({ locale, slug: cs.slug }))
  );
}

const SECTION_LABELS = {
  id: { challenge: "Tantangan", approach: "Pendekatan", solution: "Solusi", results: "Hasil" },
  en: { challenge: "Challenge", approach: "Approach", solution: "Solution", results: "Results" },
};

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const study = await sanityClient.fetch<CaseStudy | null>(caseStudyBySlugQuery, { slug }, { next: { tags: ["caseStudy", `caseStudy:${slug}`] } });
  if (!study) notFound();

  const labels = SECTION_LABELS[loc];
  const body = study.body as any | undefined;

  return (
    <>
      <PageHero
        eyebrow={study.client}
        title={study.title[loc]}
        sub={study.oneLineOutcome?.[loc]}
      />
      {study.coverImage && (
        <section className="container pb-12">
          <Image src={urlForImage(study.coverImage).width(1600).url()} alt={study.title[loc]} width={1600} height={900} className="rounded-2xl" priority />
        </section>
      )}

      <article className="container max-w-3xl pb-20">
        {study.metrics && study.metrics.length > 0 && (
          <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {study.metrics.map((m, i) => (
              <div key={i} className="rounded-xl bg-brand-cream p-5">
                <p className="eyebrow">{m.label[loc]}</p>
                <p className="mt-1 text-sm text-brand-mute line-through">{m.before[loc]}</p>
                <p className="text-2xl font-semibold text-brand-ink">{m.after[loc]}</p>
              </div>
            ))}
          </div>
        )}
        {(["challenge", "approach", "solution", "results"] as const).map((section) => {
          const content = body?.[`${section}_${loc}`];
          if (!content || content.length === 0) return null;
          return (
            <section key={section}>
              <h2 className="mt-12 text-2xl font-semibold tracking-tightest md:text-3xl">{labels[section]}</h2>
              <div className="prose-styles">
                <PortableText value={content} components={portableTextComponents} />
              </div>
            </section>
          );
        })}
      </article>

      <CTABand title={loc === "id" ? "Diskusi project Anda?" : "Discuss your project?"}
        primary={{ label: loc === "id" ? "Book konsultasi" : "Book a call", href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/work/[slug] src/components/portable-text
git commit -m "feat(work): case study detail page with portable text"
```

---

### Task 33: Pricing page

**Files:**
- Create: `src/app/[locale]/pricing/page.tsx`

- [ ] **Step 1: Create the page**

```tsx
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCard } from "@/components/sections/PricingCard";
import { EmptyState } from "@/components/sections/EmptyState";
import { CTABand } from "@/components/sections/CTABand";
import { sanityClient } from "@/lib/sanity/client";
import { pricingTiersQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { PricingTier } from "@/lib/sanity/types";

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations();
  const tiers = await sanityClient.fetch<PricingTier[]>(pricingTiersQuery, {}, { next: { tags: ["pricingTier"] } });

  return (
    <>
      <PageHero
        eyebrow={t("nav.pricing")}
        title={loc === "id" ? "Harga yang transparan." : "Transparent pricing."}
        sub={loc === "id"
          ? "Project-based. Harga di bawah adalah titik awal — scope akhir di-quote setelah discovery call."
          : "Project-based. Numbers below are starting points; final scope is quoted after a discovery call."}
      />
      {tiers && tiers.length > 0 ? (
        <section className="container pb-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {tiers.map((tier, i) => (
              <PricingCard key={i} tier={tier} locale={loc} ctaHref="/contact" />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          title={t("common.comingSoon")}
          body={loc === "id" ? "Hubungi kami untuk diskusi harga sesuai kebutuhan." : "Reach out to discuss pricing tailored to your needs."}
          cta={{ label: t("nav.bookCall"), href: "/contact" }}
        />
      )}
      <CTABand title={loc === "id" ? "Tidak yakin tier mana?" : "Not sure which tier?"}
        sub={loc === "id" ? "Atur konsultasi singkat, kami bantu pilih." : "Book a quick call and we'll help you choose."}
        primary={{ label: t("nav.bookCall"), href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/pricing
git commit -m "feat(pricing): pricing page with tier cards and empty state"
```

---

## Phase 6 — Tier 3 Pages

### Task 34: Blog index

**Files:**
- Create: `src/app/[locale]/blog/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { EmptyState } from "@/components/sections/EmptyState";
import { Link } from "@/lib/i18n/navigation";
import { sanityClient } from "@/lib/sanity/client";
import { allBlogPostsQuery } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";
import type { Locale } from "@/lib/i18n/config";
import type { BlogPost } from "@/lib/sanity/types";

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations();
  const posts = await sanityClient.fetch<BlogPost[]>(allBlogPostsQuery, {}, { next: { tags: ["blogPost"] } });

  return (
    <>
      <PageHero eyebrow={t("nav.blog")}
        title={loc === "id" ? "Insight & catatan kami" : "Insights & notes"}
        sub={loc === "id" ? "Cerita, framework, dan pelajaran dari project nyata." : "Stories, frameworks, and lessons from real projects."} />
      {posts && posts.length > 0 ? (
        <section className="container pb-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                {p.coverImage && (
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-brand-cream">
                    <Image src={urlForImage(p.coverImage).width(800).url()} alt={p.title[loc]} width={800} height={500} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                )}
                <p className="eyebrow mt-4">{new Date(p.publishedAt).toLocaleDateString(loc === "id" ? "id-ID" : "en-US", { dateStyle: "medium" })}</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tightest">{p.title[loc]}</h2>
                {p.excerpt && <p className="mt-2 text-sm text-brand-mute">{p.excerpt[loc]}</p>}
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          title={t("common.comingSoon")}
          body={loc === "id" ? "Tulisan pertama akan segera tampil." : "First posts will appear here soon."}
        />
      )}
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/blog/page.tsx
git commit -m "feat(blog): blog index with empty state"
```

---

### Task 35: Blog post detail

**Files:**
- Create: `src/app/[locale]/blog/[slug]/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PortableText } from "@portabletext/react";
import { CTABand } from "@/components/sections/CTABand";
import { portableTextComponents } from "@/components/portable-text/components";
import { sanityClient } from "@/lib/sanity/client";
import { blogPostBySlugQuery, allBlogPostsQuery } from "@/lib/sanity/queries";
import { urlForImage } from "@/lib/sanity/image";
import type { Locale } from "@/lib/i18n/config";
import type { BlogPost } from "@/lib/sanity/types";

export async function generateStaticParams() {
  const all = await sanityClient.fetch<BlogPost[]>(allBlogPostsQuery);
  return (all ?? []).flatMap((p) => (["id", "en"] as const).map((locale) => ({ locale, slug: p.slug })));
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const post = await sanityClient.fetch<BlogPost | null>(blogPostBySlugQuery, { slug }, { next: { tags: ["blogPost", `blogPost:${slug}`] } });
  if (!post) notFound();
  const body = (post[`body_${loc}` as "body_id" | "body_en"] as any[] | undefined) ?? [];

  return (
    <>
      <article className="container max-w-3xl py-20 md:py-28">
        <p className="eyebrow">{new Date(post.publishedAt).toLocaleDateString(loc === "id" ? "id-ID" : "en-US", { dateStyle: "medium" })}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tightest md:text-5xl">{post.title[loc]}</h1>
        {post.excerpt && <p className="mt-4 text-lg text-brand-mute">{post.excerpt[loc]}</p>}

        {post.coverImage && (
          <div className="mt-10 overflow-hidden rounded-2xl">
            <Image src={urlForImage(post.coverImage).width(1600).url()} alt={post.title[loc]} width={1600} height={900} priority />
          </div>
        )}

        <div className="prose-styles mt-10">
          <PortableText value={body} components={portableTextComponents} />
        </div>

        {post.author && (
          <div className="mt-16 flex items-center gap-4 border-t border-brand-line pt-8">
            {post.author.photo && (
              <Image src={urlForImage(post.author.photo).width(80).height(80).url()} alt={post.author.name} width={80} height={80} className="h-12 w-12 rounded-full object-cover" />
            )}
            <div>
              <p className="font-semibold">{post.author.name}</p>
              {post.author.role && <p className="text-sm text-brand-mute">{post.author.role[loc]}</p>}
            </div>
          </div>
        )}
      </article>

      <CTABand title={loc === "id" ? "Mau diskusi project?" : "Want to discuss a project?"}
        primary={{ label: loc === "id" ? "Book konsultasi" : "Book a call", href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/blog/[slug]
git commit -m "feat(blog): blog post detail page with portable text"
```

---

### Task 36: FAQ page

**Files:**
- Create: `src/app/[locale]/faq/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PortableText } from "@portabletext/react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { sanityClient } from "@/lib/sanity/client";
import { faqQuery } from "@/lib/sanity/queries";
import type { Locale } from "@/lib/i18n/config";
import type { FaqEntry } from "@/lib/sanity/types";

const TAG_LABELS = {
  id: { ai: "AI", tech: "Tech", pricing: "Harga", process: "Proses" },
  en: { ai: "AI", tech: "Tech", pricing: "Pricing", process: "Process" },
} as const;

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations();
  const faqs = await sanityClient.fetch<FaqEntry[]>(faqQuery, {}, { next: { tags: ["faqEntry"] } });

  const grouped = (faqs ?? []).reduce<Record<string, FaqEntry[]>>((acc, f) => {
    const tag = f.tags?.[0] ?? "general";
    acc[tag] ??= [];
    acc[tag].push(f);
    return acc;
  }, {});

  return (
    <>
      <PageHero eyebrow={t("nav.contact")} title={loc === "id" ? "Pertanyaan yang sering ditanya" : "Frequently asked questions"} />
      <section className="container max-w-3xl pb-20">
        {Object.entries(grouped).length === 0 && (
          <p className="text-brand-mute">{t("common.comingSoon")}</p>
        )}
        {Object.entries(grouped).map(([tag, entries]) => (
          <div key={tag} className="mt-12">
            <h2 className="eyebrow">{(TAG_LABELS[loc] as Record<string, string>)[tag] ?? tag}</h2>
            <Accordion type="single" collapsible className="mt-4">
              {entries.map((entry) => (
                <AccordionItem key={entry._id} value={entry._id}>
                  <AccordionTrigger className="text-left">{entry.question[loc]}</AccordionTrigger>
                  <AccordionContent>
                    <div className="prose prose-sm max-w-none">
                      <PortableText value={(entry.answer[loc] as any[]) ?? []} />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </section>
      <CTABand title={loc === "id" ? "Masih ada pertanyaan?" : "Still have questions?"}
        primary={{ label: t("nav.bookCall"), href: "/contact" }} />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/faq
git commit -m "feat(faq): FAQ page grouped by tag"
```

---

## Phase 7 — SEO, Analytics, Polish

### Task 37: SEO metadata helper + per-page metadata

**Files:**
- Create: `src/lib/seo/metadata.ts`
- Create: `tests/unit/lib/seo/metadata.test.ts`
- Modify: every page file to export `generateMetadata`

- [ ] **Step 1: Write failing test**

```ts
import { describe, it, expect } from "vitest";
import { buildMetadata } from "@/lib/seo/metadata";

describe("buildMetadata", () => {
  it("builds title with template, canonical, and alternates", () => {
    const meta = buildMetadata({
      locale: "en",
      title: "Pricing",
      description: "Transparent prices",
      path: "/pricing",
    });
    expect(meta.title).toBe("Pricing");
    expect(meta.description).toBe("Transparent prices");
    expect(meta.alternates?.canonical).toBe("/en/pricing");
    expect(meta.alternates?.languages?.id).toBe("/id/pricing");
    expect(meta.alternates?.languages?.en).toBe("/en/pricing");
  });

  it("defaults home path", () => {
    const meta = buildMetadata({ locale: "id", title: "Home", description: "x", path: "/" });
    expect(meta.alternates?.canonical).toBe("/id");
  });
});
```

- [ ] **Step 2: Run test, expect FAIL**

- [ ] **Step 3: Create `src/lib/seo/metadata.ts`**

```ts
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";

export function buildMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const canonicalPath = opts.path === "/" ? `/${opts.locale}` : `/${opts.locale}${opts.path}`;
  const languages = Object.fromEntries(
    locales.map((l) => [l, opts.path === "/" ? `/${l}` : `/${l}${opts.path}`])
  );

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: canonicalPath, languages },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonicalPath,
      locale: opts.locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: opts.ogImage ? [{ url: opts.ogImage }] : undefined,
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}
```

- [ ] **Step 4: Run test, expect PASS**

- [ ] **Step 5: Add `generateMetadata` to each page**

For every page file under `src/app/[locale]/...`, add (example for Home):
```ts
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/lib/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = locale as Locale;
  return buildMetadata({
    locale: loc,
    title: loc === "id" ? "Kolabin — AI Implementation & Tech Solutions" : "Kolabin — AI Implementation & Tech Solutions",
    description: loc === "id"
      ? "AI agents, automation, dan platform custom untuk bisnis yang berkembang."
      : "AI agents, automation, and custom platforms for growing businesses.",
    path: "/",
  });
}
```

Do this for all 12 page files. Use the page's natural copy for title/description. For dynamic pages (case study, blog post), pull title/excerpt from Sanity.

- [ ] **Step 6: Commit**

```bash
git add src/lib/seo tests/unit/lib/seo src/app/[locale]
git commit -m "feat(seo): buildMetadata helper + per-page metadata"
```

---

### Task 38: JSON-LD, sitemap, robots

**Files:**
- Create: `src/lib/seo/json-ld.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Modify: `src/app/[locale]/layout.tsx` (inject Organization JSON-LD)

- [ ] **Step 1: Create `src/lib/seo/json-ld.ts`**

```ts
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kolabin",
  url: "https://kolabin.com",
  email: "hello@kolabin.com",
  telephone: "+62-817-0008-101",
  logo: "https://kolabin.com/logo.png",
  sameAs: [] as string[],
};

export function articleJsonLd(opts: {
  title: string; description?: string; image?: string; datePublished: string;
  authorName?: string; url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    image: opts.image,
    datePublished: opts.datePublished,
    author: opts.authorName ? { "@type": "Person", name: opts.authorName } : undefined,
    publisher: { "@type": "Organization", name: "Kolabin", url: "https://kolabin.com" },
    mainEntityOfPage: opts.url,
  };
}

export function serviceJsonLd(opts: { name: string; description?: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    provider: { "@type": "Organization", name: "Kolabin" },
    url: opts.url,
  };
}
```

- [ ] **Step 2: Inject Organization JSON-LD in locale layout**

Add inside `<NextIntlClientProvider>` in `src/app/[locale]/layout.tsx`:
```tsx
import { organizationJsonLd } from "@/lib/seo/json-ld";

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
```

For blog post + service pages, inject the matching JSON-LD inside the page component.

- [ ] **Step 3: Create `src/app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { sanityClient } from "@/lib/sanity/client";
import { allBlogPostsQuery, allCaseStudiesQuery } from "@/lib/sanity/queries";

const BASE = "https://kolabin.com";
const STATIC_PATHS = ["", "/services", "/services/ai-implementation", "/services/tech-solutions", "/about", "/contact", "/work", "/pricing", "/blog", "/faq"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, studies] = await Promise.all([
    sanityClient.fetch<{ slug: string; publishedAt: string }[]>(`*[_type=="blogPost"]{ "slug": slug.current, publishedAt }`),
    sanityClient.fetch<{ slug: string; publishedAt: string }[]>(`*[_type=="caseStudy"]{ "slug": slug.current, publishedAt }`),
  ]);

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const p of STATIC_PATHS) {
      entries.push({ url: `${BASE}/${locale}${p}`, lastModified: new Date(), changeFrequency: "weekly", priority: p === "" ? 1.0 : 0.7 });
    }
    for (const post of posts ?? []) {
      entries.push({ url: `${BASE}/${locale}/blog/${post.slug}`, lastModified: new Date(post.publishedAt), changeFrequency: "monthly", priority: 0.6 });
    }
    for (const cs of studies ?? []) {
      entries.push({ url: `${BASE}/${locale}/work/${cs.slug}`, lastModified: new Date(cs.publishedAt), changeFrequency: "monthly", priority: 0.7 });
    }
  }
  return entries;
}
```

- [ ] **Step 4: Create `src/app/robots.ts`**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV === "production";
  return {
    rules: isProd
      ? [{ userAgent: "*", allow: "/", disallow: ["/studio", "/api"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: "https://kolabin.com/sitemap.xml",
  };
}
```

- [ ] **Step 5: Commit**

```bash
git add src/lib/seo src/app/sitemap.ts src/app/robots.ts src/app/[locale]/layout.tsx
git commit -m "feat(seo): JSON-LD, sitemap, robots"
```

---

### Task 39: Plausible analytics

**Files:**
- Replace: `src/lib/analytics.ts` (stub from Task 30 Step 3)
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace `src/lib/analytics.ts` with the real implementation**

```ts
declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number | boolean> }) => void;
  }
}

export function trackEvent(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  window.plausible?.(name, props ? { props } : undefined);
}
```

- [ ] **Step 2: Inject Plausible script in `src/app/layout.tsx`**

Replace `<body>{children}</body>` with:
```tsx
<body>
  {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
    <script
      defer
      data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
      src="https://plausible.io/js/script.outbound-links.js"
    />
  )}
  {children}
</body>
```

- [ ] **Step 3: Wire key events** (in `WhatsAppFAB.tsx`, `LanguageToggle.tsx`, `ContactForm.tsx` success handler):

In `WhatsAppFAB.tsx`, change the `<a onClick>` to call `trackEvent("whatsapp_clicked", { page: pathname ?? "/" })` before opening.

In `LanguageToggle.tsx`, after `router.replace`, call `trackEvent("language_toggled", { to: l })`.

In `ContactForm.tsx` after `toast.success`, call `trackEvent("contact_submitted")`.

- [ ] **Step 4: Commit**

```bash
git add src/lib/analytics.ts src/app/layout.tsx src/components
git commit -m "feat(analytics): Plausible script + key custom events"
```

---

### Task 40: Playwright smoke tests

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/home.spec.ts`
- Create: `tests/e2e/language-toggle.spec.ts`
- Create: `tests/e2e/contact.spec.ts`

- [ ] **Step 1: Create `playwright.config.ts`**

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://localhost:3000",
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-iphone", use: { ...devices["iPhone 13"] } },
  ],
});
```

- [ ] **Step 2: Create `tests/e2e/home.spec.ts`**

```ts
import { test, expect } from "@playwright/test";

test("home renders heading in ID by default", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(id|en)/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("home renders heading in EN", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/AI agents/i);
});
```

- [ ] **Step 3: Create `tests/e2e/language-toggle.spec.ts`**

```ts
import { test, expect } from "@playwright/test";

test("toggles to ID and stays on the same path", async ({ page }) => {
  await page.goto("/en/services");
  await page.getByRole("button", { name: "id" }).click();
  await expect(page).toHaveURL("/id/services");
});
```

- [ ] **Step 4: Create `tests/e2e/contact.spec.ts`**

```ts
import { test, expect } from "@playwright/test";

test("contact form shows validation on empty submit", async ({ page }) => {
  await page.goto("/en/contact");
  await page.getByRole("button", { name: /send/i }).click();
  await expect(page.getByText(/please enter your name/i)).toBeVisible();
});
```

- [ ] **Step 5: Run e2e**

```bash
pnpm test:e2e
```
Expected: all green. (Builds may take 1-2 minutes the first time.)

- [ ] **Step 6: Commit**

```bash
git add playwright.config.ts tests/e2e
git commit -m "test(e2e): Playwright smoke tests for home, language toggle, contact"
```

---

### Task 41: README, env example, deployment notes

**Files:**
- Modify: `README.md`
- Verify: `.env.example` already created in Task 9

- [ ] **Step 1: Replace `README.md`**

```markdown
# Kolabin Website

Bilingual marketing site for [kolabin.com](https://kolabin.com). Built with Next.js 15, Tailwind, shadcn/ui, Sanity CMS, and `next-intl`.

## Quick start

```bash
pnpm install
cp .env.example .env.local
# Fill in Sanity, Resend, Cal.com values
pnpm dev
```

- Public site: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

## Scripts

- `pnpm dev` — dev server
- `pnpm build` — production build
- `pnpm start` — run built app
- `pnpm test` — Vitest unit + component tests
- `pnpm test:e2e` — Playwright E2E
- `pnpm typecheck` — TypeScript check

## Environment variables

See `.env.example`. Required for full functionality:
- Sanity: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_REVALIDATE_SECRET`
- Resend: `RESEND_API_KEY`, `CONTACT_INBOX_EMAIL`
- WhatsApp: `NEXT_PUBLIC_WHATSAPP_NUMBER`
- Cal.com: `NEXT_PUBLIC_CALCOM_LINK` (e.g. `kolabin/30min`)
- Plausible: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`

## Sanity webhook setup

In sanity.io/manage → API → Webhooks → Create:
- URL: `https://kolabin.com/api/revalidate`
- Dataset: production
- Trigger: Create, Update, Delete
- Filter: `_type in ["siteSettings","service","caseStudy","blogPost","teamMember","pricingTier","faqEntry"]`
- Projection: `{ _type, slug }`
- HTTP method: POST
- Secret: must match `SANITY_REVALIDATE_SECRET`

## Resend setup

1. Sign up at resend.com
2. Verify the domain `kolabin.com` (add DNS records)
3. Create an API key → set `RESEND_API_KEY`
4. The "from" address `hello@kolabin.com` must be on the verified domain

## Deploying to Vercel

1. Push to GitHub
2. Import to Vercel (Next.js auto-detected)
3. Set all env vars in Project → Settings → Environment Variables (Production + Preview)
4. Add domain `kolabin.com` and configure DNS as Vercel instructs
5. Trigger first deploy
6. Configure the Sanity webhook to point at the production URL

## Content authoring

All content lives in Sanity. Visit `/studio` on the live site (e.g. `https://kolabin.com/studio`) and log in. Updates publish to the live site within ~60 seconds via the webhook.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: README with setup and deployment guide"
```

---

### Task 42: Final pass — typecheck, build, lint

**Files:** none

- [ ] **Step 1: Run typecheck**

```bash
pnpm typecheck
```
Expected: no errors. Fix any reported.

- [ ] **Step 2: Run lint**

```bash
pnpm lint
```
Fix anything reported (most likely unused imports).

- [ ] **Step 3: Build**

```bash
pnpm build
```
Expected: build succeeds. Note any warnings about missing images or env vars and confirm they're expected (e.g. Sanity project ID required for build — set it in `.env.local`).

- [ ] **Step 4: Run all tests**

```bash
pnpm test
pnpm test:e2e
```
Expected: all green.

- [ ] **Step 5: Commit any fixes**

```bash
git add -A
git commit -m "chore: typecheck + lint cleanup" --allow-empty
```

---

## Acceptance checklist

- [ ] All 12 routes render on both `/id` and `/en`
- [ ] Sanity Studio loads at `/studio`, all 7 schemas appear in the sidebar
- [ ] Language toggle preserves the current path
- [ ] WhatsApp FAB opens wa.me with locale-appropriate pre-fill
- [ ] Contact form validates client-side, submits via Server Action, shows success toast
- [ ] Resend successfully sends both internal notification and auto-reply (verify with a test submission)
- [ ] Cal.com inline embed loads on `/contact`
- [ ] Sanity webhook updates the live site within 60s of publishing a change
- [ ] `pnpm test` and `pnpm test:e2e` both pass
- [ ] Lighthouse on `/en` (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- [ ] iPhone SE viewport (375px) renders all pages without horizontal scroll
- [ ] Sitemap returns both locales for every route
- [ ] `robots.txt` allows production, disallows preview deployments
