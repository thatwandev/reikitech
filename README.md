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

## Analytics setup

Google Analytics 4 and Search Console are wired in, but **inert** until you paste real values. Nothing is sent to Google while the placeholders remain.

### Google Analytics 4 (web traffic)

1. Open [Google Analytics](https://analytics.google.com/) and create a GA4 property for Reiki Consulting.
2. Add a **Web** data stream for `https://reikiconsulting.com`.
3. Copy the stream’s **Measurement ID** (it looks like `G-ABC123XYZ`).
4. Paste that ID in **`src/lib/site-config.ts` line 22**:

   `export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";`

   Replace only `G-XXXXXXXXXX`. Leave the quotes. The comment on line 18 says `PASTE YOUR GA4 MEASUREMENT ID HERE`.
5. Commit, and after this change is reviewed and deployed, open the site and confirm in DevTools → Network that `googletagmanager.com/gtag/js` loads.

Until a real ID is pasted, the site does not load `gtag.js` and does not call `google-analytics.com`. Because this is a single-page app, route changes (for example `/` → another path) send a GA4 `page_view` without double-counting the first load.

A cookie / consent banner is **not** included. If you later need Consent Mode (for example for EU visitors), that can be added separately.

### Google Search Console (optional HTML tag)

1. Open [Google Search Console](https://search.google.com/search-console) and add a property for `https://reikiconsulting.com`.
2. Choose the **HTML tag** verification method.
3. Copy only the `content` value from the meta tag Google shows (not the whole tag).
4. Paste that value in **`src/lib/site-config.ts` lines 35–36**, replacing `PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE` on:

   `export const GOOGLE_SITE_VERIFICATION = "PASTE_YOUR_GOOGLE_SITE_VERIFICATION_CONTENT_HERE";`

5. After deploy, click Verify in Search Console.

**DNS verification** is an alternative: add the TXT record Google gives you on `reikiconsulting.com`. That needs no code change.
