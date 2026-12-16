# Lab 8 — Bootstrap & a Themed Website

The Lab Module 8 chapter, worked through section by section, then Lab Exercise 8:
a four-page website for the fictional consultancy **FutureTech Solutions**.

Course: **CSF3133 Web Design** · Group **K3** · Matric no. **S79146**

The folder is split so each piece stands on its own:

| Folder | What it holds |
| --- | --- |
| *(root)* | the five chapter demonstrations (`first-bootstrap.html` … `themed-page.html`) and the `css/`, `js/`, `assets/` they load |
| `exercise-8/` | the Lab Exercise 8 website — its own pages, `css/`, `js/` and images |
| `problem-a/` | Additional Lab Exercise 8, Problem A (Pantai Permai Resort) |
| `problem-b/` | Additional Lab Exercise 8, Problem B (TechZone Gadget Store) |


---

## Chapter demonstrations

| Section | Page | What it demonstrates |
| --- | --- | --- |
| 8.1 – 8.2 | (notes on the page below) | The grid, ready-made components, utility classes, mobile-first design; download vs CDN |
| 8.3 | `first-bootstrap.html` | A whole page from the handout's listing — doctype, viewport, stylesheet and script, navbar with a collapsing menu, jumbotron-style hero, `#about`, `#services` and `#contact`, a three-field form, dark footer |
| 8.4 | `responsive-image.html` | `.img-fluid` (`max-width: 100%; height: auto`) against the same file unstyled, then three images in a `.row` |
| 8.5 | `typography.html` | `.h1`–`.h6`, `.display-1`–`.display-6`, inline elements, text/background colours and alignment, `.text-nowrap` / `.text-truncate` / `.text-break`, `.fs-*`, weights and styles, `.lh-*`, `.list-unstyled` / `.list-inline` |
| 8.6 | `forms.html` | Vertical, horizontal and inline layouts; input types plus `textarea`; `.form-select`; `.is-valid` / `.is-invalid` with feedback; checks and radios; `.input-group`; `.form-floating`; disabled and read-only; the complete sign-in example |
| 8.7 | `themed-page.html` | The theme folder layout, replacing the CDN `<link>` with local files, recolouring through `--bs-primary`, and a page running on the theme alone |

### A note on versions

The handout builds its examples with Bootstrap 4.5.2, jQuery 3.5.1 and Popper
1.16.0 from CDNs. These pages use **Bootstrap 5.3.3** (the Bootswatch *Flatly*
build) from `css/bootstrap.min.css` and `js/bootstrap.bundle.min.js` — the bundle
already contains Popper and needs no jQuery — so that the pages also work
offline. The two markup differences are stated on each page that shows them:

- `data-toggle` / `data-target` → `data-bs-toggle` / `data-bs-target`
- the `jumbotron` component → a padded `.bg-light` header (removed in Bootstrap 5)

The Google Fonts `@import` that Flatly's stylesheet starts with has been removed
from the vendored copy, so nothing on these pages reaches the network.

---

## Lab Exercise 8 — FutureTech Solutions

`exercise-8/` — a four-page website for an IT consultancy: **Home**, **About**,
**Services** and **Contact**. The theme is the free Bootswatch *Flatly* build of
Bootstrap 5.3.3, customised to the company's own colours, logo and copy.

The folder is self-contained, so it can be served or zipped on its own: it
carries its own copy of Bootstrap's CSS and bundle, its own `css/theme.css`,
`js/site.js`, the icons and the images.

| Page | Contents |
| --- | --- |
| `exercise-8/index.html` | Hero over a generated photograph, a statistics strip that counts up, a three-slide carousel of case studies, three service cards, a split image/text "why us" section and a closing call to action |
| `exercise-8/about.html` | The company and its mission, the three rules the team works by, a milestone timeline and a call to action |
| `exercise-8/services.html` | Six service cards — strategy, cloud, security, software, data, enablement — each deep-linked from the footer, plus a four-step process accordion |
| `exercise-8/contact.html` | An enquiry form with Bootstrap validation (required name, e-mail, service, message and consent), a success alert, and the office address, telephone, e-mail and "what happens next" |

All four share the same navbar (with a collapsing menu below `lg`) and the same
four-column footer, and they are responsive from 320px up.

### Customisation

`exercise-8/css/theme.css` is the brand layer loaded after Bootstrap. It

- redefines `--bs-primary`, `--bs-primary-rgb` and the link colours to the
  FutureTech indigo `#2b3da8`, with teal `#00b3a4` as the accent;
- restyles the primary and outline button ramps, because Flatly compiles its
  buttons rather than reading the custom properties;
- adds the hero banner, the page headers, the service/feature cards, the
  carousel caption, the accordion, the contact panel, the footer and the
  back-to-top button.

