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

// The most recent judgment or opinion, taken from the records themselves
// rather than from the press releases, which are filed when they are issued.
function latestDecision(rows) {
  let best = null;
  for (const c of rows) {
    const line = c.record && c.record.Decisions;
    if (!line) continue;
    // Only a judgment, opinion or order counts. A case closed as moot,
    // withdrawn or discontinued carries a date but no decision.
    for (const part of String(line).split(';')) {
      if (!/judgment|opinion|order/i.test(part)) continue;
      for (const m of part.matchAll(/\b(\d{1,2}) ([A-Z][a-z]+) (\d{4})\b/g)) {
        const t = Date.parse(`${m[1]} ${m[2]} ${m[3]}`);
        if (!Number.isNaN(t) && (!best || t > best.t)) best = { t, s: `${m[1]} ${m[2]} ${m[3]}` };
      }
    }
  }
  return best ? best.s : null;
}

const figures = {
  casesOnTheList: cases.length,
  contentiousCases: cases.filter(c => c.type === 'contentious').length,
  advisoryProceedings: cases.filter(c => c.type === 'advisory').length,
  casesPending: cases.filter(c => c.status === 'Pending').length,
  writtenRecords: written,
  documentsOnFile: documents,
  latestDecision: latestDecision(cases),
  membersOfTheCourt: members.filter(m => m.cohort === 'current').length || members.length,
  pressReleases: press.length,
  yearbooksPublished: publications.length,
  yearsOfRecord: years.length ? `${Math.min(...years)}\u2013${Math.max(...years)}` : null
};

for (const k of Object.keys(figures)) if (figures[k] === 0 || figures[k] == null) delete figures[k];

fs.writeFileSync(path.join(DIR, 'figures.json'), JSON.stringify(figures, null, 2) + '\n');
console.log('figures.json derived:');
for (const [k, v] of Object.entries(figures)) console.log(`  ${k.padEnd(22)} ${v}`);
