import type { StructureBuilder } from "sanity/structure";

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("caseStudy").title("Case Studies"),
      S.documentTypeListItem("blogPost").title("Blog Posts"),
      S.divider(),
      S.documentTypeListItem("teamMember").title("Team"),
      S.documentTypeListItem("pricingTier").title("Pricing Tiers"),
      S.documentTypeListItem("faqEntry").title("FAQ"),
    ]);
