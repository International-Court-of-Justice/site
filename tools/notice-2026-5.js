// One-off: adds Press Release 2026/5, the Registry notice on the publication
// of the 2019 and 2020 case records, and brings the List entries for those two
// years into line with it.
// Usage: node notice-2026-5.js data

const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const at = f => path.join(DIR, f);

const NUMBER = '2026/5';

const notice = {
  number: NUMBER,
  date: '21 December 2026',
  category: 'Registry',
  title: 'Registry notice on the publication of the 2019 and 2020 case records',
  body: [
    'The Registry has completed its review of the case folders of this Court for 2019 and 2020 and gives notice of the extent to which those records will be published. The written summaries of the Court’s proceedings begin with 2021.',
    'In respect of the 2020 folder, the Registry declines to publish a considerable number of the transcripts contained in it, by reason of the inconsistency of the Court in that year and of the lack of available proceedings on the files. Such cases remain available in the archives contained therein the Court’s Discord server.',
    'In respect of the 2019 folder, the Registry declines to publish the transcripts contained in it, by reason of the inconsistency of the Court in that year, the lack of available proceedings, the abhorrent actions taken by the 2019 bench, and as the material otherwise contains content that serves no purpose to the rule of international law and offers no guidance to the public. Such cases remain available in the archives contained therein the Court’s Discord server.',
    'The cases of both years remain entered on the General List, with their numbers, parties, dates and such documents as are on file, and may be consulted there. They carry no written record of proceedings, and none will be prepared. Publication of the written summaries accordingly runs from 2021 onwards.'
  ].join('\n\n'),
  order: 0
};

const press = JSON.parse(fs.readFileSync(at('press-releases.json'), 'utf8'));
if (press.some(p => p.number === NUMBER)) {
  console.log(`Press release ${NUMBER} is already on file — nothing to add.`);
} else {
  press.forEach(p => { p.order = (p.order || 0) + 1; });
  press.unshift(notice);
  fs.writeFileSync(at('press-releases.json'), JSON.stringify(press, null, 2) + '\n');
  console.log(`Press release ${NUMBER} added; ${press.length} releases on file.`);
}

const DECLINED = {
  2019: 'Archived. The Registry has declined to publish a written record of these proceedings — see Press Release 2026/5 — by reason of the inconsistency of the Court in 2019, the lack of available proceedings, and the conduct of the bench then sitting. The case file remains available in the archives of the Court.',
  2020: 'Archived. The Registry has declined to publish a written record of these proceedings — see Press Release 2026/5 — by reason of the inconsistency of the Court in 2020 and the lack of available proceedings. The case file remains available in the archives of the Court.'
};

const cases = JSON.parse(fs.readFileSync(at('cases.json'), 'utf8'));
let n = 0;
for (const c of cases) {
  if (!DECLINED[c.year]) continue;
  if (c.record && c.record.Themes) continue;   // a curated write-up stands
  c.latestDevelopment = DECLINED[c.year];
  n++;
}
fs.writeFileSync(at('cases.json'), JSON.stringify(cases, null, 2) + '\n');
console.log(`${n} entries for 2019 and 2020 brought into line with the notice.`);
