// Derives data/figures.json from the records. Never edit figures.json by hand:
// CI runs this before every deploy and overwrites it.
//
// Usage: node tools/figures.js [data-dir]

const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));

const cases = read('cases.json');
const members = read('members.json');
const publications = read('publications.json');
const press = read('press-releases.json');

const years = cases.map(c => c.year).filter(Number.isFinite);
const documents = cases.reduce((n, c) => n + (c.documents || []).length, 0);
// A case counts as written up once a curated record has been prepared for it;
// every such record carries a Themes line.
const written = cases.filter(c => c.record && c.record.Themes).length;

const figures = {
  casesOnTheList: cases.length,
  contentiousCases: cases.filter(c => c.type === 'contentious').length,
  advisoryProceedings: cases.filter(c => c.type === 'advisory').length,
  casesPending: cases.filter(c => c.status === 'Pending').length,
  writtenRecords: written,
  documentsOnFile: documents,
  membersOfTheCourt: members.filter(m => m.cohort === 'current').length || members.length,
  pressReleases: press.length,
  yearbooksPublished: publications.length,
  yearsOfRecord: years.length ? `${Math.min(...years)}\u2013${Math.max(...years)}` : null
};

for (const k of Object.keys(figures)) if (figures[k] === 0 || figures[k] == null) delete figures[k];

fs.writeFileSync(path.join(DIR, 'figures.json'), JSON.stringify(figures, null, 2) + '\n');
console.log('figures.json derived:');
for (const [k, v] of Object.entries(figures)) console.log(`  ${k.padEnd(22)} ${v}`);
