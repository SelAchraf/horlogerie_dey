# Horlogerie Dey — Design System

## 1. Design direction

Primary style: **Classic heritage** (D-053), built on Horlogerie Dey's crown logo.

The site should feel like an old Algiers watchmaker's house: navy and gold, engraved capitals, framed plates and fine double rules, calm and confident. It must remain a usable commerce interface first; ornament is limited to rules, frames and the crown, never to texture, gradients or flourishes over content.

## 2. Brand identity

The supplied logo (`client/public/brand-new/logo.jpg`: a gold crown, an "OR" band and "DEY" on navy fabric) is the source of truth. The variants below were cut from it without redrawing (owner request, 2026-12-01), with the fabric removed and the black "OR" script knocked out to transparency, so the ground shows through it:

| File (`client/public/brand/`)             | Content                             | Use                                                       |
| ----------------------------------------- | ----------------------------------- | --------------------------------------------------------- |
| `dey-emblem-gold.png` (336×374)           | Full artwork, original gold         | Dark grounds: large brand moments                         |
| `dey-emblem-primary.png` / `-surface.png` | Full artwork, flat navy / parchment | Light grounds, the order PDF / dark grounds in one colour |
| `dey-crown-gold.png` (336×207)            | Crown only, original gold           | The lockup, the collapsed admin rail, icons               |
| `dey-crown-primary.png` / `-surface.png`  | Crown only, flat navy / parchment   | One-colour uses                                           |
| `dey-icon-512.png`                        | Gold crown on a transparent square  | Large tab icon                                            |

Browser icons (D-050 files, regenerated from the gold crown): `favicon.ico` (16/32/48, transparent), `favicon-32.png` (transparent), `apple-touch-icon.png` (180×180 on navy `#16213B`, because iOS fills transparency with black). The share card `images/share-card.jpg` (1200×630) is the gold emblem and the wordmark on navy inside a double gold rule.

Use them through `components/ui/Logo.tsx`:

- **Lockup** (default): the gold crown beside the wordmark "HORLOGERIE DEY", set in Marcellus capitals with wide tracking (0.22em). The wordmark is text, so it takes the ground's colour: navy on light grounds (`tone="light"`), parchment on navy (`tone="dark"`). Sizes `sm` / `md` / `lg`. It stays Latin (`dir="ltr"`) in both languages.
- **Stacked lockup** (`stacked`): the crown above the whole "HORLOGERIE DEY" wordmark at one size, about 155 px wide, for narrow places (the admin sidebar).
- **Mark** (`mark`): the crown alone, where the lockup does not fit.
- **Emblem** (`emblem`): the full artwork, gold on navy, navy on light grounds.

The Arabic store name is **ساعات الداي** (settings and Arabic copy); the Latin wordmark is never transliterated.

### Palette

Navy and gold are sampled from the logo (fabric median `#191C2D`, gold mean `#E7B431`), then tuned for UI use.

| Token                            | Hex                               | Role                                                                 |
| -------------------------------- | --------------------------------- | -------------------------------------------------------------------- |
| `primary`                        | `#16213B`                         | Dey navy: headings, primary buttons, dark bands, focus ring          |
| `primary-deep`                   | `#0C1427`                         | Deeper navy: footer, overlays, hover on navy                         |
| `accent`                         | `#D6A73A`                         | Crown gold: rules, frames, markers, badges and text **on navy only** |
| `accent-soft`                    | `#F0E2BD`                         | Pale gold: selection, quiet highlights, gold text on navy            |
| `surface`                        | `#F7F2E6`                         | Parchment page ground                                                |
| `ink`                            | `#161A27`                         | Body text                                                            |
| `muted`                          | `#5D6170`                         | Secondary text                                                       |
| `line`                           | `#E2D8C3`                         | Hairlines and borders                                                |
| `success` / `warning` / `danger` | `#2E6B47` / `#8A5A12` / `#9B3628` | Status text and borders                                              |

Measured contrast (WCAG 2.x): ink on surface 15.5:1; primary on surface 14.3:1; muted on surface 5.5:1, on white 6.2:1, on accent-soft 4.8:1; success / warning / danger on surface 5.7 / 5.3 / 6.4:1; surface on primary 14.3:1; accent on primary 7.2:1 (8.3:1 on primary-deep); accent-soft on primary 12.4:1; surface at 70% opacity on primary 7.6:1. **Gold on parchment is 2.0:1**: never use `text-accent` on a light ground; use navy text with a gold rule or marker instead.

## 3. Typography

| Role                                | Latin (French)                                                                                   | Arabic                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Display / headings (`font-display`) | **Marcellus** 400 — Roman inscriptional capitals, the same family of letter as "DEY" in the logo | **Amiri** 700 — a classical naskh, the heritage counterpart         |
| Body / UI                           | **Source Sans 3** 400 / 500 / 600 — humanist, very legible at small sizes                        | **IBM Plex Sans Arabic** 400 / 500 / 600 (kept: proven at UI sizes) |

All four are loaded from Google Fonts in `client/index.html`.

