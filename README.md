# Accredited Interchange — website

Source for accreditedinterchange.com. The site is built in GoHighLevel: in the Accredited Interchange sub-account, under Sites → Websites → **Accredited Interchange**. Each page holds one Custom Code element, and everything else loads from this repo through GitHub Pages. Make changes here, not in GHL.

## How it works

Each page's custom-code embed contains only:

```html
<div id="ai-root" data-page="home"></div>
<script src="https://mylaunchpartner.github.io/accredited-interchange/loader.js"></script>
```

`loader.js` is a tiny stub that loads `core.js` with a cache key that changes every minute. `core.js` fetches `pages/<data-page>.html`, puts it on the page, and runs its scripts (nav, savings calculator, FAQ, the GHL form and the GHL calendar).

## Pages

| Live URL | `data-page` | File | GHL page ID |
|---|---|---|---|
| `/` | `home` | `pages/home.html` | zppNaKK0HX30CsqpM4su |
| `/contact-us` | `contact` | `pages/contact.html` (includes GHL form GTv5oyghEW1j6kvJYelQ; its two-column layout is the form's Custom CSS, kept in `ghl/contact-form.css`) | bF9LBsEUViON4CdCaMFY |
| `/message-received` | `message-received` | `pages/message-received.html` (includes GHL calendar 0NjpVBFobathv2dyZnxF) | B2GyAsZhIE8XAFqgivvW |
| `/specialty-peptide-payment-processing` | `peptides` | `pages/peptides.html` | zy9z9vOPkUSzCpMmAotz |
| `/privacy-policy` | `privacy` | `pages/privacy.html` | GsChR8xUe3enzd04vWPI |
| `/terms-of-service` | `terms` | `pages/terms.html` | HTWoRa8GEP0swGWxEKCf |
| `/about` | `about` | `pages/about.html` | XPc0G6Mb1cL9B4fh1aRU |
| `/ownership` | `ownership` | `pages/ownership.html` | B8rxAKoyyWim4w6CY6bI |
| `/samantha-martinez` | `samantha-martinez` | `pages/samantha-martinez.html` | lXSXtBYotHiKEH75NPOy |

Page titles and meta descriptions are set in GHL (builder → SEO & AI search optimization), not in these files. The loader also strips GHL's section/row padding so pages run edge to edge.

Preview a GHL page before the domain points to it: `https://sites.leadconnectorhq.com/preview/<GHL page ID>?notrack=true`

## High-risk landing pages (SEO, Dec 2026)

Six pages aimed at high-risk keywords, built from the Dec 10, 2026 handoff (plan, wording guide, page copy). Each is a GHL website page with one Custom Code element: paste `seo/embeds/<data-page>.html` into it (crawlable copy, breadcrumb, Service and FAQPage structured data, and the loader).

| Live URL | `data-page` / file | Title tag | Meta description | Share image |
|---|---|---|---|---|
| `/high-risk-merchant-account` (hub) | `high-risk-merchant-account` | High-Risk Merchant Accounts, MATCH-Listed Welcome | Accredited | Turned down or shut down? Get a high-risk merchant account that accepts Visa and Mastercard, even if you're MATCH-listed. RUO, CBD, gaming and more. | `assets/accredited-og-high-risk-merchant-account.jpg` |
| `/match-list-merchant-account` | `match-list-merchant-account` | MATCH List Merchant Accounts: Accept Cards Again | Accredited | On Mastercard's MATCH list? Many processors stop there. We don't. See how we prepare your file for a high-risk account that accepts Visa and Mastercard. | `assets/accredited-og-match-list-merchant-account.jpg` |
| `/peptide-payment-processing` | `peptide-payment-processing` | RUO Peptide Payment Processing & Merchant Accounts | Accredited | Payment processing for research use only (RUO) peptide sellers: what banks review, how to keep your site compliant, and a file we prepare with you. | `assets/accredited-og-peptide-payment-processing.jpg` |
| `/cbd-merchant-account` | `cbd-merchant-account` | CBD Merchant Accounts & Hemp Payment Processing | Accredited | Shut down by your processor? Get a CBD and hemp merchant account that accepts Visa and Mastercard, and see what banks check, from FDA to FTC rules. | `assets/accredited-og-cbd-merchant-account.jpg` |
| `/gaming-merchant-account` | `gaming-merchant-account` | Gaming & Gambling Merchant Accounts | Accredited Interchange | Merchant accounts for online casinos where licensed, sweepstakes, skill games, fantasy sports, bingo and lottery, including MATCH-listed operators. | `assets/accredited-og-gaming-merchant-account.jpg` |
| `/high-risk-industries` | `high-risk-industries` | High-Risk Industries We Serve: Vape, Nutra, Crypto & More | Nutraceuticals, vape, crypto, telemarketing, debt relief, credit repair, ticket brokers, precious metals and more. See what banks look for. | `assets/accredited-og-high-risk-industries.jpg` |

- **Look:** "Option A · Portal", picked by Samantha on Dec 10, 2026 (Design canvas "High-risk hub page style options"): the shared header recolored onto the brand gradient band with the hero, green + indigo stripe, white page, eyebrow labels with the short green rule, light tiles with a colored top bar, navy bands, bordered panels. Styles: `partials/landing.css`, which `core.js` loads only for these pages (the `LANDING` list).
- **Form:** GHL form **(Accred) High-Risk Merchant Review Form for Call Booking** `koHqiV48yaYr1OBuroHz` (duplicated from the Contact Us form Dec 10, 2026, so it keeps the A2P SMS consent text). Fields: Name (full name), Business name, Email, Phone, Industry (new contact field **High-Risk Industry** `BSe3S04ZD06jLZmC6Pfr`), Currently MATCH-listed? (new contact field `oPxfbolma1bec32CSiTN`, Yes / No / Not sure), SMS consent, button "Request my review". On submit: message. The consent's Privacy Policy and Terms of Service links go to accreditedinterchange.com/privacy-policy#sms and /terms-of-service#sms and open in a new window.
  - Its look comes from the form's Custom CSS. **The source of truth is `ghl/high-risk-review-form.css`**: edit it there, then paste it into the GHL form builder (Styles & Options > Advanced > Custom CSS) and Save.
  - `partials/hr-form.html` puts the form wherever a page has the `ai:hr-form` marker (hero card and closing card). The second copy is a plain iframe that GHL's `form_embed.js` sizes on its own. Never add `loading="lazy"` to either (GHL parks iframes off-screen until they load, so a lazy one never appears).
- **GHL pages (live Dec 11, 2026):** website Accredited Interchange, page IDs: hub `H1oik0oCRaRZqCzc9pz8`, MATCH `SAgEbsx4QzkwqD7jC1NR`, peptide `6Du82uAJkKmTexYifocH`, CBD `xq55ccEWTPSsQsMTjwZ4`, gaming `M2i1vOP2anELwVX48kfr`, industries `q0gxc7bdx5ETLNVV4Qyc`. Each holds the page's `seo/embeds/` file in one Custom Code element, with the title, description and share image above set in SEO & AI search optimization.
- **Booking:** both cards (hero and closing) embed the GHL calendar **Accredited Interchange Account Review** (`ICLpyntQSakp6g4nwnk2`). Its form is the high-risk review form above, and in GHL the calendar's Widget order puts the form first (Calendar settings > Form & confirmation), so visitors answer the review questions once, styled by the form's Custom CSS, and then pick a time. Nothing is retyped. The calendar name is public on the widget, so it never says high risk. (Dec 11, 2026 MST.)
- **Wording:** follows the approved wording guide: no rates, reserves, approval odds or timelines, bank or processor names, testimonials, or MATCH removal. Wherever a page says "We've helped MATCH-listed merchants get approved…", it also says "The acquiring bank makes the approval decision."
- **Full width:** like every page, the loader flattens GHL's section, row and column wrappers. Tested inside a padded, width-capped GHL-style container at 1440px and 390px: edge to edge, no sideways scroll.
- **Not done yet:** the header's "Specialty processing" menu still lists only the old RUO page. Add the new pages once they are live in GHL, so the shared header never links to a page that doesn't exist.
- **Share images:** 1200×630, made by `tools/og-high-risk.js` (run with node; Playwright is needed). Set each in GHL → page SEO → social image.
- Preview: `https://mylaunchpartner.github.io/accredited-interchange/?page=high-risk-merchant-account` (or any `data-page` above).

## Booking funnel (book a call)

A one-step GHL funnel for booking a call with the team. The step holds one Custom Code element with the standard embed:

```html
<div id="ai-root" data-page="book"></div>
<script src="https://mylaunchpartner.github.io/accredited-interchange/loader.js"></script>
```

- `pages/book.html`: the booking page. Hero, "What to expect" steps, and the GHL calendar "Accredited Interchange Fit Call" (`0NjpVBFobathv2dyZnxF`, public link https://api.leadconnectorhq.com/widget/bookings/accredited-interchange). To use another calendar, replace the ID in the iframe `src` and `id`.
- It uses the flyer branding from the Accredited Interchange design system (ink `#141433`, indigo `#4F46E5`, green `#16B866`, mint `#3DDC84`) with its own funnel header and footer, not the site nav, so visitors stay on the booking.
- No redirect after booking (decided Dec 10, 2026): visitors see the calendar's own confirmation on the page. The step 2 confirmation page was removed. Other pages share this calendar, so don't change its redirect for this funnel.
- Don't use the class `eyebrow` on this page: `partials/shell.css` hides it site-wide. They use `sec-label`.
- Preview: `https://mylaunchpartner.github.io/accredited-interchange/?page=book`.
- Share image: `assets/accredited-og-book.jpg` (1200×630, "Talk to Accredited."), set on the funnel step in GHL → SEO meta data.

## Partner booking page (book a partner call)

For people who want to talk about becoming an Accredited partner. One GHL page or funnel step with one Custom Code element:

```html
<div id="ai-root" data-page="book-partner"></div>
<script src="https://mylaunchpartner.github.io/accredited-interchange/loader.js"></script>
```

- `pages/book-partner.html`: same layout and branding as `pages/book.html`, with partner copy (portal deal visibility, own lead form, team support) and the GHL calendar "Accredited Interchange Partner Call" (`laRP14al5UymnlQpnwzg`). To use another calendar, replace the ID in the iframe `src` and `id`.
- No redirect after booking: visitors see the calendar's own confirmation.
- Preview: `https://mylaunchpartner.github.io/accredited-interchange/?page=book-partner`.

## Lead funnels (channel partners + internal team)

The partner lead funnels (`/partner-lead-<slug>` and `/partner-lead-<slug>-received`) and the internal team funnel (`/internal-lead`, `/internal-lead-received`) live in `funnels/`. Every one of those GHL funnel pages holds the same embed:

```html
<div id="acl-root"></div>
<script src="https://mylaunchpartner.github.io/accredited-interchange/funnels/loader.js"></script>
```

- `funnels/loader.js` reads the page URL, picks the partner from `funnels/partners.json`, and loads `funnels/lead-form.html` (step 1) or `funnels/lead-received.html` (any URL with `-received`).
- `funnels/partners.json`: one entry per partner slug with the GHL form ID, form name and badge label. The `internal` entry is the Accredited Team form.
- The internal wording (badge, headline, checklist, footer) is in the script at the bottom of each HTML file, under `if (A.internal)`.
- **Adding a partner:** create the GHL form, add the slug to `partners.json`, then clone a partner funnel in GHL and set its step paths to `/partner-lead-<slug>` and `/partner-lead-<slug>-received`. The embed stays the same.
- **Preview:** `https://mylaunchpartner.github.io/accredited-interchange/funnels/?acl-path=/partner-lead-attestly` (any funnel path works, e.g. `/internal-lead-received`).

## Shared parts

The header, footer and contact block are shared across every page. Edit them once here:

- `partials/header.html`: logo, main menu, mobile menu
- `partials/footer.html`: footer columns and legal line
- `partials/nap.html`: company name, legal name, address, phone and email. The loader inserts it wherever a page has `<!--ai:nap-->` (footer, contact, about, ownership), so it matches character for character everywhere.
- `partials/shell.css`: styles for the header and footer

Pages mark where these go with `<!--ai:header-->` and `<!--ai:footer-->`.

## Structured data

`seo/schema-head.html` is the Organization + Person JSON-LD. It lives in GHL under Websites → Accredited Interchange → Settings → Head tracking code. Edit it here first, then paste it into GHL.

## Blog

The GHL blog site "Accredited Interchange Blog" is at accreditedinterchange.com/blog. The author is Samantha Martinez, linking to /samantha-martinez. Categories: From the Owner, Payments Guides, Industry Guides, Payroll & Insurance, Arizona Business.

The blog home (and its category pages, which share the template) has one Custom Code element above GHL's Blog Posts element, with `data-page="blog"`. `pages/blog.html` adds the site header, the blog hero with category links, a statement-review call to action and the footer, and restyles GHL's post list into cards (newest post featured, keyword tags hidden, dates shown as "Oct 22, 2026"). New posts still come from GHL automatically. The footer block is marked `data-ai-append-body`, so `core.js` moves it to the end of the page, below the post list. Individual post pages (`/post/<slug>`) use `pages/post.html` (Dec 16, 2026): the GHL blog-post template holds one Custom Code element with `data-page="post"` above GHL's Blog Content element (core.js also maps `/post/*` to `post`). It adds the site header, a dark title band (breadcrumb, title, author, date, read time) built from GHL's own title/category/date, styles the article as a white card with the cover on top, hides GHL's tags, author box and back links, and appends an author box, the statement-review call to action and the footer.

## Making a change

1. Edit the page file in `pages/` and commit to `main`.
2. GitHub Pages republishes in about a minute. Visitors see it within about 10 minutes, depending on cache.

## Preview without the live site

`https://mylaunchpartner.github.io/accredited-interchange/?page=peptides`

## Assets

Logos are in `assets/`. Add Samantha's headshot as `assets/samantha-martinez-accredited-interchange.jpg`; the home, about and author pages show it automatically, and show "SM" initials until it exists. Pages load the logo from `assets/ai-logo-mark.png` on GitHub Pages, so nothing depends on Webflow.

## SEO

- **Crawlable copy:** the page HTML that GHL serves would otherwise be empty, because each page loads from here with JavaScript. `seo/embeds/<page>.html` is the full Custom Code embed for each GHL page. It holds a plain copy of the page text and page-level structured data (breadcrumbs, services, FAQ), and `core.js` swaps in the designed page on load. After changing a page's copy, run `python3 tools/build-seo-embeds.py` and paste the changed embed into that page's Custom Code element in GHL.
- **Share images:** `assets/accredited-og-home.jpg` and `assets/accredited-og-peptides.jpg` (1200×630), set in GHL → SEO & AI search optimization → Images.
- **Site-wide schema** (Organization, Person) stays in `seo/schema-head.html`, pasted in GHL's head tracking code.

## Photos

Licensed from Envato: hero `assets/hero-merchant-register.jpg` ("Woman Calculates Finances in Stylish Clothing Store"). `merchant-counter-tap.jpg` and the three `ruo-*.jpg` photos are the same Envato photos used on starfipay.com.

Payroll page (`/payroll-services`, `pages/payroll.html`): `payroll-hero.jpg` ("Smiling Colleagues Reviewing Laptop Data in Cafe"), `payroll-team.jpg` ("Smiling Teamwork in a Bright Workshop"), `payroll-owner.jpg` ("Smiling Restaurant Owner Works at Laptop"). Business insurance page (`/business-insurance`, `pages/insurance.html`): `insurance-hero.jpg` ("Man in Overalls on Phone by Delivery Van"), `insurance-mechanic.jpg` ("Smiling Mechanic Poses Confidently in Auto Repair Shop"), `insurance-advisor.jpg` ("Business Meeting in a Modern Cafe"). All licensed from Envato on Nov 19, 2026. Share images: `accredited-og-payroll.jpg`, `accredited-og-insurance.jpg`.

## Design

Layout matches starfipay.com; styling keeps Accredited's own identity: Space Grotesk headings, Inter body, brand colors from the Accredited design system: indigo `#4F46E5` for actions (hover `#3730A3`), ink `#141433` for dark bands, green `#16B866` for rules and payroll, mint `#3DDC84` for accents on dark (aligned Dec 11, 2026). Avoid pill labels above headings, colored words inside headlines, glow gradients, scroll-in animations and graph-paper backgrounds.

## Favicon (Dec 18, 2026)
`assets/favicon-192.png` (also 48/96/512 PNG and `favicon.ico`), the white logo mark, thickened to read at 16px, on navy (#0B1F44). Set as the Favicon URL in GHL in two places: the website "Accredited Interchange" (Settings > Website details > Favicon URL) and the blog site (Blogs > blog > ⋮ > Settings > Advanced settings > Favicon URL). The blog site was renamed "Accredited Interchange Blog" in the same screen. Before this, every page used GHL's default `stcdn.leadconnectorhq.com/funnel/icon/favicon.ico`, which is blank, so Google showed a globe. All 26 Accredited funnels were set the same day (Funnel > Settings > Favicon URL > Save). Standing rule (Samantha, Dec 18, 2026): every new Accredited website, blog or funnel gets this favicon. Not the Neesis Pay website. Details: accredited-docs claude/site-favicon.md.

## Start here hub (Dec 18, 2026)
accreditedinterchange.com/start: a link-in-bio style page like mlpgo.com, in Accredited branding (`pages/start.html`, data-page `start`). GHL website page "Start Here" (page builder `6CNylW4EJdyReqvSox7J`, path `/start`) holds the standard embed. No site header, so it works as a bio/QR link.
- Two main buttons: **Book a merchant call** → /book-a-call-with-accredited, **Book a partner call** → /partner-call-with-accredited.
- Then: payments, high-risk, payroll, insurance; high-risk industry pages; blog; call (928) 440-0677 (GHL "Accredited Main Line") and support@accreditedpci.com.
- Every link carries `utm_source=start&utm_medium=link&utm_campaign=hub`.
- **Instagram bio link:** `https://accreditedinterchange.com/start?utm_source=instagram&utm_medium=bio`. A script on the page passes any incoming UTMs through to every link (adds `utm_campaign=start-hub` if none), so the booking pages credit Instagram, not "start". With no UTMs, links keep `utm_source=start`.
- SEO title "Accredited Interchange | Start Here", description set in the builder.
