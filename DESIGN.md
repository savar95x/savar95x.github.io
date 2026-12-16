# Design standard — savar.is-a.dev

The site should feel **minimal, static and snappy**: a quiet dark page where the
content is the only thing that moves your eye. Every change should follow these rules.
If a rule gets in the way, change the rule here first.

## Principles
1. **Static.** Everything is on the page when it loads. No scroll reveals, no page
   transitions, no progress bars, no parallax.
2. **Hover brightens, never recolours or moves.** Grey text goes to white, surfaces go up
   one shade, borders go up one shade. Nothing lifts, zooms, slides or turns blue.
3. **CSS only.** Interactions are plain CSS transitions. JavaScript only where CSS can't
   do the job (e.g. the scrolled-header class).
4. **One accent, used rarely.** Blue (`--clr-accent`) marks *where you are* (the nav
   underline) and *who I am* (my name, the drop cap). It is never a hover colour.
   Yellow highlight is only for emphasis inside articles.
5. **Neutral greys.** The background stays neutral black, not tinted.

## Tokens (all in `static/style.css` `:root`)
| Role | Token |
|---|---|
| Page | `--clr-bg` (4%) |
| Card | `--clr-bg-alt2` (6%) |
| Card hover / raised | `--clr-bg2` (7%) |
| Hairlines | `--clr-bg3` (10%) |
| Borders | `--clr-bg4` (14%) |
| Strong borders | `--clr-bg5` (18%) |
| Text | `--clr-fg` 90% · `--clr-fg1` 75% · `--clr-fg2` 65% · `--clr-fg3` 55% · `--clr-gray` 53% |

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

## Type
- Headings: Playfair Display. Body: Geist.
- Project names are lowercase (deliberate).
- Articles use the full content width of the page (900 px container).

## Icons
Thin line icons (Phosphor style, ~1.75 px stroke), 16–18 px, in `--clr-gray`, brightening
to `--clr-fg2` on hover.
- GitHub logo → opens a repository.
- ↗ → opens something live elsewhere.
- Scroll → opens a write-up on this site.
- Chevrons (‹ ›) for "Back to …" and "All …" links.

## Layout
- Content width 900 px with 4 vw side padding; header, footer and hairlines align to it.
- Section spacing: `--section-gap` (3–4 rem).
- Phone: buttons and links keep at least 44 px touch height.

## Footer
One line. Left: name, then copyright (dimmer). Right: links in one group. All dim; hover
brightens one step.
