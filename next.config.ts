import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const baseConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
};

const wrappedConfig = withNextIntl(baseConfig) as NextConfig & {
  experimental?: { turbo?: { resolveAlias?: Record<string, string> } };
  turbopack?: { resolveAlias?: Record<string, string> };
};

// next-intl sets experimental.turbo but Next.js 16 uses top-level turbopack
if (wrappedConfig.experimental?.turbo?.resolveAlias) {
  wrappedConfig.turbopack = {
    ...(wrappedConfig.turbopack ?? {}),
    resolveAlias: {
      ...(wrappedConfig.turbopack?.resolveAlias ?? {}),
      ...wrappedConfig.experimental.turbo.resolveAlias,
    },
  };
  delete wrappedConfig.experimental.turbo;
  if (Object.keys(wrappedConfig.experimental).length === 0) {
    delete (wrappedConfig as Record<string, unknown>).experimental;
  }
}

export default wrappedConfig;
