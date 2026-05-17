import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { BookingEmbed } from "@/components/contact/BookingEmbed";
import { Toaster } from "@/components/ui/sonner";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const calcomLink = process.env.NEXT_PUBLIC_CALCOM_LINK;

  return (
    <>
      <PageHero
        eyebrow={isId ? "Kontak" : "Contact"}
        title={isId ? "Mari bicara." : "Let's talk."}
        subtitle={
          isId
            ? "Ceritakan tentang bisnis Anda. Kami akan menghubungi Anda dalam 1 hari kerja."
            : "Tell us about your business. We'll get back to you within 1 business day."
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-xl font-semibold text-brand-ink mb-6">
                {isId ? "Kirim pesan" : "Send a message"}
              </h2>
              <ContactForm locale={locale} />
            </div>

            <div id="book">
              <h2 className="text-xl font-semibold text-brand-ink mb-6">
                {isId ? "Atau langsung jadwalkan" : "Or book directly"}
              </h2>
              <BookingEmbed calcomLink={calcomLink} locale={locale} />

              <div className="mt-6 text-sm text-brand-mute space-y-1">
                <p>
                  <span className="font-medium text-brand-ink">Email:</span>{" "}
                  <a href="mailto:hello@kolabin.com" className="hover:text-brand-accent transition-colors">
                    hello@kolabin.com
                  </a>
                </p>
                <p>
                  <span className="font-medium text-brand-ink">WhatsApp:</span>{" "}
                  <a
                    href="https://wa.me/628170008101"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-accent transition-colors"
                  >
                    +62 817 0008 101
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Toaster />
    </>
  );
}
