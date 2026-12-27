# International Court of Justice

Site and records of the International Court of Justice, deployed with GitHub Pages.

One repository. The records live in `data/` as JSON; the page fetches them and
renders them. No database, no API, no login.

## Layout

```
index.html              the site; sections are hash routes
assets/style.css        stylesheet
assets/app.js           renders every list, table and record
assets/records.js       loads data/*.json
assets/i18n.js          English and French chrome
data/*.json             the records — the source of truth
tools/                  validation, derived figures, the transcript importer
.nojekyll               serve files verbatim, no Jekyll processing
```

## Updating the records

Records are filed **by pull request** against `data/`. A Justice or the
Registry opens one, a reviewer approves it, and the merge publishes. The git
history is the audit trail.

- **[CONTRIBUTING.md](CONTRIBUTING.md)** — filing a record from the GitHub web
  editor, no git required.
- **[MAINTAINING-CASES.md](MAINTAINING-CASES.md)** — opening a case, moving it
  through its stages, archiving it, and writing up an archive entry.

Every pull request runs `tools/validate.js`.

## Tools

| Command | What it does |
|---|---|
| `node tools/validate.js` | Checks every record file parses, required fields are present, numbers are unique and enums are valid |
| `node tools/figures.js` | Derives `data/figures.json` from the other records |
| `node tools/import-archive.js <exports-dir> data` | Rebuilds the General List from the case transcripts |

`data/figures.json` is **derived, not written**. CI regenerates it on every
deploy, so editing it by hand has no effect.

## Deploying

`.github/workflows/deploy.yml` derives the figures, validates the records, and
publishes to Pages on every push to `main`.

First-time setup:

1. Push to `main`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Run the workflow once from the Actions tab.

Served at `https://international-court-of-justice.github.io/site/`.

For a custom domain, add a `CNAME` file at the repository root containing the
domain and point a `CNAME` DNS record at `international-court-of-justice.github.io`.

## Working on it locally

The page fetches `data/*.json`, so opening `index.html` from the disk fails on
the browser's `file://` origin rules. Serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Routes

```
#home  #court  #cases  #calendar  #press  #yearbooks  #filing
#case-2026-18         a case in the General List
#pr-2026-4            a press release
?q=annexation#search  a search
```

## Secrets

This repository holds none and needs none. `.gitignore` blocks the usual
accidents (`.env`, `*.pem`, credential JSON) but nothing here authenticates
against anything.

## Disclaimer

The ICJ is not affiliated with, endorsed by or connected to the United Nations, International Court of Justice, or Roblox Corporation. Roblox is a trademark of Roblox Corporation.

The records and text in this repository describe the proceedings of the International Court of Justice of the KUN Fictional United Nations, a roleplay community. They are not the records of the International Court of Justice at The Hague and should not be represented as such.
