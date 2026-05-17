import { Button } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

interface CTABandProps {
  headline?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export function CTABand({
  headline = "Ready to start?",
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className,
}: CTABandProps) {
  return (
    <section className={cn("py-16 md:py-24 bg-brand-ink text-brand-paper", className)}>
      <div className="container text-center">
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-tightest leading-tight max-w-2xl mx-auto">
          {headline}
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="rounded-full bg-brand-accent hover:bg-brand-accent/90 text-white">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button asChild variant="outline" size="lg" className="rounded-full border-white/30 text-brand-paper hover:bg-white/10">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
