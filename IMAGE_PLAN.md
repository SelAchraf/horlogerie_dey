# Horlogerie Dey — Image Plan

Plan for the non-product images on the storefront (D-053). Products have their own photos and are not covered here. The template's two photographs (`hero-home`, `collection-fallback`: green felt, champagne linen) were replaced on 2026-12-01 by generated images made from the prompts below. The category pictures are still the template's and await the owner's decision.

## Read this first: what these images may show

`PRODUCT.md` promises authentic branded watches, and its "Evidence on Hand" section forbids fabricated lifestyle or editorial brand photography. `docs/DESIGN.md` §7 forbids fabricated watch branding and product details. A generated picture of a watch would show a watch the store does not sell, on a site whose main promise is authenticity.

So every prompt below follows one rule: **no watch dial, no brand name, no logo, no numbers and no readable text anywhere in the frame.** The images show the world around a watch (straps, a watch roll, a case back, a loupe, a box, a sleeve cuff, light on a table), never a product a customer could ask to buy.

Two consequences:

- These images are atmosphere, not evidence. They must never be captioned or laid out as if they showed stock.
- Each prompt also works as a shot list. If the owner can photograph the same scenes with real pieces, those photos should replace the generated ones, and then real watches may appear in them.

The owner approved generated atmosphere images with no watches, brands or text on 2026-12-01; `PRODUCT.md` "Evidence on Hand" records it. Real product photos remain the only product evidence.

## Shared visual style (paste before every prompt)

All images must look like one afternoon in one room, shot by one photographer, and sit naturally on the site's navy with gold accents, as in the home hero: navy ground under the parchment header, gold accents. Use only the palette from `docs/DESIGN.md` §2:

| Role       | Hex       |
| ---------- | --------- |
| Dey navy   | `#16213B` |
| Deep navy  | `#0C1427` |
| Crown gold | `#D6A73A` |
| Pale gold  | `#F0E2BD` |
| Parchment  | `#F7F2E6` |
| Hairline   | `#E2D8C3` |
| Ink        | `#161A27` |

```
STYLE: Editorial still-life photography for a heritage watch house in Algiers.
One consistent set: a table covered in Dey navy wool felt (#16213B) falling
into deep navy shadow (#0C1427), with parchment linen (#F7F2E6) whose folds and
seams read as pale hairline beige (#E2D8C3), and small accents of polished
crown-gold brass (#D6A73A) catching pale gold highlights (#F0E2BD), plus cognac
leather. The darkest tones are ink navy (#161A27), never pure black. Single
natural light source: a tall window on the left, late afternoon, soft and
directional, long gentle shadows falling to the right, no flash, no studio rim
light. Calm, quiet, precise mood. Shot on a medium-format camera with an 80mm
lens at f/4, shallow depth of field, fine natural film grain, true-to-life
colour, slightly matte shadows, no HDR, no glow, no lens flare. Generous empty
space. Real materials with visible texture.

NEVER INCLUDE: any watch dial or watch face, brand names, logos, lettering,
numbers, readable text, engraving, people's faces, jewellery other than what is
described, gold glitter, bokeh sparkles, reflections of a studio, gradients,
illustration or 3D-render look, cluttered props, any green (green felt,
forest-green, olive, teal), champagne or rose-gold tones.
```

## Summary

| #   | File                  | Where                                                            | Ratio  | Supply at least (px) | Status                                        |
| --- | --------------------- | ---------------------------------------------------------------- | ------ | -------------------- | --------------------------------------------- |
| 1   | `hero-home`           | Home hero, full-bleed background (D-053, amended 2026-12-01)     | 4:5    | 1856 × 2320          | Done 2026-12-01                               |
| 2   | `collection-fallback` | Collections arcade arch, for a category without its own picture  | 3:4    | 960 × 1280           | Done 2026-12-01                               |
| 3   | `share-card.jpg`      | Link preview on WhatsApp, Facebook, Instagram                    | 1.91:1 | 1200 × 630           | Done 2026-12-01 (emblem and wordmark on navy) |
| —   | `categories/*`        | Collections arcade and category pages (one picture per category) | 3:4    | 960 × 1280           | **Awaiting owner decision** (see below)       |

