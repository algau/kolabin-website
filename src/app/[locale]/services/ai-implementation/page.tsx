import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Bot,
  Workflow,
  Database,
  Zap,
  Brain,
  Wrench,
} from "lucide-react";

const subServices = [
  { icon: Zap, title: "AI Automation", titleId: "Otomasi AI", desc: "Automate repetitive tasks and business processes.", descId: "Otomatiskan tugas berulang dan proses bisnis." },
  { icon: Bot, title: "AI Agents", titleId: "Agen AI", desc: "Deploy autonomous agents that reason and act on your behalf.", descId: "Deploy agen otonom yang berpikir dan bertindak untuk Anda." },
  { icon: Database, title: "RAG / Knowledge Systems", titleId: "Sistem Pengetahuan RAG", desc: "Build AI that answers questions from your own documents.", descId: "Bangun AI yang menjawab pertanyaan dari dokumen Anda sendiri." },
  { icon: Workflow, title: "AI Workflows", titleId: "Alur Kerja AI", desc: "End-to-end orchestrated AI pipelines for complex tasks.", descId: "Pipeline AI terorkestra untuk tugas-tugas kompleks." },
  { icon: Brain, title: "Model Fine-tuning", titleId: "Fine-tuning Model", desc: "Adapt foundation models to your domain and terminology.", descId: "Sesuaikan model fondasi dengan domain dan terminologi Anda." },
  { icon: Wrench, title: "Tool Integration", titleId: "Integrasi Alat", desc: "Connect AI with your existing CRM, ERP, and internal tools.", descId: "Hubungkan AI dengan CRM, ERP, dan alat internal yang ada." },
];

const useCases = [
  {
    title: "Customer Support Agent",
    titleId: "Agen Dukungan Pelanggan",
    desc: "An AI agent handles 80% of tier-1 support tickets autonomously, escalating only edge cases.",
    descId: "Agen AI menangani 80% tiket dukungan tier-1 secara otonom, hanya mengeskalaasi kasus edge.",
    metric: "80% ticket deflection",
    metricId: "80% defleksi tiket",
  },
  {
    title: "Internal Knowledge Search",
    titleId: "Pencarian Pengetahuan Internal",
    desc: "Employees ask questions in plain language and get answers from internal docs, SOPs, and wikis.",
    descId: "Karyawan mengajukan pertanyaan dalam bahasa biasa dan mendapatkan jawaban dari dokumen internal.",
    metric: "3x faster onboarding",
    metricId: "Onboarding 3x lebih cepat",
  },
  {
    title: "Sales Pipeline Automation",
    titleId: "Otomasi Pipeline Penjualan",
    desc: "AI qualifies leads, drafts follow-up emails, and updates CRM records — while the team focuses on closing.",
    descId: "AI mengkualifikasi prospek, membuat email follow-up, dan memperbarui catatan CRM.",
    metric: "40% more pipeline coverage",
    metricId: "40% lebih banyak cakupan pipeline",
  },
];

export default async function AIImplementationPage({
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
        eyebrow="AI Implementation"
        title={isId ? "AI yang benar-benar bekerja di produksi." : "AI that actually works in production."}
        subtitle={
          isId
            ? "Dari otomasi sederhana hingga agen otonom — kami membangun dan mendeploy solusi AI yang memberikan hasil nyata."
            : "From simple automation to autonomous agents — we build and deploy AI solutions that deliver measurable results."
        }
      />

      {/* Sub-services grid */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <p className="eyebrow mb-3">{isId ? "Apa yang kami deliver" : "What we deliver"}</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10 max-w-xl">
            {isId ? "Layanan AI kami" : "Our AI services"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subServices.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.title} className="border-brand-line bg-white hover:shadow-sm transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent-soft mb-4">
                      <Icon className="h-5 w-5 text-brand-accent" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-semibold text-brand-ink">{isId ? s.titleId : s.title}</h3>
                    <p className="mt-2 text-sm text-brand-mute">{isId ? s.descId : s.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="container">
          <p className="eyebrow mb-3">{isId ? "Contoh kasus" : "Use cases"}</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10 max-w-xl">
            {isId ? "Apa yang bisa dicapai" : "What gets achieved"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <div key={uc.title} className="p-6 rounded-xl border border-brand-line bg-white">
                <h3 className="font-semibold text-brand-ink">{isId ? uc.titleId : uc.title}</h3>
                <p className="mt-3 text-sm text-brand-mute leading-relaxed">{isId ? uc.descId : uc.desc}</p>
                <Badge className="mt-4 bg-brand-accent-soft text-brand-accent border-0">
                  {isId ? uc.metricId : uc.metric}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline locale={locale} />

      <CTABand
        headline={isId ? "Siap menerapkan AI di bisnis Anda?" : "Ready to deploy AI in your business?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
