import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Card, CardContent } from "@/components/ui/card";
import { team } from "@/content/team";
import { Heart, Eye, Handshake } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Practical",
    titleId: "Praktis",
    desc: "We build what works, not what impresses. Every decision is grounded in real business outcomes.",
    descId: "Kami membangun apa yang berhasil, bukan apa yang mengesankan. Setiap keputusan didasarkan pada hasil bisnis nyata.",
  },
  {
    icon: Eye,
    title: "Transparent",
    titleId: "Transparan",
    desc: "Clear scope, honest timelines, and no surprises. You know where your project stands at all times.",
    descId: "Lingkup yang jelas, timeline yang jujur, dan tidak ada kejutan. Anda selalu tahu di mana proyek Anda berada.",
  },
  {
    icon: Handshake,
    title: "Long-term Partnership",
    titleId: "Kemitraan Jangka Panjang",
    desc: "We think beyond the project. Our goal is to be the team you call when the next challenge comes.",
    descId: "Kami berpikir melampaui proyek. Tujuan kami adalah menjadi tim yang Anda hubungi ketika tantangan berikutnya datang.",
  },
];

export default async function AboutPage({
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
        eyebrow={isId ? "Tentang Kami" : "About"}
        title={isId ? "Kolaborasi adalah cara kerja kami." : "Collaboration is how we work."}
        subtitle={
          isId
            ? "Kolabin lahir dari keyakinan bahwa bisnis yang berkembang membutuhkan mitra teknologi yang berpikir jangka panjang — bukan sekadar vendor."
            : "Kolabin was born from the belief that growing businesses need a technology partner that thinks long-term — not just a vendor."
        }
      />

      {/* Brand story */}
      <section className="pb-16 md:pb-24">
        <div className="container max-w-3xl">
          <div className="prose prose-lg text-brand-mute">
            {isId ? (
              <>
                <p>Nama "Kolabin" berasal dari kata <strong className="text-brand-ink">kolaborasi</strong> — karena itulah yang kami yakini sebagai pondasi dari setiap proyek yang berhasil. Bukan hanya teknologi yang diserahkan, tapi pemahaman mendalam tentang tantangan yang dihadapi bisnis Anda.</p>
                <p className="mt-4">Kami adalah tim kecil yang bergerak cepat, fokus pada dua hal: mengimplementasikan AI yang benar-benar berguna, dan membangun software internal yang benar-benar digunakan. Tidak ada solusi generik. Tidak ada scope creep. Hanya hasil yang terukur.</p>
              </>
            ) : (
              <>
                <p>The name "Kolabin" comes from the word <strong className="text-brand-ink">kolaborasi</strong> (collaboration) — because that's what we believe is the foundation of every successful project. Not just technology delivered, but a deep understanding of the challenges your business faces.</p>
                <p className="mt-4">We're a small, fast-moving team focused on two things: implementing AI that's actually useful, and building internal software that actually gets used. No generic solutions. No scope creep. Just measurable results.</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Team grid */}
      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="container">
          <p className="eyebrow mb-3">{isId ? "Tim Kami" : "Our Team"}</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10">
            {isId ? "Orang-orang di balik Kolabin." : "The people behind Kolabin."}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="border-brand-line bg-white">
                <CardContent className="p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-accent-soft text-brand-accent font-semibold text-lg mb-4">
                    {member.initials}
                  </div>
                  <h3 className="font-semibold text-brand-ink">{member.name}</h3>
                  <p className="text-sm text-brand-mute mt-0.5">{isId ? member.role.id : member.role.en}</p>
                  <p className="mt-3 text-sm text-brand-mute leading-relaxed">{isId ? member.bio.id : member.bio.en}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container">
          <p className="eyebrow mb-3">{isId ? "Nilai Kami" : "Our Values"}</p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tightest mb-10">
            {isId ? "Apa yang memandu kami." : "What guides us."}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="p-6 rounded-xl border border-brand-line">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent-soft mb-4">
                    <Icon className="h-5 w-5 text-brand-accent" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-semibold text-brand-ink">{isId ? v.titleId : v.title}</h3>
                  <p className="mt-2 text-sm text-brand-mute leading-relaxed">{isId ? v.descId : v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        headline={isId ? "Mari bekerja sama." : "Let's work together."}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
