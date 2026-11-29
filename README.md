# Vacantra — Where Opportunity Meets Ambition

Job listing website: Next.js 14 (App Router) + MongoDB (Mongoose) + Gemini AI resume checker + admin CMS.

## Quick start
```bash
npm install
cp .env.example .env.local     # then edit values
npm run seed                   # optional: 5 starter articles + 10 DEMO jobs + 6 sample success stories
npm run dev                    # http://localhost:3000   (admin: /admin)
```
Production: `npm run build && npm start` (Node 20.6+). Works on Vercel, Railway, Render, VPS (MongoDB Atlas recommended).

## Environment (.env.local)
`MONGODB_URI`, `NEXT_PUBLIC_SITE_URL` (your real https domain — used in sitemap/SEO), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET` (`openssl rand -hex 32`), `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS`.
Never commit `.env.local`. Set the same variables in your hosting dashboard.

## Emailing subscribers
When you publish a **job** or a **blog post** (new, or a draft you switch to published), every active subscriber gets an email with a link. Each job/post is announced only once, even if you edit it later. Emails include an unsubscribe link.
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `MAIL_FROM` in `.env.local` (see `.env.example`). Without them nothing is sent and the admin list shows a notice. Use `MAIL_DRY_RUN=1` to test without sending. Gmail allows about 500 emails per day; for larger lists use Brevo, Mailgun or Amazon SES. Sending runs in the background, so use a host that keeps the server running (VPS, Railway, Render); on serverless hosts such as Vercel long sends can be cut off.

## Admin (/admin)
- **Jobs**: post/edit/unpublish/delete; fields: title, company, logo, location, work mode, type, category, experience, education, skills, openings, salary, short + full description (markdown), how to apply, apply URL/email, source, **deadline** (jobs auto-hide after it), featured, draft/published.
- **AI quick import**: paste raw text from any job site → Gemini fills the form (review before publishing).
- **Success stories** (home page testimonials: name, role, company, quote, result badge, optional photo, order), **Blog posts**, **Pages** (About, Privacy, Terms, Disclaimer, Cookie, Advertise are built in; create a page with the same slug to override), **Subscribers** (CSV export), **Messages**, **Settings & Ads**.

## Logos / uploads
A company logo is optional: without one, the site shows the company's coloured initials. Upload one in the job form (PNG/JPG/WEBP/GIF, max 2 MB); files are stored in the `uploads/` folder and served at `/uploads/<file>`. Previously uploaded logos can be reused from the picker. On hosts with a read-only or temporary disk (e.g. Vercel) set `UPLOAD_DIR` to a persistent volume, or use a VPS.

## Post a Job (for employers)
Employers cannot post themselves. The /post-a-job page shows your contact details and sends requests to Admin → Messages. Email, phone and WhatsApp number are editable in Admin → Settings.

## Ads / AdSense
Only two reserved placements exist (in-content and sidebar). In Admin → Settings & Ads, assign each to AdSense, Adsterra or Off, and use the master switch to show/hide all ads. AdSense: paste publisher ID and slot IDs, tick “AdSense approved”. Adsterra: paste the banner code and size. Turn placeholders off when live. `/ads.txt` is generated automatically.

## AdSense approval checklist (no one can guarantee approval)
1. Use your own domain with HTTPS (not a free subdomain); keep the site live for a few weeks.
2. Set `NEXT_PUBLIC_SITE_URL`, add the contact email in Settings.
3. Publish 15–25+ original articles (the starter ones are a base — write your own, don't copy).
4. Delete demo jobs: `npm run seed:clear-demo`. Only list real jobs with working apply links; add a short original summary to each rather than pasting copied text.
5. Keep policy pages (already included), About and Contact. Add Google Search Console and submit `/sitemap.xml`.
6. Never click your own ads or ask others to.

## Notes
- Rate limiting is in-memory (per instance); use Redis/Upstash if you scale to multiple servers.
- Resume files are processed in memory and not stored.
- Company logos use image URLs (no upload storage included).

## Image storage (Cloudinary)
Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` in `.env.local` (local) or your host's environment settings (production). Logos and photos then upload to Cloudinary (folder `vacantra`). Without them, images are saved in `./uploads`. Never commit these values to Git.

## Seeding content
- `npm run seed` : demo jobs, 15 articles (5 starters + 10 long-form), sample success stories, rebrand step
- `npm run seed:articles` : articles only
- `npm run seed:pages` : About, Privacy, Terms, Disclaimer, Cookie Policy, Advertise With Us, Editorial Policy and How We Check Jobs (existing pages are kept)
- `npm run seed:pages:force` : overwrite those pages with the latest built-in text

## Visitor statistics
The site counts unique visitors anonymously (no cookies, no IP stored) and shows totals, the WhatsApp share and traffic sources on the admin dashboard. Share buttons add `utm_source` tags so WhatsApp visits are recognised.
