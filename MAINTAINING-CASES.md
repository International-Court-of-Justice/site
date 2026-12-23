# Keeping the General List current

How to open a case, move it through its stages, and archive it when it ends.

`CONTRIBUTING.md` covers the mechanics of opening a pull request. This file
covers what to put in `cases.json` at each point in a case's life.

---

## The life of a case

```
       filed            heard             decided           archived
         │                │                  │                 │
      Pending  ───────► Pending ─────────► Decided ───────► (stays Decided)
         │                                   │
         └──► Declined                       └──► Withdrawn, if discontinued
              (never entered on the List)
```

A case keeps its number for life. Never renumber one, and never reuse a number
from a case that was declined or withdrawn — the gap is part of the record.

### The five statuses

| Status | Use it when | Shows as |
|---|---|---|
| `Pending` | Entered on the List, not yet decided | amber tag |
| `Decided` | Judgment, opinion or order delivered | green tag |
| `Withdrawn` | The applicant discontinued before decision | plain tag |
| `Declined` | The Court voted not to hear it | plain tag |
| `Closed` | Archived without a decision on the merits | plain tag |

`Declined` and `Closed` look similar but are not the same. `Declined` means the
Judges voted against hearing it, as in `2023/5`. `Closed` means it was accepted
or left open and then archived without the Court ruling, as in `2023/2`.

---

## 1. Opening a case

Add an entry at the **bottom** of `cases.json`. Take the next number for the
current year, then set `order` to the last entry's `order` plus one.

The file is kept oldest-first, like a register, but the site reads it
newest-first — so a case added at the bottom of the file appears at the top of
the General List. You do not need to reorder anything.

```json
{
  "number": "2027/1",
  "year": 2027,
  "type": "contentious",
  "title": "Applicant v. Respondent",
  "subtitle": "What the dispute is about, in one line",
  "status": "Pending",
  "record": {
    "Instituted": "3 January 2027",
    "Bench": "To be assigned"
  },
  "latestDevelopment": "The petition was filed on 3 January 2027 and is before the Judges.",
  "documents": [
    { "title": "Petition of the Applicant", "lang": "EN", "url": "https://..." }
  ],
  "order": 148
}
```

`type` is `contentious` for a dispute or an appeal, `advisory` for an inquiry,
`closed` for something that never became either.

Leave `record` thin at this stage. It is better to have three accurate rows
than eight speculative ones.

---

## 2. While the case is running

Update two fields as things happen. Leave everything else alone.

**`record`** gains rows as the stages complete. Keep them in this order, since
that is the order the site prints them:

```json
"record": {
  "Instituted": "3 January 2027",
  "Bench": "President X, Justices Y and Z",
  "Procedure": "Written proceedings; motion to dismiss taken first",
  "Decisions": "Order on the motion, 11 January 2027",
  "Vote": "2 votes to 1",
  "Themes": "Jurisdiction; interpretation of the Reasonable Entities Resolution"
}
```

Add `Vote` only when the bench divided. A unanimous bench needs no row.

**`latestDevelopment`** is one short paragraph in the present perfect, replaced
each time something happens. It is not a log — overwrite it, do not append.

> "The Court has rejected the respondent's motion to dismiss and asked the
> applicant to present its principal statement."

**`documents`** grows as things are filed. Add each one when it is published,
not in a batch at the end:

```json
{ "title": "Order of 11 January 2027", "lang": "EN", "url": "https://..." }
```

Where a decision exists in both languages, file two entries with the same
title translated and `lang` set to `EN` and `FR`. The English text is the
authoritative one and goes first.

---

## 3. When the case is decided

Three changes, in one pull request:

1. `status` → `"Decided"`
2. `record.Decisions` → the decision and its date, for example
   `"Judgment, 14 February 2027"`
3. `latestDevelopment` → what the Court **held**, not what it did. This is the
   field most readers will stop at, so it carries the reasoning:

> "The Court held that an 'actual conflict' is the use of force against another
> nation, and that New Zealand, having suspended its Antarctic claims from 1961
> under the Antarctic Treaty, holds no historical claim."

Then file a press release in `press-releases.json` with
`"category": "Decision"` and `"caseNumber": "2027/1"`, which cross-links the
two on the site.

Finally, update the counters in `figures.json` if the totals moved.

---

## 4. Withdrawn, declined and closed cases

These still belong on the List. The record of a case that went nowhere is part
of the Court's history, and removing it would make the numbering lie.

