# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/6adf8f04-33e4-4b81-9bdb-d575662b6707

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/6adf8f04-33e4-4b81-9bdb-d575662b6707) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/6adf8f04-33e4-4b81-9bdb-d575662b6707) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Writing a blog post

Posts are Markdown files. The site loads them at build time, so adding a post means adding a file. There is no CMS and no backend.

1. Create a new Markdown file in `src/content/blog/`.
2. Name the file with the URL slug you want, using lowercase letters, numbers, and hyphens. A file named `my-new-post.md` is published at `/blog/my-new-post`.
3. Start the file with frontmatter between two `---` lines. These are the fields:
   - `title` — the post title, shown on the card and on the post page.
   - `date` — the publication date, written as `YYYY-MM-DD`. Newer dates are listed first.
   - `category` — one of `Upskilling`, `Education`, `Business`, or `AI`.
   - `excerpt` — one or two sentences for the card.
   - `draft` — `true` hides the post from the site. `false` publishes it.
4. Write the post in Markdown under the frontmatter. Headings, lists, links, and code blocks are rendered. HTML in the file is not rendered.
5. Save the file. The dev server reloads it, and the next production build publishes it.

```md
---
title: My post title
date: 2026-12-10
category: AI
excerpt: One or two sentences for the card.
draft: false
---

Write the post here, in Markdown.
```

`src/content/blog/example-how-to-write-a-post.md` is an example you can copy. Delete it when you no longer need it.

A refresh on `/blog/my-new-post` works on GitHub Pages because the production build copies `index.html` to `404.html`. The deploy workflow is unchanged.
