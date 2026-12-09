# Lab 7 — HTML, CSS and JavaScript

The Lab Module 7 chapter, built one component at a time, then Lab Exercise 7's
one-page portfolio that puts all seven together.

Course: **CSF3133 Web Design** · Group **K3** · Matric no. **S79146**

---

## Chapter components

| Section | Files | What it demonstrates |
| --- | --- | --- |
| 7.1 | `transparent-image-text.html`, `styles.css` | A caption centred on a photograph — `.image-container` at `position: relative`, `.overlay-text` at `position: absolute` with `top/left: 50%` and `translate(-50%, -50%)`, on `rgba(0, 0, 0, 0.5)` |
| 7.2 | `form-on-image.html`, `form-styles.css`, `background-image.jpg` | A login card on a background picture — 90%-opaque white container, full-width fields with `required`, `#28a745` button, `@media (max-width: 768px)` → 90% |
| 7.3 | `side-navigation.html`, `side-navigation.css` | A 200px menu fixed to the left and vertically centred with `translateY(-50%)`, `html { scroll-behavior: smooth }`, content inset by `margin-left` |
| 7.4 | `slideshow.html`, `slideshow.css`, `slideshow.js`, `image1–3.jpg` | Three slides, one shown at a time: hide all, `slideIndex++`, wrap past the last slide, `setTimeout(showSlides, 3000)`, `fadeEffect` animation |
| 7.5 | `profile-card.html`, `profile-card.css`, `rowan-atkinson.jpg` | A 300px card — circular portrait, name, professional title, education note, four Font Awesome social links, black contact button that lightens to `#333` |
| 7.6 | `progress-bar.html`, `progress-bar.css`, `progress-bar.js` | A grey track with a `#4caf50` fill, +10% per click, `transition: width 0.4s`, alert **“Progress is complete!”** at 100%, plus the enhancement: a **Reset** button |
| 7.7 | `collapsible.html`, `collapsible.css`, `collapsible.js` | Panels opened by one “Click to Expand/Collapse” button, `max-height` animated from 0, with the enhancement: several independent sections |

## Lab Exercise 7 — the one-page portfolio

`index.html` + `lab7.css` + `lab7.js`

A single responsive page (theme: a front-end developer's portfolio) that
contains every component above:

- **hero** — the name and tagline sit in a translucent overlay on `hero.jpg` (7.1)
- **About** — the profile card (`profile.jpg`) beside a short introduction (7.5)
- **Work** — the fading three-image slideshow (7.4)
- **Skills** — three bars that fill to their real level on scroll, plus the
  clickable checklist bar with Increase / Reset and the completion alert (7.6)
- **Contact** — the form floating on `background-image.jpg` (7.2)
- **FAQ** — four collapsible panels (7.7)
- **side menu** — fixed, smooth scrolling, with a scroll-spy that highlights the
  section on screen (7.3)

All styling is external (`lab7.css`) and all behaviour is external
(`lab7.js`). Below 900px the menu becomes a sticky top bar and the About grid
stacks into one column.

## Submission

`Lab7_Project.zip` holds the exercise as the handout asks for it — one
`Lab7_Project/` folder containing `index.html`, `lab7.css`, `lab7.js` and the
images. The pages in this directory are the copy the site links to; the zip is
rebuilt from them whenever they change.

## Validation

Checked on the published site:

- **W3C Nu** — all eight pages: “No errors or warnings to show.”
- **Jigsaw, CSS level 3** — all eight style sheets: “Congratulations! No Error
  Found.”

## Notes

- The seven photographs (`hero.jpg`, `image1–3.jpg`, `profile.jpg`,
  `background-image.jpg`, `rowan-atkinson.jpg`) were drawn for this exercise;
  the module supplied none. `rowan-atkinson.jpg` is an illustration, not a
  photograph of the actor.
- The social icons come from Font Awesome 6 on cdnjs. The handout's `fa fa-globe`
  prefixes are Font Awesome 4, so `fa-solid` / `fa-brands` are used instead; if
  the CDN is unreachable the card still lays out, only the glyphs are missing.
- The login and profile-card titles are `<h1>`, not `<h2>`: the Nu checker
  warned that both pages had headings but no level-1 heading.

## Viewing the pages

```bash
python3 -m http.server 8000
# then open http://localhost:8000/Lab%207/index.html
```

Or browse them on the published site:
<https://seanneol88.github.io/S79146_CSF3133_K3/Lab%207/index.html>
