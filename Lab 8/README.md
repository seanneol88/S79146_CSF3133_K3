# Lab 8 — Bootstrap & a Themed Website

The Lab Module 8 chapter, worked through section by section, then Lab Exercise 8:
a four-page website for the fictional consultancy **FutureTech Solutions**.

Course: **CSF3133 Web Design** · Group **K3** · Matric no. **S79146**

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

A four-page website for an IT consultancy: **Home**, **About**, **Services** and
**Contact**. The theme is the free Bootswatch *Flatly* build of Bootstrap 5.3.3,
customised to the company's own colours, logo and copy.

| Page | Contents |
| --- | --- |
| `index.html` | Hero over a generated photograph, a statistics strip that counts up, a three-slide carousel of case studies, three service cards, a split image/text "why us" section and a closing call to action |
| `about.html` | The company and its mission, the three rules the team works by, a milestone timeline and a call to action |
| `services.html` | Six service cards — strategy, cloud, security, software, data, enablement — each deep-linked from the footer, plus a four-step process accordion |
| `contact.html` | An enquiry form with Bootstrap validation (required name, e-mail, service, message and consent), a success alert, and the office address, telephone, e-mail and "what happens next" |

All four share the same navbar (with a collapsing menu below `lg`) and the same
four-column footer, and they are responsive from 320px up.

### Customisation

`css/theme.css` is the brand layer loaded after Bootstrap. It

- redefines `--bs-primary`, `--bs-primary-rgb` and the link colours to the
  FutureTech indigo `#2b3da8`, with teal `#00b3a4` as the accent;
- restyles the primary and outline button ramps, because Flatly compiles its
  buttons rather than reading the custom properties;
- adds the hero banner, the page headers, the service/feature cards, the
  carousel caption, the accordion, the contact panel, the footer and the
  back-to-top button.

`js/site.js` adds the behaviour the components do not cover: the footer year,
the back-to-top button, the counting statistics, closing the mobile menu after a
link is followed, and the contact form's validation and success alert.

### Files

```
Lab 8/
├── index.html  about.html  services.html  contact.html
├── first-bootstrap.html  responsive-image.html  typography.html
├── forms.html  themed-page.html
├── css/
│   ├── bootstrap.min.css     Bootstrap 5.3.3, Bootswatch Flatly build
│   ├── theme.css             FutureTech brand layer (used by the site)
│   └── demo.css              chrome for the section demonstrations
├── js/
│   ├── bootstrap.bundle.min.js
│   └── site.js
└── assets/
    ├── icons/                14 Bootstrap Icons, inlined as currentColor SVG
    └── images/               logo.svg, hero.jpg, about.jpg, slide-*.jpg
```

Everything is local: no CDN, no web fonts, no external scripts.

## Viewing the pages

Open `index.html` in a browser, or serve the folder and follow the links:

```
python3 -m http.server 8000
# then http://localhost:8000/Lab%208/index.html
```

The demonstration pages are reachable from the dark bar at the top of each one.

## Validation

The nine pages pass the Nu rule set offline (`html-validate`, recommended
preset plus the WCAG rules) with no errors. The W3C Markup and CSS validation
screenshots from the live GitHub Pages URLs are filed here once the pages are
published.
