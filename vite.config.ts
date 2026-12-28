import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

const SITE_CONFIG_PATH = path.resolve(__dirname, "./src/lib/site-config.ts");

const readExportedString = (source: string, exportName: string, fallback: string) => {
  const match = source.match(
    new RegExp(`export const ${exportName}\\s*=\\s*["']([^"']*)["']`),
  );
  return match?.[1] ?? fallback;
};

/** Inject Search Console + a visible GA4 placeholder comment from site-config.ts. */
const siteAnalyticsHtmlPlugin = (): Plugin => ({
  name: "site-analytics-html",
  transformIndexHtml(html) {
    const source = fs.readFileSync(SITE_CONFIG_PATH, "utf8");
    const measurementId = readExportedString(
      source,
      "GA4_MEASUREMENT_ID",
      "G-XXXXXXXXXX",
    );
    const placeholderId = readExportedString(
      source,
      "GA4_MEASUREMENT_ID_PLACEHOLDER",
      "G-XXXXXXXXXX",
    );
    const verification = readExportedString(
      source,
      "GOOGLE_SITE_VERIFICATION",
      "PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE",
    );
    const verificationPlaceholder = readExportedString(
      source,
      "GOOGLE_SITE_VERIFICATION_PLACEHOLDER",
      "PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE",
    );

    const ga4Live = /^G-[A-Z0-9]+$/.test(measurementId) && measurementId !== placeholderId;
    const verificationLive =
      verification.trim().length > 0 && verification !== verificationPlaceholder;

    const ga4Comment = ga4Live
      ? `    <!-- Google Analytics 4: Measurement ID ${measurementId} (from src/lib/site-config.ts). gtag.js loads at runtime. -->`
      : `    <!-- Google Analytics 4 snippet area (inert). Placeholder Measurement ID: ${measurementId}. PASTE YOUR GA4 MEASUREMENT ID HERE in src/lib/site-config.ts. -->`;

    const verificationTag = verificationLive
      ? `    <meta name="google-site-verification" content="${verification}" />`
      : `    <!-- Google Search Console: <meta name="google-site-verification" content="${verificationPlaceholder}" /> — PASTE YOUR GOOGLE SEARCH CONSOLE VERIFICATION CONTENT HERE in src/lib/site-config.ts. DNS verification needs no code. -->`;

    return html.replace(
      "</head>",
      `${ga4Comment}\n${verificationTag}\n  </head>`,
    );
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  base: '/',
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    siteAnalyticsHtmlPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
