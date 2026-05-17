interface BookingEmbedProps {
  calcomLink?: string;
  locale: string;
}

export function BookingEmbed({ calcomLink, locale }: BookingEmbedProps) {
  const isId = locale === "id";

  if (!calcomLink) {
    return (
      <div className="rounded-xl border border-brand-line bg-brand-cream p-8 text-center">
        <p className="font-medium text-brand-ink">{isId ? "Jadwalkan Konsultasi" : "Schedule a Consultation"}</p>
        <p className="mt-2 text-sm text-brand-mute">
          {isId ? "Atau hubungi kami langsung via WhatsApp:" : "Or reach us directly via WhatsApp:"}
        </p>
        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "628170008101"}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#22c55e] transition-colors"
        >
          {isId ? "Chat di WhatsApp" : "Chat on WhatsApp"}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-brand-line overflow-hidden" style={{ minHeight: 600 }}>
      <iframe
        src={calcomLink}
        style={{ width: "100%", height: 600, border: "none" }}
        title={isId ? "Jadwalkan konsultasi" : "Schedule a consultation"}
      />
    </div>
  );
}
