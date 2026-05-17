"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";

interface HeroSectionProps {
  locale: string;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const isId = locale === "id";

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="eyebrow mb-6">
            {isId ? "AI Implementation · Solusi Teknologi" : "AI Implementation · Tech Solutions"}
          </p>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tightest text-brand-ink max-w-3xl">
            {isId
              ? "AI agents dan sistem internal yang benar-benar berjalan."
              : "AI agents and internal systems that actually ship."}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-brand-mute leading-relaxed max-w-xl">
            {isId
              ? "Kami merancang, membangun, dan mendeploy otomasi, agen AI, dan platform custom untuk bisnis yang berkembang."
              : "We design, build, and deploy automation, agents, and custom platforms for growing businesses."}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="rounded-full bg-brand-ink text-white hover:bg-brand-ink/90">
              <Link href="/contact">
                {isId ? "Konsultasi gratis" : "Book free consultation"}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-brand-line text-brand-ink hover:bg-brand-cream">
              <Link href="/work">
                {isId ? "Lihat karya kami" : "See our work"}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
