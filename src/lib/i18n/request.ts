import { getRequestConfig } from "next-intl/server";
import { isLocale } from "./config";

export default getRequestConfig(async ({ locale }) => {
  if (!isLocale(locale)) {
    throw new Error(`Unknown locale: ${locale}`);
  }
  return {
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
