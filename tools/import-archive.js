// Derives a General List entry from every exported case channel.
//
// Reads the Discord transcript exports and produces structured records: the
// parties, the type of proceeding, when it was instituted and last active, how
// many messages it ran to, and any judgment or petition linked in the channel.
//
// Curated cases (those with a written holding) are matched by channel name and
// keep their text; the transcript only adds metadata to them.
//
// Usage: node import-archive.js <exports-dir> <db-dir>

const fs = require('fs');
const path = require('path');

const [, , EXPORTS, DB] = process.argv;
if (!EXPORTS || !DB) {
  console.error('usage: node tools/import-archive.js <exports/Server dir> <data dir>');
  process.exit(1);
}

const ACRONYMS = new Set(['un', 'undpa', 'unsc', 'unga', 'dpa', 'dprk', 'frg', 'gdr', 'uk', 'usa', 'us',
  'sa', 'wif', 'iccpo', 'icj', 'ccs', 'uae', 'nz', 'dla', 'unec', 'ec']);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

// Channel name -> an already-curated case number. Those keep their written record.
const CURATED = {
  'antartica-vs-new-zealand': '2023/1', 'inquiry-130223': '2023/2', 'inquiry-180323': '2023/3',
  'inquiry-300423': '2023/4', 'gx_jake-v-belarus': '2023/5', 'carl-v-m_etrics': '2023/6',
  'antartica-dla': '2023/7', 'inq-09-08-2023': '2023/8',
  'iran-v-united-nations': '2024/1', 'sweden-dpa-appeal': '2024/2', 'saint-helena-inquiry': '2024/3',
  'saint-helena-inquiry-2': '2024/4', 'netherlands-inquiry': '2024/5', 'p_otatos1-inquiry': '2024/6'
};

const word = w => {
  const l = w.toLowerCase();
  if (l === 'v' || l === 'vs') return 'v.';
  if (ACRONYMS.has(l)) return l.toUpperCase();
  if (l === 'and' || l === 'of' || l === 'et' || l === 'al') return l;
  return w.charAt(0).toUpperCase() + w.slice(1);
};