Statuses: **Replace** (template image still in use), **Generated (date)** (new source in `client/image-sources/`, not yet swapped in and checked on the site), **Done (date)** (optimized, swapped in, alt text updated, checked in both languages).

Sizes are twice the largest size each image is displayed at, so they stay sharp on phone screens. Supply JPG or PNG at these sizes or larger; `client/scripts/optimize-images.py` crops and converts them.

## Images

### 1. Home hero — `hero-home`

- **Status:** Done 2026-12-01 (generated from the prompt below; source `client/image-sources/hero-home.jpeg`, 1856 × 2304). The arm enters from the left rather than the bottom right; accepted, as it keeps the area behind the copy dark.
- **Purpose:** the background of the whole home hero, behind the headline "L’élégance, à votre poignet." (owner request, 2026-12-01; it was in a 4:5 arch).
- **Displayed at:** the full section width (`sizes="100vw"`), at least 42rem tall on phones and 40rem from `lg`, with `object-cover`. Output widths 640, 960, 1280, 1856, in the source's own ratio. Supply at least 1856 × 2320; a wider source (up to 2880 px) would be sharper on large high-density screens, where 1856 px is slightly upscaled.
- **Crop:** desktop shows a horizontal band around the wrist (`lg:object-[50%_72%]`), phones the lower part (`object-[50%_85%]`). A deep-navy scrim covers the copy side: the top on phones, the reading start from `lg` (left in French, right in Arabic). Keep the strap and buckle in the lower half and the upper half quiet.
- **Alt text:** `images.hero` in `client/src/lib/i18n/{fr,ar}.ts` describes this photograph.

```
Vertical 4:5 composition. A man's forearm rests on the Dey navy felt table,
entering from the bottom right and ending slightly right of centre, in the
lower two thirds of the frame. He wears a parchment linen shirt with the cuff
turned back once; a cognac leather strap with a polished crown-gold brass
buckle is on the wrist, the watch head turned underneath the wrist so no dial
or case is visible. Window light from the left grazes the felt texture and the
linen; the arm's shadow falls softly to the right. The top third of the frame
is empty navy felt fading into deep navy shadow, with nothing in the upper
corners.
```

### 2. Collection fallback — `collection-fallback`

- **Status:** Done 2026-12-01 (generated from the prompt below; source `client/image-sources/collection-fallback.jpeg`, 1792 × 2400).
- **Purpose:** stands in for a category that has no picture of its own (the seeded categories all have one, so it is rarely seen).
- **Displayed at:** up to ~260 × 347 CSS px under a round-topped arch. Output widths 480, 960. Supply at least 960 × 1280 (3:4).
- **Crop:** like the hero, the top corners are lost under the arch; keep the subject in the lower half, near the centre.
- **Alt text:** none (decorative; the category name is the link text).

```
Vertical 3:4 composition, shot from slightly above. Parchment linen folded over
the Dey navy felt, the fold running diagonally across the lower half from the
left. A single polished crown-gold brass strap buckle, unengraved, rests on the
linen near the centre, its pale gold highlight facing the window on the left
and a soft shadow falling right. The top third is empty navy felt in gentle
shadow.
```

### 3. Share card — `share-card.jpg` (done)

- **Status:** Done 2026-12-01.

Generated from the supplied logo: the gold emblem centred on navy, "HORLOGERIE DEY" in Marcellus capitals below, a double gold rule around the edge. Its source is `client/image-sources/share-card.jpeg` (the script copies it to 1200 × 630). Replace it only with an approved design of the same size.

### Category pictures — `client/public/categories/` (awaiting owner decision)

The 12 category pictures are seeded by `pnpm --filter server db:seed:categories` (fixed Cloudinary id `seed-<slug>`). None shows green felt, but none is a Horlogerie Dey asset: they are the template's pictures, mostly other companies' marketing photographs with visible dials, brand names and logos. Nothing is deleted or replaced until the owner decides, image by image.

