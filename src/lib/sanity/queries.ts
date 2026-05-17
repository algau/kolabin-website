import { client } from "./client";
import type { CaseStudy, BlogPost, PricingTier, FaqEntry, Service, SiteSettings, TeamMember } from "./types";

const isSanityConfigured = () => !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

const IMAGE_FIELDS = `
  asset->{_id, url, metadata{lqip, dimensions}},
  hotspot,
  crop
`;

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await client.fetch(
      `*[_type == "siteSettings"][0]`,
      {},
      { next: { tags: ["siteSettings"] } }
    );
  } catch { return null; }
}

export async function getServices(): Promise<Service[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "service"] | order(_createdAt asc) {
        _id,
        slug,
        title,
        tagline,
        heroImage{${IMAGE_FIELDS}},
        subServices[]{title, description, icon},
        useCases[]{title, description, outcomeMetric}
      }`,
      {},
      { next: { tags: ["service"] } }
    );
  } catch { return []; }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await client.fetch(
      `*[_type == "service" && slug.current == $slug][0] {
        _id,
        slug,
        title,
        tagline,
        heroImage{${IMAGE_FIELDS}},
        subServices[]{title, description, icon},
        useCases[]{title, description, outcomeMetric}
      }`,
      { slug },
      { next: { tags: ["service"] } }
    );
  } catch { return null; }
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "caseStudy" && featured == true] | order(publishedAt desc)[0...3] {
        _id,
        slug,
        client,
        title,
        oneLineOutcome,
        serviceLine->{slug, title},
        industry,
        tags,
        coverImage{${IMAGE_FIELDS}},
        publishedAt,
        featured,
        metrics
      }`,
      {},
      { next: { tags: ["caseStudy"] } }
    );
  } catch { return []; }
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "caseStudy"] | order(publishedAt desc) {
        _id,
        slug,
        client,
        title,
        oneLineOutcome,
        serviceLine->{slug, title},
        industry,
        tags,
        coverImage{${IMAGE_FIELDS}},
        publishedAt,
        featured,
        metrics
      }`,
      {},
      { next: { tags: ["caseStudy"] } }
    );
  } catch { return []; }
}

export async function getCaseStudyBySlug(slug: string): Promise<(CaseStudy & { body: unknown }) | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await client.fetch(
      `*[_type == "caseStudy" && slug.current == $slug][0] {
        _id,
        slug,
        client,
        title,
        oneLineOutcome,
        serviceLine->{slug, title},
        industry,
        tags,
        coverImage{${IMAGE_FIELDS}},
        publishedAt,
        featured,
        metrics,
        body
      }`,
      { slug },
      { next: { tags: ["caseStudy"] } }
    );
  } catch { return null; }
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "blogPost"] | order(publishedAt desc) {
        _id,
        slug,
        title,
        excerpt,
        publishedAt,
        author->{_id, name, role, photo{${IMAGE_FIELDS}}},
        tags,
        coverImage{${IMAGE_FIELDS}}
      }`,
      {},
      { next: { tags: ["blogPost"] } }
    );
  } catch { return []; }
}

export async function getBlogPostBySlug(slug: string): Promise<(BlogPost & { body: unknown }) | null> {
  if (!isSanityConfigured()) return null;
  try {
    return await client.fetch(
      `*[_type == "blogPost" && slug.current == $slug][0] {
        _id,
        slug,
        title,
        excerpt,
        publishedAt,
        author->{_id, name, role, bio, photo{${IMAGE_FIELDS}}, socials},
        tags,
        coverImage{${IMAGE_FIELDS}},
        body
      }`,
      { slug },
      { next: { tags: ["blogPost"] } }
    );
  } catch { return null; }
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "pricingTier"] | order(order asc) {
        _id,
        name,
        priceFrom,
        description,
        includedItems,
        cta,
        order,
        featureMatrix
      }`,
      {},
      { next: { tags: ["pricingTier"] } }
    );
  } catch { return []; }
}

export async function getFaqEntries(tag?: string): Promise<FaqEntry[]> {
  if (!isSanityConfigured()) return [];
  try {
    if (tag) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return await (client as any).fetch(
        `*[_type == "faqEntry" && $tag in tags] | order(_createdAt asc) { _id, question, answer, tags }`,
        { tag },
        { next: { tags: ["faqEntry"] } }
      );
    }
    return await client.fetch(
      `*[_type == "faqEntry"] | order(_createdAt asc) { _id, question, answer, tags }`,
      {},
      { next: { tags: ["faqEntry"] } }
    );
  } catch { return []; }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isSanityConfigured()) return [];
  try {
    return await client.fetch(
      `*[_type == "teamMember"] | order(_createdAt asc) {
        _id,
        name,
        role,
        bio,
        photo{${IMAGE_FIELDS}},
        socials
      }`,
      {},
      { next: { tags: ["teamMember"] } }
    );
  } catch { return []; }
}
