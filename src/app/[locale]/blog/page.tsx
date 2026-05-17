import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/sections/PageHero";
import { EmptyState } from "@/components/sections/EmptyState";
import { Badge } from "@/components/ui/badge";
import { CTABand } from "@/components/sections/CTABand";
import { getAllBlogPosts } from "@/lib/sanity/queries";
import { Link } from "@/lib/i18n/navigation";

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const posts = await getAllBlogPosts();

  return (
    <>
      <PageHero
        eyebrow={isId ? "Blog" : "Insights"}
        title={isId ? "Artikel dan wawasan." : "Articles and insights."}
        subtitle={isId ? "Pikiran kami tentang AI, teknologi, dan bisnis." : "Our thoughts on AI, technology, and business."}
      />

      <section className="pb-16 md:pb-24">
        <div className="container">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => {
                const title = isId ? post.title.id : post.title.en;
                const excerpt = isId ? post.excerpt.id : post.excerpt.en;
                return (
                  <Link key={post._id} href={`/blog/${post.slug.current}`} className="group block">
                    <div className="aspect-video rounded-xl bg-brand-cream mb-4 overflow-hidden relative">
                      {post.coverImage?.asset?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.coverImage.asset.url}
                          alt={title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-brand-mute text-sm">
                          Kolabin
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-brand-line text-brand-mute">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h2 className="font-semibold text-brand-ink group-hover:text-brand-accent transition-colors leading-snug">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm text-brand-mute line-clamp-2">{excerpt}</p>
                    <p className="mt-3 text-xs text-brand-mute">{formatDate(post.publishedAt, locale)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title={isId ? "Artikel pertama segera hadir." : "First posts coming soon."}
              body={isId ? "Kami sedang menyiapkan konten tentang AI, otomasi, dan solusi teknologi." : "We're preparing content on AI, automation, and tech solutions."}
            />
          )}
        </div>
      </section>

      <CTABand
        headline={isId ? "Tertarik mendiskusikan ide?" : "Interested in discussing ideas?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
