import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "pricingTier",
  title: "Pricing Tier",
  type: "document",
  fields: [
    defineField({ name: "name", type: "i18nString" }),
    defineField({ name: "priceFrom", title: "Price From (IDR)", type: "number" }),
    defineField({ name: "description", type: "i18nString" }),
    defineField({
      name: "includedItems",
      type: "array",
      of: [defineArrayMember({ type: "i18nString" })],
    }),
    defineField({ name: "cta", type: "i18nString" }),
    defineField({ name: "order", type: "number" }),
    defineField({
      name: "featureMatrix",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "i18nString" }),
            defineField({ name: "included", type: "boolean" }),
          ],
        }),
      ],
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
