# savar95x.github.io
Source for my website, built with Hugo.
Have a look at [savar.is-a.dev](https://savar.is-a.dev).

## Workflow
- Write in `content/`, tweak looks in `layouts/` and `static/`.
- Preview locally with `hugo server -D`.
- Push to `master`. GitHub Actions builds the site and deploys it to Pages.

Hand-made pages that aren't Hugo content (e.g. `blog/layover/`, `pss-website-demo/`) live in `static/` and are copied as they are.
`savar_resume.pdf` at the root is kept up to date by the resume sync bot and copied into the build.

## Preview
![](static/imgs/preview.png)
