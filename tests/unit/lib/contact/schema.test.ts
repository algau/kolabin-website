import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/contact/schema";

describe("contactSchema", () => {
  it("accepts valid input", () => {
    const result = contactSchema.safeParse({
      name: "Budi Santoso",
      company: "PT Maju",
      email: "budi@example.com",
      whatsapp: "+62811234567",
      message: "I need help with AI automation for my business.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const result = contactSchema.safeParse({ name: "", email: "bad" });
    expect(result.success).toBe(false);
    const errors = result.error?.flatten().fieldErrors;
    expect(errors?.name).toBeDefined();
    expect(errors?.email).toBeDefined();
    expect(errors?.message).toBeDefined();
  });

  it("rejects invalid email", () => {
    const result = contactSchema.safeParse({
      name: "Budi",
      email: "not-an-email",
      message: "Help",
    });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.email).toBeDefined();
  });

  it("company and whatsapp are optional", () => {
    const result = contactSchema.safeParse({
      name: "Budi",
      email: "budi@example.com",
      message: "I need help",
    });
    expect(result.success).toBe(true);
  });
});
