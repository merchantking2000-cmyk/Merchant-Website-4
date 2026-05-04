# Merchant — Official Website

Official website for **Merchant** (Ricardo Renford Nicholson) · Anthera Music · Nassau  
Built with [Next.js 15](https://nextjs.org) · Deployed on [Vercel](https://vercel.com)

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
merchant-nextjs/
├── app/                    # All pages (Next.js App Router)
│   ├── layout.tsx          # Root layout — fonts, nav, footer, metadata
│   ├── page.tsx            # Home
│   ├── music/
│   │   ├── page.tsx        # Discography
│   │   └── [slug]/page.tsx # Individual release pages (9 singles)
│   ├── bio/page.tsx
│   ├── press/page.tsx
│   ├── tour/page.tsx
│   ├── videos/page.tsx
│   ├── photos/page.tsx
│   ├── shop/page.tsx
│   ├── news/page.tsx
│   ├── contact/page.tsx
│   ├── signup/page.tsx
│   ├── support/page.tsx
│   ├── terms/page.tsx
│   ├── privacy/page.tsx
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Auto-generates sitemap.xml
│   └── robots.ts           # Auto-generates robots.txt
├── components/
│   ├── Nav.tsx             # Top navigation + mobile sheet
│   ├── Footer.tsx          # Footer with newsletter + links
│   ├── NewsletterForm.tsx  # Mailerlite subscription form
│   └── StreamingLinks.tsx  # Streaming platform buttons
├── data/
│   ├── releases.ts         # All 9 singles — add new releases here
│   └── site.ts             # URLs, social links, contacts — edit here
├── public/
│   └── assets/             # Images — artwork, photos, lineage
├── next.config.ts
├── vercel.json             # Redirects + security headers
└── tsconfig.json
```

---

## Deploying to Vercel

**First time:**

1. Push this folder to a GitHub repository (e.g. `merchant-website`)
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repository
4. Vercel auto-detects Next.js — no build settings needed
5. Click **Deploy**

**Add the domain:**

1. Vercel dashboard → your project → **Settings** → **Domains**
2. Add `musicalymerchant.com`
3. Copy the DNS records Vercel gives you
4. Add them at your domain registrar
5. SSL provisions automatically (≈5 minutes)

**Subsequent deploys:**

Push to `main` on GitHub → Vercel rebuilds and deploys automatically.

---

## Updating content

### Add a new single

Open `data/releases.ts`. Copy an existing release object and fill in the new values. The release page at `/music/your-slug` and all navigation updates automatically on the next deploy.

### Add a tour date

Open `app/tour/page.tsx`. Add to the `STAGE_HISTORY` array (or create a new `UPCOMING_DATES` array — the pattern is there).

### Add a news item

Open `app/news/page.tsx`. Add to the `NEWS_ITEMS` array at the top.

### Change contact email

Open `data/site.ts` and update `SITE.email.primary` or `SITE.email.label`.

### Add a social platform

Open `data/site.ts` and add to the `SOCIAL` object. Then reference it wherever needed.

---

## Design system

All colours, fonts, and spacing live in `app/globals.css` as CSS custom properties.

| Variable | Value | Purpose |
|---|---|---|
| `--ink` | `#050403` | Background |
| `--paper` | `#F2EAD6` | Foreground / text |
| `--gold` | `#D4A24C` | Accent |
| `--honey` | `#E5B567` | Hover accent |
| `--crimson` | `#5C1818` | Destructive / alert |

**Fonts** (self-hosted via `next/font`, no FOUT):
- **Bodoni Moda** — wordmark
- **Fraunces** — display headings
- **Geist** — body text

---

## Platforms wired

| Platform | Config location |
|---|---|
| Mailerlite newsletter | `data/site.ts` → `MAILERLITE` |
| Ko-fi tipping + membership | `data/site.ts` → `SOCIAL.ko_fi` |
| Patreon | `data/site.ts` → `SOCIAL.patreon` |
| Discord | `data/site.ts` → `SOCIAL.discord` |
| Spotify embed | `data/site.ts` → `SITE.spotifyArtistId` |
| All streaming links | `data/releases.ts` per release |
| Bandsintown | `app/tour/page.tsx` |

---

## Pending (requires human action)

- [ ] **Terms & Privacy** — have counsel review and replace the placeholder copy
- [ ] **OG images** — replace `/public/og-default.jpg`, `og-home.jpg`, `og-music.jpg`, `og-bio.jpg` with proper 1200×630 designs
- [ ] **Apple touch icon** — add `/public/apple-touch-icon.png` (180×180)
- [ ] **Bandsintown** — claim artist page at [bandsintown.com/claim](https://bandsintown.com/claim), then add real dates to `app/tour/page.tsx`
- [ ] **Shopify** — set up at [shopify.com/starter](https://shopify.com/starter) for the August LP merch launch, then embed buy buttons in `app/shop/page.tsx`
- [ ] **Google Search Console** — verify `musicalymerchant.com` and submit sitemap at `musicalymerchant.com/sitemap.xml`

---

## Tech stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Fonts:** `next/font/google` (Bodoni Moda, Fraunces) + `geist`
- **Images:** `next/image` with Vercel image CDN
- **Hosting:** Vercel (native Next.js support)
- **Email:** Mailerlite
- **Payments / tips:** Ko-fi, Patreon
- **Distribution:** ONErpm
- **PRO:** ASCAP

---

Merchant · Anthera Music · Nassau · 2026
