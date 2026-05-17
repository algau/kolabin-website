import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title.id" } }),
    defineField({ name: "title", type: "i18nString" }),
    defineField({ name: "tagline", type: "i18nString" }),
    defineField({ name: "heroImage", type: "image", options: { hotspot: true } }),
    defineField({
      name: "subServices",
      title: "Sub-Services",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "i18nString" }),
            defineField({ name: "description", type: "i18nString" }),
            defineField({ name: "icon", type: "string", description: "Lucide icon name" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "useCases",
      title: "Use Cases",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "i18nString" }),
            defineField({ name: "description", type: "i18nString" }),
            defineField({ name: "outcomeMetric", type: "i18nString" }),
          ],
        }),
      ],
    }),
  ],
});
