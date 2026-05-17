import { defineType, defineField } from "sanity";

export default defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title.en" } }),
    defineField({ name: "title", type: "i18nString" }),
    defineField({ name: "excerpt", type: "i18nString" }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "author", type: "reference", to: [{ type: "teamMember" }] }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverImage", type: "image", options: { hotspot: true } }),
    defineField({
      name: "body",
      type: "object",
      fields: [
        defineField({ name: "id", title: "Content (ID)", type: "array", of: [{ type: "block" }, { type: "image" }] }),
        defineField({ name: "en", title: "Content (EN)", type: "array", of: [{ type: "block" }, { type: "image" }] }),
      ],
    }),
  ],
  preview: {
    select: { title: "title.en", subtitle: "publishedAt" },
  },
});
