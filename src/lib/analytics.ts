/**
 * Provider-agnostic analytics layer.
 *
 * The active provider is controlled by Vite env vars (set in Netlify → Site settings
 * → Environment variables, or in a local .env file):
 *   VITE_GA_ID      = G-XXXXXXXXXX        → Google Analytics 4 aktif
 *   VITE_UMAMI_SRC  = https://.../script.js  (URL script Umami)
 *   VITE_UMAMI_ID   = <website-id-umami>
 *
 * If they are all empty, every call is a no-op and the page still works normally.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    umami?: {
      track: (event?: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

export type AnalyticsEvent =
  | 'cta_whatsapp'       // click the WhatsApp chat / Free Consultation button
  | 'cta_email'          // click an email address
  | 'view_demo'          // open an interactive demo page
  | 'demo_interaction';  // use a control inside a mockup

type Payload = Record<string, string | number | boolean>;

function gaId(): string | undefined {
  return import.meta.env.VITE_GA_ID as string | undefined;
}

function umamiCfg() {
  return {
    src: import.meta.env.VITE_UMAMI_SRC as string | undefined,
    id: import.meta.env.VITE_UMAMI_ID as string | undefined,
  };
}

/** Inject provider scripts into <head> · called once from main.tsx. */
export function initAnalytics() {
  const ga = gaId();
  if (ga && !document.querySelector(`script[src*="googletagmanager"]`)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga);
  }

  const { src, id } = umamiCfg();
  if (src && id && !document.querySelector(`script[src="${src}"]`)) {
    const s = document.createElement('script');
    s.async = true;
    s.defer = true;
    s.src = src;
    s.setAttribute('data-website-id', id);
    document.head.appendChild(s);
  }
}

/** Manual page view — required for the SPA because route changes do not reload the document. */
export function trackPageView(path: string, title?: string) {
  const ga = gaId();
  if (window.gtag && ga) {
    window.gtag('config', ga, { page_path: path, page_title: title });
  }
  // Umami tracks page views automatically via the history API.
}

/** Send conversion events to all active providers. */
export function trackEvent(name: AnalyticsEvent, payload: Payload = {}) {
  if (window.gtag) window.gtag('event', name, payload);
  if (window.umami) window.umami.track(name, payload);
}
