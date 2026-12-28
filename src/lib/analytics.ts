import {
  GA4_MEASUREMENT_ID,
  isGa4MeasurementId,
} from "@/lib/site-config";

const GA4_SCRIPT_ID = "ga4-gtag-js";
const GA4_HEAD_MARKER_ID = "ga4-head-marker";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export const ga4Enabled = (): boolean => isGa4MeasurementId(GA4_MEASUREMENT_ID);

const ensureHeadMarker = () => {
  if (document.getElementById(GA4_HEAD_MARKER_ID)) return;

  const marker = document.createElement("meta");
  marker.id = GA4_HEAD_MARKER_ID;
  marker.setAttribute("name", "ga4-measurement-id");
  marker.setAttribute("content", GA4_MEASUREMENT_ID);
  document.head.appendChild(marker);

  const comment = document.createComment(
    ga4Enabled()
      ? ` Google Analytics 4 active. Measurement ID: ${GA4_MEASUREMENT_ID}. Configured in src/lib/site-config.ts. `
      : ` Google Analytics 4 snippet area (inert). Placeholder Measurement ID: ${GA4_MEASUREMENT_ID}. PASTE YOUR GA4 MEASUREMENT ID HERE in src/lib/site-config.ts. gtag.js is not loaded until a real ID is pasted. `,
  );
  document.head.appendChild(comment);
};

const ensureGtag = () => {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // gtag.js requires the Arguments object, not a rest array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }

  if (!document.getElementById(GA4_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = GA4_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }

  window.gtag("js", new Date());
  // SPA: page_view is sent on each route from GoogleAnalytics, including the
  // first load, so config must not also emit one.
  window.gtag("config", GA4_MEASUREMENT_ID, { send_page_view: false });
};

/** Load gtag.js only when a real Measurement ID is configured. */
export const initGa4 = () => {
  ensureHeadMarker();
  if (!ga4Enabled()) return;
  ensureGtag();
};

export const trackGa4PageView = (path: string) => {
  if (!ga4Enabled() || typeof window.gtag !== "function") return;

  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
};