`exercise-8/js/site.js` adds the behaviour the components do not cover: the footer year,
the back-to-top button, the counting statistics, closing the mobile menu after a
link is followed, and the contact form's validation and success alert.

### Files

```
Lab 8/
├── first-bootstrap.html          chapter demonstrations, at the root
├── responsive-image.html
├── typography.html
├── forms.html
├── themed-page.html
├── css/
│   ├── bootstrap.min.css         Bootstrap 5.3.3, Bootswatch Flatly build
│   └── demo.css                  chrome for the demonstrations
├── js/
│   └── bootstrap.bundle.min.js
├── assets/images/                about.jpg, slide-*.jpg (props for 8.4 and 8.7)
│
├── exercise-8/                   Lab Exercise 8 — FutureTech Solutions
│   ├── index.html  about.html  services.html  contact.html
│   ├── css/
│   │   ├── bootstrap.min.css     its own copy, so the folder stands alone
│   │   └── theme.css             FutureTech brand layer
│   ├── js/
│   │   ├── bootstrap.bundle.min.js
│   │   └── site.js
│   └── assets/
│       ├── icons/                14 Bootstrap Icons, inlined as currentColor SVG
│       └── images/               logo.svg, hero.jpg, about.jpg, slide-*.jpg
│
├── problem-a/                    Additional Lab Exercise 8, Problem A
│   ├── index.html
│   ├── css/theme.css
│   ├── js/theme.js
│   └── assets/images/            resort-about.jpg, room-*.jpg
└── problem-b/                    Additional Lab Exercise 8, Problem B
    ├── store.html
    ├── css/theme.css
    ├── js/store.js
    └── assets/images/            store-hero.jpg, product-*.jpg
```

The chapter pages and the FutureTech site are local: no CDN, no web fonts, no
external scripts. The two additional-exercise folders follow their handout and
load Bootstrap 5 and the Google Fonts from a CDN, then their own
`css/theme.css` and `js/*.js` after it — exactly the order the brief asks for.

## Additional Lab Exercise 8

Two further problems from the additional handout. Each one keeps the folder
layout the handout specifies — `index.html` (or `store.html`), `css/theme.css`
and `js/*.js` — so the files can be zipped for submission without renaming or
re-pathing anything.

### Problem A — Pantai Permai Resort

`problem-a/index.html` + `css/theme.css` + `js/theme.js`

A one-page website for a fictional beach resort on Batu Buruk beach, built with
Bootstrap 5 from the CDN and the eight numbered parts of the brief:

1. **Page setup** — HTML5 doctype, `lang="en"`, UTF-8, the mobile-first viewport
   tag; Bootstrap's CSS first, then `css/theme.css`; `bootstrap.bundle.min.js`
   and `js/theme.js` at the end of `<body>`.
2. **Navigation** — `navbar navbar-expand-lg` inside a `.container`, a logo
   drawn as inline SVG beside the name, a toggler wired with
   `data-bs-toggle="collapse"`, four links, `.active` on the current one and
   `sticky-top`.
3. **Hero carousel** — three slides with `data-bs-ride="carousel"`, indicators
   and prev/next controls; each slide is a gradient painted with
   `background-size: cover`, a `.display-3` heading, one line of text and a call
   to action, over a dark text-shadow.
4. **Grid** — the About section as `col-md-6` + `col-md-6`, stacking on small
   screens, with an `.img-fluid` picture that has a real `alt`.
5. **Cards** — three room cards on `row-cols-1 row-cols-md-3 g-4`, each `h-100`,
   with a picture, a badge, a price and a button.
6. **Form** — a booking enquiry using `form-label`, `form-control`,
   `form-select`, `input-group`, `form-check` and `row g-3` / `col-md-6`, with
   `novalidate` + `needs-validation`, `.invalid-feedback` messages and a success
   alert.
7. **Interactivity** — a modal for the day's offer and a four-panel FAQ
   accordion; `js/theme.js` adds the footer year, closing the mobile menu, a
   scroll-spy on the nav links, the check-out-after-check-in rule and the form's
   success message.
8. **Theme and footer** — `:root` overrides for `--bs-primary`,
   `--bs-primary-rgb`, `--bs-body-font-family` and the sand/teal/accent tokens,
   Playfair Display for the headings, the logo, a branded `.btn-brand` class, and
   a footer with the address, quick links and the © line.

Colours follow the handout's table: sea teal `#0E7490`, brand dark `#0B3C49`,
sand `#FDF6E7`, accent `#F2B544`, body text `#22333B`.

### Problem B — TechZone Gadget Store (debug and extend)

`problem-b/store.html` + `css/theme.css` + `js/store.js`

