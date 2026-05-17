import type { SchemaTypeDefinition } from "sanity";
import i18nString from "./i18nString";
import i18nText from "./i18nText";
import siteSettings from "./siteSettings";
import service from "./service";
import teamMember from "./teamMember";
import pricingTier from "./pricingTier";
import faqEntry from "./faqEntry";
import caseStudy from "./caseStudy";
import blogPost from "./blogPost";

export const schemaTypes: SchemaTypeDefinition[] = [
  i18nString,
  i18nText,
  siteSettings,
  service,
  teamMember,
  pricingTier,
  faqEntry,
  caseStudy,
  blogPost,
];
