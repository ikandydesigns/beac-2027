# BEAC Equity Conference 2027 — website prototype (v2, "The Room")

A story-led, responsive static website: plain HTML, CSS and a little JavaScript. No Duda, no build tools beyond PowerShell.

## View it
- Double-click `index.html`, or run `powershell -File _tools/serve.ps1` and open http://localhost:8750

## Where things are
- `_src/pages/*.html` page content · `_src/layout.html` header/footer · `_src/partials/` shared blocks
- `assets/css/beac.css` design system · `assets/js/beac.js` scroll story, countdown, role selector · `assets/js/forms.js` **all 19 forms**
- Rebuild after edits: `powershell -ExecutionPolicy Bypass -File build.ps1`
- `_old/` holds the first (document-style) version, kept only for reference.

## Forms
Defined once in `forms.js`. `data-form="id"` on any button opens a form as a pop-up; `data-form-embed="id"` puts it on the page. `forms.html` lists them all. In this prototype they validate and show a success screen but send nothing.

## Before going live
Open `build-notes.html` (internal): every fact BEAC must confirm (each shows as a gold "TBC" tag), the story strategy, and the image register. Then set `$Prototype = $false` in `build.ps1`, rebuild, delete `build-notes.html`.

## Added in round 3
- `assets/js/data.js` holds past presenters, 2027 presenters, agenda tracks and the schedule. Edit it and the Speakers and Two Days pages update (no rebuild).
- `downloads/` has 26 PDFs (19 printable forms + 7 documents). Rebuild them with `_tools/make-pdfs.ps1` while the preview server is running.
- `emails/` has 19 branded HTML emails and plain-text twins. Edit wording in `_tools/make-emails.ps1` and re-run it.
- Internal pages (delete before launch): `build-notes.html`, `process-map.html`, `image-needs.html`.
- Private pages (unlisted, noindex): `speaker-hub.html`, `sponsor-hub.html`. Add a page password in Duda when moving there.
- `presenter-promo-kit.html` (private, unlisted): self-serve share-graphic maker for speakers, keynotes, sponsors and exhibitors (canvas, runs in the browser), plus captions and email copy. Logic in `assets/js/promo.js`. PDF version in `downloads/`. Two emails deliver it (`presenter-promo-kit`, `sponsor-promo-kit`).
- Share-graphic renderer: `assets/js/promo-draw.js` (two styles: light editorial modeled on the user's Featured Speaker sample, and bold dark). Sample PNGs live in `assets/img/samples/` and can be re-rendered with `print/sample.html` (headless Edge screenshot).
