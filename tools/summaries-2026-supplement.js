// Supplement to summaries-2026.js: the inquiry of 9 June 2026, which was not
// covered by the first pass.
// Usage: node summaries-2026-supplement.js data/cases.json

const fs = require('fs');
const target = process.argv[2] || 'data/cases.json';
const cases = JSON.parse(fs.readFileSync(target, 'utf8'));
const D = 'https://drive.google.com/file/d/';
const G = 'https://docs.google.com/document/d/';

const S = {
  'inquiry-090626': {
    title: 'Inquiry on the Status of Customary International Law',
    subtitle: 'Whether custom is a source of law before this Court, and its rank against conventions',
    status: 'Decided', type: 'advisory',
    record: {
      'Instituted': '9 June 2026, on a brief of 7 June 2026',
      'Petitioner': 'poIyzop, appearing for himself',
      'Bench': 'Justices cormac, ethan and FerrariLegends. President Donnchadh Ó Laoghaire left the bench during the proceedings.',
      'Registrar': 'thor',
      'Procedure': 'Written brief with an opening statement in expansion of it, followed by examination. The petitioner withdrew one limb of his argument, having conflated custom with the general principles of law. The bench pressed him on how the Court is to distinguish a lawful unilateral withdrawal from a treaty, said to rest on a customary right, from a simple breach of it, and why State practice of the first kind should be read as custom rather than as evidence of non-compliance.',
      'Decisions': 'Advisory Opinion, 22 July 2026',
      'Themes': 'Sources of international law; custom against convention; diplomatic immunity as a customary right; unilateral withdrawal from treaties'
    },
    latest: 'The inquiry asked what the sources of law before this Court are and how they rank. The petitioner put diplomatic immunity forward as the clearest instance of a right created by custom, the obligation of States not to apply their own law to diplomats, and submitted that conventions should be preferred to custom as a source, since custom cannot be withdrawn from or acceded to in the same way. The bench divided: each of the three Justices held a different view, and the Court said before delivery that the question would remain grey until settled by resolution. The advisory opinion was delivered on 22 July 2026 and the proceedings were archived on 28 July 2026.',
    docs: [
      { title: 'Inquiry of poIyzop on the status of customary international law', lang: 'EN', url: G + '16Z9qV6_K_7v4_mCnQwexssTBMSC4-FOjD2zOz1oELU8/edit' },
      { title: 'Brief filed in the proceedings', lang: 'EN', url: G + '1aGsIAKnZZZ_2c7NOibjr8CzzhQquLaJNk3Vg2PY7RtE/edit' },
      { title: 'Advisory Opinion of 22 July 2026 on customary international law', lang: 'EN', url: D + '1k3e62Ydy0xbRP5ci-qsvxgp5jEepf34P/view' }
    ]
  }
};

let n = 0;
for (const c of cases) {
  const key = c.archive && c.archive.channel;
  const s = key && S[key];
  if (!s) continue;
  c.title = s.title;
  c.subtitle = s.subtitle;
  c.status = s.status;
  if (s.type) c.type = s.type;
  c.record = { ...s.record, 'Proceedings': `${c.archive.messages} messages on the record, ${c.archive.opened} to ${c.archive.lastActivity}` };
  c.latestDevelopment = s.latest;
  if (s.docs.length) c.documents = s.docs;
  n++;
}

fs.writeFileSync(target, JSON.stringify(cases, null, 2) + '\n');
const written = cases.filter(c => c.record && c.record.Themes).length;
console.log(`${n} case written up; ${written} of ${cases.length} cases now carry a written record.`);
