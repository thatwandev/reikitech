---
title: "Example post: how to write a post"
date: 2026-12-10
category: Education
excerpt: "Example only. This file shows where a post lives and which frontmatter fields to fill in. It is not an article."
draft: false
---

**Example only.** This file is a placeholder so the blog has one post to show. It is not a published opinion. Delete it when you add your own writing, or leave it as a template.

## Add a post

1. Create a new Markdown file in `src/content/blog/`.
2. Name the file with the URL slug you want, using lowercase letters, numbers, and hyphens. A file named `my-new-post.md` is published at `/blog/my-new-post`.
3. Start the file with frontmatter between two `---` lines. These are the fields:

- `title` — the post title, shown on the card and on the post page.
- `date` — the publication date, written as `YYYY-MM-DD`. Newer dates are listed first.
- `category` — one of `Upskilling`, `Education`, `Business`, or `AI`.
- `excerpt` — one or two sentences for the card.
- `draft` — `true` hides the post from the site. `false` publishes it.

Copy this shape:

````md
---
title: My post title
date: 2026-12-10
category: AI
excerpt: One or two sentences for the card.
draft: false
---

Write the post here, in Markdown.
````

## Write the body

Everything under the frontmatter is the post. Markdown headings, lists, links, and code blocks are rendered on the post page. HTML in the file is not rendered.

Posts are loaded when the site is built. Save the file and let the dev server reload, or run a new build, to see it. There is no CMS and no backend.

The same steps are in the README under "Writing a blog post".
