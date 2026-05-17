import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/lib/sanity/types";

interface PricingCardProps {
  tier: PricingTier;
  locale: string;
  featured?: boolean;
}

export function PricingCard({ tier, locale, featured = false }: PricingCardProps) {
  const name = locale === "id" ? tier.name.id : tier.name.en;
  const description = locale === "id" ? tier.description.id : tier.description.en;
  const ctaLabel = locale === "id" ? tier.cta.id : tier.cta.en;

  const formattedPrice = tier.priceFrom
    ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(tier.priceFrom)
    : null;

  return (
    <Card className={cn("border-brand-line", featured && "border-brand-accent ring-1 ring-brand-accent")}>
      <CardContent className="p-8">
        <h3 className="text-lg font-semibold text-brand-ink">{name}</h3>
        <p className="mt-2 text-sm text-brand-mute">{description}</p>
        {formattedPrice && (
          <p className="mt-4 text-2xl font-bold text-brand-ink">
            <span className="text-sm font-normal text-brand-mute">Starting from </span>
            {formattedPrice}
          </p>
        )}
        <ul className="mt-6 space-y-3">
          {tier.includedItems.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-brand-mute">
              <Check className="h-4 w-4 text-brand-success mt-0.5 shrink-0" />
              {locale === "id" ? item.id : item.en}
            </li>
          ))}
        </ul>
        <Button
          asChild
          className={cn(
            "mt-8 w-full rounded-full",
            featured
              ? "bg-brand-accent hover:bg-brand-accent/90 text-white"
              : "bg-brand-ink hover:bg-brand-ink/90 text-white"
          )}
        >
          <Link href="/contact">{ctaLabel}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
