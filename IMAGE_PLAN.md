# Horlogerie Dey — Image Plan

Plan for the non-product images on the storefront (D-053). Products have their own photos and are not covered here. The two photographs currently in `client/public/images/` (`hero-home`, `collection-fallback`) come from the template the site was built from (green felt) and must be replaced.

## Read this first: what these images may show

`PRODUCT.md` promises authentic branded watches and lists lifestyle photography as "absent, never to be fabricated". `docs/DESIGN.md` §7 forbids fabricated watch branding and product details. A generated picture of a watch would show a watch the store does not sell, on a site whose main promise is authenticity.

So every prompt below follows one rule: **no watch dial, no brand name, no logo, and no readable text anywhere in the frame.** The images show the world around a watch (straps, a watch roll, a case back, a loupe, a box, a sleeve cuff, light on a table), never a product a customer could ask to buy.

Two consequences:

- These images are atmosphere, not evidence. They must never be captioned or laid out as if they showed stock.
- Each prompt also works as a shot list. If the owner can photograph the same scenes with real pieces, those photos should replace the generated ones, and then real watches may appear in them.

Using generated images at all changes the "Evidence on Hand" section of `PRODUCT.md`. That section should be updated once the owner confirms this plan.

## Shared visual style (paste before every prompt)

All images must look like one afternoon in one room, shot by one photographer, and sit naturally on the site's navy (`#16213B`) and parchment (`#F7F2E6`) with gold (`#D6A73A`) accents.

```
STYLE: Editorial still-life photography for a heritage watch house in Algiers.
One consistent set: a table covered in deep navy wool felt (#16213B), with warm
parchment-coloured linen (#F7F2E6), dark walnut wood, and small accents of
polished gold-tone brass (#D6A73A) and cognac leather. Single natural light
source: a tall window on the left, late afternoon, soft and directional, long
gentle shadows falling to the right, no flash, no studio rim light. Calm, quiet,
precise mood. Shot on a medium-format camera with an 80mm lens at f/4, shallow
depth of field, fine natural film grain, true-to-life colour, slightly matte
blacks, no HDR, no glow, no lens flare. Generous empty space. Real materials
with visible texture.

NEVER INCLUDE: any watch dial or watch face, brand names, logos, lettering,
numbers, readable text, people's faces, jewellery other than what is described,
gold glitter, bokeh sparkles, reflections of a studio, gradients, illustration
or 3D-render look, cluttered props, green felt.
```

## Summary

| #   | File                  | Where                                                           | Ratio  | Supply at least (px) | Status                                        |
| --- | --------------------- | --------------------------------------------------------------- | ------ | -------------------- | --------------------------------------------- |
| 1   | `hero-home`           | Home hero, inside the arched frame (D-053)                      | 4:5    | 1856 × 2320          | **Replace** (template photo)                  |
| 2   | `collection-fallback` | Collections arcade arch, for a category without its own picture | 3:4    | 960 × 1280           | **Replace** (template photo)                  |
| 3   | `share-card.jpg`      | Link preview on WhatsApp, Facebook, Instagram                   | 1.91:1 | 1200 × 630           | Done 2026-12-01 (emblem and wordmark on navy) |

Sizes are twice the largest size each image is displayed at, so they stay sharp on phone screens. Supply JPG or PNG at these sizes or larger; `client/scripts/optimize-images.py` crops and converts them.

## Images

### 1. Home hero — `hero-home`

- **Purpose:** the photograph in the home page's arched frame, beside the headline "Des montres dignes d'un Dey." on navy.
- **Displayed at:** up to 448 × 560 CSS px (desktop), 272 × 340 on phones. Output widths 640, 960, 1280, 1856.
- **Crop:** the frame is a round-topped arch: the top 20% loses its corners. Keep the subject in the lower two thirds and slightly right of centre (`object-[60%_55%]`).
- **Alt text:** update `images.hero` in `client/src/lib/i18n/{fr,ar}.ts` to describe the new photograph (it still describes the template photo).

```
Vertical 4:5 composition. A man's forearm rests on the navy felt table,
entering from the bottom right, wearing a parchment linen shirt with the cuff
turned back once; a cognac leather strap with a polished brass buckle is on the
wrist, the watch head turned away from the camera so no dial is visible. The
top third of the frame is empty felt in soft shadow.
```

### 2. Collection fallback — `collection-fallback`

- **Purpose:** stands in for a category that has no picture of its own (the seeded categories all have one, so it is rarely seen).
- **Displayed at:** up to ~260 × 347 CSS px under a round-topped arch. Output widths 480, 960.

```
Vertical 3:4 composition, shot from slightly above. Parchment linen folded over
the navy felt, the fold running diagonally across the lower half. A single
polished brass strap buckle rests on the linen near the centre. The top third
is empty felt.
```

### 3. Share card — `share-card.jpg` (done)

Generated from the supplied logo: the gold emblem centred on navy, "HORLOGERIE DEY" in Marcellus capitals below, a double gold rule around the edge. Its source is `client/image-sources/share-card.jpeg` (the script copies it to 1200 × 630). Replace it only with an approved design of the same size.

## Pages that get no image, on purpose

- **Home "La maison":** the gold emblem on navy carries the section (D-053); no atelier photograph.
- **Product page, cart with items, checkout, order confirmation:** the customer is completing a task. Product photos and the order summary are the content.
- **Policy pages (delivery, returns, FAQ, privacy, terms) and About:** reading pages. Text only.
- **Commitments on the home page:** three short statements with roman numerals; no images or icons.
- **Admin:** a work tool. No imagery.

## Consistency checklist before accepting a batch

1. Same navy felt in every image (compare against `#16213B`); no green.
2. Light always comes from the left, shadows fall right.
3. No dial, brand, logo, number or lettering anywhere, including on buckles and boxes.
4. Metal reads as polished brass or gold tone, leather as cognac.
5. No image looks like a 3D render: check fabric texture and shadow edges.

## Setup once the files are supplied

1. Put the originals in `client/image-sources/` under the names used in `client/scripts/optimize-images.py` (`hero-home.jpeg`, `collection-fallback.jpg`).
2. From `client/`, run `python3 scripts/optimize-images.py` (needs Pillow). It writes the WebP files to `client/public/images/`, regenerates `client/src/lib/site-images.ts`, and copies the share card.
3. Update the hero alt text (`images.hero`, both languages).
