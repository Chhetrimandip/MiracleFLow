# Writing blog posts

The blog runs on **Sanity** (a headless CMS). You write posts in a dashboard,
they appear on the site automatically. No code, no markdown files, no commits.

## One-time setup

1. Create a Sanity project (interactive login required):
   ```
   npx sanity@latest login
   npx sanity@latest init --env .env.local
   ```
   When prompted: create a **new project**, name it `MiracleFlow`, use the
   **production** dataset, and choose **"Don't add a sample"** / no template.
   This writes your project ID + dataset into `.env.local`.

2. Restart the dev server (`npm run dev`).

## Writing a post

1. Go to **http://localhost:3000/studio** (or `yoursite.com/studio` in prod).
2. Sign in with the same Sanity account.
3. Click **Posts → Create new**.
4. Fill in:
   - **Title** — the headline.
   - **Slug** — click "Generate" (this becomes the URL: `/blog/your-slug`).
   - **Summary** — 1–2 sentences. Shown on the blog list AND used as the
     SEO meta description, so make it count.
   - **Cover image** — add **alt text** (matters for SEO).
   - **Author / Categories** — optional; create them once and reuse.
   - **Published at** — defaults to now.
   - **Body** — write here. H2/H3 headings, bold, links, quotes, inline images.
5. Click **Publish**.

The post goes live within ~60 seconds (the site re-checks for new content
every minute — that's the `revalidate = 60` setting in the blog pages).

## SEO that's already wired up

- Each post sets its own `<title>` and meta description from Title + Summary.
- Open Graph + Twitter cards use the cover image (link previews look good).
- Each post emits `BlogPosting` JSON-LD structured data for Google.
- Pages are statically generated and revalidated, so they're fast.

Still worth doing yourself: write descriptive titles, use H2/H3 structure,
add alt text to every image, and keep summaries keyword-aware but human.
