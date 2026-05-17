import type { Locale } from "./config";

export type ServiceContext = "ai" | "tech" | "generic";

const TEMPLATES: Record<Locale, Record<ServiceContext, string>> = {
  id: {
    ai: "Halo Kolabin! 👋 Saya tertarik diskusi tentang AI Implementation untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
    tech: "Halo Kolabin! 👋 Saya tertarik diskusi tentang Tech Solutions untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
    generic: "Halo Kolabin! 👋 Saya tertarik diskusi tentang AI Implementation atau Tech Solutions untuk bisnis saya. Boleh atur sesi konsultasi singkat?",
  },
  en: {
    ai: "Hi Kolabin! 👋 I'd like to explore how AI Implementation could fit my business. Could we schedule a quick chat?",
    tech: "Hi Kolabin! 👋 I'd like to explore how Tech Solutions could fit my business. Could we schedule a quick chat?",
    generic: "Hi Kolabin! 👋 I'd like to explore how your AI or tech project services could fit my business. Could we schedule a quick chat?",
  },
};

export function buildPrefillMessage(opts: {
  locale: Locale;
  serviceContext: ServiceContext;
  override?: string;
}): string {
  return opts.override ?? TEMPLATES[opts.locale][opts.serviceContext];
}

export function buildWhatsAppLink(opts: {
  number: string;
  locale: Locale;
  serviceContext: ServiceContext;
  override?: string;
}): string {
  const digits = opts.number.replace(/\D/g, "");
  const text = buildPrefillMessage(opts);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
