# Design standard — savar.is-a.dev

The site should feel **minimal, static and snappy**: a quiet dark page where the
content is the only thing that moves your eye. Every change should follow these rules.
If a rule gets in the way, change the rule here first.

This site is also the seed of a reusable Hugo theme. Layouts and styles should stay
generic: personal content (name, links, intro, photo) belongs in content files or
`hugo.toml`, not hard-coded in templates, so the theme can be lifted out later.

## Principles
1. **Static.** Everything is on the page when it loads. No scroll reveals, no page
   transitions, no progress bars, no parallax.
2. **Hover brightens, never recolours or moves.** Grey text goes to white, surfaces go up
   one shade, borders go up one shade. Nothing lifts, zooms, slides or turns blue.
3. **CSS only.** Interactions are plain CSS transitions. JavaScript only where CSS can't
   do the job (e.g. the scrolled-header class).
4. **One accent, used deliberately.** Blue (`--clr-accent`) marks *where you are* (the nav
   underline), *who I am* (my name) and *anchors each article* (first tag, a short blue segment on the
   dividers, link underlines, list bullets and note boxes), so a page is never washed out at rest. It is never a hover colour.
   Yellow highlight is only for emphasis inside articles.
5. **Neutral greys.** The background stays neutral black, not tinted.

## Tokens (`static/style.css` `:root`, overridden in `static/uplift.css` by colorchange v1.1)
| Role | Token |
|---|---|
| Page | `--clr-bg` (5.5%) |
| Card | `--clr-bg-alt2` (8%) |
| Card hover / raised | `--clr-bg2` (9.5%) |
| Hairlines | `--clr-bg3` (12%) |
| Borders | `--clr-bg4` (16%) |
| Strong borders | `--clr-bg5` (20%) |
| Text | strong `--clr-fg` 95% · body `--clr-fg1` 82% · muted `--clr-fg2` 68% · `--clr-fg3` 60% · quiet `--clr-gray` 56% |

## Motion
- Duration **150 ms** for colour, background and border changes, `ease`. Nothing longer
  than 250 ms (the nav underline).
- Transition only the properties that change: never `transition: all`.
- Respect `prefers-reduced-motion`: transitions off.

## Shape
- Cards: 10 px radius, 1 px `--clr-bg3` border, no lift.
- Small cards (read next): 8 px radius.
- Tags: 4 px radius.
- Images: in cards, edge to edge under the card's top corners. In articles, 8 px radius
  and a 1 px `--clr-bg4` border. Images show in natural colour at 85% saturation and
  never change on hover. The profile photo is the one exception (grey → colour on hover).
  Mockups with a transparent background go in `<figure class="bare">`: no border or radius,
  so they sit straight on the page (e.g. the Rivedi banner).
- Last updated: an article whose front matter has a `lastmod` later than its `date` shows
  "Updated <date>" after the read time. On phones the read time hides to keep one line.

## Type
Hierarchy comes from **size and colour first, weight last** (inspired by andersnoren.se,
where everything is regular weight). One scale on every page (tokens in `uplift.css`):

| Token | Size | Used for |
|---|---|---|
| `--fs-page-title` | 2.5rem | page titles, hero |
| `--fs-section` | 1.625rem | section headings, h2 in articles |
| `--fs-card-title` | 1.25rem | card titles (Playfair); project names 1.125rem sans |
| `--fs-body` | 1.125rem | all running text on every page |
| `--fs-desc` | 0.9375rem | card descriptions, read next |
| `--fs-small` | 0.875rem | nav, buttons, secondary links ("All posts", "Back to"), article meta |
| `--fs-micro` | 0.8125rem | tags, card dates, footer; uppercase labels at 0.75rem |

Phone sizes are set at the top of `static/phone.css`.

Four tones: **strong** (headings, titles, active nav) > **body** (running text) >
**muted** (descriptions, subtitles) > **quiet** (meta, labels, secondary links).
A secondary link must never be louder than the description above it.
Weights: sans 400 everywhere, 500 only for project names and highlights; headings
Playfair 500; my name Playfair 600 italic.

- Headings: Playfair Display. Body: IBM Plex Sans.
- Project names are lowercase (deliberate).
- Line height: 1.75 for all running text on every page (paragraphs, list items, card
  descriptions, notes); 1.25 for headings; UI labels (nav, buttons, tags, dates) stay tight.
- Articles use the full content width of the page (900 px container), body at 18 px with
  1.8 line height; every paragraph the same size.
- Article header: tags as small boxes (first one blue = category, the rest grey), title,
  subtitle as a small tracked uppercase line (13 px, muted), then "date · read time" (date brighter,
  read time dimmer) with the copy-link button on the right.
- Links in any running text (articles, About, page intros, notes, /now): white text with a
  thin blue underline; hover makes it solid. The About contact list follows the same rule.
- Lists: blue bullets for the first level, grey for nested; numbered lists in grey.
- Article images: full width, 8 px radius, hairline border, lazy-loaded. Clicking opens the
  image whole on a dark backdrop (click or Esc to close). Captions sit under the image,
  left-aligned, small grey.
- Sharing: one quiet link button by the date. It copies the link (on phones it opens the
  system share sheet) and shows a check with a small blue label for 1.8 s.
- Section links: headings show a dim "#" on hover; clicking it copies a link to that
  section and turns the # blue briefly.
- Tables: in a rounded bordered box that scrolls sideways on phones; small uppercase grey
  header row; hairline row and column lines; no icons in cells.
