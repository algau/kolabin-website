import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CTABand } from "@/components/sections/CTABand";
import { getCaseStudyBySlug, getAllCaseStudies } from "@/lib/sanity/queries";
import { Link } from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export const dynamicParams = true;

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  try {
    const cases = await getAllCaseStudies();
    return cases.map((cs) => ({ slug: cs.slug.current }));
  } catch {
    return [];
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const caseStudy = await getCaseStudyBySlug(slug);
  if (!caseStudy) notFound();

  const title = isId ? caseStudy.title.id : caseStudy.title.en;
  const outcome = isId ? caseStudy.oneLineOutcome.id : caseStudy.oneLineOutcome.en;

  const body = caseStudy.body as Record<string, unknown[]> | null;

  function renderBlocks(blocks: unknown[] | undefined) {
    if (!blocks) return null;
    return blocks.map((block: unknown, i: number) => {
      const b = block as { _type?: string; style?: string; children?: { text?: string; marks?: string[] }[] };
      if (b._type === "block") {
        const text = b.children?.map((c) => c.text ?? "").join("") ?? "";
        if (b.style === "h2") return <h2 key={i} className="text-xl font-semibold text-brand-ink mt-8 mb-3">{text}</h2>;
        if (b.style === "h3") return <h3 key={i} className="text-lg font-semibold text-brand-ink mt-6 mb-2">{text}</h3>;
        return <p key={i} className="text-brand-mute leading-relaxed">{text}</p>;
      }
      return null;
    });
  }

  const sections = isId
    ? [
        { label: "Tantangan", key: "challengeId" },
        { label: "Pendekatan", key: "approachId" },
        { label: "Solusi", key: "solutionId" },
        { label: "Hasil", key: "resultsId" },
      ]
    : [
        { label: "Challenge", key: "challengeEn" },
        { label: "Approach", key: "approachEn" },
        { label: "Solution", key: "solutionEn" },
        { label: "Results", key: "resultsEn" },
      ];

  return (
    <>
      <div className="container py-8">
        <Link href="/work" className="inline-flex items-center gap-1.5 text-sm text-brand-mute hover:text-brand-ink transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {isId ? "Kembali ke Karya" : "Back to Work"}
        </Link>
      </div>

      <section className="pb-8">
        <div className="container max-w-4xl">
          <div className="flex flex-wrap gap-2 mb-4">
            {caseStudy.tags?.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs border-brand-line text-brand-mute">{tag}</Badge>
            ))}
          </div>
          <p className="eyebrow mb-2">{caseStudy.client}</p>
          <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-tightest text-brand-ink">{title}</h1>
          <p className="mt-4 text-lg text-brand-mute">{outcome}</p>
        </div>
      </section>

      {caseStudy.coverImage?.asset?.url && (
        <div className="container max-w-4xl mb-12">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-brand-cream">
            <Image
              src={caseStudy.coverImage.asset.url}
              alt={title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {caseStudy.metrics && caseStudy.metrics.length > 0 && (
        <div className="container max-w-4xl mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {caseStudy.metrics.map((m, i) => {
              const label = isId ? m.label.id : m.label.en;
              const before = isId ? m.before.id : m.before.en;
              const after = isId ? m.after.id : m.after.en;
              return (
                <div key={i} className="p-4 rounded-xl bg-brand-cream border border-brand-line text-center">
                  <p className="text-xs text-brand-mute mb-1">{label}</p>
                  <p className="text-lg font-bold text-brand-ink">{after}</p>
                  <p className="text-xs text-brand-mute">{isId ? "dari" : "from"} {before}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="container max-w-3xl pb-16 md:pb-24 space-y-10">
        {sections.map((section) => {
          const blocks = body?.[section.key];
          if (!blocks || blocks.length === 0) return null;
          return (
            <div key={section.key}>
              <h2 className="text-xl font-semibold text-brand-ink mb-4 pb-2 border-b border-brand-line">
                {section.label}
              </h2>
              <div className="space-y-3">{renderBlocks(blocks)}</div>
            </div>
          );
        })}
      </div>

      <CTABand
        headline={isId ? "Proyek serupa untuk bisnis Anda?" : "Similar project for your business?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
