"use client";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const other = locale === "id" ? "en" : "id";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => router.replace(pathname, { locale: other })}
      className="text-brand-mute hover:text-brand-ink font-medium text-sm"
    >
      {other.toUpperCase()}
    </Button>
  );
}
