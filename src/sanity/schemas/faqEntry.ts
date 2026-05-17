import { defineType, defineField } from "sanity";

export default defineType({
  name: "faqEntry",
  title: "FAQ Entry",
  type: "document",
  fields: [
    defineField({ name: "question", type: "i18nString" }),
    defineField({
      name: "answer",
      type: "object",
      fields: [
        defineField({ name: "id", title: "Answer (ID)", type: "array", of: [{ type: "block" }] }),
        defineField({ name: "en", title: "Answer (EN)", type: "array", of: [{ type: "block" }] }),
      ],
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
      options: { list: ["ai", "tech", "pricing", "process"] },
    }),
  ],
  preview: {
    select: { title: "question.en" },
  },
});
