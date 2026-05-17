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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare: (selection: any) => ({ title: selection.id || selection.en || "(empty)" }),
  },
});
