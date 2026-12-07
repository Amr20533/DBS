# Imagery — what went where

All 23 images from `Website_Imagery.zip` are used, each exactly once. The zip
contained precisely as many photographs as the design has image slots, so the
mapping is one-to-one with nothing left over and nothing repeated.

## Please check the mapping

**I could not see these photographs.** The image viewer in my environment would
not render them, so I assigned each file to a frame by measuring properties I
*could* read: pixel dimensions, aspect ratio, average brightness, colour
saturation, dominant hue, and whether the file is monochrome — then matching
those against the corresponding frame in the R5 comp.

The reasoning is sound and self-consistent, but it is inference. Please spot
check the table below. Swapping any two is a one-line change: rename the files
in `assets/images/`, or edit the `src` in `index.html`.

**Alt text needs a human pass** for the same reason. What's in the file
describes the frame's role and the tonal qualities I measured — accurate but
generic. Someone who can see the photographs should rewrite them to describe
what is actually pictured.

## The table

| Frame | File | Source | Why this one |
|---|---|---|---|
| Home hero 1 | `hero-01` | `Smiling Portrait Subject.png` | Filename; bright (L190), near-square — matches the laughing portrait |
| Home hero 2 | `hero-02` | `shutterstock_2674299389.jpg` | Only landscape monochrome file (1.50, sat 0.00) — the comp's B&W wide frame |
| Home hero 3 | `hero-03` | `56c7cd4e65ef1ac469975f7b2ad257ca.webp` | Deep saturation (0.57) on a warm red-orange hue — the comp's red parapet |
| Our Projects intro | `projects-hero` | `Serene Woman Portrait.png` | Filename; warm mid-tone — matches the eyes-closed portrait |
| Project cards 1–4 | `project-01…04` | `f208ca…`, `369d3c…`, `7488b0…`, `Modern Architecture and Nature.png` | The four cool/neutral, low-saturation, architectural files |
| About Us intro | `about-hero` | `Elegant Back View copybw.jpg` | Filename says back view and B&W; darkest mono file (L48) — the comp's neck-and-earring frame |
| Chairman | `chairman` | `corey-collins-…-unsplash.jpg` | Remaining monochrome portrait at 0.80, close to the comp's 0.77 portrait slot |
| Branded Serviced 1–4 | `serviced-01…04` | `Signature Web LookFeeL R5-14…17` | Sequential export; the lighter half (L116–136) |
| Hotel Apartments 1–4 | `hotel-01…04` | `Signature Web LookFeeL R5-18…21` | Sequential export; the darker half (L60–108), matching the moodier comp |
| Latest News intro | `news-hero` | `shutterstock_2758866407.jpg` | Landscape, dark and warm (L70, hue 39) — the dim lobby frame |
| News card 1 | `news-01` | `bright-ideas-daniel-riera-harpers-bazaar-1.jpg` | Editorial fashion shoot on a violet hue (266) — the comp's magazine frame |
| News card 2 | `news-02` | `e49adad3f3b6f0931b8edf2c3213eb90.jpg` | Warm orange (hue 22), dark — the timber interior |
| News card 3 | `news-03` | `bb10891b585f2204bf6a86a2e2dd79d1.webp` | The one portrait-format monochrome file — the white stair frame |
| News card 4 | `news-04` | `eduardo-gorghetto-…-unsplash.jpg` | Cool blue (hue 195) — the sky-backed terrace |

The eight `Signature Web LookFeeL R5-14…21` files all share a 0.89 aspect ratio,
matching the comp's card slot (342 × 389 = 0.879) almost exactly. That, plus
their sequential numbering and the clean brightness split down the middle, is
what places them as the two interior carousels rather than the project cards.

## Processing

Each file was resized and written twice — a progressive JPEG and a WebP —
served through `<picture>` so browsers take whichever is smaller. WebP was
dropped for `about-hero` and `hero-03`, where it came out larger than the JPEG;
those two are JPEG only.

Delivered widths: 2000px for full-bleed frames, 1100px for the chairman
portrait, 900px for carousel cards. Every `<img>` carries explicit
`width`/`height` so nothing reflows as images arrive, plus `loading="lazy"`
on everything below the first hero.

**53.2 MB of source became 6.3 MB of assets.** Originals are untouched in your
zip; if any frame needs more resolution, raise its width in the build and
re-export.

## Licensing

Two files are `shutterstock_*` and two are named `…-unsplash`. Confirming the
Shutterstock licences cover web use, and that the Unsplash files are the free
tier rather than Unsplash+, is on your side — I've made no licence checks.

Partner logos in `assets/logos/` are still neutral wordmark placeholders; the
zip contained no logo files.
