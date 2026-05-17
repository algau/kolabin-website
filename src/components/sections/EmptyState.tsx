import { Button } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";

interface EmptyStateProps {
  title: string;
  body: string;
  cta?: { label: string; href: string };
}

export function EmptyState({ title, body, cta }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h2 className="text-2xl font-semibold text-brand-ink">{title}</h2>
      <p className="mt-4 text-brand-mute max-w-md">{body}</p>
      {cta && (
        <Button asChild className="mt-8 rounded-full bg-brand-ink text-white hover:bg-brand-ink/90">
          <Link href={cta.href}>{cta.label}</Link>
        </Button>
      )}
    </div>
  );
}
