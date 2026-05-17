"use client";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discover",
    titleId: "Temukan",
    description: "We start with a discovery call to understand your goals, constraints, and current systems.",
    descriptionId: "Kami mulai dengan sesi discovery untuk memahami tujuan, batasan, dan sistem yang ada.",
  },
  {
    number: "02",
    title: "Design",
    titleId: "Rancang",
    description: "We map the solution architecture, define scope, and align on deliverables before writing a line of code.",
    descriptionId: "Kami merancang arsitektur solusi, mendefinisikan lingkup, dan menyepakati deliverable.",
  },
  {
    number: "03",
    title: "Build",
    titleId: "Bangun",
    description: "Iterative development with regular check-ins. You see working software early and often.",
    descriptionId: "Pengembangan iteratif dengan check-in reguler. Anda melihat software yang berfungsi lebih awal.",
  },
  {
    number: "04",
    title: "Deploy",
    titleId: "Rilis",
    description: "We handle production deployment, handover documentation, and post-launch support.",
    descriptionId: "Kami menangani deployment produksi, dokumentasi handover, dan dukungan pasca-launch.",
  },
];

interface ProcessTimelineProps {
  locale?: string;
}

export function ProcessTimeline({ locale = "en" }: ProcessTimelineProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <p className="eyebrow mb-3">How we work</p>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest mb-12 max-w-xl">
          A simple, repeatable process.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
            >
              <div className="text-3xl font-bold text-brand-line">{step.number}</div>
              <h3 className="mt-3 text-lg font-semibold text-brand-ink">
                {locale === "id" ? step.titleId : step.title}
              </h3>
              <p className="mt-2 text-sm text-brand-mute leading-relaxed">
                {locale === "id" ? step.descriptionId : step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
