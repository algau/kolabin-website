import { client } from "./client";
import type { CaseStudy, BlogPost, PricingTier, FaqEntry, Service, SiteSettings, TeamMember } from "./types";

const IMAGE_FIELDS = `
  asset->{_id, url, metadata{lqip, dimensions}},
  hotspot,
  crop
`;

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return client.fetch(
    `*[_type == "siteSettings"][0]`,
    {},
    { next: { tags: ["siteSettings"] } }
  );
}

export async function getServices(): Promise<Service[]> {
  return client.fetch(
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
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return client.fetch(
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
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  return client.fetch(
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
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  return client.fetch(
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
}

export async function getCaseStudyBySlug(slug: string): Promise<(CaseStudy & { body: unknown }) | null> {
  return client.fetch(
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
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return client.fetch(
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
}

export async function getBlogPostBySlug(slug: string): Promise<(BlogPost & { body: unknown }) | null> {
  return client.fetch(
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
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  return client.fetch(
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
}

export async function getFaqEntries(tag?: string): Promise<FaqEntry[]> {
  const filter = tag ? `&& $tag in tags` : "";
  return client.fetch(
    `*[_type == "faqEntry" ${filter}] | order(_createdAt asc) {
      _id,
      question,
      answer,
      tags
    }`,
    { tag: tag ?? null },
    { next: { tags: ["faqEntry"] } }
  );
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  return client.fetch(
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
}
