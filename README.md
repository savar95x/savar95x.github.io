# savar95x.github.io
Source for my website, built with [Hugo](https://gohugo.io).  
Have a look at [savar.is-a.dev](https://savar.is-a.dev).  

Read these before changing anything:
- [DESIGN.md](DESIGN.md) is the design standard: every visual rule, and the list of things that were tried and rejected.
- [AGENTS.md](AGENTS.md) is the working guide for coding agents (and useful for humans too): how to build, test, commit and deploy.

## Layout
| Path | What's in it |
| --- | --- |
| `content/` | Pages in Markdown: `blog/` (posts), `work/` (projects), `notes/`, `about/`, `now.md` |
| `layouts/` | Templates (see below) |
| `static/` | CSS, JS, fonts, images and hand-made pages, copied into the site as-is |
| `archetypes/` | Front-matter templates for `hugo new` (`default.md`, `notes.md`) |
| `hugo.toml` | Site config |
| `.github/workflows/deploy.yml` | Builds and deploys the site |
| `savar_resume.pdf` | Resume, kept up to date by the resume sync bot |
| `DESIGN.md`, `AGENTS.md` | Design standard and working guide |

### Templates
| Path | Renders |
| --- | --- |
| `layouts/index.html` | Home: hero, 4 latest posts, 4 latest projects |
| `layouts/_default/single.html` | Blog posts |
| `layouts/_default/now.html` | `/now` (shows "Updated <lastmod>") |
| `layouts/blog/workout-sections/single.html` | Sub-pages of the Lifting for Beginners guide |
| `layouts/work/article.html` | Project write-ups (`layout: article`) |
| `layouts/{blog,work,notes}/list.html` | Section pages |
| `layouts/partials/` | `head`, `header`, `footer`, `article-header`, `read-next`, `share` |
| `layouts/_default/_markup/` | Render hooks: lazy images, heading anchors, scrollable tables |
| `layouts/shortcodes/youtube.html` | Click-to-load YouTube thumbnail |

### Styles and scripts
CSS loads in this order, and later files win:
1. `static/style.css`: the original base styles.
2. `static/uplift.css`: the overhaul, in numbered sections. Make new style changes here.
3. `static/article.css`: article pages only. It loads after `uplift.css`, so beating it needs a more specific selector or `!important`.

Every CSS and JS link carries `?v={{ now.Unix }}`, so each deploy busts the browser cache.

| Script | Does |
| --- | --- |
| `static/js/header.js` | Adds `.scrolled` to the header (frosted background) |
| `static/js/cpybtn.js` | Share/copy-link button, copy-link on heading anchors |
| `static/js/lightbox.js` | Click an article image to view it large |
| `static/js/videos.js` | Exercise video rows open a focused player |

Fonts (Playfair Display, IBM Plex Sans, IBM Plex Mono) and Phosphor icons are self-hosted in `static/fonts/`. Nothing loads from Google Fonts or a CDN.

## Adding content
**Post:** run `hugo new content blog/my-post.md`. Front matter: `title`, `description` (one short line), `date`, `image`, `time` ("5 min read"), `tags` (the first tag is the category and shows in blue). The home page shows the 4 newest posts that sit directly in `content/blog/`.

**Project:** add a file to `content/work/`. The card's corner icon depends on the front matter:
| Kind | Front matter | Icon |
| --- | --- | --- |
| Write-up on this site | `layout: article`, plus `image` and `time` | scroll |
| GitHub repo | `redirect: "https://github.com/..."` and `github: true` | GitHub logo |
| Live elsewhere | `redirect: "https://..."` | ↗ |

To keep a redirect-only project off its own page, add `build: {render: never, list: always}`. Keep `description` to one line, about 40 characters. Project titles show in lowercase.

**Note:** run `hugo new content notes/2026-12-20-something.md`. A note is a few plain lines with no title, shown in a list on `/notes/`. Notes don't get their own pages.

**/now:** edit `content/now.md` and bump `lastmod`. Keep each line short. Link to a page instead of explaining.

## Workflow
1. Preview with `hugo server -D` (`-D` includes drafts).
2. Commit and push to `master`. GitHub Actions builds the site and deploys it to Pages in about a minute. Progress is in the Actions tab.

Notes:
- `draft: true` in a post's front matter keeps it off the live site. Posts dated in the future don't show either.
- Each deploy is a fresh build, so deleted or renamed posts disappear from the site.
- Hand-made pages that aren't Hugo content (e.g. `blog/layover/`, `pss-website-demo/`) live in `static/`, at the same path they should have on the site.
- Leave `savar_resume.pdf` at the repo root. The bot pushes it there, and the workflow copies it into the build.
- `static/google3c5a5099e524b9ca.html` is the Google Search Console check. Don't delete it.
- If a deploy fails, the site stays on the last good version.

## apps.savar.is-a.dev
Small standalone tools live in a separate repo, [savar95x/react-apps](https://github.com/savar95x/react-apps), served by Vercel at `apps.savar.is-a.dev`. The search page lives there at `/search/`. Its project card here points to it, and the old address `savar.is-a.dev/work/search/` forwards there (`static/work/search/index.html`). Those pages load fonts and icons from this site.

## History
Until December 2026 the Hugo source lived in [savar95x.github.io-hugo](https://github.com/savar95x/savar95x.github.io-hugo), and this repo held the generated HTML, copied over by hand.

In December 2026 the UI got a round of improvements, kept close to the original look (details in DESIGN.md):
- IBM Plex Sans for text and IBM Plex Mono for dates and meta; Playfair Display stays for headings. All fonts and icons are self-hosted.
- One type scale and one set of text tones across every page, with a smaller scale on phones.
- Slightly darker neutral surfaces for more contrast.
- A three-link header (Writing, Work, About) with a short centred underline under the active link, and a small, dim footer.
- Calmer motion: no scroll reveals, page transitions, image zoom or card lift. Hovers only brighten.
- One link style everywhere, with no underline on the chevron links ("All posts", "Back to").
- Articles share one header: tag boxes with the category in blue, the title, a small caps subtitle, the date, read time, last updated and a copy-link button.
- Section links on headings, tables that scroll sideways on phones, click-to-load videos and exercise video rows with a focused player.
- Project write-ups use the same article layout. Projects have one-line descriptions and lowercase titles.
- New Notes and /now pages.
- A redesigned Contact Me list on About and plain mono social links under the home buttons.
- A new favicon: a cursive s with a blue dot.

## Preview
![](static/imgs/preview.png)
