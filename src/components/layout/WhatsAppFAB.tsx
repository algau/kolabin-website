import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/i18n/whatsapp";
import type { Locale } from "@/lib/i18n/config";
import type { ServiceContext } from "@/lib/i18n/whatsapp";

interface WhatsAppFABProps {
  locale: Locale;
  serviceContext?: ServiceContext;
  number?: string;
}

export function WhatsAppFAB({ locale, serviceContext = "generic", number = "628170008101" }: WhatsAppFABProps) {
  const href = buildWhatsAppLink({ number, locale, serviceContext });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="h-6 w-6 fill-white stroke-none" />
    </a>
  );
}
