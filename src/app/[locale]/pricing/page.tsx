import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCard } from "@/components/sections/PricingCard";
import { CTABand } from "@/components/sections/CTABand";
import { EmptyState } from "@/components/sections/EmptyState";
import { getPricingTiers, getFaqEntries } from "@/lib/sanity/queries";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, X } from "lucide-react";

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const [pricingTiers, faqEntries] = await Promise.all([
    getPricingTiers(),
    getFaqEntries("pricing"),
  ]);

  return (
    <>
      <PageHero
        eyebrow={isId ? "Harga" : "Pricing"}
        title={isId ? "Harga yang transparan." : "Transparent pricing."}
        subtitle={
          isId
            ? "Engagement berbasis proyek. Harga adalah titik awal; scope final dikutip setelah discovery call."
            : "Project-based engagements. Prices are starting points; final scope is quoted after a discovery call."
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container">
          {pricingTiers.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {pricingTiers.map((tier, i) => (
                  <PricingCard key={tier._id} tier={tier} locale={locale} featured={i === 1} />
                ))}
              </div>

              {/* Comparison table */}
              {pricingTiers[0]?.featureMatrix?.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-brand-line">
                        <th className="text-left py-3 pr-4 font-semibold text-brand-ink">
                          {isId ? "Fitur" : "Feature"}
                        </th>
                        {pricingTiers.map((tier) => (
                          <th key={tier._id} className="text-center py-3 px-4 font-semibold text-brand-ink">
                            {isId ? tier.name.id : tier.name.en}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {pricingTiers[0].featureMatrix.map((feature, i) => (
                        <tr key={i} className="border-b border-brand-line/50">
                          <td className="py-3 pr-4 text-brand-mute">
                            {isId ? feature.label.id : feature.label.en}
                          </td>
                          {pricingTiers.map((tier) => {
                            const row = tier.featureMatrix?.[i];
                            return (
                              <td key={tier._id} className="text-center py-3 px-4">
                                {row?.included ? (
                                  <Check className="h-4 w-4 text-brand-success mx-auto" />
                                ) : (
                                  <X className="h-4 w-4 text-brand-mute mx-auto opacity-40" />
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title={isId ? "Harga sedang disiapkan." : "Pricing coming soon."}
              body={isId ? "Hubungi kami untuk mendapatkan penawaran khusus." : "Contact us for a custom quote."}
              cta={{ label: isId ? "Hubungi Kami" : "Contact Us", href: "/contact" }}
            />
          )}
        </div>
      </section>

      {faqEntries.length > 0 && (
        <section className="py-16 md:py-24 bg-brand-cream">
          <div className="container max-w-3xl">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10">
              {isId ? "Pertanyaan tentang harga." : "Pricing questions."}
            </h2>
            <Accordion type="single" collapsible className="space-y-1">
              {faqEntries.map((faq) => {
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
                              return <p key={i}>{b.children?.map((c) => c.text ?? "").join("")}</p>;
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
        </section>
      )}

      <CTABand
        headline={isId ? "Siap mendiskusikan proyek Anda?" : "Ready to discuss your project?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
