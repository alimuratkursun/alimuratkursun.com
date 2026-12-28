# alimuratkursun.com — site rules

Static site on GitHub Pages (custom domain in `CNAME`). Pushing to `main` publishes.

## Structure
- Clean URLs only: every page is a folder with `index.html` (`/about/`, `/publications/`, `/talks/`). Never link to `*.html` or `index.html`.
- Pieces published on the site live at `/<slug>/index.html`; copy `sample-article/`. Slug = the title in lowercase ASCII words joined by hyphens (Turkish letters transliterated, no numbers or symbols), as on ordaf.org. Remove the `noindex` line in real pieces, add the page to `sitemap.xml`, and make its share image with `node tools/make_share_image.js <slug>` (writes `/<slug>/og.jpg`).
- Data: `writing.js` (publications) and `talks.js` (talks, media). Lists sort themselves; the home page shows the newest four non-book publications and five talks.
- After changing `writing.js`, `talks.js`, `links.js` or `fonts.css`, run `python3 tools/stamp_versions.py` so browsers load the new version.
- Course syllabi live at `/teaching/<course>/`: edit `teaching/<course>/course.json`, then run `NODE_PATH=$(npm root -g) node tools/build_course.js <course>` to rebuild the page, its PDF and the `/teaching/` index (course groups come from `teaching/courses.json`, matched by course title). Set `updated` in course.json whenever its content changes; short notices for students go in `notices` (`{"date","text"}`) and show above the download button. Link each course from the About page Teaching list and add it to `sitemap.xml`.
- Short course addresses are redirect folders at the root: `/humanities/`, `/ciwp/`. Add one for each new course.
- `cv.pdf` is generated from the same data; regenerate it whenever the data changes.

## Content rules
- The site is English only (British spelling). Turkish-language items: English title first, then the original title in italics with "· In Turkish".
- Co-authors are kept in the data (`authors`, `with`) for the CV but not shown on the site.
- No meta notes or explanations aimed at visitors ("entries marked ↗…", "recordings are on…").
- Contact profile links are icons only (Simple Icons paths, `fill="currentColor"`, with `aria-label` and `title`); no decorative icons elsewhere.
- Every page includes `links.js`: links to other sites open in a new tab (`target="_blank" rel="noopener noreferrer"`). Internal links open in the same tab, and links to a section of the same page scroll there without adding `#…` to the address.

## Planned (agreed, not yet built)
- Upcoming events: show future talks separately under "Upcoming" on /talks/ (and the home page).
- Subscription: email sign-up (or RSS) for pieces published on the site.
- Print and PDF: clean print layout and a PDF download for on-site pieces.
- Teaching, for later: a key concepts page per course (CIWP has a Key Concepts doc), assignment guides (research question, abstract and annotated bibliography, presentation, Multi-Era Field Trip; expectations, grading, citation style, AI rule), exam preparation notes, a "For students" page (supervision topics, how to approach, reference letter rules, further reading for MA/PhD applicants), QR code on syllabus PDFs and first-week slides, site link on the university course system, AVESİS and email signature.
- Office hours booking: an appointment request on the Teaching or contact area tied to Google Calendar. Simplest route is a Google Calendar appointment schedule (booking page with set office-hour slots, confirmations and reminders), linked or embedded as a button; alternative is a form that emails requests for manual approval.