**Part 1.** Eighteen faults in the supplied `store.html` and `css/theme.css`
found, fixed, and listed at the top of `<body>` with the handout's own line
numbers. In the HTML: the missing viewport tag, `rel="stylesheets"`, the
truncated `bootstrap.min.cs`, the theme linked before Bootstrap, the script in
`<head>` pointing at `bootstrap.min.js`, the navbar without `navbar-expand-lg`,
Bootstrap 4 `data-toggle` / `data-target`, a `.row` outside a `.container`,
`col-md-13`, an image with no `.img-fluid` or `alt`, the invented
`btn-primary-btn` and `form-controls` classes. In the CSS: `root` instead of
`:root`, two missing semicolons, `text-align: centre`, `.card:hovered`, and a
missing `--bs-primary-rgb`.

**Part 2.** The page extended with `<header>`, `<main>` and `<footer>`; the title
in a header whose background is a photograph with `background-size: cover` and a
dark gradient behind white text; `.active` on the current nav link with its own
colour; the three products as cards on `row-cols-1 row-cols-sm-2 row-cols-lg-3
g-4` with pictures, prices and buttons; Inter for the body and Sora for the
headings, with `line-height: 1.6` on paragraphs; and `js/store.js` keeping a
cart in an array, with a badge in the navbar, a modal that lists every line and
the total, and a Bootstrap toast for each item added.

## Viewing the pages

Serve the repository root and follow the links:

```
python3 -m http.server 8000
# exercise site:   http://localhost:8000/Lab%208/exercise-8/index.html
# demonstrations:  http://localhost:8000/Lab%208/first-bootstrap.html
```

Each demonstration page has a dark bar across the top linking to the other four
and to the exercise site.

## Submission bundles

Each piece is packaged so it runs as soon as the folder is unzipped — the pages,
the styles and scripts they load, the images, and the Nu screenshot as evidence.

| Archive | Folder inside | Contents |
| --- | --- | --- |
| `Lab8_Exer_Submission.zip` | `Lab8_Exer/` | the four FutureTech pages, `css/bootstrap.min.css` + `theme.css`, `js/bootstrap.bundle.min.js` + `site.js`, the 14 icons, six images, and the four `<page> validation.png` screenshots |
| `Lab8_ExerA_Submission.zip` | `Lab8_ExerA/` | `index.html`, `css/theme.css`, `js/theme.js`, the four resort photographs, and `validation.png` |
| `Lab8_ExerB_Submission.zip` | `Lab8_ExerB/` | `store.html`, `css/theme.css`, `js/store.js`, the four product photographs, and `validation.png` |

The exercise bundle carries its own Bootstrap, so it renders offline; the two
problem bundles follow their handout and load Bootstrap 5 and the Google Fonts
from the CDN, so they need a connection for the styling but work as plain files
otherwise. Each archive was unzipped and re-checked: every relative reference
resolves and all pages still pass `html-validate` with no errors.

## Validation

### Lab Exercise 8 — filed screenshots

The four pages were checked with the W3C Nu checker (vnu 26.12.12) and the
results are stored beside them, named `<page> validation.png`:

| Screenshot | Page | Result |
| --- | --- | --- |
| `index validation.png` | `exercise-8/index.html` | No errors or warnings to show |
| `about validation.png` | `exercise-8/about.html` | No errors or warnings to show |
| `services validation.png` | `exercise-8/services.html` | No errors or warnings to show |
| `contact validation.png` | `exercise-8/contact.html` | No errors or warnings to show |

### Problem A — filed screenshot

`problem-a/index validation.png` is the same checker's verdict on
`problem-a/index.html`, also "No errors or warnings to show". It is the page
that loads Bootstrap 5 and the Google Fonts from their CDNs, so the screenshot
also confirms the CDN `<link>` elements sit where they should: Bootstrap first,
then the fonts, then `css/theme.css`.

### Problem B — filed screenshot

`problem-b/store validation.png` is the Nu result for `problem-b/store.html`,
again "No errors or warnings to show". Since the exercise begins by breaking the
page on purpose, the top of the pasted source doubles as evidence of the fixes:
Bootstrap's stylesheet now loads before `css/theme.css` and the CDN file name is
no longer truncated.

### Everything else in this folder

The five chapter demonstrations were checked against their live GitHub Pages
URLs with the same checker; every page returns `"messages": []`. The style sheets were checked at the W3C CSS validator, CSS
level 3:

| Style sheet | Result |
| --- | --- |
| `exercise-8/css/theme.css` | No Error Found |
| `problem-a/css/theme.css` | No Error Found |
| `problem-b/css/theme.css` | No Error Found |

The only messages reported are the validator's standard notes — CSS variables
"not statically checked" where the theme overrides Bootstrap's custom
properties, and one vendor-extension note for `-apple-system` in a font stack.

All eleven pages also pass the Nu rule set offline (`html-validate`,
recommended preset plus the WCAG rules) with no errors.
