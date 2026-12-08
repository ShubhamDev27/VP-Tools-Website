export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

// Tracking only fires in production builds with a valid measurement ID
export const isAnalyticsEnabled = () =>
  process.env.NODE_ENV === "production" && !!GA_MEASUREMENT_ID;

// Queue events immediately without waiting for gtag.js script download
function gtagPush(...args: unknown[]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

export function pageview(url: string) {
  if (!isAnalyticsEnabled()) return;
  gtagPush("config", GA_MEASUREMENT_ID, { page_path: url });
}

export function trackEvent(
  action: string,
  params: Record<string, unknown> = {}
) {
  if (!isAnalyticsEnabled()) return;
  gtagPush("event", action, params);
}

// Automated link tracking helpers
export function trackPhoneClick(href: string) {
  trackEvent("phone_click", { link_url: href });
}

export function trackEmailClick(href: string) {
  trackEvent("email_click", { link_url: href });
}

export function trackWhatsAppClick(href: string) {
  trackEvent("whatsapp_click", { link_url: href });
}

export function trackAppDownloadClick(href: string) {
  trackEvent("app_download_click", { link_url: href });
}

export function trackDownloadClick(href: string, fileName: string) {
  trackEvent("file_download", { link_url: href, file_name: fileName });
}

// Custom funnel & CTA conversion helpers
export function trackBookingFormStart() {
  trackEvent("booking_form_start");
}

export function trackBookingFormSubmit(params: {
  category?: string;
  area_units?: number;
  has_referral?: boolean;
  order_id?: string;
}) {
  trackEvent("booking_form_submit", params);
}

export function trackQuoteCtaClick(source: string) {
  trackEvent("quote_cta_click", { source });
}

export function trackNewsletterSubscribe() {
  trackEvent("newsletter_subscribe");
}
