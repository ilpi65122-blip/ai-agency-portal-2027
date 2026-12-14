# iLPi Labs — agency portal

Portfolio site for iLPi Labs: a dark, scroll-driven front page and a library of project cards with looping motion previews.

- **Hosting:** GitHub Pages. `.github/workflows/pages.yml` publishes `site/` on every push to `main`.
- **CI:** `.github/workflows/ci.yml` installs, lints, type-checks and builds on every push and pull request (each step runs only when the matching npm script exists).
- **Site:** static files in `site/` (no build step); GitHub Pages serves that folder as-is.
- **Motion previews:** short looping videos in `site/previews/`, recorded with `scripts/record-previews.mjs`.

## Turn on GitHub Pages (one time)

In the repo: **Settings → Pages → Source: GitHub Actions**. On a free GitHub plan, Pages needs a public repository.

## Record motion previews on your PC

Some projects run only on your machine (localhost or a `file://` page), so their previews are recorded locally.

```bash
npm install                      # once
npx playwright install chromium  # once
# start the local projects you want to record, then:
npm run previews                 # records every entry in scripts/previews.config.json
npm run previews -- yacht fuel   # records only the listed ids
```

Each entry in `scripts/previews.config.json` has an `id` (the file name the site expects), a `url` and optional `seconds` (default 8). The script opens the page at 1440×900, scrolls slowly down and back, and saves `site/previews/<id>.webm`. If `ffmpeg` is on your PATH it also writes a smaller `<id>.mp4` and a `<id>.jpg` poster frame. Commit the files in `site/previews/` and push.
