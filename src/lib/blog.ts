import { format, parseISO } from "date-fns";

export const BLOG_CATEGORIES = ["Upskilling", "Education", "Business", "AI"] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: BlogCategory;
  excerpt: string;
  draft: boolean;
  body: string;
  readTimeMinutes: number;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function stripQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const normalized = raw.replace(/^\uFEFF/, "");
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error("Missing frontmatter. Start the file with a --- block.");
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf(":");
    if (separator === -1) {
      throw new Error(`Invalid frontmatter line: ${trimmed}`);
    }
    const key = trimmed.slice(0, separator).trim();
    data[key] = stripQuotes(trimmed.slice(separator + 1).trim());
  }

  return { data, body: match[2].replace(/^\r?\n/, "").trim() };
}

export function readTimeMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean);
  return Math.max(1, Math.round(words.length / 200));
}

function slugFromPath(filePath: string): string {
  const fileName = filePath.split("/").pop() ?? filePath;
  return fileName.replace(/\.md$/i, "");
}

export function parsePostFile(filePath: string, raw: string): BlogPost {
  const slug = slugFromPath(filePath);
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(`${filePath}: file name must be a lowercase slug such as my-new-post.md`);
  }

  let parsed: { data: Record<string, string>; body: string };
  try {
    parsed = parseFrontmatter(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid frontmatter";
    throw new Error(`${filePath}: ${message}`);
  }

  const { data, body } = parsed;
  const title = data.title?.trim() ?? "";
  const date = data.date?.trim() ?? "";
  const category = data.category?.trim() ?? "";
  const excerpt = data.excerpt?.trim() ?? "";
  const draftRaw = (data.draft ?? "false").trim().toLowerCase();

  if (!title) throw new Error(`${filePath}: title is required`);
  if (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00`))) {
    throw new Error(`${filePath}: date must be YYYY-MM-DD`);
  }
  const roundTrip = format(parseISO(date), "yyyy-MM-dd");
  if (roundTrip !== date) {
    throw new Error(`${filePath}: date must be YYYY-MM-DD`);
  }
  if (!(BLOG_CATEGORIES as readonly string[]).includes(category)) {
    throw new Error(`${filePath}: category must be one of ${BLOG_CATEGORIES.join(", ")}`);
  }
  if (!excerpt) throw new Error(`${filePath}: excerpt is required`);
  if (draftRaw !== "true" && draftRaw !== "false") {
    throw new Error(`${filePath}: draft must be true or false`);
  }

  return {
    slug,
    title,
    date,
    category: category as BlogCategory,
    excerpt,
    draft: draftRaw === "true",
    body,
    readTimeMinutes: readTimeMinutes(body),
  };
}

// Raw markdown, loaded at build time. Adding a file here is enough to publish a post.
const rawModules = import.meta.glob<string>("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function loadAllPosts(): BlogPost[] {
  const posts = Object.entries(rawModules).map(([filePath, raw]) => {
    if (typeof raw !== "string") {
      throw new Error(`${filePath}: expected raw markdown`);
    }
    return parsePostFile(filePath, raw);
  });

  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.slug)) {
      throw new Error(`Duplicate blog slug: ${post.slug}`);
    }
    slugs.add(post.slug);
  }
  return posts;
}

const allPosts = loadAllPosts();

export function getPublishedPosts(): BlogPost[] {
  return allPosts
    .filter((post) => !post.draft)
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.slug.localeCompare(b.slug);
    });
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

export function formatPostDate(isoDate: string): string {
  return format(parseISO(isoDate), "d MMMM yyyy");
}

export function formatReadTime(minutes: number): string {
  return `${minutes} min read`;
}
