import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta?: React.ReactNode;
  className?: string;
  centered?: boolean;
}

export function PageHero({ eyebrow, title, subtitle, cta, className, centered = false }: PageHeroProps) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className={cn("container", centered && "text-center")}>
        {eyebrow && (
          <p className="eyebrow mb-4">{eyebrow}</p>
        )}
        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tightest text-brand-ink max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className={cn("mt-6 text-lg text-brand-mute leading-relaxed max-w-2xl", centered && "mx-auto")}>
            {subtitle}
          </p>
        )}
        {cta && <div className="mt-8">{cta}</div>}
      </div>
    </section>
  );
}
