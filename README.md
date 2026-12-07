# Developed by Signatures — front-end build

Static recreation of the `Signature_Web_LookFeeL_R5` design, using the supplied
photography from `Website_Imagery.zip`. No build step, no dependencies, nothing
loaded from a CDN: open `index.html` in a browser or serve the folder.

This is the **final** build: the faithful recreation of all 15 frames plus an
editorial scroll-motion layer (see *Motion* below). The earlier pass lives
alongside it in `signature-site-final/` for reference.

## Motion layer

Subtle, luxury-brand motion — everything is guarded by `prefers-reduced-motion`
and gated behind an `html.js` flag, so with scripting off the page is fully
legible and nothing stays hidden.

- **Scroll reveals** — elements marked `[data-reveal]` fade and rise as they
  enter the viewport (`IntersectionObserver`). Grouped children (`[data-reveal-group]`)
  are numbered into a stagger via the `--i` custom property. Variants:
  `fade`, `left`, `right`, `rise`.
- **Hero titles** — split into words at runtime; each word rises from its own
  clip mask every time its slide becomes active.
- **Parallax** — hero and page-hero images track the scroll at 5–6% behind it.
  A base `scale(1.14)` hides the travel so no image edge is ever exposed.
- **Header** — compacts (`is-scrolled`) on scroll and tucks away (`is-hidden`)
  when scrolling down, returns on scroll up; never while an overlay is open.
- **Overlays** — menu and contact content rises in on a stagger.
- **Micro-interactions** — magnetic hero "Next" control, card-overlay label
  slide, brand-mark lean on hover.

All new behaviour is appended to `script.js` as modules 6–10; all new styles are
section 15 of `styles.css`. The reveal/parallax/motion tokens live in `:root`
(`--dur-reveal`, `--dur-word`, `--stagger`).

**See `IMAGERY.md` first** — it maps every photograph to its frame, and flags
the two things that need a human eye (the mapping itself, and the alt text).

## Folder structure

```
signature-site/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── images/     23 photographic placeholders (SVG)
    └── logos/       6 partner wordmark placeholders (SVG)
```

## Screens covered

| Design page | Section in `index.html` |
|---|---|
| Splash / loader | `.preloader` |
| Home, 3 hero states | `#home` |
| Menu overlay | `#menuOverlay` |
| Our Projects intro | `#projects` |
| Projects carousel | `#projects-carousel` |
| About Us intro | `#about` |
| The Human Mark / Chairman | `#chairman` |
| Our Partners | `#partners` |
| Branded Serviced Apartments | `#branded-serviced` |
| Hotel Apartments | `#hotel-apartments` |
| Latest News intro | `#news` |
| News carousel | `#news-carousel` |
| Contact overlay | `#contact` |

## Assumptions

**Typography.** The PDF ships no embedded font data, so the faces are matched by
eye to the closest Google equivalents:

- Display serif (`SHAPED BY RHYTHM.`, `Built From Within`, the small-caps
  editorial ledes) → **Cormorant Garamond**. The original is a high-contrast
  transitional serif in the Canela / GT Sectra family.
- Body serif (chairman copy, partner tiers) → **EB Garamond**, which holds up
  better than Cormorant at 14 px.
- Sans (wordmark, navigation, section bands, carousel copy, form) → **Jost**, a
  geometric grotesque close to the Sofia Pro / Gilroy look of the artwork.

Swap the `<link>` in `index.html` and the `--font-*` tokens in `styles.css` once
the real licensed families are available.

**Images.** The upload reached me as a flattened preview rather than a PDF on
disk, so no photography could be extracted. Every image is a tonal SVG
placeholder named for the shot it stands in for — e.g.
`hero-01-woman-laughing-blue-blazer.svg`. Replace the files in
`assets/images/` (keeping the names) and nothing else needs to change; the
`alt` text already describes each frame.

**Partner logos** are neutral wordmark placeholders rather than reproductions of
the real AP Group, Tameer, Solidere, Vertex, Monoprix and Befit 360 marks. Drop
the supplied vector files into `assets/logos/` under the same filenames.

**Copy.** The artwork uses lorem ipsum in the carousel captions and the
chairman's biography. Those are replaced with plausible English copy in the
brand's voice; everything the design sets in real words is transcribed verbatim,
including the design's own spelling of "Whastapp" and "Internaional".

**Layout decisions the artwork left open.**

- The design shows the social bar pinned to the bottom of every full-screen
  board. On a continuous scrolling page that would repeat, so the footer renders
  once at the end of the document.
- Each hero board carries four pagination dots against three visible states — a
  mock count; the slider uses one dot per slide. Carousels hold the four cards
  the comp shows, so at desktop width every card is already visible and the
  arrows and dots hide themselves (`.carousel.is-static`). They reappear at
  tablet and mobile widths, where fewer cards fit. Supply more images per
  carousel and the controls return at all widths.
- The active dot is drawn as an open ring, matching the artwork.
- `CHECK THE FULL PROJECT` appears on a single project tile in the PDF, so it is
  treated as a hover state. On the news cards the label appears on all four, so
  it is always visible there.
- Search has no designed screen; it opens a minimal panel below the header.

## Responsive behaviour

Mobile-first, with breakpoints at 640 px, 900 px and 1200 px. Layout scales
through custom properties rather than duplicated rules — `--per-view` alone
drives the carousels from 1.15 cards to 4, and `--gutter`, `--inset`,
`--header-h` and `--band-h` step up at each breakpoint.

## Accessibility

- Semantic landmarks, one `h1`, ordered headings throughout.
- Icons are an inline SVG sprite marked `aria-hidden`; every control has a text
  label or `aria-label`.
- Overlays set `aria-expanded`, lock body scroll, move focus in, close on
  `Escape` and return focus to the trigger.
- Form fields have visually hidden `<label>`s behind the placeholder-only design.
- Focus is always visible; `prefers-reduced-motion` disables autoplay, the
  breathing logo, the scroll nudge and all transitions.

## JavaScript

`script.js` is one IIFE with five small modules: preloader, overlays, hero
slider, carousels and the contact form. The form has no endpoint — it validates
name and email, then confirms and resets. Point it at a real handler before
launch.
