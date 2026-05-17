import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/lib/i18n/navigation";

interface ServiceCardProps {
  title: string;
  description: string;
  subServices: string[];
  href: string;
  learnMoreLabel?: string;
}

export function ServiceCard({ title, description, subServices, href, learnMoreLabel = "Learn more" }: ServiceCardProps) {
  return (
    <Card className="group border-brand-line hover:shadow-sm transition-shadow bg-white">
      <CardContent className="p-8">
        <h3 className="text-xl font-semibold text-brand-ink">{title}</h3>
        <p className="mt-3 text-brand-mute leading-relaxed">{description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {subServices.map((s) => (
            <li key={s}>
              <Badge variant="secondary" className="bg-brand-cream text-brand-mute border-0 text-xs">
                {s}
              </Badge>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent hover:gap-2.5 transition-all"
        >
          {learnMoreLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
