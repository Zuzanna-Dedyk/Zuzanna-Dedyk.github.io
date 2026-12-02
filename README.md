# Zuzanna-Dedyk.github.io

Personal academic website of Zuzanna Dedyk, built with Jekyll and hosted
on GitHub Pages.

Live site: https://zuzanna-dedyk.github.io

## How the content is organised

- `index.md`: Home page text (bio, research interests, facet tiles)
- `_site_pages/`: About, Research, Teaching, Writing (and Contact, which
  now forwards to About)
- `_workshops/`: one file per workshop offering
- `_talks/`: one file per past talk or session
- `_projects/`: one file per research project
- `_publications/`: one file per publication
- `_writing/`: one file per article or essay
- `assets/css/tokens.css`: all colours, fonts and spacing (see `DESIGN-SYSTEM.md`)
- `assets/css/site.css`, `assets/js/site.js`: styles and the small scripts
- `_layouts/` and `_includes/`: page templates and reusable pieces
- Private working files (briefs, drafts, photo library) live in
  `_private/` and `CLAUDE.md`, which are never uploaded (see `.gitignore`).

## Adding new content

To add a new publication, talk, project, or workshop, create a new
`.md` file in the matching folder above, following the pattern of an
existing file. The site rebuilds and updates automatically within a
minute or two of pushing to GitHub — no other steps required.

## Local preview (optional)

Quickest: run `./preview.sh` in Terminal from this folder.

Needs Ruby 3.3 (installed with rbenv; the version is pinned in
`.ruby-version`). Gems install into `vendor/bundle`, which is not uploaded.

```
~/.rbenv/versions/3.3.11/bin/bundle install
LANG=en_US.UTF-8 ~/.rbenv/versions/3.3.11/bin/bundle exec jekyll serve
```

Then open http://localhost:4000 in your browser. `LANG=en_US.UTF-8`
lets Jekyll read typographic characters such as "—" and "é".