**Withdrawn.** Set `status` to `"Withdrawn"`, add the date to `record`, and say
in `latestDevelopment` who discontinued and why, if the reason was given.

**Declined.** Set `status` to `"Declined"`. Say what the Court found and where
it sent the applicant:

> "The Judges found no ground on which the matter should be handled by the
> Court and referred the petitioner to the administration team."

**Closed.** Set `status` to `"Closed"` and say plainly that no decision was
reached. Do not invent an outcome for a case that was simply archived.

---

## 5. Archive entries

133 of the 147 entries came out of the case transcripts by script, not by hand.
They are recognisable by two things: an `archive` block, and a
`latestDevelopment` reading *"Archived. A written summary of this case has not
yet been prepared from the record."*

```json
"archive": {
  "channel": "bahrain-v-australia",
  "messages": 86,
  "participants": 7,
  "opened": "2020-08-14",
  "lastActivity": "2020-08-29"
}
```

**Do not edit the `archive` block by hand.** It records what was in the channel
and should keep matching it.

### Writing up an archive entry

Pick one and give it a real record. This is the most useful work anyone can do
on this repository, and it needs no permissions beyond a pull request.

1. Read the channel in the export.
2. Fix the `title` if the script got it wrong. Titles were derived from channel
   names and some are rough — `2020/1 "Old Cases"` is a container channel, not
   a case, and anything ending `(appeal)` could be phrased better.
3. Write a real `subtitle` — the question at issue, one line.
4. Fill in `record`: who sat, how it proceeded, what was decided and when.
5. Replace `latestDevelopment` with what the Court held.
6. Set `status` to whatever actually happened.
7. Name the `documents` properly. The script called them *Filed document 1*;
   call them *Petition of the Applicant*, *Judgment of 6 August 2020* and so on.

Leave the `archive` block in place. It shows where the record came from.

### Re-running the import

`tools/import-archive.js` regenerates the List from the transcripts. It preserves
written records only for the channels named in its `CURATED` map.

**Anything you have written up by hand will be overwritten unless its channel
is in that map.** When you finish writing up a case, add it:

```js
const CURATED = {
  'antartica-vs-new-zealand': '2023/1',
  'bahrain-v-australia': '2020/31',   // ← add yours here
};
```

Back up `cases.json` before re-running:

```sh
cp data/cases.json data/cases-backup.json
node tools/import-archive.js "<exports>/United Nations Department of Legal Affairs" data
node tools/validate.js
```

### Re-applying the written summaries

The written records for 2022, 2024, 2025 and 2026 are held in two scripts, keyed
by the channel each case came from. Run them after any re-import to put the
summaries back, then regenerate the figures:

```sh
node tools/summaries-2021.js data/cases.json
node tools/summaries-2022-2025.js data/cases.json
node tools/summaries-2026.js data/cases.json
node tools/releases-2026-12.js data
node tools/figures.js
node tools/validate.js
```

No summaries exist for 2019 and 2020, and none will be prepared — see
`tools/releases-2026-12.js`, which both files the Registry notice and writes the
line that every 2019 and 2020 entry carries.

### Changing the composition of the Court

`tools/bench.js` holds the present bench in order of seniority and the holders of
the Registry offices. Edit the `BENCH` and `REGISTRY` arrays at the top of it and
re-run; it folds duplicate rows on the roll, keeps everyone who has sat, and
marks those now sitting with `cohort: "current"`:

```sh
node tools/bench.js data
node tools/figures.js
```

`membersOfTheCourt` counts the sitting bench, not the whole roll. When someone
joins or leaves, file a press release in the `Appointment` category too.

To write up a further case, add an entry to the matching script rather than
editing `cases.json` by hand. Each entry takes a `title`, `subtitle`, `status`,
an optional `type`, a `record` object of label/value pairs, a `latest`
paragraph, and a `docs` list; an empty `docs` list leaves the imported
documents in place. The 2023 volume is curated directly in `cases.json` and is
not touched by either script.

---

## 6. Things the validator will stop

`tools/validate.js` runs on every pull request. It fails on:

- JSON that does not parse — usually a trailing comma or a raw `"` in text
- a duplicate case or release number
- a `type` or `status` outside the allowed set
- a document without a title, or with a `url` that is not `http(s)`
- a press release whose `caseNumber` matches no case

It does **not** check whether what you wrote is true. That is the reviewer's job.

---

## 7. Where each field appears

Knowing this saves writing text nobody sees.

