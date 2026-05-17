import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { EmptyState } from "@/components/sections/EmptyState";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";
import { getAllCaseStudies } from "@/lib/sanity/queries";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const caseStudies = await getAllCaseStudies();

  return (
    <>
      <PageHero
        eyebrow={isId ? "Karya Kami" : "Selected Work"}
        title={isId ? "Proyek yang membuat perbedaan." : "Projects that made a difference."}
        subtitle={
          isId
            ? "Studi kasus dari klien nyata, hasil nyata."
            : "Case studies from real clients, real results."
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container">
          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs._id} caseStudy={cs} locale={locale} />
              ))}
            </div>
          ) : (
            <>
              <EmptyState
                title={isId ? "Studi kasus segera hadir." : "Case studies coming soon."}
                body={
                  isId
                    ? "Kami sedang mendokumentasikan proyek terbaru kami. Sementara itu, hubungi kami untuk mendengar langsung tentang pengalaman kami."
                    : "We're documenting our recent projects. In the meantime, book a call to hear about our experience directly."
                }
                cta={{ label: isId ? "Book konsultasi" : "Book a call", href: "/contact" }}
              />
              <div className="mt-16">
                <ProcessTimeline locale={locale} />
              </div>
            </>
          )}
        </div>
      </section>

      <CTABand
        headline={isId ? "Tertarik bekerja sama?" : "Interested in working together?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
