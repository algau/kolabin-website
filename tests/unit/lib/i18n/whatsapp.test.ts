import { describe, it, expect } from "vitest";
import { buildWhatsAppLink, buildPrefillMessage } from "@/lib/i18n/whatsapp";

const NUMBER = "628170008101";

describe("buildPrefillMessage", () => {
  it("uses ID template for id locale", () => {
    const msg = buildPrefillMessage({ locale: "id", serviceContext: "ai" });
    expect(msg).toContain("Halo Kolabin");
    expect(msg).toContain("AI Implementation");
  });

  it("uses EN template for en locale", () => {
    const msg = buildPrefillMessage({ locale: "en", serviceContext: "tech" });
    expect(msg).toContain("Hi Kolabin");
    expect(msg).toContain("Tech Solutions");
  });

  it("uses generic phrasing when service context is generic", () => {
    const id = buildPrefillMessage({ locale: "id", serviceContext: "generic" });
    const en = buildPrefillMessage({ locale: "en", serviceContext: "generic" });
    expect(id).toContain("AI Implementation atau Tech Solutions");
    expect(en).toContain("AI or tech project");
  });
});

describe("buildWhatsAppLink", () => {
  it("builds a wa.me URL with encoded text", () => {
    const link = buildWhatsAppLink({
      number: NUMBER,
      locale: "en",
      serviceContext: "ai",
    });
    expect(link).toMatch(/^https:\/\/wa\.me\/628170008101\?text=/);
    expect(decodeURIComponent(link.split("text=")[1])).toContain("AI Implementation");
  });

  it("strips non-digits from the number", () => {
    const link = buildWhatsAppLink({
      number: "+62 817 0008 101",
      locale: "id",
      serviceContext: "generic",
    });
    expect(link).toMatch(/^https:\/\/wa\.me\/628170008101\?/);
  });
});
