import { defineType, defineField } from "sanity";

export default defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "i18nString" }),
    defineField({ name: "bio", type: "i18nText" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "socials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "platform", type: "string" }),
            defineField({ name: "url", type: "url" }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role.en" },
  },
});
