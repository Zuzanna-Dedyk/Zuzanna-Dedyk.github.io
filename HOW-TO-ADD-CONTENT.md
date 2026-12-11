# How to add new content to the website

A step-by-step guide for adding articles, talks, events, workshops,
publications and projects. No coding needed: you copy a template, fill
in the blanks, preview, and publish.

> Short on time? You can always open Claude Code in this folder and say,
> for example: *"Add my new article: title …, outlet …, link …"*.
> This guide is for doing it yourself.

**Contents**
1. [The basics (read once)](#1-the-basics-read-once)
2. [Add a photo](#2-add-a-photo)
3. [Add an article (Writing page)](#3-add-an-article-writing-page)
4. [Add a talk or event](#4-add-a-talk-or-event)
5. [Add a new place where you taught a workshop](#5-add-a-new-place-where-you-taught-a-workshop)
6. [Add a new workshop](#6-add-a-new-workshop)
7. [Add a publication](#7-add-a-publication)
8. [Add a research project](#8-add-a-research-project)
9. [Preview, then publish](#9-preview-then-publish)
10. [If something goes wrong](#10-if-something-goes-wrong)

---

## 1. The basics (read once)

### Where things live

Each item on the site is **one text file** in its own folder:

| What | Folder | Appears on |
|---|---|---|
| Article or essay | `_writing/` | Writing page |
| Talk, seminar or event | `_talks/` | Teaching page, "Where I have taught and spoken" |
| Workshop (something you offer) | `_workshops/` | Teaching page, workshop tiles |
| Publication | `_publications/` | Research page, Publications list |
| Research project | `_projects/` | Research page, project tiles |
| Photos | `assets/images/` | wherever a file names them |

The easiest way to start is to **copy an existing file** in the same
folder, rename it, and change its contents. Or copy the template below.

### What a content file looks like

```
---
title: "My new article"
year: "2027"
---

Optional longer text, written as normal paragraphs.
```

- The part between the two `---` lines is the **front matter**: short
  labelled facts (`title:`, `year:` …). The page layout reads them and
  puts each in the right place.
- Below the second `---` is the **body**: normal text in Markdown
  (blank line between paragraphs; `**bold**`, `*italic*`,
  `[link text](https://…)`).
- Lines starting with `#` inside the front matter are **comments**: notes
  for you, never shown on the site.

### Five rules that prevent almost every problem

1. **Put text in straight double quotes:** `title: "Flavour: a map"`.
   This matters whenever the text contains a colon `:`.
2. **A double quote inside the text needs a backslash:**
   `title: "Why \"taste\" is not flavour"`. Typographic quotes (“ ”) and
   apostrophes (') need nothing.
3. **Dates are written year-month-day:** `date: 2027-03-14`.
4. **Indent lists with two spaces, never tabs**, exactly as in the templates.
5. **File names:** lowercase, words joined by hyphens, ending in `.md`,
   e.g. `4_coffee-and-memory.md`. No spaces, no accents.

### Drafts

Add `published: false` to the front matter of any file that isn't ready.
It shows in your local preview but **never on the live site**. Delete the
line when you want it published.

### Leaving something blank

If you don't have a value yet, leave the quotes empty: `year: ""`. The
site simply leaves it out. Never delete the line, so you know it's still
to fill.

---

## 2. Add a photo

Photos straight from a camera or phone are large (5–10 MB) and contain
hidden information, including **the GPS location where they were taken**.
Before a photo goes on the site, make a clean web copy with the
helper script (it removes ALL metadata, fixes rotation and colours, and
shrinks the photo to 1600 px, usually 100–300 KB):

1. Put the original somewhere in **`_private/photos/`** (never uploaded).
2. Open **Terminal** in the website folder and run, on one line:

   ```bash
   python3 tools/prepare_photo.py _private/photos/teaching/lisbon_2027/IMG_1234.jpg lisbon-2027-tasting-panel
   ```

   The first part is the original, the second the new name: lowercase
   with hyphens, starting with place and year. Several photos at once:
   just keep adding pairs (original, name) to the same line.
3. It prints one line per photo ending in **"no metadata"**. The copy is
   now in **`assets/images/photos/`**.

*Without the script* (e.g. on another computer): open the photo in
**Preview**, *Tools → Show Inspector* → ⓘ → GPS → **Remove Location
Info**; *Tools → Adjust Size…* longest side 1600; *File → Export…* JPEG at
about 75%; save it into `assets/images/photos/`.

In a content file you then refer to it as
`"assets/images/photos/lisbon-2027-tasting-panel.jpg"`.

**Alt text:** many templates have an `alt` or `image_alt` line. Write
one plain sentence describing the photo for people who can't see it:
`"Zuzanna Dedyk leading a coffee cupping for students in Lisbon"`.

> Keep your full-size originals in `_private/photos/`; that folder is
> never uploaded.

---

## 3. Add an article (Writing page)

**Example:** your new industry article.

1. In the `_writing/` folder, create a new file. Give it the **next
   number**: the existing files are `1_…` and `2_…`, so name it e.g.
   `3_my-article-title.md`. The highest number appears first on the
   Writing page.
2. Paste this template and fill it in:

```
---
title: "Title of the article"
# One or two sentences, max ~160 characters (search results, link previews)
description: "What the article is about, in one sentence."
# Web address on your site: /writing/ + short name with hyphens + /
permalink: /writing/my-article-title/
outlet: "Name of the magazine or website"
year: "2027"
# Full link to the published article (leave "" if it is print only)
link: "https://…"
# Picture for the tile: the article's opening page, a screenshot or a photo
cover_image: "assets/images/photos/my-article-cover.jpg"
image_alt: "Opening page of the article in the magazine"
# One sentence shown at the top of the article page
abstract: "One-sentence summary of the article."
---

Optional: a short note about the piece, in your own words. For example
why you wrote it or one idea from it. A few sentences are enough; the
"Read the article on …" button is added automatically from "link".
```

3. Preview and publish (section 9).

---

## 4. Add a talk or event

Everything you taught or spoke at appears in the dated list **"Where I
have taught and spoken"** on the Teaching page (newest first, grouped by
year; the first 8 are shown, the rest behind "Show all"). There are two
ways to add one. Ask yourself: **does it need its own page?**

- **No** (most workshops, short sessions): add one block to
  `_data/events.yml`. See section 5. This is the quick way.
- **Yes** (an invited talk with a write-up, photos, slides): make a file
  in `_talks/` as below. Do **not** also add it to `events.yml`.

1. In `_talks/`, create a file named after the event, e.g.
   `porto-2027-seminar.md`. The file name becomes the web address
   (`/talks/porto-2027-seminar/`), so keep it short.
2. Paste and fill in:

```
---
title: "Title of the talk or session"
description: "One sentence for search results (max ~160 characters)."
# The four lines below build the row in the Teaching list.
# A talk WITHOUT event_type is not listed there.
event_type: "Invited talk"        # e.g. Invited research seminar, Keynote, Conference workshop, Masterclass
host: "Name of the event or institution"
city: "City"
country: "Country"
date: 2027-03-14
# Which Teaching filters it belongs to: any of coffee, wine, science
categories: [coffee, science]
# Optional: if this was one of your workshop offerings, its address.
# The event then also shows under "Where I have taught this" on that workshop's page.
workshop: "/teaching/sensory-neuroscience-for-coffee-professionals/"
# One photo (see section 2)
photo: "assets/images/photos/city-2027-talk.jpg"
image_alt: "Zuzanna Dedyk presenting to …"
# Short summary shown when the row is opened, and at the top of the page
abstract: "Two sentences: what the session was and who it was for."
# Optional: slides (a PDF in assets/files/) or a recording link
slides: ""
recording: ""
---

Optional longer write-up: what happened, what you noticed, thanks to
hosts and sponsors.
```

3. Leave out the `workshop:` line if it doesn't apply.
4. **Upcoming event?** Add it now with its future date; it appears at the
   top of the list straight away. After the event, add photos and a
   write-up to the same file.
5. Preview and publish (section 9).

---

## 5. Add an event without its own page (quick way)

Use this for a workshop you taught again, a short session, a guest
lecture: anything that should appear in the Teaching list but doesn't
need a page.

1. Open **`_data/events.yml`**.
2. Copy an existing block (from `- date:` down to the next empty line),
   paste it at the top of the right year, and change the text:

```
- date: "2027-03"                 # year-month; or "2027" if you only know the year
  title: "Coffee sensory workshop" # what it was; describe it if it had no title
  type: "Workshop"                 # small label on the right
  host: "Name of venue or event"   # "" if none
  city: "City"
  country: "Country"
  categories: [coffee]             # any of coffee, wine, science
  summary: "Who attended, e.g. baristas and roasters."   # shown when the row opens; "" for nothing
  # Optional: it was one of your workshop offerings? Then add its address;
  # the row links there and appears under "Where I have taught this".
  workshops: ["/teaching/sensory-neuroscience-for-coffee-professionals/"]
```

3. Optional extras: `date_label: "16–17 September 2027"` shows exact days
   instead of the month; `check: "confirm the venue"` adds a yellow
   reminder that only you see in the local preview.

> **Spacing matters** in this file: keep the two spaces in front of each
> line inside a block, exactly as in the existing ones. If the preview
> shows an error after you save, compare your block with the one above.

### Coffee judging

The judging list (Teaching page, closed by default) lives in
`_data/judging.yml`: one line per competition, grouped by year. It shows
only in your local preview until you change `live: false` to
`live: true` at the top of that file.

---

## 6. Add a new workshop

A **workshop** here means something you offer and can be invited to
teach again (not a one-off date; that is a talk/event, section 4).

The easiest way: **copy an existing workshop file** in `_workshops/`
(e.g. `1_intro_flavour_workshop.md`), name the copy with the next number
(`6_my-workshop.md`), and replace the contents. The file's comments
explain each part. The essentials:

```
---
title: "Workshop title"
description: "One sentence for search results (max ~160 characters)."
permalink: /teaching/workshop-title-with-hyphens/
# Position among the workshop tiles (1 = first)
order: 6
categories: [coffee, science]
headline: "The question the workshop answers?"
lead: "Two sentences: what happens and what people leave with."
audience: "Who it is for."
length: "Around 2 hours, including guided tasting (adapted to your event)"
takeaways:
  - "First thing participants take away."
  - "Second."
  - "Third."
outline:
  - { step: "Welcome and a first sip", minutes: 10 }
  - { step: "Next part", minutes: 30 }
cover_image: "assets/images/photos/workshop-cover.jpg"
cover_alt: "Description of the cover photo"
photos:
  - { src: "assets/images/photos/workshop-photo-1.jpg", alt: "Description" }
  - { src: "assets/images/photos/workshop-photo-2.jpg", alt: "Description" }
# Where you have taught it: add those dates to _data/events.yml (section 5).
# While you're still writing it: published: false keeps it OFF the live
# site but visible in your local preview. Delete the line to publish.
published: false
---

The longer essay ("Read more" on the page), as normal paragraphs.
```

---

## 7. Add a publication

Publications appear on the Research page, newest year first, and each
gets a page with its abstract.

1. In `_publications/`, create a file such as `dedyk-2027-flavour-maps.md`.
2. Paste and fill in:

```
---
title: "Full title of the paper"
description: "One sentence for search results (max ~160 characters)."
authors: "Zuzanna Dedyk, Second Author, Third Author"
journal: "Journal name (or bioRxiv / PsyArXiv for a preprint)"
year: 2027
doi: "https://doi.org/10.xxxx/xxxxx"
abstract: "Paste the abstract here, in one paragraph."
---
```

For a preprint, put the server name in `journal:` and its link in `doi:`.

---

## 8. Add a research project

1. In `_projects/`, create a file with the next number, e.g.
   `4_project-name.md`. Projects appear on the Research page in number
   order.
2. Paste and fill in:

```
---
title: "Project name"
description: "One sentence for search results (max ~160 characters)."
permalink: /research/project-name/
timeline: "2027 – present"
# Picture for the tile and the page: a photo or one of your research figures
image: "assets/images/photos/project-figure.jpg"
image_alt: "What the figure or photo shows"
# Short summary shown at the top of the project page
summary: "Two or three sentences on the question and approach."
collaborators: "Name One, Name Two, PI Name Three"
institutions: "Institution, City; Institution, City"
partners: ""
links:
  - { label: "Lab website", url: "https://…" }
  - { label: "Preprint", url: "https://…" }
---

## A heading for the longer text

The full description ("Read more about the project"). Use `##` for
headings here (one `#` would compete with the page title).
```

If there is no picture yet, delete the `image:` and `image_alt:` lines;
the tile shows a plain square until you add one.

---

## 9. Preview, then publish

### Preview on your computer (recommended every time)

1. Open **Terminal** and go to the site folder:

   ```
   cd ~/Developer/CODE/Zuzanna-Dedyk.github.io
   ```

2. Start the preview:

   ```
   ./preview.sh
   ```

3. Open **http://localhost:4000** in your browser and check your new
   item. The preview updates by itself when you save a file; just reload
   the page.
   - **Yellow notes** (e.g. "year?", "to confirm") are reminders for
     missing information. They only appear in this local preview, never
     on the live site.
4. Stop the preview with **Ctrl + C** in Terminal when you're done.

### Publish

Publishing = saving a snapshot of your changes in git (**commit**) and
sending it to GitHub (**push**). GitHub then rebuilds the live site in
1–2 minutes.

1. In Terminal (in the site folder), check which branch you're on:

   ```
   git branch --show-current
   ```

   It must say **`main`**. (While the redesign is still on its own
   branch, `redesign`, ask Claude to add the content there instead.)

2. See what changed:

   ```
   git status
   ```

   You should see only your new or edited files. Nothing from
   `_private/` will ever appear here; it is ignored on purpose.

3. Save the snapshot with a short description:

   ```
   git add -A
   ```

   ```
   git commit -m "Add article: Title of the article"
   ```

4. Send it to GitHub:

   ```
   git push
   ```

5. Wait 1–2 minutes and check the live site:
   https://zuzanna-dedyk.github.io

---

## 10. If something goes wrong

| Problem | Likely cause and fix |
|---|---|
| Preview stops with an error mentioning a file name and "YAML" | A front-matter mistake in that file: usually a missing quote, a colon inside unquoted text, or a tab instead of spaces. Compare with the template. |
| New item doesn't appear | Check the file is in the right folder, ends in `.md`, and starts and ends its front matter with `---`. For talks: is `event_type:` filled in? Is `published: false` still in the file? (Drafts show only in the local preview.) |
| Photo doesn't show | The path must match the file name exactly, including capitals and the extension (`.jpg` vs `.JPG`). It starts with `assets/images/`, no leading slash. |
| Live site hasn't changed after pushing | Wait 2 minutes, then reload with ⌘⇧R. On GitHub, the repository's **Actions** tab shows whether the build succeeded (green tick) or failed (red cross, with the error). |
| `./preview.sh` says "permission denied" | Run `chmod +x preview.sh` once, then try again. |
| Anything else | Open Claude Code in the site folder and describe what you tried and what you see. |
