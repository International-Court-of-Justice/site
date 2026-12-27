// Validates every record file. Run by CI on each pull request, and usable
// locally with `node validate.js`.
const fs = require('fs');
const path = require('path');
const DIR = process.argv[2] || 'data';
const at = f => path.join(DIR, f);

const ENUMS = {
  caseType: ['contentious', 'advisory', 'closed'],
  caseStatus: ['Decided', 'Pending', 'Withdrawn', 'Declined', 'Closed'],
  prCategory: ['Decision', 'Court', 'Registry', 'Legislation', 'Appointment'],
  stKind: ['Statement', 'Letter'],
  stStatus: ['Official', 'Unofficial'],
  calKind: ['Hearing', 'Judgment', 'Opinion', 'Ceremony', 'Court'],
  calStatus: ['Scheduled', 'Postponed', 'Cancelled']
};

const errors = [];
const fail = (file, i, msg) => errors.push(`${file}${i == null ? '' : ` [${i}]`}: ${msg}`);

function read(file) {
  try {
    return JSON.parse(fs.readFileSync(at(file), 'utf8'));
  } catch (e) {
    fail(file, null, `not valid JSON — ${e.message}`);
    return null;
  }
}

function requireFields(file, rows, fields) {
  if (!Array.isArray(rows)) return fail(file, null, 'should be a JSON array');
  rows.forEach((r, i) => fields.forEach(f => {
    if (r[f] === undefined || r[f] === null || r[f] === '') fail(file, i, `missing "${f}"`);
  }));
}

const cases = read('cases.json');
if (cases) {
  requireFields('cases.json', cases, ['number', 'year', 'type', 'title', 'status']);
  const seen = new Set();
  cases.forEach((c, i) => {
    if (seen.has(c.number)) fail('cases.json', i, `duplicate case number "${c.number}"`);
    seen.add(c.number);
    if (c.type && !ENUMS.caseType.includes(c.type)) fail('cases.json', i, `type "${c.type}" is not one of ${ENUMS.caseType.join(', ')}`);
    if (c.status && !ENUMS.caseStatus.includes(c.status)) fail('cases.json', i, `status "${c.status}" is not one of ${ENUMS.caseStatus.join(', ')}`);
    if (c.record && typeof c.record !== 'object') fail('cases.json', i, '"record" should be an object of label/value pairs');

    if (c.documents && !Array.isArray(c.documents)) fail('cases.json', i, '"documents" should be an array');
    (c.documents || []).forEach((d, j) => {
      if (!d.title) fail('cases.json', i, `document ${j} has no title`);
      if (!/^https?:\/\//.test(d.url || '')) fail('cases.json', i, `document ${j} needs a full http(s) url`);
    });
  });
}

const press = read('press-releases.json');
if (press) {
  requireFields('press-releases.json', press, ['number', 'date', 'category', 'title', 'body']);
  const seen = new Set();
  press.forEach((p, i) => {
    if (seen.has(p.number)) fail('press-releases.json', i, `duplicate release number "${p.number}"`);
    seen.add(p.number);
    if (p.category && !ENUMS.prCategory.includes(p.category)) fail('press-releases.json', i, `category "${p.category}" is not one of ${ENUMS.prCategory.join(', ')}`);
    if (p.caseNumber && cases && !cases.some(c => c.number === p.caseNumber)) fail('press-releases.json', i, `caseNumber "${p.caseNumber}" matches no case`);
  });
}

const statements = read('statements.json');
if (statements) {
  requireFields('statements.json', statements, ['number', 'date', 'kind', 'status', 'title', 'signatory']);
  const seen = new Set();
  statements.forEach((x, i) => {
    if (seen.has(x.number)) fail('statements.json', i, `duplicate number "${x.number}"`);
    seen.add(x.number);
    if (x.kind && !ENUMS.stKind.includes(x.kind)) fail('statements.json', i, `kind "${x.kind}" is not one of ${ENUMS.stKind.join(', ')}`);
    if (x.status && !ENUMS.stStatus.includes(x.status)) fail('statements.json', i, `status "${x.status}" is not one of ${ENUMS.stStatus.join(', ')}`);
    if (x.caseNumber && cases && !cases.some(c => c.number === x.caseNumber)) fail('statements.json', i, `caseNumber "${x.caseNumber}" matches no case`);
    if (!x.body && !x.file) fail('statements.json', i, 'needs a "body" or an uploaded "file"');
    if (x.file) {
      if (!/\.(png|jpe?g|webp|pdf)$/i.test(x.file)) fail('statements.json', i, '"file" must be .png, .jpg, .webp or .pdf');
      else if (!fs.existsSync(path.join(__dirname, '..', x.file))) fail('statements.json', i, `file "${x.file}" not found`);
    }
    if (x.url && !/^https?:\/\//.test(x.url)) fail('statements.json', i, '"url" needs a full http(s) address');
  });
}

const calendar = read('calendar.json');
if (calendar) {
  requireFields('calendar.json', calendar, ['id', 'title', 'kind', 'starts', 'status']);
  const when = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}Z)?$/;
  const seen = new Set();
  calendar.forEach((x, i) => {
    if (seen.has(x.id)) fail('calendar.json', i, `duplicate id "${x.id}"`);
    seen.add(x.id);
    if (x.kind && !ENUMS.calKind.includes(x.kind)) fail('calendar.json', i, `kind "${x.kind}" is not one of ${ENUMS.calKind.join(', ')}`);
    if (x.status && !ENUMS.calStatus.includes(x.status)) fail('calendar.json', i, `status "${x.status}" is not one of ${ENUMS.calStatus.join(', ')}`);
    ['starts', 'ends'].forEach(k => {
      if (x[k] && (!when.test(x[k]) || isNaN(Date.parse(x[k])))) fail('calendar.json', i, `"${k}" should look like 2027-01-09 or 2027-01-09T19:00:00Z`);
    });
    if (x.ends && x.starts && Date.parse(x.ends) < Date.parse(x.starts)) fail('calendar.json', i, '"ends" is before "starts"');
    if (x.caseNumber && cases && !cases.some(c => c.number === x.caseNumber)) fail('calendar.json', i, `caseNumber "${x.caseNumber}" matches no case`);
  });
}

