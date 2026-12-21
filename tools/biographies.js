// Biographies of the Members of the Court, written by the Registry and shown
// under the bench table on the Court page. Members admitted from 2026 carry
// one; earlier Members may never have one, and the block simply does not
// appear for them.
//
// To add a biography: add an entry below keyed by the Member's name exactly as
// it appears on the roll in data/members.json, give it an array of paragraphs,
// and run this file. Keep it to two or three paragraphs — what the Member did
// before the Court, what they practise, and anything the Court should record.
// Write in the third person, in the Court's register, and claim nothing the
// Member has not said of themselves.
//
// Usage: node biographies.js data/members.json

const fs = require('fs');
const target = process.argv[2] || 'data/members.json';
const members = JSON.parse(fs.readFileSync(target, 'utf8'));

const BIOS = {
  'M_etrics': [
    'The nomination of M_etrics to the International Court of Justice was put to the joint session of the General Assembly and the Security Council on Saturday 19 December 2026 and passed. He took his seat as a Judge of the Court the same day, sitting for Antarctica.',
    'M_etrics practised for some years as defence counsel under the firm name Michael & Roberts, and appeared before this Court on a number of occasions prior to his appointment. He was counsel in Kingdom of Antarctica v. United Nations (2026/5), decided in the applicant\'s favour on 3 July 2026, and in Russian Federation v. Hashemite Kingdom of Jordan (2026/9), which the applicant withdrew on 29 July 2026 after the Court warned against private approaches to Justices. His practice continued alongside the nomination proceedings: he represented the defence in United Nations v. obvelt (2026/16), and appeared for the United Nations in Russian Federation v. United Nations (2026/17) after the Organization\'s agent gave notice of his resignation mid-proceedings. He withdrew from an ongoing High Court treason defence on 9 December 2026 as his own appointment to the Bench proceeded.',
    'M_etrics has represented the Kingdom of Antarctica and the French Republic in diplomatic and legislative affairs, and has held a number of Antarctic diplomatic posts. He served as Secretary of State for Justice before his appointment as Ireland\'s Minister of Justice in November 2026, an office he continues to hold alongside his seat on this Court.'
  ],
};

let n = 0;
for (const m of members) {
  const bio = BIOS[m.name];
  if (!bio) continue;
  m.bio = bio;
  n++;
}

fs.writeFileSync(target, JSON.stringify(members, null, 2) + '\n');
const have = members.filter(m => Array.isArray(m.bio) && m.bio.length).length;
const sitting = members.filter(m => m.standing === 'current');
const missing = sitting.filter(m => !(Array.isArray(m.bio) && m.bio.length)).map(m => m.name);
console.log(`${n} biographies written; ${have} of ${members.length} Members on the roll carry one.`);
if (missing.length) console.log(`Sitting Members without a biography: ${missing.join(', ')}`);
