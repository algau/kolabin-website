import { defineType, defineField } from "sanity";

export default defineType({
  name: "i18nString",
  title: "Localized String",
  type: "object",
  fields: [
    defineField({ name: "id", title: "Bahasa Indonesia", type: "string", validation: (r) => r.required() }),
    defineField({ name: "en", title: "English", type: "string", validation: (r) => r.required() }),
  ],
  preview: {
    select: { id: "id", en: "en" },
    prepare: ({ id, en }: { id: string; en: string }) => ({ title: id || en || "(empty)" }),
  },
});
