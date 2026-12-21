// Sets the present composition of the Court and of the Registry.
// The roll in members.json keeps everyone who has sat; the six Members now
// sitting carry cohort "current", their office, their State and their place in
// the order of seniority. Re-run after any change in composition.
// Usage: node bench.js data

const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const at = f => path.join(DIR, f);

// In order of seniority.
const BENCH = [
  { name: 'KamlaPBisessar', office: 'President of the Court',      state: 'Ireland' },
  { name: 'Solz_rahhh',     office: 'Vice-President of the Court', state: 'Canada' },
  { name: 'FerrariLegends', office: 'Senior Judge',                state: 'International expertise' },
  { name: '0dure',          office: 'Senior Judge',                state: 'United States' },
  { name: 'uneticaI',       office: 'Judge',                       state: 'Denmark' },
  { name: 'M_etrics',       office: 'Judge',                       state: 'Antarctica' }
];

// Names on the roll that are the same person as a Member now sitting.
const ALIASES = { unetical: 'uneticaI' };

const REGISTRY = [
  { office: 'President of the Court',      holder: 'KamlaPBisessar', note: 'Ireland',        order: 1 },
  { office: 'Vice-President of the Court', holder: 'Solz_rahhh',     note: 'Canada',         order: 2 },
  { office: 'Registrar',                   holder: 'Neutinthem',     note: '',               order: 3 },
  { office: 'Deputy Registrar',            holder: 'Vacant',         note: 'See Press Release 2026/5', order: 4 }
];

const members = JSON.parse(fs.readFileSync(at('members.json'), 'utf8'));
const canon = n => ALIASES[n] || n;
const sitting = new Map(BENCH.map((m, i) => [m.name, { ...m, seniority: i + 1 }]));

// One row per person: fold duplicates, keeping the earliest solemn declaration.
const byName = new Map();
for (const m of members) {
  const name = canon(m.name);
  const kept = byName.get(name);
  if (!kept) { byName.set(name, { ...m, name }); continue; }
  if (kept.solemnDeclaration === 'Prior to 2024') continue;
  if (m.solemnDeclaration === 'Prior to 2024') byName.set(name, { ...m, name });
}
const folded = members.length - byName.size;

for (const [name, seat] of sitting) {
  const row = byName.get(name) || { name, solemnDeclaration: '—', cohort: 'current', photo: null };
  row.office = seat.office;
  row.state = seat.state;
  row.seniority = seat.seniority;
  row.cohort = 'current';
  byName.set(name, row);
}

// Present bench first, in order of seniority; then the rest, as they stood.
const order = [...byName.values()];
order.sort((a, b) => {
  if (a.seniority && b.seniority) return a.seniority - b.seniority;
  if (a.seniority) return -1;
  if (b.seniority) return 1;
  return 0;
});
order.forEach((m, i) => { m.order = i; if (!m.state) m.state = ''; });

fs.writeFileSync(at('members.json'), JSON.stringify(order, null, 2) + '\n');
fs.writeFileSync(at('officers.json'), JSON.stringify(REGISTRY, null, 2) + '\n');
console.log(`Bench set: ${BENCH.length} Members sitting, ${order.length} on the roll (${folded} duplicate row(s) folded).`);
console.log(`Registry set: ${REGISTRY.map(o => `${o.office} — ${o.holder}`).join('; ')}`);