const banner = read('banner.json');
if (banner) {
  if (typeof banner.enabled !== 'boolean') fail('banner.json', null, '"enabled" must be true or false');
  if (banner.enabled && !banner.text) fail('banner.json', null, 'an enabled banner needs "text"');
  if (banner.enabled && !banner.id) fail('banner.json', null, 'an enabled banner needs an "id" (change it to show a new banner to people who dismissed the old one)');
  if (banner.link && !/^(https?:\/\/|#)/.test(banner.link)) fail('banner.json', null, '"link" must be an http(s) address or a #page');
}

const members = read('members.json');
if (members) {
  requireFields('members.json', members, ['name', 'office']);
  members.forEach((m, i) => {
    if (m.bio !== undefined && !Array.isArray(m.bio)) fail('members.json', i, '"bio" should be an array of paragraphs');
    if (Array.isArray(m.bio) && m.bio.some(p => typeof p !== 'string' || !p.trim()))
      fail('members.json', i, '"bio" paragraphs should be non-empty strings');
    if (m.photo && !/^(https?:\/\/|assets\/judges\/)/.test(m.photo))
      fail('members.json', i, `"photo" should be a URL or a path under assets/judges/ — got "${m.photo}"`);
  });
}

const officers = read('officers.json');
if (officers) requireFields('officers.json', officers, ['office', 'holder']);

const pubs = read('publications.json');
if (pubs) requireFields('publications.json', pubs, ['volume', 'period']);

const instruments = read('instruments.json');
if (instruments) requireFields('instruments.json', instruments, ['title', 'url']);

const figures = read('figures.json');
if (figures && (typeof figures !== 'object' || Array.isArray(figures))) fail('figures.json', null, 'should be a JSON object');

if (errors.length) {
  console.error(`\n${errors.length} problem${errors.length === 1 ? '' : 's'} found:\n`);
  errors.forEach(e => console.error('  - ' + e));
  console.error('\nSee CONTRIBUTING.md for the expected shape of each file.\n');
  process.exit(1);
}

const counts = [
  cases && `${cases.length} cases`,
  press && `${press.length} press releases`,
  statements && `${statements.length} statements`,
  calendar && `${calendar.length} calendar entries`,
  members && `${members.length} members`,
  officers && `${officers.length} officers`,
  pubs && `${pubs.length} publications`
].filter(Boolean).join(', ');
console.log(`All records valid — ${counts}.`);
