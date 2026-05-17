import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("nav");
  return (
    <main className="container py-20">
      <h1 className="text-4xl font-semibold">Kolabin</h1>
      <p className="mt-4 text-brand-mute">{t("services")}</p>
    </main>
  );
}
