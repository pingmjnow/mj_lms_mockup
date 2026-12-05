# DentaLearn — Milestone 0 clickable prototype

A self-contained, zero-build prototype of the Phase 1 screens for the
**Diploma in Dental Hygiene & Preventive Care**, Republic of Liberia (ABC Dental University · DentaLearn).

**See `.github/copilot-instructions.md` §2 before changing anything here.**

---

## Viewing it

* **Locally:** open `mockup/index.html` by double-clicking it. No server, no terminal, no build step.
* **Online:** published from this folder only — see *Deployment* below.

There are **no third-party requests**. No CDN, no web fonts, no analytics, no external images.
System fonts + an inline SVG icon sprite + locally generated SVGs mean the prototype renders
identically on a venue with no internet. `technical.html` (S9) carries outbound **hyperlinks** to
vendor price lists; a link makes no request until it is clicked.

The team photographs under `assets/img/team/` are **downloaded and committed**, not hotlinked, so the
no-request rule still holds. They are placeholders from the Pexels free licence (free to use, no
attribution required) and depict models, not the real team — swap the seven files by name when the
university supplies its own photographs.

---

## Reviewer experience

| Feature | Where |
| :--- | :--- |
| Prototype pill — switch view, screen ID, timezone, reviewer map | Every page, fixed at the top centre |
| Colour palette picker | The pill, just before the theme toggle — choose **Editorial burgundy** (default) or **Ocean blue**; the whole site repaints and the choice is remembered |
| Light / dark theme toggle | The pill, next to "Switch view" (light is the default, choice is remembered; works with both palettes) |
| Reviewer map (all 35 screens) | `screens.html` |
| What's simulated + glossary | `help.html` |
| Future scope — what Phase 1 does **not** include | `out-of-scope.html` |
| Technical details — stack, hosting, capacity, indicative costs | `technical.html` |
| Help popovers | `?` buttons next to ambiguous rules |

The public landing page is the real marketing page and nothing else — role switching lives in the
pill, so a reviewer never sees prototype scaffolding pretending to be product UI.

Screen IDs run `S1`–`S36` and are shown in the pill so written feedback
(“S17: timer too small”) is unambiguous. Reviewers switch between **Student, Faculty,
 Administrative, Coordinator, IT Support** and the public site; there is no Ministry role.
IT Support is platform staff, not a university role — its access is audited.

---

## Structure

```
mockup/
  index.html                 S1  public landing + curriculum
  about.html                 S2  About us & team
  privacy.html               S3  privacy & data hosting notice
  login.html                 S4  sign-in by Student ID
  activate.html              S5  first sign-in / set password
  screens.html               S6  reviewer map
  help.html                  S7  what's simulated + glossary
  out-of-scope.html          S8  phase map
  technical.html             S9  stack, hosting, capacity, indicative running cost
  student-dashboard.html     S10
  student-profile.html       S11  my profile: identity card, record and contacts (read-only)
  student-courses.html       S13
  student-live.html          S14
  student-assignments.html   S15
  student-exam.html          S16  exam runner
  student-logbook.html       S17  clinical logbook
  student-results.html       S18  results & credits
  student-calendar.html      S19  schedule: week / month / agenda
  student-announcements.html S20
  instructor-dashboard.html  S21
  instructor-attendance.html S22  audited attendance override
  instructor-materials.html  S23
  instructor-assignments.html S24
  instructor-logbook.html    S25  verification queue
  instructor-announcements.html S26
  instructor-exam-builder.html S27
  instructor-gradebook.html  S28
  admin-academic.html        S29
  admin-users.html           S30  roster import + invite
  admin-settings.html        S31
  admin-team.html            S32
  coordinator-results.html   S33  coordinator sign-off
  coordinator-docs.html      S34
  support-dashboard.html     S35  support & operations (platform staff, audited)
  student-classroom.html     S36  meeting room — a stand-in for the Zoom client
  assets/css/styles.css      design tokens + responsive rules
  assets/js/app.js           chrome, icons, timezone, page behaviour
  assets/js/exam-data.js     21 dental questions (single / multi / order / figure / video)
  assets/js/exam-figures.js  static image drawings (periapical radiograph, sharps container)
  assets/js/exam-runner.js   question renderer, palette, autosave, submit flow
  assets/img/*.svg           synthetic radiographs, sample QR, favicon
  assets/img/team/*.jpg      placeholder portraits — Pexels stock, replace before launch
```

`app.js` renders the sidebar, top bar, reviewer pill and icon sprite from
`body[data-page]`. Page content stays plain HTML so it is readable and editable.

---

## Conventions

* **Relative paths only.** `assets/css/styles.css`, never `/assets/...` — the
  prototype must work from `file://` **and** from `https://<user>.github.io/<repo>/`.
* **Desktop reference (D46).** Authored and reviewed at 1280×800, then 768, then 360.
  Below 960px the menu becomes an off-canvas drawer behind an accessible hamburger;
  below 600px data tables stack into record cards and the exam palette becomes a bottom sheet.
* **No real data.** Radiographs are synthetic SVG drawings; the QR is a generated
  sample; no patient information appears anywhere.
* **Accessibility.** Skip link, landmarks, labelled controls, ≥4.5:1 contrast,
  visible focus, status conveyed by icon *and* text, nothing hover-only.

---

## Publishing — deliberately disabled

**Nothing from this repository is published.** That is a decision (D15), not an oversight:
a public URL is a one-way door, and `docs/` contains commercial pricing.

To review the prototype:

* **Locally:** open `index.html` (works from `file://`).
* **Privately:** zip the `mockup/` folder, or share it through whatever channel the client prefers.

There is intentionally **no** Pages workflow in `.github/workflows/`. When the client asks to publish,
restore this file as `pages.yml` — it ships `mockup/` only, never the repository root:

```yaml
name: Deploy mockup to GitHub Pages
on:
  push:
    branches: [main]
    paths: ["mockup/**", ".github/workflows/pages.yml"]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: mockup
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then enable **Settings → Pages → Source: GitHub Actions**.

> **Plan caveat:** GitHub Pages from a *private* repository requires GitHub Pro/Team. On the Free
> plan the alternative is a separate public repository containing only `mockup/`, which also keeps
> `docs/` and `backend/` permanently out of public view.

---

## What is *not* real

Auto-save, the exam countdown, Zoom launch, attendance sync, CSV import, sign-off
and downloads all simulate their result on screen. Nothing is stored and no request
is made. The full list is on `help.html` — keep it accurate if you change behaviour,
because it is what protects the project when a reviewer assumes something works.
