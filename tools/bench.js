// Sets the composition of the Court and of the Registry.
//
// members.json is the roll of everyone who has sat, not just the present
// bench. The six Members now sitting carry cohort "current" and their place in
// the order of seniority; everyone else carries cohort "former" with the date
// they left and how. Re-run after any change in composition.
//
// Sources for the dates below, in order of authority: the Court's oath channel
// (solemn declarations), the Registry's term register, and the Organisation's
// public announcements. Nothing here is taken from a deliberation channel.
//
// Usage: node bench.js data

const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const at = f => path.join(DIR, f);

// The present bench, in order of seniority.
const BENCH = [
  { name: 'KamlaPBisessar', office: 'President of the Court',      state: 'Ireland' },
  { name: 'Solz_rahhh',     office: 'Vice-President of the Court', state: 'Canada' },
  { name: 'FerrariLegends', office: 'Senior Judge',                state: 'International expertise' },
  { name: '0dure',          office: 'Senior Judge',                state: 'United States' },
  { name: 'uneticaI',       office: 'Judge',                       state: 'Denmark' },
  { name: 'M_etrics',       office: 'Judge',                       state: 'Antarctica' }
];

// Rows on the roll that are the same person under another name.
const ALIASES = { unetical: 'uneticaI', ethan: '0dure' };

// The roll. `declared` is the solemn declaration where the oath channel records
// one; `from` is used instead where service began before that channel existed.
// `until` is the date the Member left, and `note` says how.
const ROLL = {
  // — served before the oath channel opened in July 2022 —
  Gshock: {
    office: 'President of the Court', from: 'Not recorded', until: 'July 2022',
    note: 'President of the Court in 2021 and 2022. On the record to 22 July 2022.'
  },
  GeorgeVanMierlo: {
    office: 'Member of the Court', from: 'Prior to July 2022', until: '27 March 2023',
    note: 'Resigned. Retained under the Court Removal of March 2023 but resigned the following day.'
  },
  B_arontek: {
    office: 'Member of the Court', from: 'Prior to July 2022', until: 'Not recorded',
    note: 'On the record from 2020. Sat on the bench through the April 2023 restructure.'
  },
  alfiejed1: {
    office: 'Member of the Court', from: '28 August 2021', until: 'April 2023',
    note: 'Appointed to the Criminal Court on 28 August 2021 per the Registry’s term register. Last sat in April 2023.'
  },

  // — the cohort that took the oath in July 2022 —
  'Donnchadh McGrath': {
    office: 'President of the Court', state: 'Ireland', declared: '24 July 2022', until: 'June 2026',
    note: 'President from July 2023. Left the bench in 2026.'
  },
  Dxavus: {
    office: 'Vice-President of the Court', state: 'Russia', declared: '24 July 2022', until: '2026',
    note: 'Vice-President in 2023. Re-confirmed by the General Assembly on 9 April 2023. On the record to March 2026.'
  },
  generalvicenteg: {
    office: 'Interim President of the Court', state: 'Spain', declared: '24 July 2022', until: '28 March 2023',
    note: 'Interim President to March 2023. Resigned; also named in the Court Removal of March 2023.'
  },
  WilliamBlackwood: {
    office: 'Member of the Court', declared: '25 July 2022', until: '2023',
    note: 'Did not answer the availability check of 1 February 2023, and there is no later record of service.'
  },
  KevinJAlbert: {
    office: 'Member of the Court', declared: '27 July 2022', until: '1 April 2023',
    note: 'Removed by the Court Removal of March 2023. Sat as Routledge.'
  },
  proudjackpoop: {
    office: 'Member of the Court; Registrar', declared: '26 July 2022', until: 'Serving',
    note: 'Removed by the Court Removal of March 2023; returned on 4 February 2024 and again on 28 July 2026.'
  },

  // — admitted in the April 2023 restructure —
  TheDutch16: {
    office: 'President of the Court', state: 'Netherlands', declared: '11 April 2023', until: '2024',
    note: 'Elected President on 11 April 2023, the day of his declaration, and held the office until July 2023. On the record to April 2024.'
  },
  JamesMontagu: {
    office: 'Member of the Court', declared: '15 April 2023', until: '2024',
    note: 'On the record to July 2024.'
  },

  // — admitted in the autumn of 2023 —
  AlanHalvorsen: {
    office: 'Member of the Court', state: 'Sweden', declared: '25 September 2023', until: 'Serving',
    note: 'Resigned on 4 January 2024 and returned on a fresh declaration of 3 March 2025.'
  },
  KarlBernadotte: {
    office: 'Member of the Court', state: 'Netherlands', declared: '26 October 2023', until: '10 January 2024',
    note: 'Resigned on becoming Prime Minister of the Netherlands.'
  },

  // — the 2024 and 2025 cohorts —
  FaisalAlKhalifa:  { declared: '3 February 2024' },
  FighterAce:       { declared: '3 February 2024' },
  Alfkarl2020:      { declared: '4 February 2024' },
  Zeleron:          { declared: '23 June 2024' },
  ThomasHoraceShaw: { declared: '21 July 2024' },
  Bright_Ideas1:    { declared: '22 December 2024' },
  b_loggins:        { declared: '1 March 2025', note: 'Sat as SergeiSkoropadski.' },
  twentynineclock:  { declared: '4 May 2025' },
  CharlzZV:         { declared: '4 May 2025' },
  BobJHawke: {
    office: 'President of the Court', declared: '4 May 2025', until: '29 November 2026',
    note: 'Retired from the presidency and from the bench. See Press Release 2026/3.'
  }
};

