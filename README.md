# savar95x.github.io
Source for my website, built with [Hugo](https://gohugo.io).  
Have a look at [savar.is-a.dev](https://savar.is-a.dev).  

## Layout
| Path | What's in it |
| --- | --- |
| `content/` | Posts and pages in Markdown (`blog/`, `work/`, `about/`) |
| `layouts/` | Templates, partials and shortcodes |
| `static/` | CSS, JS, images and hand-made pages, copied into the site as-is |
| `archetypes/` | Front-matter templates for `hugo new` |
| `hugo.toml` | Site config |
| `.github/workflows/deploy.yml` | Builds and deploys the site |
| `savar_resume.pdf` | Resume, kept up to date by the resume sync bot |

## Workflow
1. Start a post with `hugo new content blog/my-post.md`, or add a Markdown file under `content/`.
2. Preview with `hugo server -D` (`-D` includes drafts).
3. Commit and push to `master`. GitHub Actions builds the site and deploys it to Pages in about a minute. Progress is in the Actions tab.

Notes:
- `draft: true` in a post's front matter keeps it off the live site.
- Each deploy is a fresh build, so deleted or renamed posts disappear from the site.
- Hand-made pages that aren't Hugo content (e.g. `blog/layover/`, `pss-website-demo/`) live in `static/`, at the same path they should have on the site.
- Leave `savar_resume.pdf` at the repo root. The bot pushes it there, and the workflow copies it into the build.
- If a deploy fails, the site stays on the last good version.

## History
Until December 2026 the Hugo source lived in [savar95x.github.io-hugo](https://github.com/savar95x/savar95x.github.io-hugo), and this repo held the generated HTML, copied over by hand.

## Preview
![](static/imgs/preview.png)
