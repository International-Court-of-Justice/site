# Filing a record

Records reach the site by pull request. A Justice or the Registry opens one
against this repository, somebody reviews it, and the merge publishes.

There is no admin panel and no password. The review *is* the authentication:
only a merge changes what the public sees, and the history shows who filed
what and who approved it.

## The quickest route: edit in the browser

You do not need git installed.

1. Open the file you want to change here on GitHub, for example
   `data/press-releases.json`.
2. Click the **pencil** icon.
3. Make your change (see the patterns below).
4. At the bottom, choose **Create a new branch for this commit and start a
   pull request**, give it a short title, and click **Propose changes**.
5. The validation check runs on the pull request. A green tick means the JSON
   parses and the required fields are present.
6. Ask a reviewer. On merge it is live at the next deploy.

## Adding a press release

Open `data/press-releases.json`. The newest release sits at the **top**. Copy an
existing block and change it:

```json
{
  "number": "2026/4",
  "date": "15 December 2026",
  "category": "Court",
  "title": "Resignation of a Justice of the Court",
  "body": "One paragraph, in the Court's voice. No markdown.",
  "order": 0
}
```

- `number` carries on from the last release **of that year**, so if the most
  recent is `2026/3` the next is `2026/4`.
- `category` is one of `Decision`, `Court`, `Registry`, `Legislation`,
  `Appointment`.
- `order` sets the position in the list; `0` puts it first. Existing values do
  not need renumbering.
- A release about a case may carry `"caseNumber": "2024/6"`, which puts a link
  to that case on the release and vice versa.

## Adding a date to the calendar

Open `data/calendar.json` and copy an existing block. Order does not matter;
the site sorts by date.

```json
{
  "id": "2027-01-09-hearing-2026-18",
  "title": "Public hearing in Applicant v. Respondent",
  "kind": "Hearing",
  "starts": "2027-01-09T19:00:00Z",
  "ends": "2027-01-09T21:00:00Z",
  "status": "Scheduled",
  "place": "Great Hall of Justice",
  "caseNumber": "2026/18",
  "note": "One line for the public. Optional."
}
```

- `starts` is a **UTC** time ending in `Z`, or just a date (`2027-01-09`) for an
  all-day entry. The site converts it to each reader's own time.
- `kind` is `Hearing`, `Judgment`, `Opinion`, `Ceremony` or `Court`.
- `status` is `Scheduled`, `Postponed` or `Cancelled`. To call something off,
  change the status rather than deleting the entry.
- `ends`, `place`, `caseNumber`, `note`, `title_fr` and `note_fr` are optional.

The Peace Palace game on Roblox reads this file, so a merged date appears there
a few minutes after the site deploys.

## Adding a case

Open `data/cases.json`. Cases run **oldest first**, so a new one goes at the bottom.

```json
{
  "number": "2026/1",
  "year": 2026,
  "type": "contentious",
  "title": "Applicant v. Respondent",
  "subtitle": "What the case is about, in one line",
  "status": "Pending",
  "record": {
    "Instituted": "15 December 2026",
    "Bench": "President X, Justices Y and Z",
    "Procedure": "Written proceedings",
    "Decisions": "Pending"
  },
  "latestDevelopment": "Where the case has got to, in a short paragraph.",
  "documents": [
    { "title": "Petition of the Applicant", "lang": "EN", "url": "https://..." }
  ],
  "order": 15
}
```

- `type` is `contentious`, `advisory` or `closed`.
- `status` is `Decided`, `Pending`, `Withdrawn`, `Declined` or `Closed`.
  Only `Decided` shows in green.
- `record` keys are free text and render in the order written. Add `Vote` when
  the bench divided; leave the key out when it did not.
- `documents` may be empty (`[]`). Point `url` at the published judgment or
  petition.
- `order` is the last case's `order` plus one.

## Updating the Bench

`data/members.json` for Justices, `data/officers.json` for the Presidency and Registry.

```json
{ "name": "Justice Name", "office": "Member of the Court",
  "solemnDeclaration": "4 May 2026", "cohort": "2026",
  "photo": null, "order": 17 }
```

`cohort` drives the filter buttons. To add a portrait, commit the image to the
**site** repository under `assets/members/` and set `photo` to that path, for
example `assets/members/justice-name.png`.

When a Justice resigns, remove the entry and file a press release recording it.

## Updating the counters

`data/figures.json` is **derived** by `node tools/figures.js` and regenerated
on every deploy. Do not edit it; change the records it counts instead.

## Before you open the pull request

The check runs automatically, but you can catch a mistake in a second:

```sh
node tools/validate.js
```

The two mistakes that actually happen are a **trailing comma** after the last
item in a list, and a **plain quote inside a string**. Write `\"` for a quote
inside text, or use curly quotes.

## What the reviewer checks

- The JSON parses and the check is green.
- The record is accurate and the dates match the proceedings.
- A case number has not been reused.
- Nothing from a deliberation or a private channel has been quoted. Decisions,
  orders and public statements only.