Rules:

- Marcellus has one weight: `.font-display` sets `font-synthesis-weight: none`, so weight utilities never fake a bold; hierarchy comes from size, case and colour.
- Arabic headings use Amiri bold with `line-height: 1.4`, set in `index.css` for `html[lang='ar'] .font-display`, because naskh letters are taller than Latin capitals.
- Uppercase with tracking only for short Latin labels (brand line, badges, eyebrow labels); never on Arabic (tracking breaks the joining, `index.css` resets it).
- Readable body sizes and form labels; no tiny text for important product information.

Implemented scale (`client/src/styles/index.css`): `text-display-1` (hero) to `text-display-4` (card and block titles), fluid between phone and desktop and a step calmer than before, because Marcellus sets large for its size. Display figures are lining.

## 4. Layout and composition

- Generous but purposeful whitespace; strong, symmetric alignment (centred headings, centred card text).
- Bands alternate grounds so sections read as plates: navy, parchment, white, parchment, white, navy.
- Thin separators and restrained borders. The heritage ornaments are only: the **double gold rule** (`border-double` 3px in `accent`: under the header, above the footer, around the commitments and the story plate), the **crown ornament** (`components/ui/Ornament.tsx`: two gold hairlines meeting the crown, under section titles) and the **arch** (`rounded-t-full`: the collection windows).
- Product photography is the main visual asset; consistent ratios within a collection (4:5 cards).
- Keep navigation, filters, cart, and checkout immediately understandable.
- Avoid heavy shadows, glass effects, decorative gradients, textures and flourishes over content.

Implemented rhythm: `py-section` between home sections, `pt-page` at the top of a page, and the layout adds the space above the footer (a page ending on a full-bleed band sets `data-flush-end`, at every width). One soft shadow token, `shadow-lift`, is kept for floating panels (menus, magnifier, search results); cards have none.

### Home page (D-053)

1. **Frontispiece** (`HomeHero`): the house photograph (`hero-home`, a cognac strap on navy felt) fills the whole band (`object-cover`), under a `primary-deep` scrim: on phones it fades from the top, where the copy sits, so the strap shows below the button; from `lg` it fades from the reading start (left in French, right in Arabic) and the copy sits at that side, vertically centred. The copy: a gold eyebrow "Horlogerie à Alger" with a short rule, the `text-display-1` title, a short double gold rule, the subtitle and the gold shop button. Amended 2026-12-01 (owner request; the photograph was in a 4:5 arch).
2. **Commitments** (`Commitments`): small-caps label, then three numbered items (I, II, III in Marcellus) between a double gold rule, hairline-separated columns from `sm`.
3. **Collections** (`CollectionsArcade`, replaces the D-028 ring): white band, centred heading with "Voir tout", arched 3:4 windows with the name and count below. Swipeable snap row on phones; 3 / 4 / 5 per row from `sm` / `lg` / `xl`, an incomplete last row centred.
4. **Selection**: the product grid under a centred heading (D-038 unchanged).
5. **Brands** (`BrandRegistry`, replaces the marquee): white band, a still register of logos in hairline cells (2 / 3 / 6 per row, an incomplete last row centred), grey at rest, colour on hover or focus.
6. **The house** (`HouseStory`, last, flush with the footer): navy, a plate framed by a double gold rule with the gold emblem, the story, the shop address with a Maps link ("Nous rendre visite") and "Notre histoire" while the About page is published.

## 5. Components

Define reusable tokens and components for:

- Header/navigation and mobile navigation (D-053 layout): one sticky row on parchment over a double gold rule; the menu at the reading start, the crown lockup centred, the language switcher and the cart at the end. On phones the menu button sits at the start and the drawer slides in from that side. Storefront menu (D-036): Accueil · Boutique · Genre ▾ · À propos (only while the ABOUT page is published), then the language switcher and the cart. "Genre" is a button that opens a panel (desktop) or an accordion (mobile drawer) with Homme, Femme, Mixte, Enfant, each linking to the shop filtered by `?gender=`. Boutique stays highlighted on the shop, category and product pages; the Genre button is never highlighted, the selected gender is marked inside the panel (forest text, champagne dot). Ivory panel with a hairline border under the header, fade and 6 px slide in ≤ 200 ms, none under reduced motion.
- Announcement strip (only for real, current information).
- Buttons and links.
- Product cards (D-053): a white plate with a hairline border; on hover or focus a gold inner frame is drawn 8 px inside and the photograph eases in by 2% (no lift, no shadow). Brand in tracked small capitals, name in the display face, price, all centred. One badge at most, top start corner of the photo (11 px, medium, tracked upper case): "Épuisé" on parchment with a hairline border, or, while in stock and published within the last 30 days, "Nouveau" on navy with a gold border and pale gold text (D-038). Out of stock wins.
- Product gallery.
- Price and stock indicators.
- Category/collection tiles.
- Search and filter controls.
- Cart line items.
- Checkout fields and order summary.
- Alerts, toasts, dialogs, and confirmation states.
- Footer (D-053): navy (`primary-deep`) under a double gold rule; the lockup in parchment, gold small-caps column headings and icons, parchment links at 80% that turn full on hover, the language switcher in pale gold.
- Admin tables, forms, status labels, and dashboard metrics.

