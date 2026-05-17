import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    title: locale === "id" ? "Kolabin — AI Implementation & Tech Solutions" : "Kolabin — AI Implementation & Tech Solutions",
    description:
      locale === "id"
        ? "Kami merancang, membangun, dan mendeploy otomasi AI, agen, dan platform custom untuk bisnis yang berkembang."
        : "We design, build, and deploy AI automation, agents, and custom platforms for growing businesses.",
    path: "/",
  });
}
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "@/lib/i18n/navigation";
import { CTABand } from "@/components/sections/CTABand";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { PricingCard } from "@/components/sections/PricingCard";
import { EmptyState } from "@/components/sections/EmptyState";
import { getFeaturedCaseStudies, getPricingTiers, getFaqEntries, getSiteSettings } from "@/lib/sanity/queries";
import { HeroSection } from "./_components/HeroSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });

  const [featuredCases, pricingTiers, faqEntries, siteSettings] = await Promise.all([
    getFeaturedCaseStudies(),
    getPricingTiers(),
    getFaqEntries(),
    getSiteSettings(),
  ]);

  const logos = siteSettings?.clientLogos?.map((l) => ({ name: l.name })) ?? [];
  const faqPreview = faqEntries.slice(0, 4);

  return (
    <>
      <HeroSection locale={locale} />

      <TrustStrip logos={logos} />

      {/* Services Preview */}
      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="container">
          <p className="eyebrow mb-3">What we do</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest mb-12 max-w-xl">
            Two service lines. One team.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ServiceCard
              title="AI Implementation"
              description="Automate repetitive workflows, deploy intelligent agents, and build RAG knowledge systems that work in production."
              subServices={["AI Automation", "AI Agents", "RAG Systems", "AI Workflows"]}
              href="/services/ai-implementation"
              learnMoreLabel={t("services")}
            />
            <ServiceCard
              title="Tech Solutions"
              description="Custom internal software — ERP, CRM, dashboards, and workflow tools built for how your team actually operates."
              subServices={["ERP Systems", "CRM Platforms", "Internal Dashboards", "API Integrations"]}
              href="/services/tech-solutions"
              learnMoreLabel={t("services")}
            />
          </div>
        </div>
      </section>

      <ProcessTimeline locale={locale} />

      {/* Featured Case Studies */}
      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow mb-3">Selected work</p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest max-w-xl">
                Projects that moved the needle.
              </h2>
            </div>
            <Link href="/work" className="hidden md:inline-flex text-sm font-medium text-brand-accent hover:opacity-80 transition-opacity">
              See all work →
            </Link>
          </div>

          {featuredCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCases.map((cs) => (
                <CaseStudyCard key={cs._id} caseStudy={cs} locale={locale} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Case studies coming soon."
              body="We're documenting our recent projects. In the meantime, book a call to hear about them directly."
              cta={{ label: "Book a call", href: "/contact" }}
            />
          )}
        </div>
      </section>

      {/* Pricing Teaser */}
      {pricingTiers.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="eyebrow mb-3">Pricing</p>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest max-w-xl">
                  Transparent, project-based pricing.
                </h2>
              </div>
              <Link href="/pricing" className="hidden md:inline-flex text-sm font-medium text-brand-accent hover:opacity-80 transition-opacity">
                See full pricing →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingTiers.map((tier, i) => (
                <PricingCard key={tier._id} tier={tier} locale={locale} featured={i === 1} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Teaser */}
      {faqPreview.length > 0 && (
        <section className="py-16 md:py-24 bg-brand-cream">
          <div className="container max-w-3xl">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest mb-10">
              Common questions.
            </h2>
            <Accordion type="single" collapsible className="space-y-1">
              {faqPreview.map((faq) => {
                const question = locale === "id" ? faq.question.id : faq.question.en;
                const answer: unknown[] = (locale === "id" ? faq.answer.id : faq.answer.en) ?? [];
                return (
                  <AccordionItem key={faq._id} value={faq._id} className="border-brand-line">
                    <AccordionTrigger className="text-left font-medium text-brand-ink hover:no-underline">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="text-brand-mute text-sm leading-relaxed">
                      {Array.isArray(answer) ? answer.map((block: unknown, i: number) => {
                        const b = block as { _type?: string; children?: { text?: string }[] };
                        if (b._type === "block") {
                          return <p key={i}>{b.children?.map((c) => c.text).join("")}</p>;
                        }
                        return null;
                      }) : String(answer)}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
            <div className="mt-8">
              <Link href="/faq" className="text-sm font-medium text-brand-accent hover:opacity-80">
                See all questions →
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTABand
        headline="Ready to start? Book a 30-min consultation."
        primaryLabel="Book free consultation"
        primaryHref="/contact"
        secondaryLabel="See our work"
        secondaryHref="/work"
      />
    </>
  );
}
