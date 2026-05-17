import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTABand } from "@/components/sections/CTABand";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart3,
  Users,
  Package,
  Settings2,
  Plug,
  Globe,
} from "lucide-react";

const solutions = [
  { icon: Package, title: "ERP Systems", titleId: "Sistem ERP", desc: "End-to-end resource planning: inventory, procurement, finance, and operations.", descId: "Perencanaan sumber daya end-to-end: inventaris, pengadaan, keuangan, dan operasional." },
  { icon: Users, title: "CRM Platforms", titleId: "Platform CRM", desc: "Track leads, manage accounts, and automate your sales pipeline.", descId: "Lacak prospek, kelola akun, dan otomatiskan pipeline penjualan Anda." },
  { icon: BarChart3, title: "Internal Dashboards", titleId: "Dashboard Internal", desc: "Real-time operational visibility across every part of your business.", descId: "Visibilitas operasional real-time di setiap bagian bisnis Anda." },
  { icon: Settings2, title: "Workflow Tools", titleId: "Alat Workflow", desc: "Custom tools that mirror how your team actually works — not a generic SaaS.", descId: "Alat custom yang mencerminkan cara kerja tim Anda — bukan SaaS generik." },
  { icon: Plug, title: "API Integrations", titleId: "Integrasi API", desc: "Connect your systems so data flows where it needs to go, automatically.", descId: "Hubungkan sistem Anda agar data mengalir ke tempat yang tepat secara otomatis." },
  { icon: Globe, title: "Custom Platforms", titleId: "Platform Custom", desc: "Bespoke platforms built around your business logic and growth roadmap.", descId: "Platform khusus yang dibangun berdasarkan logika bisnis dan roadmap pertumbuhan Anda." },
];

const useCases = [
  {
    title: "Inventory & Warehouse ERP",
    titleId: "ERP Inventaris & Gudang",
    desc: "A manufacturer replaces spreadsheets with a custom ERP — real-time stock visibility across 3 warehouses.",
    descId: "Produsen mengganti spreadsheet dengan ERP custom — visibilitas stok real-time di 3 gudang.",
    metric: "Zero stockouts in 6 months",
    metricId: "Nol kehabisan stok dalam 6 bulan",
  },
  {
    title: "Sales CRM",
    titleId: "CRM Penjualan",
    desc: "A distributor tracks 200+ accounts in a CRM built to their exact pipeline stages and reporting needs.",
    descId: "Distributor melacak 200+ akun dalam CRM yang dibangun sesuai tahap pipeline dan kebutuhan pelaporan.",
    metric: "30% faster deal close",
    metricId: "Penutupan deal 30% lebih cepat",
  },
  {
    title: "Operations Dashboard",
    titleId: "Dashboard Operasional",
    desc: "Leadership sees live KPIs from 5 systems in one place — no more waiting for weekly reports.",
    descId: "Manajemen melihat KPI langsung dari 5 sistem di satu tempat — tidak perlu menunggu laporan mingguan.",
    metric: "Decision time cut by 50%",
    metricId: "Waktu keputusan dipotong 50%",
  },
];

export default async function TechSolutionsPage({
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
        eyebrow="Tech Solutions"
        title={isId ? "Software internal yang benar-benar digunakan tim Anda." : "Internal software your team will actually use."}
        subtitle={
          isId
            ? "ERP, CRM, dashboard, dan alat workflow yang dibangun sesuai cara kerja bisnis Anda — bukan solusi generik."
            : "ERP, CRM, dashboards, and workflow tools built around how your business actually runs — not generic solutions."
        }
      />

      {/* Solutions grid */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <p className="eyebrow mb-3">{isId ? "Apa yang kami bangun" : "What we build"}</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10 max-w-xl">
            {isId ? "Solusi teknologi kami" : "Our tech solutions"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s) => {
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
        headline={isId ? "Siap membangun solusi teknologi Anda?" : "Ready to build your tech solution?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
