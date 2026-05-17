import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./MobileNav";
import { LanguageToggle } from "./LanguageToggle";

export function Nav() {
  const t = useTranslations("nav");

  const links = [
    { href: "/services", label: t("services") },
    { href: "/work", label: t("work") },
    { href: "/pricing", label: t("pricing") },
    { href: "/blog", label: t("blog") },
    { href: "/about", label: t("about") },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-line/60 bg-brand-paper/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-lg font-bold tracking-tightest text-brand-ink hover:opacity-80 transition-opacity"
        >
          kolabin
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-mute hover:text-brand-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle />
          <Button asChild size="sm" className="rounded-full bg-brand-ink text-white hover:bg-brand-ink/90">
            <Link href="/contact">{t("bookCall")}</Link>
          </Button>
        </div>

        <MobileNav links={links} bookLabel={t("bookCall")} />
      </div>
    </header>
  );
}
