# Working on this site

A guide for coding agents and anyone else picking this repo up. Read [README.md](README.md)
for the layout and [DESIGN.md](DESIGN.md) for the design rules before you touch anything.

## What the site is
Savar's personal site at savar.is-a.dev, so he has an online presence that doesn't depend
on social media. It shows what he has built and, above all, his writing. It should feel
minimal, static and snappy. It is also meant to become a reusable Hugo theme someday, so
keep templates and styles generic.

## How Savar likes to work
- **Overhaul, don't redesign.** Keep changes close to the current look. A full redesign
  was tried once and rejected outright.
- **Do exactly what was asked.** Don't add features or "improvements" that he didn't ask
  for. Most rejected ideas (see DESIGN.md) came from doing extra.
- **Show, don't describe.** For design choices, send screenshots or mockups (desktop and
  phone side by side) with a line or two of text, not long explanations.
- **Ask when it's unclear,** before doing costly work. If he refers to an image or
  "like this" and nothing is attached, ask for it.
- **Write in his voice.** Text on /now, notes and About should be plain and natural, the
  way a person writes. Keep it short, with no explaining or listy marketing tone. Use
  his wording, with the grammar fixed.
- When he says something looks off, compare it with what was there before and restore
  the old look unless he asks for something new.

## Build and check
```sh
hugo server -D            # local preview
hugo --quiet -d /tmp/out  # build check: must finish with no errors
```
The deploy workflow pins the Hugo version (extended build). Any recent extended Hugo works locally.

Before pushing a visual change:
1. Build, serve the output (`python3 -m http.server` in the build folder) and take
   screenshots with a headless browser at **1440 px and 390 px** widths. Use the real fonts:
   they are self-hosted, so a local server is enough.
2. Check both widths. Phones are where things usually break (buttons wrapping, padding).
3. Measure alignment instead of eyeballing it when icons sit next to text. `style.css`
   pushes every `.ph` icon down 4 px. In flex rows, reset that with
   `position: static; top: auto; display: block; line-height: 1`.

## CSS rules of thumb
- Put new styles in `static/uplift.css`, in a new numbered section or the matching one.
  Update `DESIGN.md` in the same commit.
- `article.css` loads after `uplift.css` on article pages. To override it, use a more
  specific selector or `!important`.
- Use the tokens (`--clr-*`, `--tx-*`, `--fs-*`), not raw colours or sizes.
- Hover only brightens. Transitions run 150 ms on the changed property, never `all`.
- No new JavaScript unless CSS truly can't do it.
- Some page-specific styles live in `<style>` blocks inside templates (e.g. the hero
  buttons in `layouts/index.html`, the About page in `content/about/_index.md`). Check
  there if a rule seems to come from nowhere.

## Commit and deploy
- Push to `master` and GitHub Pages deploys in about a minute.
- Savar sometimes pushes directly (for example the resume bot, or a verification file),
  so pull or rebase before pushing.
- Commit messages: short and plain, describing what changed.
- Standalone tools go in the `savar95x/react-apps` repo (Vercel, apps.savar.is-a.dev), not
  here.

## Known leftovers (safe to clean up if asked)
- `uplift.css` still has unused rules for `.icon-links` (an old icon row under the hero
  buttons). The home page now uses `.elsewhere`.
- A few `uplift.css` sections (2, 6, 7, 18) still have titles describing features that
  were later removed (the "now" status, progress bar, lede, end mark). Their rules are
  mostly overridden or empty.
- `content/work/home.html`, `old-home.html` and `searchold.html` are old experiments.
- The `inspired` branch on GitHub holds a rejected direction. It can be deleted.
- `static/imgs/me/` holds many photos; only `main.jpg` (home) and `sit.jpg` (About) are used.
