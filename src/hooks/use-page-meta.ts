import { useEffect } from "react";

type MetaSpec = {
  selector: string;
  attr: "name" | "property";
  key: string;
  content: string;
};

/**
 * Sets the document title and description for the current view, then restores
 * the previous values when the page unmounts.
 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const specs: MetaSpec[] = [
      { selector: 'meta[name="description"]', attr: "name", key: "description", content: description },
      { selector: 'meta[property="og:description"]', attr: "property", key: "og:description", content: description },
      { selector: 'meta[name="twitter:description"]', attr: "name", key: "twitter:description", content: description },
      { selector: 'meta[property="og:title"]', attr: "property", key: "og:title", content: title },
      { selector: 'meta[name="twitter:title"]', attr: "name", key: "twitter:title", content: title },
    ];

    const touched: { el: Element; previous: string | null; created: boolean }[] = [];

    for (const spec of specs) {
      let el = document.head.querySelector(spec.selector);
      let created = false;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(spec.attr, spec.key);
        document.head.appendChild(el);
        created = true;
      }
      touched.push({ el, previous: el.getAttribute("content"), created });
      el.setAttribute("content", spec.content);
    }

    return () => {
      document.title = previousTitle;
      for (const { el, previous, created } of touched) {
        if (created) {
          el.remove();
        } else if (previous === null) {
          el.removeAttribute("content");
        } else {
          el.setAttribute("content", previous);
        }
      }
    };
  }, [title, description]);
}
