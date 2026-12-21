# Portraits of the Members of the Court

Drop portrait files straight into this folder. Nothing else needs changing: the
Court page looks for a portrait by the Member's name, and a Member with no file
here shows a blank plate instead of a broken image.

## Naming

`assets/judges/<name>.png` — the Member's name in lower case, with every run of
characters that is not a letter or a digit replaced by a single hyphen.

| Name on the roll | File |
|---|---|
| `KamlaPBisessar` | `kamlapbisessar.png` |
| `Donnchadh McGrath` | `donnchadh-mcgrath.png` |
| `b_loggins` | `b-loggins.png` |
| `0dure` | `0dure.png` |

Two names carry a capital **I** that looks like a lower-case L: `uneticaI` and
`twentyninecIock`. Both slug to plain letters, so copy the file names from the
tables below rather than retyping them.

## Format

- **PNG**, square or 3:4 portrait, head and shoulders, consistent crop.
- **512px** on the short edge is ample. The table renders at 28px and the
  biography block at 96px wide, so anything larger is wasted weight.
- Keep each file under about 300 KB. The repository is served as a static site
  and every portrait is downloaded by every visitor to the Court page.

## Volume 4 (2023)

The fourteen who sat upon, or were removed from, the Bench during 2023.

| Justice | File to upload |
|---|---|
| generalvicenteg | `generalvicenteg.png` |
| alfiejed1 | `alfiejed1.png` |
| GeorgeVanMierlo | `georgevanmierlo.png` |
| B_arontek | `b-arontek.png` |
| FerrariLegends | `ferrarilegends.png` |
| Dxavus | `dxavus.png` |
| Donnchadh McGrath | `donnchadh-mcgrath.png` |
| WilliamBlackwood | `williamblackwood.png` |
| proudjackpoop | `proudjackpoop.png` |
| KevinJAlbert | `kevinjalbert.png` |
| TheDutch16 | `thedutch16.png` |
| JamesMontagu | `jamesmontagu.png` |
| AlanHalvorsen | `alanhalvorsen.png` |
| KarlBernadotte | `karlbernadotte.png` |

## Volume 5 (2024–2025)

| Justice | File to upload |
|---|---|
| Donnchadh McGrath | `donnchadh-mcgrath.png` |
| Dxavus | `dxavus.png` |
| FerrariLegends | `ferrarilegends.png` |
| FaisalAlKhalifa | `faisalalkhalifa.png` |
| FighterAce | `fighterace.png` |
| proudjackpoop | `proudjackpoop.png` |
| KamlaPBisessar | `kamlapbisessar.png` |
| Alfkarl2020 | `alfkarl2020.png` |
| Zeleron | `zeleron.png` |
| ThomasHoraceShaw | `thomashoraceshaw.png` |
| Bright_Ideas1 | `bright-ideas1.png` |
| b_loggins | `b-loggins.png` |
| AlanHalvorsen | `alanhalvorsen.png` |
| twentynineclock | `twentynineclock.png` |
| BobJHawke | `bobjhawke.png` |
| CharlzZV | `charlzzv.png` |

## The present Bench

| Justice | File to upload |
|---|---|
| KamlaPBisessar | `kamlapbisessar.png` |
| Solz_rahhh | `solz-rahhh.png` |
| FerrariLegends | `ferrarilegends.png` |
| 0dure | `0dure.png` |
| uneticaI | `uneticai.png` |
| M_etrics | `m-etrics.png` |

Several of the 2023 Members left early in that year and some accounts no longer
exist, so a few of these portraits will never be obtainable. The blank plate is
designed to look deliberate for that reason — leave it rather than substituting
a placeholder face.

## Biographies

Portraits are only half of it. From 2026 the Registry supplies a biography for
each Member, which appears under the bench table on the Court page beside a
larger portrait. Biographies live in `tools/biographies.js`, not here; see
`MAINTAINING-CASES.md` for how to add one.
