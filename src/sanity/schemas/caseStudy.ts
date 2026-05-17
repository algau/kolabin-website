import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title.en" } }),
    defineField({ name: "client", type: "string" }),
    defineField({ name: "title", type: "i18nString" }),
    defineField({ name: "oneLineOutcome", type: "i18nString" }),
    defineField({ name: "serviceLine", type: "reference", to: [{ type: "service" }] }),
    defineField({ name: "industry", type: "string" }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "featured", type: "boolean" }),
    defineField({
      name: "metrics",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "i18nString" }),
            defineField({ name: "before", type: "i18nString" }),
            defineField({ name: "after", type: "i18nString" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "object",
      fields: [
        defineField({ name: "challengeId", title: "Challenge (ID)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "challengeEn", title: "Challenge (EN)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "approachId", title: "Approach (ID)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "approachEn", title: "Approach (EN)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "solutionId", title: "Solution (ID)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "solutionEn", title: "Solution (EN)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "resultsId", title: "Results (ID)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "resultsEn", title: "Results (EN)", type: "array", of: [{ type: "block" }] }),
      ],
    }),
  ],
  preview: {
    select: { title: "title.en", subtitle: "client" },
  },
});
