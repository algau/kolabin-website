import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { CTABand } from "@/components/sections/CTABand";
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/sanity/queries";
import { Link } from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export const dynamicParams = true;

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  try {
    const posts = await getAllBlogPosts();
    return posts.map((p) => ({ slug: p.slug.current }));
  } catch {
    return [];
  }
}

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderBlocks(blocks: unknown[] | undefined) {
  if (!blocks) return null;
  return blocks.map((block: unknown, i: number) => {
    const b = block as { _type?: string; style?: string; children?: { text?: string; marks?: string[] }[] };
    if (b._type === "block") {
      const text = b.children?.map((c) => c.text ?? "").join("") ?? "";
      if (b.style === "h2") return <h2 key={i} className="text-2xl font-semibold text-brand-ink mt-10 mb-4">{text}</h2>;
      if (b.style === "h3") return <h3 key={i} className="text-xl font-semibold text-brand-ink mt-8 mb-3">{text}</h3>;
      if (b.style === "blockquote") return <blockquote key={i} className="border-l-4 border-brand-accent pl-4 text-brand-mute italic my-4">{text}</blockquote>;
      return <p key={i} className="text-brand-mute leading-relaxed my-3">{text}</p>;
    }
    return null;
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const isId = locale === "id";

  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const title = isId ? post.title.id : post.title.en;
  const body = post.body as Record<string, unknown[]> | null;
  const blocks = isId ? body?.id : body?.en;

  return (
    <>
      <div className="container py-8">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-brand-mute hover:text-brand-ink transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {isId ? "Kembali ke Blog" : "Back to Blog"}
        </Link>
      </div>

      <article className="container max-w-3xl pb-16 md:pb-24">
        <header className="mb-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags?.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs border-brand-line text-brand-mute">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tightest text-brand-ink">{title}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-brand-mute">
            {post.author && (
              <span className="font-medium text-brand-ink">{post.author.name}</span>
            )}
            {post.author && <span>·</span>}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
          </div>
        </header>

        {post.coverImage?.asset?.url && (
          <div className="relative aspect-video rounded-xl overflow-hidden bg-brand-cream mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage.asset.url}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-1">
          {renderBlocks(blocks)}
        </div>

        {post.author && (
          <div className="mt-12 pt-8 border-t border-brand-line">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-brand-accent-soft flex items-center justify-center text-brand-accent font-semibold">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-brand-ink">{post.author.name}</p>
                <p className="text-sm text-brand-mute">{isId ? post.author.role?.id : post.author.role?.en}</p>
              </div>
            </div>
          </div>
        )}
      </article>

      <CTABand
        headline={isId ? "Ingin mendiskusikan lebih lanjut?" : "Want to discuss further?"}
        primaryLabel={isId ? "Book konsultasi gratis" : "Book free consultation"}
        primaryHref="/contact"
      />
    </>
  );
}