// Solemn declarations of the present bench, from the oath channel.
const DECLARATIONS = {
  '0dure': '24 May 2026',
  Solz_rahhh: '17 October 2026',
  uneticaI: '17 October 2026',
  M_etrics: '19 December 2026',
  KamlaPBisessar: '4 February 2024',
  FerrariLegends: '23 July 2022'
};

const REGISTRY = [
  { office: 'President of the Court',      holder: 'KamlaPBisessar', note: 'Ireland', order: 1 },
  { office: 'Vice-President of the Court', holder: 'Solz_rahhh',     note: 'Canada',  order: 2 },
  { office: 'Registrar',                   holder: 'Neutinthem',     note: '',        order: 3 },
  { office: 'Deputy Registrar',            holder: 'Vacant',         note: 'See Press Release 2026/5', order: 4 }
];

// Portraits are found by scanning the folder rather than by guessing a path,
// so the page never requests an image that has not been uploaded. A portrait
// is wired simply by dropping the file in and re-running this script, which
// the deploy workflow does on every push.
const JUDGES = path.join(path.dirname(DIR) === '.' ? '.' : path.dirname(DIR), 'assets', 'judges');
const slug = n => String(n).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
let portraits = new Map();
try {
  for (const f of fs.readdirSync(JUDGES)) {
    const m = f.match(/^(.+)\.(png|jpg|jpeg|webp)$/i);
    if (m) portraits.set(m[1].toLowerCase(), 'assets/judges/' + f);
  }
} catch { /* the folder need not exist */ }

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

// Everyone the roll names, whether or not they were on it already.
for (const [name, r] of Object.entries(ROLL)) {
  const row = byName.get(name) || { name, cohort: 'prior', photo: null };
  if (r.office) row.office = r.office;
  if (r.state) row.state = r.state;
  if (r.declared) row.solemnDeclaration = r.declared;
  else if (r.from) row.solemnDeclaration = r.from;
  if (r.until) row.termEnd = r.until;
  if (r.note) row.note = r.note;
  byName.set(name, row);
}
const added = byName.size - members.length + folded;

for (const [name, seat] of sitting) {
  const row = byName.get(name) || { name, solemnDeclaration: '—', photo: null };
  row.office = seat.office;
  row.state = seat.state;
  row.seniority = seat.seniority;
  if (DECLARATIONS[name]) row.solemnDeclaration = DECLARATIONS[name];
  delete row.termEnd;
  byName.set(name, row);
}

// Present bench first in order of seniority, then the former Members in the
// order they joined. A declaration that is not a date sorts to the front.
const when = m => {
  const t = Date.parse(String(m.solemnDeclaration || '').replace(/^Prior to /, '1 '));
  return Number.isNaN(t) ? -Infinity : t;
};
const order = [...byName.values()];
order.sort((a, b) => {
  if (a.seniority && b.seniority) return a.seniority - b.seniority;
  if (a.seniority) return -1;
  if (b.seniority) return 1;
  return when(a) - when(b);
});
let wired = 0;
order.forEach((m, i) => {
  const p = portraits.get(slug(m.name));
  if (p) { m.photo = p; wired++; } else if (!m.photo || m.photo.startsWith('assets/judges/')) m.photo = null;
  m.standing = m.seniority ? 'current' : 'former';
  m.cohort = m.seniority ? 'current' : (m.cohort === 'current' ? 'prior' : m.cohort || 'prior');
  m.order = i;
  if (!m.state) m.state = '';
  if (!m.office) m.office = 'Member of the Court';
});

fs.writeFileSync(at('members.json'), JSON.stringify(order, null, 2) + '\n');
fs.writeFileSync(at('officers.json'), JSON.stringify(REGISTRY, null, 2) + '\n');
console.log(`Bench set: ${BENCH.length} sitting, ${order.length} on the roll (${folded} folded, ${added} added).`);
console.log(`Portraits: ${wired} of ${order.length} wired from assets/judges.`);
console.log(`Registry: ${REGISTRY.map(o => `${o.office} — ${o.holder}`).join('; ')}`);
