"use server";
import { contactSchema } from "@/lib/contact/schema";
import type { ContactFormData } from "@/lib/contact/schema";

export async function submitContact(data: ContactFormData) {
  const parsed = contactSchema.safeParse(data);

  if (!parsed.success) {
    return { ok: false, error: "Invalid form data" };
  }

  if (parsed.data.honeypot) {
    return { ok: true };
  }

  const { name, email, company, whatsapp, message, budget } = parsed.data;

  const body = [
    `Name: ${name}`,
    company ? `Company: ${company}` : null,
    `Email: ${email}`,
    whatsapp ? `WhatsApp: ${whatsapp}` : null,
    budget ? `Budget: ${budget}` : null,
    `\nMessage:\n${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  console.log("[Contact submission]\n" + body);

  const resendKey = process.env.RESEND_API_KEY;
  const inboxEmail = process.env.CONTACT_INBOX_EMAIL ?? "hello@kolabin.com";

  if (resendKey) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from: "Kolabin Contact <noreply@kolabin.com>",
        to: [inboxEmail],
        subject: `New inquiry from ${name}`,
        text: body,
      });

      await resend.emails.send({
        from: "Kolabin <noreply@kolabin.com>",
        to: [email],
        subject: "We received your message — Kolabin",
        text: `Hi ${name},\n\nThanks for reaching out! We'll get back to you within 1 business day.\n\nBest,\nKolabin Team`,
      });
    } catch (err) {
      console.error("[Resend error]", err);
      return { ok: false, error: "Failed to send email. Please try WhatsApp instead." };
    }
  }

  return { ok: true };
}
