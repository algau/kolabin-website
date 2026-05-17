import { defineType, defineField } from "sanity";

export default defineType({
  name: "i18nText",
  title: "Localized Long Text",
  type: "object",
  fields: [
    defineField({ name: "id", title: "Bahasa Indonesia", type: "text", rows: 4 }),
    defineField({ name: "en", title: "English", type: "text", rows: 4 }),
  ],
});