- Videos: a bordered list of rows (thumbnail, title, tag, one-line description). Clicking a
  row opens a focused player (16:9, dark backdrop, title bar with close). Esc, the close
  button or a click outside closes it and stops the video.
- Every article-like page (posts, guide sub-pages, project write-ups) uses the shared `article-header` and
  `read-next` partials, so they always look the same.
- Highlights are a soft yellow marker stroke on the lower half of the text, not a block.
- Article ending: one divider, a quiet subscribe box (neutral, home-button shape),
  then Read next cards showing tag · date, title and description.

## Favicon
A hand-drawn cursive s in `--clr-fg` (#e6e6e6) ending in a blue dot (#61b5fa, the accent), in
`static/favicon.svg` with a 64 px `favicon.png` fallback. The old Phosphor loop icon is kept as
`static/favicon-old.svg`.

## Icons
Thin line icons (Phosphor style, ~1.75 px stroke), 16–18 px, in `--clr-gray`, brightening
to `--clr-fg2` on hover.
- GitHub logo → opens a repository.
- ↗ → opens something live elsewhere.
- Scroll → opens a write-up on this site.
- Chevrons (‹ ›) for "Back to …" and "All …" links. On hover the label brightens and the
  chevron steps 2 px (no underline). Back links hang their chevron in
  the left margin so the label lines up with the content edge.

## Layout
- Content width 900 px with 4 vw side padding; header, footer and hairlines align to it.
- Section spacing: `--section-gap` (3–4 rem).
- Hero buttons: 18 × 32 px padding on desktop, two equal columns on phones (styles in `layouts/index.html`).
- Project descriptions are one line (about 40 characters); longer text is cut with "…".
- Card insides: 2.25 × 2 rem on desktop.

## Phones (`static/phone.css`, 600px and below)
The phone has its own layout, not the desktop one squeezed. All of it lives in one file.
- 24 px side margins, spacing on an 8 px grid.
- Home opens on the full-width photo, fading into the page, with the header over it. It is
  the only image that runs edge to edge; every other image stays inside the margins with
  rounded corners.
- No boxes around lists. Writing: newest post big, the rest as rows (72 px thumbnail, meta,
  title) separated by space. Work: name, description and tags, split by hairlines; the home
  page leaves the tags out.
- List pages have no "Back to Home"; the nav already covers it. Articles keep their back link.
- Links have tap areas about 44 px tall. Rows brighten when pressed.
- Footer: links in one centred group, © dimmer below.
- Type: hero 32 px, page titles 28 px, sections 20 px, body 15 px, meta 12 px.

## Footer
One line, plain, on desktop. Left: "© year Name" as text. Right: links in one group. All dim; hover
brightens one step.

## Borrowed from helenazhang.com and tobiasfried.com
- Meta text (dates, tags, labels, read time, footer, secondary links) in IBM Plex Mono.
- Section headings carry a small Phosphor icon.
- Intro highlights use the same yellow marker as articles.

## Fonts and icons are self-hosted
All fonts live in `static/fonts/` as Latin-subset woff2 files (Playfair Display, IBM Plex
Sans, IBM Plex Mono), declared in `static/fonts/fonts.css`; the two main ones are preloaded.
Phosphor icons (regular, bold, fill) live in `static/fonts/phosphor/` and load without
blocking the page; a weight's font file only downloads on pages that use it. No request
goes to Google Fonts or unpkg.

## About: contact list
A bordered, rounded list (like tables): each row is one link with an icon, a mono uppercase
label, the value in white, and a ↗ on the right. Hovering brightens the row, the icon and
the ↗. On phones the label hides and the value takes its place.

## Socials
- Home: none. The hero ends with its two buttons.
- About: the full Contact Me list (Mail, GitHub, LinkedIn, Resume).

## Writing on the site
Text in Savar's own voice (/now, notes, About, intros) is plain and short, the way he'd
write it. Use his words with the grammar fixed. No explaining, no "the unexpected part:",
no bolded sentences. On /now, each item is a name plus at most one short line, linking
to a page instead of describing.

## Tried and rejected: don't bring these back
Each of these was built, shown and turned down. Ask before reviving any of them.
- A full redesign of the site (the overhaul must stay close to the original look).
- Scroll reveals, page transitions, a reading progress bar, parallax.
- Image zoom on hover, grayscale-to-colour on hover (except the profile photo), cards that lift.
- Blue as a hover colour (e.g. "All posts" turning blue), a blue tint in the background.
- A "currently building …" status in the header, a "latest note" block on the home page,
  five links in the header (it has three: Writing, Work, About).
- Tabs or filters on list pages, a table of contents in articles.
- In articles: a drop cap, a bigger lede paragraph, an end-mark dot, a "copy title" T
  button, an italic serif subtitle, a coloured subscribe box.
- Fonts: Geist ("too common"), Newsreader. The serif stays Playfair Display.
- Social links in the home hero in any form: an icon row under the buttons, quiet mono
  links under the buttons (GitHub ↗ LinkedIn ↗ Mail ↗), a sentence in the intro
  ("You can find me on …"), or rounded pills.
- Reddit and Instagram links anywhere on the site.
- Square icon buttons attached to or beside the hero buttons (four versions were mocked:
  resume + download joined or apart, mail + copy, both). Savar has a different
  "one button and one box" idea in mind. Ask him for a sketch before trying again.
- The `inspired` branch: a bigger restyle inspired by helenazhang.com and tobiasfried.com.
  Only the parts listed under "Borrowed from" above were kept.
