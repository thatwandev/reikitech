// Update these two values to point at your real WhatsApp number / email handler.
// Use international format without "+" or spaces, e.g. 60123456789
export const WHATSAPP_NUMBER = "601133400475";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Reiki Consulting, I'd like to learn more about your AI training and consulting.";

export const buildWhatsAppUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// ---------------------------------------------------------------------------
// Analytics (Google Analytics 4 + Search Console)
// Paste IDs here only. Leave the placeholders in place to keep tags inert.
// ---------------------------------------------------------------------------

/** Placeholder Measurement ID. Analytics stays off until this is replaced. */
export const GA4_MEASUREMENT_ID_PLACEHOLDER = "G-XXXXXXXXXX";

// PASTE YOUR GA4 MEASUREMENT ID HERE
// Replace G-XXXXXXXXXX with the ID from Google Analytics → Admin → Data streams
// (looks like G-ABC123XYZ). Until then, gtag.js is not loaded and no requests
// go to Google.
export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";

/** Placeholder Search Console token. The live meta tag is omitted until this is replaced. */
export const GOOGLE_SITE_VERIFICATION_PLACEHOLDER =
  "PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE";

// PASTE YOUR GOOGLE SEARCH CONSOLE VERIFICATION CONTENT HERE
// In Search Console choose the HTML tag method, then copy only the content=
// value (not the whole <meta> tag). Example: if Google shows
//   <meta name="google-site-verification" content="abc123" />
// paste abc123 below.
// DNS verification (a TXT record on reikiconsulting.com) is an alternative
// that needs no code change.
export const GOOGLE_SITE_VERIFICATION =
  "PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE";

export const isGa4MeasurementId = (id: string = GA4_MEASUREMENT_ID): boolean =>
  /^G-[A-Z0-9]+$/.test(id.trim()) &&
  id.trim() !== GA4_MEASUREMENT_ID_PLACEHOLDER;

export const isGoogleSiteVerificationSet = (
  token: string = GOOGLE_SITE_VERIFICATION,
): boolean => {
  const value = token.trim();
  return value.length > 0 && value !== GOOGLE_SITE_VERIFICATION_PLACEHOLDER;
};
