interface TrustStripProps {
  label?: string;
  logos?: { name: string; imageUrl?: string }[];
}

export function TrustStrip({ label = "Trusted by teams at", logos = [] }: TrustStripProps) {
  if (logos.length === 0) return null;

  return (
    <section className="border-y border-brand-line py-8">
      <div className="container">
        <p className="eyebrow text-center mb-6">{label}</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50">
          {logos.map((logo) => (
            <div key={logo.name} className="text-sm font-semibold text-brand-mute">
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
