# alirazin.me

Personal website of **Md Ali Razin**. A fast static site with clean URLs, built on the Entire Base design system (light + dark mode), deployed on Vercel.

- No frameworks and no dependencies for the website. Vercel runs `node build.mjs` and serves `/dist`.
- Blogs and media features can be managed in **Sanity** (optional). Without Sanity, the site uses the content in `lib/views.mjs`.
- SEO built in: per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD (Person, WebSite, Organization, BreadcrumbList, BlogPosting), `sitemap.xml`, `robots.txt`, 404 page.

---

## 1. What's in this folder

```
build.mjs            ← builds every page into /dist (Vercel runs this)
vercel.json          ← clean URLs, redirects, caching, security headers
lib/views.mjs        ← ALL page text, chapters, ventures, media list (edit here)
lib/portable-text.mjs← renders Sanity blog bodies
public/              ← copied as-is: CSS, JS, images, favicons, share image
  assets/css/site.css
  assets/js/site.js
  assets/img/*.webp  ← all photos and logos
studio/              ← Sanity Studio (optional, for writing blogs)
serve.mjs            ← local preview server (optional)
```

## 2. Upload to GitHub (no Git needed)

1. Go to **github.com/new** → name it `alirazin-me` → Public or Private → **Create repository**.
2. On the empty repo page click **uploading an existing file**.
3. Unzip `alirazin-me.zip` on your computer. Open the `alirazin-me` folder, select **everything inside it** (not the folder itself) and drag it into the GitHub upload box.
4. Wait until all files finish uploading → **Commit changes**.

> GitHub's web upload accepts up to 100 files at a time. This project has fewer than that, so one upload is enough. If GitHub complains, upload `public/` first, then the rest.

## 3. Deploy on Vercel

1. **vercel.com/new** → **Import** the `alirazin-me` repository.
2. Framework preset: **Other**. Leave Build/Output settings as they are (they come from `vercel.json`).
3. Click **Deploy**. In about 30 seconds you'll get a `*.vercel.app` link.

## 4. Connect alirazin.me

1. In the Vercel project → **Settings → Domains** → add `alirazin.me`. When Vercel asks, also add `www.alirazin.me` and choose to **redirect www → alirazin.me**.
2. At your domain registrar's DNS settings:
   - **A record**, Name `@`, Value: the IP shown on your Vercel domain card (for most projects `76.76.21.21`).
   - **CNAME**, Name `www`, Value: the CNAME shown on your Vercel domain card.
   - Delete any other `A` or `AAAA` records on `@`.
3. Wait for DNS to update (minutes to a few hours). Vercel adds HTTPS automatically.

## 5. Turn on analytics

Vercel project → **Analytics** tab → **Enable Web Analytics**. The site already includes the script (`/_vercel/insights/script.js`). It's cookieless, so no consent banner is needed.

## 6. Activate the contact form (one time)

The form sends messages to **md.ali.razin@gmail.com** through FormSubmit (free, no account).
1. After the site is live, send yourself a test message from `/contact`.
2. FormSubmit emails you an **Activate** link. Click it once. Every later message arrives directly in your inbox.

## 7. Google Search Console

1. **search.google.com/search-console** → Add property → **Domain** → `alirazin.me`.
2. Add the TXT record it gives you at your DNS provider → Verify.
3. Sitemaps → submit `https://alirazin.me/sitemap.xml`.

---

## 8. Sanity CMS for blogs and media (optional)

### a) Create the Sanity project
1. Sign up at **sanity.io** → **sanity.io/manage** → **Create project** → name `alirazin` → dataset `production` (public).
2. Copy the **Project ID**.

### b) Deploy the Studio (your writing dashboard) on Vercel
1. **vercel.com/new** → import the same `alirazin-me` repo again → set **Root Directory** to `studio` → name the project `alirazin-studio`.
2. Environment variable: `SANITY_STUDIO_PROJECT_ID` = your Project ID → **Deploy**.
3. In **sanity.io/manage → API → CORS origins**, add the studio URL (e.g. `https://alirazin-studio.vercel.app`) with **Allow credentials** ticked.
4. Open the studio URL and log in with your Sanity account.

### c) Connect the website to Sanity
1. In the **website** Vercel project → Settings → Environment Variables:
   - `SANITY_PROJECT_ID` = your Project ID
   - `SANITY_DATASET` = `production`
2. **Redeploy**. Published blogs appear at `/blogs/<slug>`, on the Blogs page, on the related venture page and on the homepage if you tick **Feature on homepage**.

### d) Rebuild automatically when you publish
1. Website Vercel project → **Settings → Git → Deploy Hooks** → create a hook named `sanity` → copy the URL.
2. **sanity.io/manage → API → Webhooks** → Create webhook → paste the URL → trigger on Create, Update, Delete → filter `_type in ["post","mediaItem"]` → Save.

Now every time you publish in the studio, the site rebuilds in about 30 seconds.

**In the studio:**
- **Blog**: title, category, summary, cover image, related venture, related journey chapter, body, SEO description, "Feature on homepage".
- **Media feature**: title, publication, date, link, type (Written by me / About me / Featuring my work), category, quote, thumbnail.

"Coming soon" blog topics in `lib/views.mjs` disappear automatically once you publish a blog with the same title.

---

## 9. Editing content without Sanity

Everything lives in `lib/views.mjs`. Edit the file in GitHub (pencil icon) → **Commit**, and Vercel redeploys.

| What | Search for |
|---|---|
| Journey chapters | `const chapters=[` |
| Highlights grid | `const HL=[` |
| Venture cards | `const PORT=[` |
| Media features | `let MEDIA=[` |
| Coming-soon blog topics | `let notes=[` |
| Email / LinkedIn | `const EMAIL=` / `const LINKEDIN=` |

To replace a photo, upload a new file to `public/assets/img/` with the **same file name**.

## 10. Preview locally (optional)

```
node build.mjs
node serve.mjs   → http://localhost:4321
```
