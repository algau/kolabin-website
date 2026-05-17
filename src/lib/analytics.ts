type PlausibleEvent =
  | "cta_book_clicked"
  | "contact_submitted"
  | "whatsapp_clicked"
  | "language_toggled"
  | "case_study_viewed";

declare global {
  interface Window {
    plausible?: (event: PlausibleEvent, options?: { props?: Record<string, string> }) => void;
  }
}

export function trackEvent(event: PlausibleEvent, props?: Record<string, string>) {
  if (typeof window !== "undefined" && window.plausible) {
    window.plausible(event, { props });
  }
}
