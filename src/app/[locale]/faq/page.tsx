import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { getFaqEntries } from "@/lib/sanity/queries";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TAGS = ["ai", "tech", "pricing", "process"] as const;

const TAG_LABELS: Record<string, { id: string; en: string }> = {
  ai: { id: "AI", en: "AI" },
  tech: { id: "Teknologi", en: "Tech" },
  pricing: { id: "Harga", en: "Pricing" },
  process: { id: "Proses", en: "Process" },
};

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const allFaqs = await getFaqEntries();

  const grouped = TAGS.reduce((acc, tag) => {
    const entries = allFaqs.filter((f) => f.tags?.includes(tag));
    if (entries.length > 0) acc[tag] = entries;
    return acc;
  }, {} as Record<string, typeof allFaqs>);

  const ungrouped = allFaqs.filter((f) => !f.tags || f.tags.length === 0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={isId ? "Pertanyaan yang sering ditanyakan." : "Frequently asked questions."}
        subtitle={isId ? "Jawaban untuk pertanyaan umum tentang layanan kami." : "Answers to common questions about our services."}
      />

      <section className="pb-16 md:pb-24">
        <div className="container max-w-3xl">
          {allFaqs.length === 0 ? (
            <p className="text-brand-mute text-center py-12">
              {isId ? "FAQ segera hadir." : "FAQ coming soon."}
            </p>
          ) : (
            <>
              {Object.entries(grouped).map(([tag, entries]) => (
                <div key={tag} className="mb-10">
                  <h2 className="text-lg font-semibold text-brand-ink mb-4 pb-2 border-b border-brand-line">
                    {isId ? TAG_LABELS[tag]?.id : TAG_LABELS[tag]?.en}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-1">
                    {entries.map((faq) => {
                      const question = isId ? faq.question.id : faq.question.en;
                      const answers = isId ? faq.answer.id : faq.answer.en;
                      return (
                        <AccordionItem key={faq._id} value={faq._id} className="border-brand-line">
                          <AccordionTrigger className="text-left font-medium text-brand-ink hover:no-underline">
                            {question}
                          </AccordionTrigger>
                          <AccordionContent className="text-brand-mute text-sm leading-relaxed">
                            {Array.isArray(answers)
                              ? answers.map((block: unknown, i: number) => {
                                  const b = block as { _type?: string; children?: { text?: string }[] };
                                  if (b._type === "block") {
                                    return <p key={i} className="mb-2">{b.children?.map((c) => c.text ?? "").join("")}</p>;
                                  }
                                  return null;
                                })
                              : null}
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              ))}

              {ungrouped.length > 0 && (
                <div className="mb-10">
                  <h2 className="text-lg font-semibold text-brand-ink mb-4 pb-2 border-b border-brand-line">
                    {isId ? "Umum" : "General"}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-1">
                    {ungrouped.map((faq) => {
                      const question = isId ? faq.question.id : faq.question.en;
                      const answers = isId ? faq.answer.id : faq.answer.en;
                      return (
                        <AccordionItem key={faq._id} value={faq._id} className="border-brand-line">
                          <AccordionTrigger className="text-left font-medium text-brand-ink hover:no-underline">
                            {question}
                          </AccordionTrigger>
                          <AccordionContent className="text-brand-mute text-sm leading-relaxed">
                            {Array.isArray(answers)
                              ? answers.map((block: unknown, i: number) => {
                                  const b = block as { _type?: string; children?: { text?: string }[] };
                                  if (b._type === "block") {
                                    return <p key={i} className="mb-2">{b.children?.map((c) => c.text ?? "").join("")}</p>;
                                  }
                                  return null;
                                })
                              : null}
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CTABand
        headline={isId ? "Masih punya pertanyaan?" : "Still have questions?"}
        primaryLabel={isId ? "Hubungi Kami" : "Contact Us"}
        primaryHref="/contact"
      />
    </>
  );
}
