# PickBaby Name — Off-Code SEO & Google Ranking Checklist

This checklist covers everything you and your client need to do **outside the codebase** after deploying the website so it gets indexed fast and climbs Google rankings.

---

## 1. Domain, Hosting & HTTPS Setup
- [ ] **Connect the final custom domain** (e.g., `https://pickbabyname.com` or `https://sweetbabynames.com`).
- [ ] **Enforce HTTPS (SSL)** and redirect `http://` -> `https://`, plus `www.` -> non-`www.` (or vice versa) so there is only **one** canonical version.
- [ ] **Configure SPA + Pre-rendered Routing on your host**:
  - The `npm run build` command generates static HTML files in `build/<route>/index.html` (e.g., `build/boy-names/index.html`) AND `build/index.html`.
  - Ensure your host (Vercel, Netlify, Cloudflare Pages, Nginx, or Apache) serves `index.html` inside subdirectories first, and falls back to `/index.html` for unknown routes.
- [ ] **Update the Canonical Domain in Admin / Code if different from `sweetbabynames.com`**:
  - In `/admin` -> **Brand, SEO & Security** -> update **Canonical Site URL** & **Default OG Share Image URL**.
  - Update `public/robots.txt`, `public/sitemap.xml`, `public/index.html`, and `scripts/generate-seo-routes.js` (or build with `SITE_URL=https://yourdomain.com npm run build`).

---

## 2. Google Search Console & Bing Webmaster Tools (Mandatory)
- [ ] **Create / Open [Google Search Console](https://search.google.com/search-console)**.
- [ ] **Add Property** (prefer **Domain property** via DNS TXT record, or **URL prefix**).
- [ ] **Submit Sitemap**: Go to **Sitemaps** -> enter `sitemap.xml` -> click **Submit**.
- [ ] **Request Indexing** for your top priority URLs using **URL Inspection**:
  - `/`
  - `/boy-names`
  - `/girl-names`
  - `/indian-names`
  - `/modern-names`
  - `/zodiac-names`
  - `/blogs`
  - `/about`
- [ ] **Verify `robots.txt`**: Confirm `https://yourdomain.com/robots.txt` is reachable and does not block public pages (only `/admin` and `/api/` should be disallowed).
- [ ] **Import to [Bing Webmaster Tools](https://www.bing.com/webmasters)**: Bing lets you import directly from Google Search Console in 1 click (this also feeds DuckDuckGo & Yahoo).

---

## 3. Analytics & Search Tracking
- [ ] **Set up Google Analytics 4 (GA4)** to track organic search traffic, top landing pages, bounce rate, and popular name searches.
- [ ] **Monitor Search Console Weekly**:
  - Check **Performance -> Search Results** for impressions, clicks, CTR, and average position.
  - Check **Pages (Indexing)** to make sure no important pages are marked *"Excluded"* or *"Soft 404"*.

---

## 4. Content & Long-Tail Keyword Strategy (How You Reach Page 1)
A new domain cannot rank immediately for the broad keyword `"baby names"` because global giants have 15+ years of authority. Instead, build authority in stages:

- [ ] **Target Low-Competition Long-Tail Keywords First** via `/admin` -> **Blogs & Categories -> AI Blog Generator Studio**:
  - Examples:
    - *"Top 50 Sanskrit Baby Boy Names Starting with V (Rohini Nakshatra)"*
    - *"Modern 2-Syllable Hindu Baby Girl Names 2026"*
    - *"Auspicious Twin Boy and Girl Names with Vedic Meanings"*
    - *"Marathi / Regional Baby Names with Meaning"*
- [ ] **Publish 2–4 High-Quality Articles Weekly**: Write for real expecting parents (clear meanings, pronunciation tips, Rashi letters, and internal links to `/boy-names`, `/girl-names`, `/zodiac-names`).
- [ ] **Keep `/admin` Backed Up**: After creating new blogs or names in `/admin`, use **Export JSON** to keep a backup (and if you want new blogs visible to all visitors without a backend database, add them to `src/data/blogsData.js` and rebuild/deploy).

---

## 5. Off-Page SEO, Backlinks & Social Signals
Google uses external links and brand mentions as trust votes:

- [ ] **Create Official Brand Profiles** linking back to your domain:
  - Instagram, Pinterest (create name-meaning pins — Pinterest drives huge parenting traffic!), Facebook Page, X (Twitter), YouTube Shorts / Reels (name pronunciation videos).
- [ ] **Submit to Reputable Directories & Startup Listings** (Product Hunt, Crunchbase, Indian business directories if applicable).
- [ ] **Guest Posts & Parenting Communities**: Share genuinely helpful guides in parenting forums, Quora answers, Medium articles, and mom/dad blogs with natural links back to your relevant collection pages.
- [ ] **WhatsApp & Community Sharing**: Encourage parents to share their Shortlist & Spotlight cards (already built into the site).

---

## 6. Post-Deploy Speed & Rich-Result Checks
- [ ] Run **[Google PageSpeed Insights](https://pagespeed.web.dev/)** on your live URL (check both **Mobile** and **Desktop** scores for LCP, INP, and CLS).
- [ ] Run **[Google Rich Results Test](https://search.google.com/test/rich-results)** on `/` and a `/blogs/<slug>` page to confirm `WebSite`, `FAQPage`, `Article`, and `BreadcrumbList` schemas validate with zero errors.
- [ ] Test link previews in **[OpenGraph.xyz](https://www.opengraph.xyz/)** or by pasting a link in WhatsApp to confirm title, description, and cover image render cleanly.
