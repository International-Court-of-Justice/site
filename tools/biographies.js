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
  // 'M_etrics': [
  //   'First paragraph.',
  //   'Second paragraph.'
  // ],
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