| Field | Where it shows |
|---|---|
| `number` | General List, home table, case record, press release cross-links |
| `title` | Everywhere, and it is the main search target |
| `subtitle` | The top line of the open case record, and search snippets |
| `type` | Tag on the row, and the Contentious / Advisory filters |
| `status` | Tag on the row, the home table, the status filters |
| `record` | The definition list inside the open record |
| `latestDevelopment` | The boxed "Latest development", and search |
| `documents` | Inside the record, and the Published decisions table |
| `archive` | Nowhere on the site. Provenance only |
| `order` | Position in the list. Nothing else |

---

## Quick reference

```
Open a case         status Pending,  thin record, bottom of cases.json
Case progresses     grow record,     rewrite latestDevelopment, add documents
Case decided        status Decided,  holding in latestDevelopment, press release
Applicant drops it  status Withdrawn
Court won't hear it status Declined
Archived, no ruling status Closed
Never               renumber, reuse a number, or delete a case
```

---

## 8. Portraits and biographies

### Portraits

Drop the file into `assets/judges/` and push. Nothing else is needed: the
deploy workflow runs `tools/bench.js`, which scans that folder and wires each
portrait to the Member whose name it matches. A Member with no file shows a
blank plate rather than a broken image, and the page never requests a portrait
that is not there.

The file name is the Member's name in lower case with every run of
non-alphanumeric characters replaced by one hyphen — `Donnchadh McGrath`
becomes `donnchadh-mcgrath.png`, `M_etrics` becomes `m-etrics.png`.
`assets/judges/README.md` lists the exact file name wanted for every Member of
Volumes 4 and 5 and of the present Bench, so copy them from there.

To check what is still missing:

```sh
node tools/bench.js data     # prints "Portraits: N of M wired"
```

### Biographies

From 2026 the Registry supplies a biography for each Member. They appear under
the bench table on the Court page, beside a larger portrait, and only for
Members who have one — the block does not appear otherwise.

Add an entry to `BIOS` in `tools/biographies.js`, keyed by the Member's name
exactly as it stands on the roll, with an array of paragraphs, then run:

```sh
node tools/biographies.js data/members.json
node tools/validate.js
```

Two or three paragraphs: what the Member did before the Court, what they
practise, and anything the Court should record. Third person, in the Court's
register, and nothing the Member has not said of themselves. The script prints
which sitting Members still have no biography.

## 9. Statements and letters

Letters and statements from the Court, its officers or its Members sit on the
**Statements** tab, kept in `data/statements.json`, newest first. Each entry:

```json
{
  "number": "2026/2",
  "date": "14 January 2027",
  "kind": "Letter",
  "status": "Official",
  "title": "Letter of the President to the Secretary-General",
  "signatory": "President KamlaPBisessar",
  "signatoryTitle": "President of the Court",
  "caseNumber": "2026/13",
  "url": "https://drive.google.com/file/d/…/view",
  "body": "First paragraph.\n\nSecond paragraph."
}
```

- `kind` is `Statement` or `Letter`; `status` is `Official` or `Unofficial`.
  An **Unofficial** document is shown with a notice that it is issued in a
  personal capacity and does not reflect the opinion of the Court.
- `number` runs on its own series by year (2026/1, 2026/2, …), separate from
  the press releases.
- `signatoryTitle`, `caseNumber` (links to a case) and `url` (the original
  PDF) are optional.
- **Uploaded originals:** put the image (.png/.jpg/.webp) or PDF in
  `assets/statements/` and set `"file": "assets/statements/2026-2.pdf"`. An image
  is shown on the page, a PDF is embedded with a download link. `body` then
  becomes optional (add it only if you also want searchable text).
- Paragraphs in `body` are separated by a blank line (`\n\n`).

Then run `node tools/validate.js`.

## 10. Site banner

A notice bar across the very top of every page, kept in `data/banner.json`:

```json
{
  "enabled": true,
  "id": "festive-2026",
  "dismissible": true,
  "text": "The Court is on leave for the festive season.",
  "text_fr": "La Cour est en vacances pour les fêtes.",
  "link": "#pr-2026-9",
  "linkText": "Read the press release",
  "linkText_fr": "Lire le communiqué"
}
```

- **Turn it on or off** with `"enabled": true` / `false`. Commit and push.
- Visitors can dismiss it (the ✕). That is remembered in their browser against
  the `id`, so **give a new banner a new `id`** and everyone sees it again.
- `text_fr`, `linkText_fr`, `link` and `linkText` are optional. A link may be a
  `#page` on the site (a press release is `#pr-2026-9`) or a full http(s) address.
- Set `"dismissible": false` for a notice that must always show.
