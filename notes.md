# The Crafty Cookie — design concept notes

**Unofficial design concept. Not affiliated with The Crafty Cookie.**

- **Live demo:** https://raw.githack.com/thanhvd1403/crafty-cookie-concept/main/index.html
- Source repo (public): https://github.com/thanhvd1403/crafty-cookie-concept — `index.html`, `styles.css`, `app.js`, `data.js`, `assets/`, `notes.md`
- GitHub Pages address for the same repo: https://thanhvd1403.github.io/crafty-cookie-concept/ — Pages was still queued behind GitHub's build queue when this was submitted, so the working link to open right now is the first one. Both serve identical files from the same repo; the repo is public and permanent.

---

## 1. Sources used (everything on the page comes from one of these)

| Source | What I took from it |
|---|---|
| `https://bakesy.shop/b/the-crafty-cookie` (the bakery's own shop) | Business name, "Custom cake artist" positioning, logo/avatar, 245 ratings, the "Did you know we have Layaway?" line, About bio, Capabilities & Pricing block, Policies (order minimum $40, typical deposit 50%, typical lead time 1 day), every price shown on the home page |
| `.../category/cakes`, `/cupcakes`, `/cake-pops`, `/cookies`, `/gluten-free`, `/party-items`, `/offerings`, `/fall-collection`, `/holliday-rolls` | The whole menu: 48 items, exact names and prices, and the two notes about cupcakes and sugar cookies |
| `.../gallery` | All 119 product photos (downloaded to `assets/gallery/`) and the announcement "I will no longer be taking orders for decorated sugar cookies / Only printed ones" |
| `.../reviews` | The 18 customer reviews shown, verbatim, with reviewer names and "Verified Order" tags |
| `.../faqs` | The house rules + the one FAQ entry the bakery has actually written |
| The shop's own "Follow us" links | Instagram `thecraftycokie72`, Facebook `thecraftycookie72`, TikTok `@the_crafty_cookie` |

Everything was captured on **30 December 2026**.

### Business details, and where they come from
- **Address 435 Riviera Rd, Mount Nebo, WV 26679** and **telephone (304) 619-5070** — the phone is the shop's own Contact button (`sms:+13046195070`); the street address is the business address registered with the West Virginia Secretary of State (entity 531346, sole proprietorship, effective 1 March 2022), which matches the shop's "Mount Nebo, West Virginia" location.
- **"Run by Jennifer"** — reviewers on the shop's own reviews page name her repeatedly ("Jennifer did not disappoint", "Jennifer is an exceptional baker").

### What I could NOT verify, and what I did about it
- **No standalone availability calendar URL exists.** `bakesy.shop/b/the-crafty-cookie/availability` falls back to Bakesy's marketing page, and the shop's visible navigation has no calendar link. Availability lives *inside* booking in the Bakesy app. So the availability call-to-action points at the shop itself rather than inventing a URL. If the bakery wants a separate "check availability" button, that URL needs to come from them.
- **Opening hours were left off the page.** The shop publishes none. Third-party directories disagree (one lists Thu–Sat 7am–7pm, another lists Mon–Fri 8am–4pm). Rather than print a number that might be wrong, the page says hours aren't published and sends people to call or text.
- **The "shed"** is real — the reviews mention it ("either personal orders, or from the shed"), the shop's own Facebook-style updates talk about the shed being open, and the map listings place it at the Riviera Road address. What I could *not* verify is its schedule today, so the shed section deliberately carries no hours.
- **No individual product URLs.** A product page is `/b/<shop>/products/<id>` and the ids only exist inside the JavaScript storefront, which sits behind a visitor/browser check. I did not bypass that check, so every "Order" button goes to the matching **category page**, which is the deepest link I could confirm works. Category links were checked: all nine plus the shop, gallery, reviews and FAQs return HTTP 200.
- **Social links**: the three profiles are the ones the shop itself links. Instagram answers 429 and Facebook 400 to a scripted request from this server (their bot walls) — that is not a broken link, they open normally in a browser.
- **Reviews** are the 18 most recent of the 245 ratings; the rest are on the shop's reviews page. Typos and all-caps are left exactly as customers wrote them.
- Two prices are shown as "from" because the shop itself lists them as "Starting at". Where a category has no price list of its own, its note is quoted instead.

---

## 2. Main design decisions, and why they fit *this* bakery

**Palette from the logo, not from a template.** The bakery's avatar is a rose-and-buttercream mark on white. Sampling it gives rose `#d08393`, butter `#fde8bd` and cocoa `#4b2412`; the whole site is built on those three plus a warm paper ground. Nothing on the page uses a colour that isn't in her own logo or her own photographs.

**One baker, so the page is written like a person.** The baker's own bio ("Mother · wife · Mimi · sugar artist") is the pull-quote in About, and her own wording is quoted rather than paraphrased wherever it exists — including lines like "Everything must be picked up at the crafty cookie we do not deliver EVER." A bakery that answers its own texts does not need corporate voice; the site keeps hers.

**Fraunces + Karla, but doing actual decorating work.** A high-contrast display serif with a real italic gives the headlines the feel of hand-piped lettering, and the italic is used as the accent (never as a subtitle cliché). The hero headline is set in three stacked lines with an italic middle line sitting on a buttercream highlight — the underline is a *block of buttercream*, not a rule. Circular photo frames echo the round logo badge and the round cakes; a dashed-border "stamp" carries the bakery's grease-pencil energy.

**The menu is the product, so it is the biggest thing on the page.** 48 real items, filterable by the bakery's own nine categories — the same category names and spelling she uses (`Cake's`, `Holliday Rolls`), so it feels like her shop, not a redesign of her shop. Every card links to the matching Bakesy category, so the demo never becomes a dead end.

**Two ways in, stated plainly.** The research turned up something a generic bakery template would miss: there is a custom-order business *and* a roadside shed that sells whatever came out of the kitchen that morning. The page treats those as two doors, side by side, because that is what the reviews actually praise ("we were able to stop and shop additional goodies while picking up our cake! The pepperoni rolls and cookies are soooo good!").

**Bakesy stays the till.** No cart, no checkout, no "book now" form, no admin, nothing that could drift into being an order system. Every transactional control is an outbound link to the shop, and the hero says so out loud: "Orders, deposits and pickup are handled by the bakery in Bakesy. Nothing is sold on this page." What the independent site adds is everything Bakesy can't give her: her logo at full size, her gallery, her voice, her reviews, and a page that loads like a shopfront instead of a form.

**Phone-first, and quiet.** Tap targets are ≥44px, the gallery is a lazy-loaded grid, the review rail is a snap scroller, the lightbox traps focus and supports Escape/arrow keys, the nav collapses under 900px and the whole thing respects `prefers-reduced-motion`. There is no analytics, no cookie, no font-tracking pixel, no localStorage — nothing on the page collects a visitor's data.

**Demo hygiene.** `noindex, nofollow, noarchive` is in the head; the required "Unofficial design concept. Not affiliated with The Crafty Cookie." note is a permanent dark strip at the top of every screen and is repeated in full in the footer, which also states that the photos, prices, reviews and copy belong to The Crafty Cookie.

---

## 3. Assets that need permission before this goes near a live domain

| Asset | Owner | Permission needed |
|---|---|---|
| The logo / avatar (`assets/crafty-cookie-logo.jpg`) | The Crafty Cookie | Yes — trademark + logo use |
| All 119 gallery photos (`assets/gallery/*.jpg`) | The Crafty Cookie | **Yes, definitely.** These are her product photos, some showing customers' children's names and events; they are used here only to demonstrate the layout |
| Customer reviews and reviewer names, incl. photos of named occasions ("Liam's monster trucks", "Hannah's 15th birthday") | Individual customers | Yes — republishing personal names alongside a commercial pitch |
| Menu item names and prices | The Crafty Cookie | Yes, plus they must be re-checked before publishing — they change |
| FAQ text, rules, pricing block, bio | The Crafty Cookie | Yes |
| Business address and phone number | The Crafty Cookie | Yes — it is a home-based business address |
| Social profiles (Instagram / Facebook / TikTok) | The Crafty Cookie | Links only; no content scraped from them |
| Typefaces | Fraunces (Undercase Type) and Karla (Jonathan Pinhorn) | Free under the SIL Open Font License — no permission needed, self-host if preferred |

The photos are the sticky one: they are low-resolution (400×400) copies of the shop's own gallery images. For a real launch she would want to supply originals.

---

## 4. Technical notes

- Static site — `index.html`, `styles.css`, `app.js`, `data.js`, `assets/`. No build step, no framework, no dependencies, no trackers.
- All 48 menu items plus 18 reviews and 9 FAQs live in `data.js` as plain JSON, so the bakery can update a price without touching the layout.
- Links verified 30 December 2026: 13 of 13 Bakesy URLs return 200 (see section 1).
- The concept opens fine without JavaScript (a plain list of Bakesy links is shown) and without CSS (semantic HTML).
- Screenshots were not embedded; the live link is the demonstration.
