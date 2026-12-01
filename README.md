# Slow Space – massage website

A static website (plain HTML, CSS and a little JavaScript) for a massage practice in Berlin, hosted for free on GitHub Pages. There is no build step: what's in this folder is what goes online.

| Page | File |
|---|---|
| English home page | `index.html` |
| German home page | `de/index.html` |
| Quiet Room events page (EN / DE) | `events.html` / `de/events.html` (event request form, prices on request) |
| Request form (EN / DE) | on the home pages (`#request`); `book.html` / `de/book.html` only forward there |
| Impressum | `impressum.html` |
| Datenschutz | `datenschutz.html` |

## Everyday edits

- **Session lengths and prices, techniques:** edit `treatments.js` (`sessions`). Both languages read from it.
- **Free times on the board:** in `treatments.js`, add lines to `times`, e.g. `{ date: "2026-12-07", slot: "afternoon" }` (morning, afternoon or evening) or `{ date: "2026-12-07", time: "18:30" }`; optional `where: "home"` or `"studio"`. Past times disappear by themselves; an empty list shows "Message me for a time".
- **Districts and Kieze** in "Is your Kiez on my map?" and in the request form: the `districts` list in `treatments.js` (`covered: true` = "yes, I come here").
- **Text on the pages:** edit `index.html` (English) and `de/index.html` (German). Search for `[` to find every placeholder, such as `[NAME]`, `[DISTRICT]`, `[PRICE]` and `[PHOTO]`.
- **Colours:** at the top of `assets/style.css` (`--accent` is the lavender).
- **Photo:** `assets/burhan.jpg` (shown in black and white by the stylesheet). Replace the file to change it.

You can edit any file directly on github.com (open the file and click the pencil icon). The site updates about a minute after you save.

## Session requests (Web3Forms)

Customers request a session in the form at the bottom of the home page (German: `de/`). The request is emailed to you, and you confirm by email or phone.

1. Go to **web3forms.com**, enter the email address where requests should arrive, and copy the **access key** they email you.
2. Paste it into `formAccessKey` at the top of `treatments.js`.
3. Send yourself a test request.

Free plan: 250 requests per month. Until the key is set, the form shows a "not connected yet" message.

## Fonts (self-hosted, for GDPR)

The site uses **Instrument Serif** (headings, regular and italic) and **Inter** (text, 400 and 500). For privacy reasons in Germany they are not loaded from Google. Instead, download them once and put them into `fonts/`:

The font files are already in the `fonts/` folder (`instrument-serif-regular.woff`, `instrument-serif-italic.woff`, `inter-regular.woff`, `inter-500.woff`), reduced to Latin characters. Both fonts use the SIL Open Font License.

Until then, the site falls back to similar system fonts.

## Publishing on GitHub Pages

Repository → **Settings → Pages** → *Build and deployment*: **Deploy from a branch**, branch `main`, folder `/ (root)`. The site appears at `https://<username>.github.io/<repository>/`.

**Own domain (optional):** add the domain under Settings → Pages → *Custom domain*, and create the DNS records your domain provider asks for (GitHub shows them). Tick **Enforce HTTPS**.

## Legal

`impressum.html` and `datenschutz.html` are **templates**. Fill in every `[...]` placeholder and have them checked, for example with a generator such as e-recht24.de or by a lawyer, before the site goes public.

## After changing CSS or JS

The pages load `assets/style.css`, `assets/site.js` and `treatments.js` with `?v=…` at the end. When you change one of these files, change that number in all HTML pages (any new number works, e.g. today's date and time). Visitors' browsers then load the new version straight away instead of an old saved copy.

## Link previews and Google

- Preview images for WhatsApp, Instagram, Telegram etc.: `assets/og-home.png`, `assets/og-home-de.png`, `assets/og-events.png`, `assets/og-events-de.png` (1200 × 630).
- Business details for Google are in a `<script type="application/ld+json">` block in each page head. Update prices there too when they change.
- `sitemap.xml` and `robots.txt` help Google find all pages.
