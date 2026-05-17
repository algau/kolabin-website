import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  return (
    <>
      <PageHero
        eyebrow={isId ? "Layanan" : "Services"}
        title={isId ? "Dua jalur layanan. Satu tim." : "Two service lines. One team."}
        subtitle={
          isId
            ? "Kami mengimplementasi AI dan membangun solusi teknologi custom untuk bisnis yang ingin bergerak lebih cepat."
            : "We implement AI and build custom tech solutions for businesses that want to move faster."
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ServiceCard
              title="AI Implementation"
              description="Automate repetitive workflows, deploy intelligent agents, and build RAG knowledge systems that work in production."
              subServices={["AI Automation", "AI Agents", "RAG Systems", "AI Workflows", "Model Fine-tuning", "Tool Integration"]}
              href="/services/ai-implementation"
              learnMoreLabel={isId ? "Pelajari lebih lanjut" : "Learn more"}
            />
            <ServiceCard
              title="Tech Solutions"
              description="Custom internal software — ERP, CRM, dashboards, and workflow tools built for how your team actually operates."
              subServices={["ERP Systems", "CRM Platforms", "Internal Dashboards", "Workflow Tools", "API Integrations", "Custom Platforms"]}
              href="/services/tech-solutions"
              learnMoreLabel={isId ? "Pelajari lebih lanjut" : "Learn more"}
            />
          </div>
        </div>
      </section>

      <ProcessTimeline locale={locale} />

      <CTABand
        headline={isId ? "Siap memulai?" : "Ready to start?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