Components must have accessible focus, hover, disabled, loading, and error states as appropriate.

## 6. Buttons and actions

- Primary action: navy surface with parchment text.
- Secondary action: navy outline on light grounds.
- Gold (`accent` variant, navy text, 7.2:1) is the primary action on navy grounds and the emphasis colour; it is not used for every button.
- WhatsApp appears only as a contact link (D-034), never as an order action.
- Do not use ambiguous labels such as "Continue" when a more specific action is possible.

## 7. Photography and imagery

- Prefer genuine, high-resolution product images supplied or approved by the store.
- Maintain consistent lighting, cropping, and backgrounds across product images.
- Use macro/detail images where they communicate craftsmanship.
- Do not fabricate watch branding, specifications, or product details.
- Use optimized modern formats and responsive image sizes.
- Provide meaningful alt text.

## 8. Motion

Calm and short (D-053): things settle, they do not perform.

- Tokens: `--ease-out-soft` `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (gentle deceleration, no overshoot) and `--ease-in-out-soft` `cubic-bezier(0.45, 0, 0.55, 1)`, mirrored by `EASE_OUT` / `EASE_SOFT` in `components/motion/ease.ts`, which every Framer Motion transition imports (no hard-coded curves).
- One block entrance, `components/motion/FadeIn.tsx`: fade in while rising 14 px over 0.6 s, once, when in view; siblings stagger by 60–100 ms.
- Product grids (`useStaggeredReveal`, D-032 calmed): the same 14 px rise, 80 ms stagger per batch on desktop; a plain fade on phones and touch screens.
- The crown ornament's hairlines draw outwards from the crown (0.8 s) the first time they are seen. The hero photograph settles from a 4% zoom (1.2 s).
- Hover: colour changes, a drawn underline (`link-draw`), the gold inner frame of cards and arches, images easing in by 2–3%. Buttons rise 1 px.
- Nothing moves on its own: no carousel, marquee, parallax or scroll-linked motion.
- Respect `prefers-reduced-motion`: every entrance starts in its final state, and the global rule in `index.css` cuts transitions to 0.01 ms (spinners keep turning).
- Keep interaction responsive on lower-powered mobile devices (opacity and transform only).

## 9. Responsive behavior

Design and verify at mobile, tablet, and desktop widths.

- Mobile: compact navigation, usable product cards, simple checkout, reachable actions.
- Tablet: balanced grids and spacing.
- Desktop: editorial composition, generous image presentation, clear product discovery.
  Do not simply shrink desktop layouts.

## 10. Localization and direction

- French uses LTR.
- Arabic uses RTL.
- Direction must be applied at the page/layout level and supported by components.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`) rather than left/right assumptions.
- Mirror directional icons only when their meaning is directional.
- Ensure number, price, phone, and address formatting remains legible in both languages.
- Avoid mixing language strings directly into components; use a localization strategy.

## 11. Accessibility

- Maintain WCAG-conscious contrast.
- Provide visible keyboard focus.
- Label all form controls.
- Use semantic landmarks and heading order.
- Ensure dialogs and menus are keyboard accessible.
- Do not communicate status through color alone.

## 12. Design acceptance checklist

- Brand colors and logo are used consistently.
- Typography is readable in both languages.
- Arabic RTL and French LTR are verified.
- Product imagery is consistent and optimized.
- All key flows work on mobile.
- Focus, hover, disabled, loading, and error states are designed.
- Animations respect reduced-motion preferences.
- Checkout remains clear and trustworthy.

## Information pages and FAQ (D-037)

- One reading column (~68ch) on the parchment page: display-font title (no "last updated" date), then a hairline rule and the content. `##` titles in the display font (navy), `###` in semibold navy, list markers in gold, links navy with a gold hairline that turns into the drawn underline on hover.
- Pages with three or more `##` sections get "Sur cette page": a sticky list beside the column from `lg` (start border, gold on hover), and a bordered box under the title on smaller screens. Logical properties throughout, so the list sits on the left in Arabic.
- Each page ends with a discreet "Autres pages" row (small caps label, link-draw links) to the other published pages. The ABOUT page has no header photograph (removed at the owner's request, 2026-11-22).
- FAQ: optional intro in a larger muted size, a search field with a leading icon and a clear button, then an accordion of hairline-separated rows; each question is a display-font button with a gold plus that becomes a minus; answers open with a height and opacity transition (220 ms, none under reduced motion). An empty search shows a dashed box with the message and a clear button. Below, "Vous n'avez pas trouvé votre réponse ?" in a white panel with a gold start border and the store's WhatsApp, e-mail and phone links styled like the footer's.
- Shipping: an "Indicative delivery fees" section with a wilaya search and a bordered table (sticky header, code + wilaya, home and pick-up fees in DA, "Non proposé" where there is no pick-up point), scrolling inside its box.
