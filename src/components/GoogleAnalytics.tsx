import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { initGa4, trackGa4PageView } from "@/lib/analytics";

/**
 * Site-wide GA4. Inert while GA4_MEASUREMENT_ID is the placeholder.
 * Sends page_view on the first load and on every react-router location change.
 */
export const GoogleAnalytics = () => {
  const location = useLocation();
  const initialized = useRef(false);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initGa4();
  }, []);

  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    if (lastPath.current === path) return;
    lastPath.current = path;
    trackGa4PageView(path);
  }, [location.pathname, location.search]);

  return null;
};
