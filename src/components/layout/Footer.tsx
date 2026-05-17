import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Separator } from "@/components/ui/separator";
import { LanguageToggle } from "./LanguageToggle";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-brand-cream border-t border-brand-line">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tightest text-brand-ink">
              kolabin
            </Link>
            <p className="mt-3 text-sm text-brand-mute leading-relaxed max-w-[200px]">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-mute mb-3">
              {t("nav.services")}
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/services/ai-implementation" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  AI Implementation
                </Link>
              </li>
              <li>
                <Link href="/services/tech-solutions" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  Tech Solutions
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  {t("nav.pricing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-mute mb-3">
              Company
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  {t("nav.work")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  {t("nav.blog")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-mute mb-3">
              {t("nav.contact")}
            </p>
            <ul className="space-y-2">
              <li>
                <a href="mailto:hello@kolabin.com" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  hello@kolabin.com
                </a>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-brand-mute hover:text-brand-ink transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-brand-line" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-brand-mute">
            © {new Date().getFullYear()} Kolabin. {t("footer.rights")}
          </p>
          <LanguageToggle />
        </div>
      </div>
    </footer>
  );
}
