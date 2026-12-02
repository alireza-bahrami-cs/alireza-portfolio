# Alireza Bahrami — Bilingual Developer Portfolio & Interactive CV

Production-focused, bilingual (Persian RTL `/` & English LTR `/en/`) personal developer portfolio and print-ready A4 CV for **Alireza Bahrami** (علیرضا بهرامی), Software Development Associate Degree student and Junior Web Developer.

## Features & Routes

- **Persian Home (`/`)**: `lang="fa" dir="rtl"` with Vazirmatn typography.
- **English Home (`/en/`)**: `lang="en" dir="ltr"` with Outfit & Plus Jakarta Sans typography.
- **Printable Persian CV (`/cv/fa/`)**: A4 print-optimized layout with browser PDF export instructions.
- **Printable English CV (`/cv/en/`)**: Matching English A4 print-optimized CV.
- **Project Detail Pages (`/projects/<slug>/` and `/en/projects/<slug>/`)**: SEO-friendly dedicated views for every project.
- **Static SEO Output**: Generates per-route static HTML files, `canonical` links, `hreflang` (`fa-IR`, `en`, `x-default`), OpenGraph, Twitter Cards, `Person` / `CreativeWork` JSON-LD, `sitemap.xml`, `robots.txt`, and `.nojekyll`.

---

## Local Development

```bash
npm install
npm run dev
```

Run pure logic unit tests:

```bash
npx tsx --test src/utils/routing.test.ts src/utils/seo.test.ts
```

---

## Production Static Build

```bash
# Root domain (e.g., https://<username>.github.io)
npm run build

# Repository subpath (e.g., https://<username>.github.io/portfolio/)
VITE_BASE_PATH=/portfolio/ SITE_URL=https://<username>.github.io/portfolio npm run build
```

The generated `dist/` directory contains static HTML files for every route, `404.html`, `sitemap.xml`, `robots.txt`, and `.nojekyll`.

---

## How to Update Portfolio Content

All personal data lives in centralized TypeScript modules under `src/data/`:

| Data | File | Notes |
| --- | --- | --- |
| Biography, Education Rank, Services, Contact, Social Links, Production URL | `src/data/siteConfig.ts` | Set `githubUrl`, `linkedinUrl`, `phoneOrMessaging` when ready; update `productionUrl` to your real domain. |
| Skills & Networking Topics | `src/data/skills.ts` | Edit `level` (`familiar`, `learning`, `practical`, `demonstrated`) and toggle `published: true/false`. |
| Timeline | `src/data/timeline.ts` | Update academic milestones or future roles without editing components. |
| Projects | `src/data/projects.ts` | Add verified projects (e.g., MediPulse or SchoolMarket after auditing their repo, README, and status). |
| Certificates & Documents | `src/data/certificates.ts` | Manage gallery items and verification status (`reported-pending` vs `verified`). |
| UI Localization | `src/i18n/translations.ts` | Update Persian and English labels cleanly. |

---

## How to Add, Remove, or Update Certificates

Because GitHub Pages is static hosting, it cannot persist files uploaded through a web browser. The certificate gallery includes a **local-only browser preview tool** for testing layouts, while permanent updates are made in Git:

1. **Redact private details first**: Before adding any official document (such as the entrance exam rank score sheet or diploma), blur or crop out national ID numbers, home addresses, student IDs, and private QR codes.
2. **Add the image file**: Place the redacted image (`.jpg`, `.png`, `.webp`, or `.svg`) inside `public/images/certificates/`.
3. **Update `src/data/certificates.ts`**:
   - Set `imageUrl: '/images/certificates/your-file.jpg'`
   - Optionally set `downloadUrl` to the same path
   - Change `verificationState` from `'reported-pending'` to `'verified'`
4. **Remove a certificate**: Delete its object from `src/data/certificates.ts` and remove its image file from `public/images/certificates/`.
5. **Future dynamic uploads**: If persistent admin uploads from the website UI are ever required, connect an external object storage service (e.g., Cloudflare R2 / S3) and authenticated API endpoint.

---

## GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` automatically builds, tests, and deploys on pushes to `main`:

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The workflow auto-detects whether the repository is `<username>.github.io` (base `/`) or a project repo `<username>.github.io/<repo>` (base `/<repo>/`).
3. Optional repository variables under **Settings → Secrets and variables → Actions → Variables**:
   - `CUSTOM_BASE_PATH` (e.g., `/` if using a custom domain)
   - `SITE_URL` (e.g., `https://alirezabahrami.dev`)

---

## Notes on References & External Skills

- Reference inspection during architecture planning:
  - `https://maximumasp66915.github.io/` was inspected for clean section navigation, searchable/filterable project showcase, and A4 CV framing.
  - `https://www.ehonarestan.ir/` was verified as the official website for Pouyandegan Vocational High School.
  - `https://moeein.me/` returned **HTTP 504 Gateway Timeout** during inspection, so its visual characteristics were not accessible or fabricated.
- Vercel `react-best-practices` and `web-design-guidelines` principles were applied from public documentation (not installed as local skill packages in this workspace).
- See `docs/GOOGLE_SEARCH_CONSOLE.md` for post-deployment Google Search Console verification and sitemap submission steps.
