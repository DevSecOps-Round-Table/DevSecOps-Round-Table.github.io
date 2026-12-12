# dsort.net — DevSecOps Round Table website

Jekyll source for [dsort.net](https://dsort.net), the website of the DevSecOps Round Table (DSORT) online tech user group and the STL Cyber Meetup.

- Responsive (mobile → desktop), with a collapsible menu on small screens
- Light and dark themes that follow the visitor's OS/browser setting (`prefers-color-scheme`)
- No external CSS/JS frameworks, fonts, or trackers. YouTube players are click-to-load (`youtube-nocookie.com`)
- Built with Jekyll 4.4 and deployed to GitHub Pages by a GitHub Actions workflow (`.github/workflows/jekyll.yml`)

## Pages

| URL | Source | Content |
|---|---|---|
| `/` | `index.html` | Home: focus areas, upcoming streams, recent sessions, the two groups |
| `/live/` | `live.html` | YouTube live player + upcoming streams from `_data/streams.yml` |
| `/recordings/` | `recordings.html` | All sessions in `_talks/`, with search and group/topic filters, plus the channel's uploads playlist |
| `/talks/<name>/` | `_talks/<name>.md` | One page per session: video, slides, links |
| `/slides/` | `slides.html` | Every session that has a `slides_url` |
| `/links/` | `links.html` | Community links and resources from `_data/links.yml` |
| `/speak/` | `speak.md` | Call for speakers → Sessionize |
| `/code-of-conduct/` | `code-of-conduct.md` | Adapted from the Linux Foundation Events Code of Conduct |
| `/about/` | `about.md` | About DSORT and STL Cyber |

## Run locally

```bash
bundle install
bundle exec jekyll serve --livereload
# open http://localhost:4000
```

Works with Ruby 3.2 through 4.0. Ruby 3.4 and 4.0 stopped loading some standard-library gems automatically (`csv`, `base64`, `bigdecimal`, `logger`, `ostruct`), so the Gemfile lists them explicitly.

The site uses plain Jekyll 4.4, not the `github-pages` gem. That gem depends on `commonmarker` 0.23, which can't be installed on Ruby 4.0.

If you upgrade Ruby or an earlier install failed, start from a clean lockfile:

```bash
rm -f Gemfile.lock
bundle install
```

On Fedora, the native extensions need build tools. Install them with `sudo dnf install ruby-devel gcc gcc-c++ make redhat-rpm-config`.

## Common updates

### Add a recording (or update a session after it's published)

Create or edit a file in `_talks/`. The file name becomes the URL (`_talks/my-talk.md` → `/talks/my-talk/`).

```yaml
---
title: "Threat Modeling Agentic AI with STRIDE"
date: 2026-08-31
group: stlcyber              # dsort | stlcyber (see _data/groups.yml)
speaker: Jane Doe
format: Presentation & discussion
summary: One or two sentences shown on cards and in link previews.
tags: [AI, Agentic AI, Threat Modeling]
youtube_id: abc123XYZ        # the part after watch?v=
slides_url: /assets/slides/threat-modeling-stride.pdf   # or any external URL
slides_embed:                # optional: embeddable URL (Google Slides "Publish to web", Speaker Deck, …)
meetup_url: https://www.meetup.com/stl-cyber-meetup/events/123456789/
links:
  - title: OWASP Threat Modeling
    url: https://owasp.org/www-community/Threat_Modeling
---

Optional longer notes / abstract in Markdown.
```

Leave `youtube_id` or `slides_url` blank and the site shows "Recording pending" or leaves the session off the Slides page.

> The six sessions in `_talks/` were seeded from past Meetup events. Fill in `youtube_id`, `speaker`, `slides_url`, and the exact `meetup_url` for each.

### Add slide decks

Put PDFs in `assets/slides/` and set `slides_url: /assets/slides/<file>.pdf` on the session.

### Schedule a live stream

Add an entry to `_data/streams.yml`. Streams whose date has passed are hidden automatically the next time the site builds.

```yaml
upcoming:
  - title: "Round Table: Securing CI/CD Pipelines"
    date: 2026-10-12 18:00          # America/Chicago
    group: dsort
    youtube_url: https://www.youtube.com/watch?v=VIDEO_ID
    meetup_url: https://www.meetup.com/dsort-net/events/EVENT_ID/
    description: Short description.
```

### Other settings (`_config.yml`)

- Community URLs, YouTube channel ID, and the uploads playlist ID
- `conduct_email`: set this to a monitored mailbox to add email reporting to the Code of Conduct
- `nav`: the header menu

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository, including `Gemfile.lock` and `.github/`.
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The included workflow builds with the Gemfile's Jekyll 4.4 on every push to `main`. It also runs daily so past streams drop off the site.
3. Under **Settings → Pages → Custom domain**, enter `dsort.net`. With Actions deploys, the repo setting is what applies; the `CNAME` file only records the domain. At your DNS provider, point the apex `A` records to GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153) and add `www` as a `CNAME` to `<user>.github.io`. Then enable **Enforce HTTPS**.

If your `Gemfile.lock` was created on a Mac or Windows machine, run `bundle lock --add-platform x86_64-linux` so the Linux build can use it.

It also works on Netlify, Cloudflare Pages, and similar hosts. Use `bundle exec jekyll build` as the build command and `_site` as the output directory.

## Structure

```
_config.yml          site settings, links, nav
_data/               groups.yml, links.yml, streams.yml
_talks/              one Markdown file per session (collection)
_layouts/            default, page, talk
_includes/           head, header, footer, youtube (click-to-load), talk-card, icons, logo
assets/css/style.css all styles; theme tokens at the top (light + dark)
assets/js/site.js    mobile menu, video click-to-load, recordings filters
assets/img/          favicon.svg, og-card.png (social preview)
assets/slides/       PDF slide decks
.github/workflows/   GitHub Pages build and deploy (Jekyll 4.4)
```