| File                        | What it shows                                       | Issue                                             |
| --------------------------- | --------------------------------------------------- | ------------------------------------------------- |
| `montres-aviateur.jpeg`     | Pilot chronograph on the wrist, "AVI-8" on the dial | Third-party brand; olive-green strap              |
| `montres-casual.jpg`        | Roman-numeral dress watch under a tweed sleeve      | Third-party product photo with dial               |
| `montres-chronographe.webp` | Omega Speedmaster dial close-up                     | Third-party brand and logo, readable text         |
| `montres-connectées.jpg`    | Smartwatch on the wrist, time and data on screen    | Third-party product, readable numbers             |
| `montres-de-luxe.jpg`       | Dress watch on a pinstripe-suited wrist             | Third-party product photo with dial               |
| `montres-de-plongée.jpg`    | Dive watch with a yellow strap over turquoise water | Third-party product; colours far from the palette |
| `montres-gmt.jpg`           | Longines GMT on a stylised map, clouds              | Third-party brand and logo; advertising render    |
| `montres-habillées.jpg`     | Gold dress watch under a tweed jacket               | Third-party product photo with dial               |
| `montres-militaires.webp`   | Casio G-Shock in camouflage                         | Third-party brand and logo, readable text         |
| `montres-sport.webp`        | Skmei digital watch, cyclist background             | Third-party brand, readable text                  |
| `montres-squelette.webp`    | Skeleton watch in a champagne cushion box           | Third-party product; champagne styling            |
| `montres-vintage.jpg`       | Orient watch on an open book                        | Third-party brand and logo, readable text         |

For each picture the owner approves for replacement, add a row to the summary table and a section here with the same fields as images 1 and 2 (3:4, at least 960 × 1280, subject in the lower half under the arch) and a prompt that evokes the category without a dial, for example a rubber strap and a towel edge for diving, a canvas strap for military, a loupe for vintage. The new picture then replaces the file in `client/public/categories/` under the same name, and `db:seed:categories -- --force-images` uploads it.

`client/public/brand-new/logo.jpg` is the owner's supplied logo, the source of truth for the brand (`docs/DESIGN.md` §2). It stays as it is.

## Pages that get no image, on purpose

- **Home "La maison":** the gold emblem on navy carries the section (D-053); no atelier photograph.
- **Product page, cart with items, checkout, order confirmation:** the customer is completing a task. Product photos and the order summary are the content.
- **Policy pages (delivery, returns, FAQ, privacy, terms) and About:** reading pages. Text only.
- **Commitments on the home page:** three short statements with roman numerals; no images or icons.
- **Admin:** a work tool. No imagery.

## Consistency checklist before accepting a batch

1. Navy, not green: the felt matches Dey navy `#16213B` with deep navy `#0C1427` shadows; no green, olive, teal or champagne anywhere.
2. Light always comes from the left, shadows fall right.
3. No dial, brand, logo, number, engraving or lettering anywhere, including on buckles and boxes.
4. Metal reads as polished crown-gold brass (`#D6A73A`, highlights toward `#F0E2BD`), leather as cognac.
5. Linen reads as parchment `#F7F2E6`, not white or grey.
6. The subject sits where the crop keeps it (hero: strap and buckle in the lower half, upper half quiet behind the copy; arcade: lower half, under the arch).
7. No image looks like a 3D render: check fabric texture and shadow edges.
8. Placed on the site, the image sits naturally on navy below the parchment header, and the hero copy stays legible over it in both directions.

## Setup once the files are supplied

1. Put the originals in `client/image-sources/` under the names used in `client/scripts/optimize-images.py` (`hero-home.jpeg`, `collection-fallback.jpeg`), replacing the current sources. Set the image's status to **Generated (date)**.
2. From `client/`, run `python3 scripts/optimize-images.py` (needs Pillow). It writes the WebP files to `client/public/images/`, regenerates `client/src/lib/site-images.ts`, and copies the share card.
3. Delete the WebP files in `client/public/images/` whose widths are no longer listed in `site-images.ts`.
4. Update the alt text (`images.hero`, both languages) if the picture changes.
5. Run `pnpm --filter client typecheck`, `lint` and `test`, check the home hero and the collections arcade in French and Arabic at desktop and phone width, then set the status to **Done (date)**.
