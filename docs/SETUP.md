# SukhVastu website — setup & handover

## Build

`npm run build` builds the client, renders every route to static HTML
(`scripts/prerender.mjs`), and writes `404.html`, `sitemap.xml` and `robots.txt`.
Each route becomes `dist/<route>.html`, served at `/<route>` (Vercel `cleanUrls`).
Unknown URLs get `404.html` with a real 404 status.

Pages, titles, descriptions and JSON-LD live in `src/data/seo.js`.
Service pages are data in `src/data/servicePages.js`; add one there and it gets a
route, menu entry, footer link, sitemap entry and schema automatically.

## Environment variables (Vercel → Settings → Environment Variables)

| Variable | Example | Purpose |
|---|---|---|
| `VITE_SITE_URL` | `https://www.sookhvastu.com` | Canonical domain (this is already the default) |
| `VITE_GA_ID` | `G-XXXXXXXXXX` | GA4. Tracks `click_call`, `click_whatsapp`, `form_submit` |
| `VITE_LEAD_ENDPOINT` | `https://script.google.com/macros/s/…/exec` | Saves every inquiry to a Google Sheet |

Mark `form_submit`, `click_call` and `click_whatsapp` as key events in GA4.

## Saving leads to a Google Sheet

1. Create a Sheet with headers in row 1:
   `submittedAt, name, phone, area, service, property, mode, time, message, page, utm_source, utm_medium, utm_campaign`
2. Extensions → Apps Script, paste:

   ```js
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
     const d = JSON.parse(e.postData.contents)
     const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
     sheet.appendRow(headers.map((h) => d[h] || ''))
     MailApp.sendEmail(Session.getActiveUser().getEmail(), `New inquiry: ${d.name} – ${d.service}`, JSON.stringify(d, null, 2))
     return ContentService.createTextOutput('ok')
   }
   ```
3. Deploy → New deployment → Web app → Execute as *Me*, access *Anyone*.
4. Put the `/exec` URL in `VITE_LEAD_ENDPOINT` and redeploy the site.

## Domain (brief §7 — do first)

1. Vercel → Project → Domains: add `sookhvastu.com` and `www.sookhvastu.com`; make `www` primary.
2. Hostinger DNS: `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`.
3. `vastu-jet.vercel.app` already sends `X-Robots-Tag: noindex` (`vercel.json`).
   Once the domain is live, you can instead add a 301 redirect from it.
4. Google Search Console: verify by DNS TXT, submit `/sitemap.xml`.

## Content still needed from Prashant

Fill these in `src/data/contact.js`; each is hidden on the site until set:
`email`, `streetAddress`, `postalCode`, `hours`, and the `social` profile URLs
(these also feed schema `sameAs`).

- Course: confirm the ₹99 / ₹1,999 ladder vs certification fees, then set `course.workshop` in `src/data/course.js`.
- Refund terms in `src/data/legal.js` are a conservative draft; confirm before running ads or taking payments.
- Testimonials (with written permission) and blog articles: pages not built yet.
- Expand each service page to 800–1,200 words in Prashant's own voice.
