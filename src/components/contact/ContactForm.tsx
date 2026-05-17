"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactFormData } from "@/lib/contact/schema";
import { submitContact } from "@/app/[locale]/contact/actions";

interface ContactFormProps {
  locale: string;
}

export function ContactForm({ locale }: ContactFormProps) {
  const isId = locale === "id";
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", email: "", whatsapp: "", message: "", budget: "" },
  });

  async function onSubmit(data: ContactFormData) {
    setSubmitting(true);
    try {
      const result = await submitContact(data);
      if (result.ok) {
        toast.success(isId ? "Pesan terkirim! Kami akan menghubungi Anda segera." : "Message sent! We'll be in touch shortly.");
        form.reset();
      } else {
        toast.error(result.error ?? (isId ? "Gagal mengirim. Coba lagi." : "Failed to send. Please try again."));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* Honeypot */}
        <input type="text" {...form.register("honeypot")} className="hidden" aria-hidden="true" tabIndex={-1} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{isId ? "Nama*" : "Name*"}</FormLabel>
                <FormControl>
                  <Input placeholder={isId ? "Nama lengkap" : "Full name"} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{isId ? "Perusahaan" : "Company"}</FormLabel>
                <FormControl>
                  <Input placeholder={isId ? "Nama perusahaan" : "Company name"} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email*</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@company.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="whatsapp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>WhatsApp</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="+62 8xx xxxx xxxx" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{isId ? "Apa yang Anda butuhkan?*" : "What do you need?*"}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={isId ? "Ceritakan tentang bisnis Anda dan tantangan yang ingin diselesaikan..." : "Tell us about your business and the challenge you want to solve..."}
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{isId ? "Estimasi anggaran (opsional)" : "Budget range (optional)"}</FormLabel>
              <FormControl>
                <Input placeholder={isId ? "cth. < 50 juta IDR" : "e.g. < IDR 50M"} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-brand-ink text-white hover:bg-brand-ink/90"
        >
          {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isId ? "Kirim Pesan" : "Send Message"}
        </Button>
      </form>
    </Form>
  );
}
