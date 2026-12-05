# VIBE website: motion redesign

A rebuild of the motion website in this repo as a Next.js project, filled
with the content of the live site at [vibevents.eu](https://vibevents.eu).
It keeps the original's motion (a 3D phone flying through the page,
scroll-scrubbed screens, the glitching type) and adds parts of its own: a
neon logo intro, the "What VIBE does" cards, a tracklist bar under the tour.
Next.js static export, Tailwind 4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # writes a static site to out/, then pre-compresses it (.gz and .br)
```

`out/` is plain files: serve it with any static file server (it uses
absolute paths, so it does not open by double-clicking `index.html`).

This is a copy of the site's source from the VIBE app's own repository,
which also holds its deployment setup; that part is not included here.

## Where things are

| Path | What |
|---|---|
| `app/site.ts` | Facts used across the site: App Store link, contact address, catalogue numbers, venue list |
| `app/globals.css` | Colour tokens and the type system (Tailwind theme) |
| `app/chrome.css` | Header, full-screen menu and footer, shared by every page |
| `app/components/home/` | Homepage sections, in page order in `app/page.tsx` |
| `app/components/home/motion.ts` | The homepage's scroll engine (see below) |
| `app/components/home/home.css` | Homepage styles, plain CSS so they win over Tailwind's layers |
| `app/legal/` | Privacy and terms content and their renderer |
| `scripts/gen-screens.py` | Builds the phone screens from raw App Store captures (not in this repo) |
| `scripts/gen-sequences.py` | Cuts the screen recordings the phone scrubs through (see below) |

## Design rules

- One typeface, Archivo. Headlines use its condensed black cut in caps (the
  `display` class); everything else is the normal width. No second family and
  no monospace.
- Black, white and greys, plus lime (`#94FF00`) for what you can act on. Purple
  (`#9100FF`) appears only as the soft light behind phones and in the logo.
- Copy says only what the shipped app does. Numbers in `app/site.ts` are rounded
  down from the production catalogue; re-check them before raising any.

## The homepage

The homepage is one scroll-driven piece. A single phone (`PhoneRig.tsx`) is
fixed to the window, and `motion.ts` flies it between *seats*: phone-shaped
spaces the sections keep for it (`Seat.tsx`). The phone turns in 3D on the
way, and its screen scrubs through a recording of each feature as you scroll
the tour. On the first visit of a session an intro lights the logo up like
the app's "Neon, reflected" loader, then shrinks into the phone's screen.

- **Modes.** `modeScript.ts` runs inline before anything paints and marks
  `<html>`: `data-motion="on"` for the scroll piece, otherwise (Reduce Motion,
  very small windows, no JS) every section is plain flow with still phones.
  `data-layout="narrow"` is the stacked phone layout. Crossing modes (rotating
  a tablet) reloads the page. State lives in data attributes, never classes,
  so nothing collides with a Tailwind utility.
- **What VIBE does.** As the hero phone leaves, the headline's lines fly
  into the titles of four cards (`Hero.tsx`), and an iPhone drawn in CSS
  (titanium band, buttons, island) rises out of each card's foot, its screen
  playing that part (`PartArt.tsx`: the map, the timetable, the pass, the
  rating step). `home.css` plays a screen only while the engine marks
  its card `data-live` (risen, hero in view); without motion the screens
  rest in their finished state and loop only if Reduce Motion is off.
- **Links into the homepage** are plain `<a>`, not `next/link`: the engine
  sets itself up on a full page load. `/#wallet` and the like skip the intro
  and land on that part; `data-go` on a link makes it glide there in-page.
- **Full-page screenshots** need Reduce Motion on (Playwright
  `reducedMotion: 'reduce'`): with motion the sections are pinned and the
  phone is fixed, so a stitched capture looks broken.
- **Recordings.** `python3 scripts/gen-sequences.py <dir of .mov>` cuts
  `ad/capture/raw` simulator recordings into `public/assets/seq/<name>/NNN.webp`
  and writes `app/components/home/sequences.json`; the steps in the script map
  scroll to video time. Clips are cut at 60 fps of the recording (anything
  less scrubs visibly choppy), about 20 MB in all. They load only when the
  tour is near, coarse to fine (every 8th frame first), so a part-loaded
  recording still plays end to end; narrow windows load every 2nd frame.
- **Caching.** nginx caches `/assets/` for 30 days, so a changed asset needs a
  new file name, not a new file under the old one.

