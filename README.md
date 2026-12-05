# DentaLearn — Milestone 0 clickable prototype

> **Which version am I looking at?**
> * **`/v2/`** — the **current** mockup (35 screens, re-baselined). This is the link to send a reviewer:
>   `https://pingmjnow.github.io/mj_lms_mockup/v2/`
> * **`/`** (this folder) — the **previous** prototype, kept so links already shared with the client
>   keep working. Do not update it; new work goes into `v2/`.

A self-contained, zero-build prototype of the Phase 1 screens for the
**Diploma in Dental and Preventive Care** (ABC Dental University · DentaLearn).

This repository is the **client-shareable copy** of the prototype. It contains the mockup only —
no requirements, pricing, backend or internal notes. Content is copied verbatim from `mockup/` in
the private `lms_brainstorm` repository; edit it there and copy across, so the two do not drift.

---

## Viewing it

* **Locally:** open `index.html` by double-clicking it. No server, no terminal, no build step.
* **Online:** <https://pingmjnow.github.io/mj_lms_mockup/> — published from the repository root, see *Publishing* below.

There are **no third-party requests**. No CDN, no web fonts, no analytics, no external images.
System fonts + an inline SVG icon sprite + locally generated SVGs mean the prototype renders
identically on a venue with no internet. `technical.html` (S24) carries outbound **hyperlinks** to
vendor price lists; a link makes no request until it is clicked.

---

## Reviewer experience

| Feature | Where |
| :--- | :--- |
| Prototype pill — switch view, screen ID, timezone, tour, reviewer map | Every page, fixed at the top centre |
| Colour palette picker | The pill, just before the theme toggle — choose **Editorial burgundy** (default) or **Ocean blue**; the whole site repaints and the choice is remembered |
| Light / dark theme toggle | The pill, next to "Switch view" (light is the default, choice is remembered; works with both palettes) |
| 7-step guided tour | `index.html?tour=1` — a bar pinned under the pill |
| Reviewer map (all 25 screens) | `screens.html` |
| What's simulated + glossary | `help.html` |
| Future scope — what Phase 1 does **not** include | `out-of-scope.html` |
| Technical details — stack, hosting, capacity, indicative costs | `technical.html` |
| Help popovers | `?` buttons next to ambiguous rules |

The public landing page is the real marketing page and nothing else — role switching lives in the
pill, so a reviewer never sees prototype scaffolding pretending to be product UI.

Screen IDs run `S1`–`S25` and are shown in the pill so written feedback
(“S10: timer too small”) is unambiguous.

---

## Structure

```
.                          # = the whole repository; Pages serves it as-is
  index.html                 S1  public landing + curriculum
  privacy.html               S2  privacy & data hosting notice
  verify.html                S3  public certificate verification
  login.html                 S4  sign-in (illustrative only)
  screens.html               S5  reviewer map + tour entry
  help.html                  S6  what's simulated + glossary
  student-dashboard.html     S7
  student-courses.html       S8
  student-live.html          S9
  student-exam.html          S10  exam runner
  student-results.html       S11
  student-calendar.html      S12
  instructor-dashboard.html  S13
  instructor-attendance.html S14  audited attendance override
  instructor-materials.html  S15
  instructor-exam-builder.html S16
  instructor-gradebook.html  S17
  admin-academic.html        S18
  admin-users.html           S19  CSV import
  partner-results.html       S20  Ministry sign-off
  partner-docs.html          S21
  student-classroom.html     S22  live classroom (simulated call)
  out-of-scope.html          S23  future scope — shown in the mockup, not in Phase 1
  technical.html             S24  stack, hosting, capacity, indicative running cost
  student-announcements.html S25  announcements (Phase 2 concept; teases from the dashboard)
  assets/css/styles.css      design tokens + responsive rules
  assets/js/app.js           chrome, icons, timezone, page behaviour
  assets/js/exam-data.js     24 dental questions (single / multi / order / image)
  assets/js/exam-figures.js  interactive anatomy drawings (tooth section, arches, jaws)
  assets/js/exam-runner.js   question renderer, palette, autosave, submit flow
  assets/img/*.svg           synthetic radiographs, sample QR, favicon
```

`app.js` renders the sidebar, top bar, reviewer pill and icon sprite from
`body[data-page]`. Page content stays plain HTML so it is readable and editable.

---

## Conventions

* **Relative paths only.** `assets/css/styles.css`, never `/assets/...` — the
  prototype must work from `file://` **and** from `https://<user>.github.io/<repo>/`.
* **Mobile-first.** Verified at 360×640, 768 and 1280. Below 960px the menu becomes
  an off-canvas drawer behind an accessible hamburger; below 600px data tables
  stack into record cards and the exam palette becomes a bottom sheet.
* **No real data.** Radiographs are synthetic SVG drawings; the QR is a generated
  sample; no patient information appears anywhere.
* **Accessibility.** Skip link, landmarks, labelled controls, ≥4.5:1 contrast,
  visible focus, status conveyed by icon *and* text, nothing hover-only.

---

## Publishing

Deployed with **GitHub Pages**, source = branch `main`, folder `/ (root)`. Every push to `main`
republishes within a minute; no build step and no workflow are involved. `.nojekyll` is committed so
GitHub serves the files as-is.

Live URL: <https://pingmjnow.github.io/mj_lms_mockup/>

> **Plan caveat:** GitHub Pages from a *private* repository requires GitHub Pro/Team. With this
> mockup-only repository there is nothing sensitive to protect, so the simplest option is to keep the
> repository **public** — that is also what makes the link shareable with the client.

---

## What is *not* real

Auto-save, the exam countdown, Zoom launch, attendance sync, CSV import, sign-off
and downloads all simulate their result on screen. Nothing is stored and no request
is made. The full list is on `help.html` — keep it accurate if you change behaviour,
because it is what protects the project when a reviewer assumes something works.