/** Turn a channel name into a case title and a kind of proceeding. */
function titleOf(slug) {
  // inq-08-08-2020 / inquiry-130223 / inquiry-011126
  let m = slug.match(/^(?:inq|inquiry)-(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (m) return { title: `Inquiry of ${+m[1]} ${MONTHS[+m[2] - 1] || ''} ${m[3]}`.replace(/\s+/g, ' ').trim(), type: 'advisory' };
  m = slug.match(/^(?:inq|inquiry)-(\d{2})(\d{2})(\d{2})$/);
  if (m) return { title: `Inquiry of ${+m[1]} ${MONTHS[+m[2] - 1] || ''} 20${m[3]}`, type: 'advisory' };
  m = slug.match(/^(?:inq|inquiry)-(\d{2})-(\d{2})-(\d{2})$/);
  if (m) return { title: `Inquiry of ${+m[1]} ${MONTHS[+m[2] - 1] || ''} 20${m[3]}`, type: 'advisory' };

  const parts = slug.split('-');
  const pretty = parts.map(word).join(' ').replace(/\s+/g, ' ').trim();

  if (/-appeal$/.test(slug)) {
    const who = parts.slice(0, -1).map(word).join(' ');
    return { title: `${who} (appeal)`, type: 'contentious' };
  }
  if (/^appeal-/.test(slug)) return { title: pretty, type: 'contentious' };
  if (/-complaint$/.test(slug)) {
    const who = parts.slice(0, -1).map(word).join(' ');
    return { title: `${who} (complaint)`, type: 'contentious' };
  }
  if (/-inquiry$|^inq|^sec-inq|-investigation$/.test(slug)) return { title: pretty, type: 'advisory' };
  if (/(^|-)(v|vs)(-|$)/.test(slug)) return { title: pretty, type: 'contentious' };
  return { title: pretty, type: 'contentious' };
}

const BOTS = /\[APP\]$/;

/** Pull the header, the message dates and any linked documents out of a transcript. */
function parse(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const head = raw.slice(0, 500);
  const chan = (head.match(/^Channel: #(\S+)/m) || [])[1] || path.basename(file, '.txt');
  const count = Number((head.match(/^Messages: (\d+)/m) || [])[1] || 0);

  const dates = [];
  const authors = new Set();
  const line = /^(.+?) — (\d{2})\/(\d{2})\/(\d{4}), (\d{2}:\d{2})/gm;
  let m;
  while ((m = line.exec(raw))) {
    const name = m[1].trim();
    if (!BOTS.test(name)) authors.add(name);
    dates.push(new Date(`${m[4]}-${m[3]}-${m[2]}T${m[5]}:00Z`));
  }
  dates.sort((a, b) => a - b);

  // Links to published documents, de-duplicated.
  const docs = [];
  const seen = new Set();
  const url = /https:\/\/(?:drive|docs)\.google\.com\/[^\s)>\]]+/g;
  let u;
  while ((u = url.exec(raw))) {
    const clean = u[0].replace(/[.,]+$/, '');
    const id = (clean.match(/[-\w]{25,}/) || [clean])[0];
    if (seen.has(id)) continue;
    seen.add(id);
    docs.push(clean);
  }

  return { chan, count, dates, authors: [...authors], docs };
}

const fmt = d => d ? `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : null;

/* ------------------------------------------------------------------ walk */

const folders = fs.readdirSync(EXPORTS).filter(f =>
  fs.statSync(path.join(EXPORTS, f)).isDirectory() && /^Case Archive/.test(f));

const found = [];
for (const folder of folders) {
  const folderYear = Number((folder.match(/(\d{4})$/) || [])[1]) || null;
  // Never import a deliberation or administrative channel, wherever it is
  // filed. These hold the Court's private discussions and are not published.
  const PRIVATE = /chamber|deliberat|voting|oath|staff|internal/i;
  for (const file of fs.readdirSync(path.join(EXPORTS, folder))
    .filter(f => f.endsWith('.txt') && !PRIVATE.test(f))) {
    const p = parse(path.join(EXPORTS, folder, file));
    if (!p.dates.length) continue;
    const first = p.dates[0], last = p.dates[p.dates.length - 1];
    found.push({
      slug: path.basename(file, '.txt'),
      folder, folderYear,
      year: folderYear || first.getUTCFullYear(),
      first, last,
      count: p.count || p.dates.length,
      people: p.authors.length,
      docs: p.docs
    });
  }
}

found.sort((a, b) => a.first - b.first);

/* ------------------------------------------- merge with the curated records */

const curatedCases = JSON.parse(fs.readFileSync(path.join(DB, 'cases.json'), 'utf8'));
const byNumber = new Map(curatedCases.map(c => [c.number, c]));

// Seed each year's counter past the curated numbers so nothing collides.
const counters = {};
for (const n of Object.values(CURATED)) {
  const [y, i] = n.split('/');
  counters[y] = Math.max(counters[y] || 0, Number(i));
}
const out = [];

for (const f of found) {
  const existingNumber = CURATED[f.slug];

  if (existingNumber && byNumber.has(existingNumber)) {
    // Keep the written record; add what the transcript knows.
    const c = byNumber.get(existingNumber);
    c.record = {
      ...c.record,
      'Proceedings': `${f.count} messages, ${fmt(f.first)} to ${fmt(f.last)}`
    };
    c.archive = { channel: f.slug, messages: f.count, participants: f.people,
      opened: f.first.toISOString().slice(0, 10), lastActivity: f.last.toISOString().slice(0, 10) };
    out.push(c);
    byNumber.delete(existingNumber);
    continue;
  }

  const y = f.year;
  counters[y] = (counters[y] || 0) + 1;
  const { title, type } = titleOf(f.slug);

  out.push({
    number: `${y}/${counters[y]}`,
    year: y,
    type,
    title,
    subtitle: `Proceedings of ${fmt(f.first)}`,
    status: 'Closed',
    record: {
      'Instituted': fmt(f.first),
      'Last activity': fmt(f.last),
      'Proceedings': `${f.count} messages on the record`
    },
    latestDevelopment: 'Archived. A written summary of this case has not yet been prepared from the record.',
    documents: f.docs.map((u, i) => ({
      title: /drive\.google/.test(u) ? `Filed document ${i + 1}` : `Case brief ${i + 1}`,
      lang: 'EN', url: u
    })),
    archive: { channel: f.slug, messages: f.count, participants: f.people,
      opened: f.first.toISOString().slice(0, 10), lastActivity: f.last.toISOString().slice(0, 10) },
    order: 0
  });
}

// Curated cases with no matching channel (e.g. registered elsewhere) are kept.
for (const c of byNumber.values()) out.push(c);

// Renumber the curated years so the sequence stays contiguous, then order.
out.sort((a, b) => {
  const ka = a.archive ? a.archive.opened : String(a.year);
  const kb = b.archive ? b.archive.opened : String(b.year);
  return ka < kb ? -1 : ka > kb ? 1 : 0;
});
out.forEach((c, i) => { c.order = i + 1; });

fs.writeFileSync(path.join(DB, 'cases.json'), JSON.stringify(out, null, 2) + '\n');

const byYear = {};
out.forEach(c => { byYear[c.year] = (byYear[c.year] || 0) + 1; });
const withDocs = out.filter(c => (c.documents || []).length).length;
const written = out.filter(c => !/has not yet been prepared/.test(c.latestDevelopment)).length;

console.log(`${out.length} cases on the General List`);
console.log('by year:', Object.entries(byYear).sort().map(([y, n]) => `${y}: ${n}`).join(', '));
console.log(`${written} with a written holding, ${out.length - written} archive entries`);
console.log(`${withDocs} cases with linked documents, ${out.reduce((n, c) => n + (c.documents || []).length, 0)} documents in total`);
