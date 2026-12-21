// The three Registry releases of December 2026, and the List entries that the
// archive notice governs. Idempotent: re-running replaces these three releases
// rather than adding them again.
// Usage: node releases-2026-12.js data

const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const at = f => path.join(DIR, f);

const NOTICE = '2026/6';   // cited by the 2019 and 2020 List entries

const RELEASES = [
  {
    number: '2026/8',
    date: '21 December 2026',
    category: 'Decision',
    caseNumber: '2026/15',
    title: 'The Court advises on the powers of the Secretary-General under Article 14 of the Charter',
    body: [
      'Advisory Opinion in the Request for an Advisory Opinion of the Kingdom of Spain, delivered on 14 November 2026 by the entire Court.',
      'The Kingdom of Spain asked whether Article 14(III) of the Charter, under which a matter is brought to the attention of the Security Council, is the exclusive mechanism open to the Secretary-General where he holds a view on an international tension, so that acting outside it exceeds the office. Against a strict literal reading the petitioner invoked the reasoning of the Reparation for Injuries opinion of 1949, under which the Organisation and its organs hold the powers necessarily implied as essential to the performance of their duties.',
      'The opinion is on file with the Registry. The Organisation has since reformed the Charter in this respect.'
    ].join('\n\n')
  },
  {
    number: '2026/7',
    date: '21 December 2026',
    category: 'Appointment',
    title: 'M_etrics takes his seat as a Judge of the Court',
    body: [
      'The nomination of M_etrics to the International Court of Justice was put to the joint session of the General Assembly and the Security Council on Saturday 19 December 2026 and passed. He has taken his seat as a Judge of the Court.',
      'The Court is now composed of President KamlaPBisessar of Ireland, Vice-President Solz_rahhh of Canada, Senior Judge FerrariLegends, Senior Judge 0dure of the United States, Judge uneticaI of Denmark and Judge M_etrics of Antarctica.'
    ].join('\n\n')
  },
  {
    number: NOTICE,
    date: '21 December 2026',
    category: 'Registry',
    title: 'Registry notice on the publication of the 2019 and 2020 case records',
    body: [
      'The Registry has completed its review of the case folders of this Court for 2019 and 2020 and gives notice of the extent to which those records will be published. The written summaries of the Court’s proceedings begin with 2021.',
      'In respect of the 2020 folder, the Registry declines to publish a considerable number of the transcripts contained in it, by reason of the inconsistency of the Court in that year and of the lack of available proceedings on the files. Such cases remain available in the archives contained therein the Court’s Discord server.',
      'In respect of the 2019 folder, the Registry declines to publish the transcripts contained in it, by reason of the inconsistency of the Court in that year, the lack of available proceedings, the abhorrent actions taken by the 2019 bench, and as the material otherwise contains content that serves no purpose to the rule of international law and offers no guidance to the public. Such cases remain available in the archives contained therein the Court’s Discord server.',
      'The cases of both years remain entered on the General List, with their numbers, parties, dates and such documents as are on file, and may be consulted there. They carry no written record of proceedings, and none will be prepared. Publication of the written summaries accordingly runs from 2021 onwards.'
    ].join('\n\n')
  },
  {
    number: '2026/5',
    date: '20 December 2026',
    category: 'Registry',
    title: 'Vacancy in the Registry: Deputy Registrar of the Court',
    body: [
      'Pursuant to Rule 12(1) of the Rules of Procedure of the International Court of Justice, the Registrar announces a vacancy within the Registry for the position of Deputy Registrar of the International Court of Justice.',
      'Interested candidates are invited to contact the Registrar directly, or to join the Department of Legal Affairs server, open a general inquiries ticket and submit their relevant experience.',
      'The announcement was made by Registrar Neutinthem on 20 December 2026. The vacancy remains open.'
    ].join('\n\n')
  }
];

const numbers = RELEASES.map(r => r.number);

// ---- press releases ----------------------------------------------------
let press = JSON.parse(fs.readFileSync(at('press-releases.json'), 'utf8'));
press = press.filter(p => !numbers.includes(p.number));
press = [...RELEASES, ...press];
press.forEach((p, i) => { p.order = i; });
fs.writeFileSync(at('press-releases.json'), JSON.stringify(press, null, 2) + '\n');
console.log(`Releases ${numbers.join(', ')} on file; ${press.length} releases in all.`);

// ---- the List entries the archive notice governs ------------------------
const DECLINED = {
  2019: `Archived. The Registry has declined to publish a written record of these proceedings — see Press Release ${NOTICE} — by reason of the inconsistency of the Court in 2019, the lack of available proceedings, and the conduct of the bench then sitting. The case file remains available in the archives of the Court.`,
  2020: `Archived. The Registry has declined to publish a written record of these proceedings — see Press Release ${NOTICE} — by reason of the inconsistency of the Court in 2020 and the lack of available proceedings. The case file remains available in the archives of the Court.`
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
console.log(`${n} entries for 2019 and 2020 cite the notice.`);
