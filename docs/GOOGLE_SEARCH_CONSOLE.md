# Google Search Console Setup & Sitemap Guide

Once your portfolio is deployed on GitHub Pages (either `https://<username>.github.io/` or `https://<username>.github.io/<repo>/`), follow these steps to index both Persian and English pages cleanly.

## 1. Confirm Production SEO URLs

Before registering the property, ensure `productionUrl` in `src/data/siteConfig.ts` (or `SITE_URL` in GitHub Actions variables) matches your live HTTPS URL. Verify that:

- `<link rel="canonical">` points to your live HTTPS URL (never `localhost`).
- `<link rel="alternate" hreflang="fa-IR">` and `<link rel="alternate" hreflang="en">` resolve cleanly.
- `https://<your-site>/sitemap.xml` and `https://<your-site>/robots.txt` return HTTP 200.

## 2. Add Property in Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property**.
3. For GitHub Pages (`github.io` subdomains), choose **URL prefix** and enter your exact full site URL (including `https://` and subpath if using a project site).
4. If using a custom domain, you can verify via **Domain** (DNS TXT record).

## 3. Verify Ownership (HTML File or Meta Tag)

On GitHub Pages static hosting, the two easiest verification methods are:

- **HTML File Verification**:
  1. Download the `googleXXXXXXXX.html` file provided by Search Console.
  2. Place it inside `public/` so Vite copies it directly to `dist/googleXXXXXXXX.html`.
  3. Push to `main` and click **Verify** in Search Console after deployment finishes.

- **HTML Meta Tag Verification**:
  1. Copy the `<meta name="google-site-verification" content="..." />` tag.
  2. Paste it inside `<head>` in `index.html`.
  3. Commit, push to `main`, and click **Verify**.

## 4. Submit `sitemap.xml`

1. In the left sidebar of Google Search Console, open **Sitemaps**.
2. Enter `sitemap.xml` (or `<repo>/sitemap.xml` if verifying a root path).
3. Click **Submit** and verify that status shows **Success**.

## 5. Inspect Bilingual URLs

Use the **URL Inspection** bar at the top of Search Console to test and request indexing for your core pages:

- `/` (Persian Home)
- `/en/` (English Home)
- `/cv/fa/` (Persian CV)
- `/cv/en/` (English CV)

Monitor the **Indexing → Pages** report over the following days to ensure both `fa-IR` and `en` alternates are indexed without canonical conflicts.
