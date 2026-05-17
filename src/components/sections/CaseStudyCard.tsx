import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/lib/i18n/navigation";
import type { CaseStudy } from "@/lib/sanity/types";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  locale: string;
}

export function CaseStudyCard({ caseStudy, locale }: CaseStudyCardProps) {
  const title = locale === "id" ? caseStudy.title.id : caseStudy.title.en;
  const outcome = locale === "id" ? caseStudy.oneLineOutcome.id : caseStudy.oneLineOutcome.en;

  return (
    <Link href={`/work/${caseStudy.slug.current}`} className="group block">
      <div className="overflow-hidden rounded-xl bg-brand-cream aspect-video mb-4 relative">
        {caseStudy.coverImage?.asset?.url ? (
          <Image
            src={caseStudy.coverImage.asset.url}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-brand-mute text-sm">
            {caseStudy.client}
          </div>
        )}
      </div>
      <p className="eyebrow mb-1">{caseStudy.client}</p>
      <h3 className="font-semibold text-brand-ink group-hover:text-brand-accent transition-colors">{title}</h3>
      <p className="mt-1 text-sm text-brand-mute">{outcome}</p>
      {caseStudy.tags?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {caseStudy.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs border-brand-line text-brand-mute">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </Link>
  );
}
