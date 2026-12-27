import { loadRecords } from './records.js';
import { applyLang, currentLang, t } from './i18n.js';

const TITLES = {
  home: 'nav.home', search: 'nav.search', court: 'nav.court',
  cases: 'nav.cases', calendar: 'nav.calendar', press: 'nav.press', statements: 'nav.statements', yearbooks: 'nav.publications', filing: 'nav.filing'
};
const VIEWS = Object.keys(TITLES);

/* Section sub-navigation, as the UN sites carry under the primary bar. */
const SUBNAV = {
  home:      [['home.latest', '#home'], ['home.recentcases', '#home'], ['press.releases', '#press']],
  court:     [['court.officers', '#court'], ['court.members', '#court'], ['court.changes', '#court']],
  cases:     [['cases.title', '#cases'], ['cases.contentious', '#cases'], ['cases.advisory', '#cases']],
  calendar:  [['cal.title', '#calendar'], ['cases.title', '#cases'], ['press.releases', '#press']],
  press:     [['press.releases', '#press'], ['press.decisions', '#cases'], ['press.yearbook', '#yearbooks']],
  statements: [['st.title', '#statements'], ['press.releases', '#press'], ['court.members', '#court']],
  yearbooks: [['pub.yearbook', '#yearbooks'], ['pub.decisions', '#yearbooks'], ['pub.statute', '#filing']],
  filing:    [['file.procedure', '#filing'], ['file.juris', '#filing'], ['file.instruments', '#filing']],
  search:    [['cases.title', '#cases'], ['press.releases', '#press'], ['court.members', '#court']]
};

const DATA = { banner: null, cases: [], press: [], statements: [], calendar: [], members: [], officers: [], publications: [], instruments: [], figures: {} };
let LANG = currentLang();

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slugOf = n => String(n || '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
const caseAnchor = c => 'case-' + slugOf(c.number);
const prAnchor = p => 'pr-' + slugOf(p.number);
const stAnchor = x => 'st-' + slugOf(x.number);
const instituted = c => (c.record && (c.record.Instituted || c.record.instituted)) || '—';
const statusClass = s => s === 'Decided' ? 'decided' : s === 'Pending' ? 'pending' : '';

/* ------------------------------------------------------------------ cases */

function documentsHTML(c) {
  if (!c.documents || !c.documents.length) return '';
  const items = c.documents.map(d => `<li>
    <a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.title)}</a>
    ${d.lang ? `<span class="doclang">${esc(d.lang)}</span>` : ''}
  </li>`).join('');
  return `<div class="docs"><b>${esc(t('cases.documents', LANG))}</b><ul>${items}</ul></div>`;
}

function caseRow(c) {
  const dl = Object.entries(c.record || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  const a = caseAnchor(c);
  const n = (c.documents || []).length;
  return `<details class="case" id="${esc(a)}">
    <summary>
      <span class="gl">${esc(c.number)}</span>
      <span class="ttl">${esc(c.title)}</span>
      <span class="tag ${esc(c.type === 'advisory' ? 'adv' : '')}">${esc(t('type.' + c.type, LANG))}</span>
      <span class="tag ${esc(statusClass(c.status))}">${esc(c.status)}${n ? ` · ${n}` : ''}</span>
    </summary>
    <div class="casebody">
      <p class="casesub">${esc(c.subtitle)}</p>
      <dl>${dl}</dl>
      <div class="latest"><b>${esc(t('cases.latest', LANG))}</b><p>${esc(c.latestDevelopment)}</p></div>
      ${documentsHTML(c)}
      <button class="copylink" data-anchor="${esc(a)}">${esc(t('cases.copylink', LANG))}</button>
    </div>
  </details>`;
}

/** The register is kept oldest-first; the List is read newest-first. */
const newestFirst = rows => [...rows].reverse();

function renderCases(f) {
  const l = f === 'all' ? DATA.cases
    : /^\d{4}$/.test(f) ? DATA.cases.filter(c => String(c.year) === f)
    : DATA.cases.filter(c => c.type === f);
  $('caselist').innerHTML = newestFirst(l).map(caseRow).join('') || `<div class="empty">No matching cases.</div>`;
}

/* ------------------------------------------------------------------ press */

/** A release body is one or more paragraphs, separated by a blank line. */
const prParas = body => String(body || '').split(/\n{2,}/).map(s => s.trim()).filter(Boolean);

function pressRow(p) {
  return `<article class="pr">
    <div class="line1"><b>${esc(p.date)}</b>${esc(t('press.no', LANG))} ${esc(p.number)}<br>${esc(p.category)}</div>
    <div>
      <h3><a href="#${esc(prAnchor(p))}">${esc(p.title)}</a></h3>
      <p>${esc(prParas(p.body)[0] || '')}</p>
    </div>
  </article>`;
}

function renderPress(f) {
  const l = f === 'all' ? DATA.press
    : f === 'Decision' ? DATA.press.filter(p => p.category === 'Decision')
    : DATA.press.filter(p => String(p.number).startsWith(f));
  $('presslist').innerHTML = l.map(pressRow).join('') || `<div class="empty">No matching releases.</div>`;
}

function showPressItem(anchor) {
  const p = DATA.press.find(x => prAnchor(x) === anchor);
  if (!p) return false;
  const rel = p.caseNumber && DATA.cases.find(c => c.number === p.caseNumber);
  $('prdetail').innerHTML = `
    <div class="pr-meta"><b>${esc(t('press.no', LANG))} ${esc(p.number)}</b> &nbsp;&middot;&nbsp; ${esc(p.date)} &nbsp;&middot;&nbsp; ${esc(p.category)}</div>
    <h1>${esc(p.title)}</h1>
    <div class="pr-body">${prParas(p.body).map(s => `<p>${esc(s)}</p>`).join('')}</div>
    ${rel ? `<p class="caselink"><a href="#${esc(caseAnchor(rel))}">${esc(t('press.related', LANG))}: ${esc(rel.number)} &mdash; ${esc(rel.title)}</a></p>` : ''}
    <div class="pr-actions">
      <a class="backlink" href="#press">&lsaquo; ${esc(t('press.back', LANG))}</a>
      <button class="copylink" data-anchor="${esc(anchor)}">${esc(t('press.copylink', LANG))}</button>
    </div>`;
  $('presslistwrap').hidden = true;
  $('prdetail').hidden = false;
  return true;
}
const showPressList = () => { $('prdetail').hidden = true; $('presslistwrap').hidden = false; };

/* --------------------------------------------------------------- calendar */

/* `starts` is either a date (an all-day entry) or a UTC time ending in Z,
   shown in the reader's own time zone. */
const hasTime = x => x.starts.length > 10;
const calStart = x => new Date(hasTime(x) ? x.starts : x.starts + 'T12:00:00Z');
const calEnd = x => hasTime(x)
  ? new Date(x.ends || calStart(x).getTime() + 3 * 3600e3)
  : new Date((x.ends || x.starts).slice(0, 10) + 'T23:59:59Z');
const locale = () => LANG === 'fr' ? 'fr-FR' : 'en-GB';
const calDate = x => calStart(x).toLocaleDateString(locale(), {
  day: 'numeric', month: 'long', year: 'numeric', ...(hasTime(x) ? {} : { timeZone: 'UTC' })
});
const calTime = x => hasTime(x)
  ? calStart(x).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }) : '';
const calText = (x, key) => (LANG === 'fr' && x[key + '_fr']) || x[key] || '';
const calUpcoming = () => DATA.calendar.filter(x => calEnd(x) >= new Date()).sort((a, b) => calStart(a) - calStart(b));

function calendarRow(x) {
  const rel = x.caseNumber && DATA.cases.find(c => c.number === x.caseNumber);
  const tag = x.status === 'Scheduled' ? '' : `<span class="tag warn">${esc(t('cal.' + x.status, LANG))}</span>`;
  return `<article class="pr" id="cal-${esc(x.id)}">
    <div class="line1"><b>${esc(calDate(x))}</b>${esc(calTime(x))}${hasTime(x) ? '<br>' : ''}${esc(t('cal.' + x.kind, LANG))}</div>
    <div>
      <h3>${esc(calText(x, 'title'))} ${tag}</h3>
      ${x.place ? `<p>${esc(x.place)}</p>` : ''}
      ${x.note ? `<p>${esc(calText(x, 'note'))}</p>` : ''}
      ${rel ? `<p><a href="#${esc(caseAnchor(rel))}">${esc(rel.number)} &mdash; ${esc(rel.title)}</a></p>` : ''}
    </div>
  </article>`;
}

function renderCalendar(f) {
  const past = DATA.calendar.filter(x => calEnd(x) < new Date()).sort((a, b) => calStart(b) - calStart(a));
  const l = f === 'past' ? past : calUpcoming();
  $('callist').innerHTML = l.map(calendarRow).join('') || `<div class="empty">${esc(t(f === 'past' ? 'cal.nonepast' : 'cal.none', LANG))}</div>`;
}

/* ------------------------------------------------------------- statements */

const stTags = x => `<span class="tag ${x.status === 'Unofficial' ? 'warn' : 'decided'}">${esc(t('st.' + x.status, LANG))}</span>`;
const stKind = x => t('st.' + x.kind, LANG);

function statementRow(x) {
  const first = prParas(x.body)[0] || '';
  return `<article class="pr">
    <div class="line1"><b>${esc(x.date)}</b>${esc(t('st.no', LANG))} ${esc(x.number)}<br>${esc(stKind(x))}</div>
    <div>
      <h3><a href="#${esc(stAnchor(x))}">${esc(x.title)}</a> ${stTags(x)}</h3>
      <p>${esc(first.length > 240 ? first.slice(0, 240).replace(/\s+\S*$/, '') + '…' : first)}</p>
    </div>
  </article>`;
}

function renderStatements(f) {
  const l = f === 'all' ? DATA.statements
    : /^\d{4}$/.test(f) ? DATA.statements.filter(x => String(x.number).startsWith(f))
    : DATA.statements.filter(x => x.kind === f);
  $('stlist').innerHTML = l.map(statementRow).join('') || `<div class="empty">No documents filed.</div>`;
}

function showStatement(anchor) {
  const x = DATA.statements.find(y => stAnchor(y) === anchor);
  if (!x) return false;
  const rel = x.caseNumber && DATA.cases.find(c => c.number === x.caseNumber);
  $('stdetail').innerHTML = `
    <div class="pr-meta"><b>${esc(stKind(x))} ${esc(t('st.no', LANG))} ${esc(x.number)}</b> &nbsp;&middot;&nbsp; ${esc(x.date)} &nbsp;&middot;&nbsp; ${stTags(x)}</div>
    <h1>${esc(x.title)}</h1>
    ${x.status === 'Unofficial' ? `<div class="note stnote">${esc(t('st.notice', LANG))}</div>` : ''}
    ${stFile(x)}
    ${x.body && !x.file ? `<div class="pr-body">${prParas(x.body).map(q => `<p>${esc(q)}</p>`).join('')}</div>` : ''}
    ${x.signatory && !x.file ? `<p class="sig"><b>${esc(x.signatory)}</b>${x.signatoryTitle ? `<br>${esc(x.signatoryTitle)}` : '<br>International Court of Justice'}</p>` : ''}
    ${x.url ? `<p class="caselink"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(t('st.original', LANG))} &rsaquo;</a></p>` : ''}
    ${rel ? `<p class="caselink"><a href="#${esc(caseAnchor(rel))}">${esc(t('press.related', LANG))}: ${esc(rel.number)} &mdash; ${esc(rel.title)}</a></p>` : ''}
    <div class="pr-actions">
      <a class="backlink" href="#statements">&lsaquo; ${esc(t('st.back', LANG))}</a>
      <button class="copylink" data-anchor="${esc(anchor)}">${esc(t('st.copylink', LANG))}</button>
    </div>`;
  $('stlistwrap').hidden = true;
  $('stdetail').hidden = false;
  return true;
}
const stFile = x => {
  if (!x.file) return '';
  const f = esc(x.file), alt = esc(x.title);
  const link = `<p class="caselink"><a href="${f}" target="_blank" rel="noopener" download>${esc(t('st.download', LANG))} &rsaquo;</a></p>`;
  return /\.pdf$/i.test(x.file)
    ? `<object class="stpdf" data="${f}#view=FitH" type="application/pdf"><p>${esc(t('st.nopdf', LANG))}</p></object>${link}`
    : `<figure class="stimg"><a href="${f}" target="_blank" rel="noopener"><img src="${f}" alt="${alt}"></a></figure>${link}`;
};
const showStatementList = () => { $('stdetail').hidden = true; $('stlistwrap').hidden = false; };

/* ------------------------------------------------------------------ other */

/* Portraits are wired by tools/bench.js, which scans assets/judges and sets
   `photo` on each Member it finds a file for. A Member without one renders a
   blank plate, so the page never requests an image that is not there. */

/** "24 July 2022 – 28 March 2023", or "– present" for a Member still sitting. */
const termOf = m => m.termEnd && m.termEnd !== 'Serving'
  ? `${m.solemnDeclaration} &ndash; ${m.termEnd}`
  : m.solemnDeclaration;

function renderMembers(f) {
  const l = f === 'all' ? DATA.members
    : f === 'current' || f === 'former' ? DATA.members.filter(m => m.standing === f)
    : DATA.members.filter(m => m.cohort === f);
  $('bench').innerHTML = l.map(m => `<tr>
    <td>${m.photo ? `<img class="ph" src="${esc(m.photo)}" alt="" loading="lazy">` : '<span class="ph blank"></span>'}</td>
    <td class="nm">${esc(m.name)}</td>
    <td class="rl">${esc(m.office)}</td>
    <td>${esc(m.state || '')}</td>
    <td class="num">${termOf(m)}</td>
    <td class="mnote">${esc(m.note || '')}</td>
  </tr>`).join('') || `<div class="empty">No matching members.</div>`;
  renderBios(l);
}

/** Biographies, where the Registry has supplied one. Members admitted from
    2026 carry them; earlier Members may never have one, so the block simply
    does not appear when nobody in the current view has a biography. */
function renderBios(list) {
  const el = $('biographies');
  if (!el) return;
  const withBio = list.filter(m => Array.isArray(m.bio) && m.bio.length);
  const head = $('biographies-head');
  if (head) head.hidden = !withBio.length;
  el.hidden = !withBio.length;
  el.innerHTML = withBio.map(m => `<article class="bio">
    ${m.photo ? `<img class="bph" src="${esc(m.photo)}" alt="" loading="lazy">` : '<span class="bph blank"></span>'}
    <div>
      <h4>${esc(m.name)}</h4>
      <p class="biometa">${esc(m.office)}${m.state ? ' &middot; ' + esc(m.state) : ''}</p>
      ${m.bio.map(par => `<p>${esc(par)}</p>`).join('')}
    </div>
  </article>`).join('');
}

function figuresHTML() {
  const f = DATA.figures || {};
  return Object.keys(f).filter(k => f[k] != null)
    .map(k => `<dt>${esc(t('fig.' + k, LANG))}</dt><dd>${esc(f[k])}</dd>`).join('');
}

function renderStatic() {
  // ---- strip
  const decided = DATA.cases.filter(c => c.status === 'Decided');
  const f = DATA.figures || {};
  $('s-cases').textContent = DATA.cases.length;
  $('s-decisions').textContent = f.yearsOfRecord || '—';
  $('s-members').textContent = f.documentsOnFile != null ? f.documentsOnFile : '—';
  $('s-pending').textContent = f.membersOfTheCourt != null ? f.membersOfTheCourt : DATA.members.length;
  // Taken from the records, not from the press releases: a release is filed
  // when it issues, which need not be when the decision was given.
  $('s-latest').textContent = f.latestDecision || '—';

  // ---- court page
  $('officers').innerHTML = DATA.officers.map(o =>
    `<tr><td>${esc(o.office)}</td><td><b>${esc(o.holder)}</b></td><td>${esc(o.note)}</td></tr>`).join('');
  $('instruments').innerHTML = (DATA.instruments || []).map(i =>
    `<tr><td class="instname"><a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.title)}</a></td><td>${esc(i.note)}</td></tr>`).join('');

  // ---- publications
  $('volumes').innerHTML = DATA.publications.map(v => {
    const cover = `<div class="cv">
      <div class="t">Cour internationale<br>de Justice<br><br>International Court<br>of Justice</div>
      <div class="b"><small>Annuaire / Yearbook</small><span>${esc(v.period)}</span></div></div>`;
    const primary = v.url || v.web || null;
    const inner = primary
      ? `<a class="coverlink" href="${esc(primary)}"${v.url ? ' target="_blank" rel="noopener"' : ''}>${cover}</a>`
      : cover;
    const links = [
      v.url ? `<a class="readlink" href="${esc(v.url)}" target="_blank" rel="noopener">${esc(t('pub.pdf', LANG))} &rsaquo;</a>` : '',
      v.web ? `<a class="readlink" href="${esc(v.web)}">${esc(t('pub.online', LANG))} &rsaquo;</a>` : ''
    ].filter(Boolean).join(' ');
    return `<div class="vol">${inner}<div class="mt"><b>${esc(v.volume)}</b><span>${esc(v.note)}</span>${links}</div></div>`;
  }).join('');

  // every document the Court has published, across all cases
  const docs = [];
  DATA.cases.forEach(c => (c.documents || []).forEach(d => docs.push({ ...d, c })));
  $('doclist').innerHTML = docs.map(d => `<tr>
    <td class="num">${esc(d.c.number)}</td>
    <td><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.title)}</a></td>
    <td><span class="doclang">${esc(d.lang || '—')}</span></td>
    <td class="cite"><a href="#${esc(caseAnchor(d.c))}">${esc(d.c.title)}</a></td>
  </tr>`).join('') || `<tr><td class="empty" colspan="4">No documents recorded.</td></tr>`;

  // ---- home
  $('figures').innerHTML = figuresHTML();
  $('figures2').innerHTML = figuresHTML();

  const [lead, ...rest] = DATA.press;
  $('home-news').innerHTML = (lead ? `<article class="newslead">
      <div class="when"><b>${esc(lead.date)}</b> &middot; ${esc(t('press.no', LANG))} ${esc(lead.number)} &middot; ${esc(lead.category)}</div>
      <h3><a href="#${esc(prAnchor(lead))}">${esc(lead.title)}</a></h3>
      <p>${esc(lead.body)}</p>
    </article>` : '') + rest.slice(0, 6).map(p => `
    <article class="newsitem">
      <div class="when"><b>${esc(p.date)}</b>${esc(p.number)}</div>
      <div><h3><a href="#${esc(prAnchor(p))}">${esc(p.title)}</a></h3>
      <p>${esc(p.body.slice(0, 120))}${p.body.length > 120 ? '…' : ''}</p></div>
    </article>`).join('');

  $('home-cases').innerHTML = DATA.cases.slice(-8).reverse().map(c => `<tr>
    <td class="num">${esc(c.number)}</td>
    <td><a href="#${esc(caseAnchor(c))}" class="cite">${esc(c.title)}</a></td>
    <td>${esc(t('type.' + c.type, LANG))}</td>
    <td class="num">${esc(instituted(c))}</td>
    <td><span class="tag ${esc(statusClass(c.status))}">${esc(c.status)}</span></td>
  </tr>`).join('');

  $('home-officers').innerHTML = DATA.officers.map(o =>
    `<li><a href="#court"><span class="meta">${esc(o.office)}</span>${esc(o.holder)}</a></li>`).join('');

  $('home-decisions').innerHTML = decided.slice(-6).reverse().map(c =>
    `<li><a href="#${esc(caseAnchor(c))}"><span class="meta">${esc(c.number)}</span>${esc(c.title)}</a></li>`).join('');

  $('home-volumes').innerHTML = [...DATA.publications].reverse().map(v => {
    const href = v.url || v.web || '#yearbooks';
    const ext = v.url ? ' target="_blank" rel="noopener"' : '';
    const kind = v.url ? t('pub.pdf', LANG) : v.web ? t('pub.online', LANG) : '';
    return `<li><a href="${esc(href)}"${ext}><span class="meta">${esc(v.period)}${kind ? ' · ' + esc(kind) : ''}</span>${esc(v.volume)}</a></li>`;
  }).join('');

  $('home-calendar').innerHTML = calUpcoming().slice(0, 3).map(x =>
    `<li><a href="#calendar"><span class="meta">${esc(calDate(x))}${hasTime(x) ? ' · ' + esc(calTime(x)) : ''}</span>${esc(calText(x, 'title'))}</a></li>`).join('')
    || `<li><span class="plain">${esc(t('cal.none', LANG))}</span></li>`;

  $('home-instruments').innerHTML = (DATA.instruments || []).map(i =>
    `<li><a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.title)}</a></li>`).join('');

  // ---- year panels
  const years = [...new Set(DATA.cases.map(c => c.year))].sort((a, b) => b - a);
  $('case-years').innerHTML = years.map(y =>
    `<li><a href="#cases" data-year="${y}"><span class="meta">${DATA.cases.filter(c => c.year === y).length} cases</span>${y}</a></li>`).join('');

  const syears = [...new Set(DATA.statements.map(x => String(x.number).split('/')[0]))];
  $('st-years').innerHTML = syears.map(y =>
    `<li><a href="#statements" data-styear="${esc(y)}"><span class="meta">${DATA.statements.filter(x => String(x.number).startsWith(y)).length}</span>${esc(y)}</a></li>`).join('');

  const pyears = [...new Set(DATA.press.map(p => String(p.number).split('/')[0]))];
  $('press-years').innerHTML = pyears.map(y =>
    `<li><a href="#press" data-pryear="${esc(y)}"><span class="meta">${DATA.press.filter(p => String(p.number).startsWith(y)).length} releases</span>${esc(y)}</a></li>`).join('');
}

/* ------------------------------------------------------------------ search */

function haystack(o, keys) {
  return keys.map(k => {
    const v = o[k];
    if (v == null) return '';
    if (typeof v === 'object') return Object.entries(v).map(([a, b]) => `${a} ${b}`).join(' ');
    return String(v);
  }).join(' \u0001 ').toLowerCase();
}

function buildIndex() {
  const idx = [];
  [...DATA.cases].reverse().forEach(c => idx.push({
    group: 'cases', title: `${c.number} — ${c.title}`, sub: c.subtitle,
    href: '#' + caseAnchor(c), meta: `${c.status} · ${c.year}`,
    hay: haystack(c, ['number', 'title', 'subtitle', 'status', 'type', 'record', 'latestDevelopment'])
  }));
  DATA.press.forEach(p => idx.push({
    group: 'press', title: p.title, sub: p.body, href: '#' + prAnchor(p),
    meta: `${t('press.no', LANG)} ${p.number} · ${p.date}`,
    hay: haystack(p, ['number', 'date', 'category', 'title', 'body'])
  }));
  DATA.statements.forEach(x => idx.push({
    group: 'statements', title: x.title, sub: x.body || '', href: '#' + stAnchor(x),
    meta: `${stKind(x)} ${x.number} · ${x.date}`,
    hay: haystack(x, ['number', 'date', 'kind', 'status', 'title', 'signatory', 'body'])
  }));
  DATA.calendar.forEach(x => idx.push({
    group: 'calendar', title: calText(x, 'title'), sub: calText(x, 'note'), href: '#calendar',
    meta: calDate(x), hay: haystack(x, ['title', 'title_fr', 'kind', 'status', 'place', 'note', 'caseNumber'])
  }));
  DATA.members.forEach(m => idx.push({
    group: 'members', title: m.name, sub: m.office, href: '#court',
    meta: m.solemnDeclaration || '', hay: haystack(m, ['name', 'office', 'solemnDeclaration'])
  }));
  DATA.publications.forEach(v => idx.push({
    group: 'publications', title: `${v.volume} (${v.period})`, sub: v.note,
    href: v.url || v.web || '#yearbooks', meta: '', hay: haystack(v, ['volume', 'period', 'note'])
  }));
  return idx;
}

function mark(text, q) {
  const s = String(text || '');
  const i = s.toLowerCase().indexOf(q);
  if (i < 0) return esc(s.slice(0, 170)) + (s.length > 170 ? '…' : '');
  const from = Math.max(0, i - 65);
  const snip = (from ? '…' : '') + s.slice(from, i) + '\u0002' + s.slice(i, i + q.length) + '\u0003'
    + s.slice(i + q.length, i + q.length + 100) + (s.length > i + q.length + 100 ? '…' : '');
  return esc(snip).replace(/\u0002/g, '<mark>').replace(/\u0003/g, '</mark>');
}

function bestField(h, q) {
  if (String(h.sub || '').toLowerCase().includes(q)) return h.sub;
  if (String(h.title || '').toLowerCase().includes(q)) return h.sub || h.title;
  return h.hay.replace(/\u0001/g, ' \u00b7 ');
}

function runSearch(raw) {
  const q = String(raw || '').trim().toLowerCase();
  if (!q) { $('searchsummary').textContent = t('search.empty', LANG); $('searchresults').innerHTML = ''; return; }
  const hits = buildIndex().filter(e => e.hay.includes(q));
  const word = hits.length === 1 ? 'search.for1' : 'search.for';
  $('searchsummary').innerHTML = `<b>${hits.length}</b> ${esc(t(word, LANG))} \u201c${esc(raw.trim())}\u201d`;
  if (!hits.length) { $('searchresults').innerHTML = `<div class="note">${esc(t('search.none', LANG))}</div>`; return; }
  $('searchresults').innerHTML = ['cases', 'calendar', 'press', 'statements', 'members', 'publications'].map(g => {
    const rows = hits.filter(h => h.group === g);
    if (!rows.length) return '';
    return `<h2 class="sec">${esc(t('search.' + g, LANG))} <span class="gcount">${rows.length}</span></h2>
      ${rows.map(h => `<article class="result">
        <h3><a href="${esc(h.href)}">${mark(h.title, q)}</a></h3>
        ${h.meta ? `<div class="rmeta">${esc(h.meta)}</div>` : ''}
        <p>${mark(bestField(h, q), q)}</p></article>`).join('')}`;
  }).join('');
}

/* ----------------------------------------------------------------- routing */

function chips(el, opts, cb, init) {
  const h = $(el);
  h.innerHTML = opts.map(o => `<button class="chip" aria-pressed="${o.v === init}" data-v="${esc(o.v)}">${esc(o.l)}</button>`).join('');
  h.onclick = e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    [...h.children].forEach(c => c.setAttribute('aria-pressed', c === b));
    cb(b.dataset.v);
  };
  cb(init);
}

function setChip(el, value) {
  const h = $(el);
  const b = h && h.querySelector(`[data-v="${value}"]`);
  if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
}

function openCase(anchor) {
  const el = document.getElementById(anchor);
  if (!el) return false;
  document.querySelectorAll('#caselist .case[open]').forEach(d => { d.open = false; });
  el.open = true;
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1600);
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  return true;
}

function chrome(v) {
  $('subhere').textContent = t(TITLES[v], LANG);
  $('sublinks').innerHTML = (SUBNAV[v] || []).map(([k, href]) => `<a href="${href}">${esc(t(k, LANG))}</a>`).join('');
  $('crumbs').innerHTML = v === 'home'
    ? `<a href="#home">${esc(t('nav.home', LANG))}</a>`
    : `<a href="#home">${esc(t('nav.home', LANG))}</a> &rsaquo; ${esc(t(TITLES[v], LANG))}`;
}

function show(v) {
  if (!VIEWS.includes(v)) v = 'home';
  VIEWS.forEach(x => { $('v-' + x).hidden = (x !== v); });
  document.querySelectorAll('.tab').forEach(tab => tab.setAttribute('aria-selected', tab.dataset.view === v));
  chrome(v);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function route() {
  const hash = location.hash.slice(1);

  if (hash.startsWith('st-')) {
    show('statements');
    showPressList();
    if (!showStatement(hash)) showStatementList();
    return;
  }
  showStatementList();

  if (hash.startsWith('pr-')) {
    show('press');
    if (!showPressItem(hash)) showPressList();
    return;
  }
  showPressList();

  if (hash.startsWith('case-')) {
    show('cases');
    setChip('case-filters', 'all');
    requestAnimationFrame(() => openCase(hash));
    return;
  }
  if (hash === 'search') {
    show('search');
    runSearch(new URLSearchParams(location.search).get('q') || '');
    return;
  }
  show(hash || 'home');
}

/* ------------------------------------------------------------------ wiring */

document.querySelectorAll('.tab').forEach(tab =>
  tab.addEventListener('click', () => { location.hash = tab.dataset.view; }));
window.addEventListener('hashchange', route);

$('searchform').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('q').value;
  const url = new URL(location.href);
  if (q.trim()) url.searchParams.set('q', q.trim()); else url.searchParams.delete('q');
  url.hash = 'search';
  history.pushState(null, '', url);
  show('search');
  runSearch(q);
});

document.addEventListener('click', async e => {
  const lang = e.target.closest('[data-lang]');
  if (lang) { e.preventDefault(); LANG = lang.dataset.lang; applyLang(LANG); renderAll(); route(); return; }

  const yr = e.target.closest('[data-year]');
  if (yr) { setTimeout(() => setChip('case-filters', yr.dataset.year), 0); return; }

  const styr = e.target.closest('[data-styear]');
  if (styr) { setTimeout(() => setChip('st-filters', styr.dataset.styear), 0); return; }

  const pyr = e.target.closest('[data-pryear]');
  if (pyr) { setTimeout(() => setChip('press-filters', pyr.dataset.pryear), 0); return; }

  const copy = e.target.closest('.copylink');
  if (copy) {
    const url = new URL(location.href);
    url.hash = copy.dataset.anchor;
    url.searchParams.delete('q');
    try {
      await navigator.clipboard.writeText(url.toString());
      const was = copy.textContent;
      copy.textContent = t('cases.copied', LANG);
      copy.classList.add('done');
      setTimeout(() => { copy.textContent = was; copy.classList.remove('done'); }, 1800);
    } catch (_) {
      copy.insertAdjacentHTML('afterend', `<input class="linkout" readonly value="${esc(url.toString())}">`);
      copy.nextElementSibling.select();
      copy.remove();
    }
  }
});

/* --------------------------------------------------------------------- boot */

function renderBanner() {
  const el = $('sitebanner'), b = DATA.banner;
  const seen = () => { try { return localStorage.getItem('icj-banner') === b.id; } catch (e) { return false; } };
  if (!b || !b.enabled || !b.text || (b.dismissible !== false && seen())) { el.hidden = true; return; }
  const fr = LANG === 'fr';
  const text = (fr && b.text_fr) || b.text;
  const lt = (fr && b.linkText_fr) || b.linkText || '';
  el.innerHTML = `<div class="wrap"><span class="bn-text">${esc(text)}${b.link && lt ? ` <a href="${esc(b.link)}">${esc(lt)}</a>` : ''}</span>${b.dismissible !== false ? `<button class="bn-x" type="button" aria-label="${fr ? 'Fermer' : 'Dismiss'}">&times;</button>` : ''}</div>`;
  el.hidden = false;
  const x = el.querySelector('.bn-x');
  if (x) x.onclick = () => { try { localStorage.setItem('icj-banner', b.id); } catch (e) {} el.hidden = true; };
}

function renderAll() {
  renderBanner();
  renderStatic();
  const years = [...new Set(DATA.cases.map(c => String(c.year)))].sort().reverse();
  chips('case-filters', [
    { v: 'all', l: t('search.cases', LANG) },
    { v: 'contentious', l: t('cases.contentious', LANG) },
    { v: 'advisory', l: t('cases.advisory', LANG) },
    ...years.map(y => ({ v: y, l: y }))
  ], renderCases, 'all');
  const pyears = [...new Set(DATA.press.map(p => String(p.number).split('/')[0]))];
  chips('cal-filters', [
    { v: 'upcoming', l: t('cal.upcoming', LANG) },
    { v: 'past', l: t('cal.past', LANG) }
  ], renderCalendar, 'upcoming');
  chips('press-filters', [
    { v: 'all', l: t('press.releases', LANG) },
    { v: 'Decision', l: t('press.decisions', LANG) },
    ...pyears.map(y => ({ v: y, l: y }))
  ], renderPress, 'all');
  chips('st-filters', [
    { v: 'all', l: t('st.all', LANG) },
    { v: 'Statement', l: t('st.Statement', LANG) },
    { v: 'Letter', l: t('st.Letter', LANG) },
    ...[...new Set(DATA.statements.map(x => String(x.number).split('/')[0]))].map(y => ({ v: y, l: y }))
  ], renderStatements, 'all');
  chips('bench-filters', [
    { v: 'current', l: t('court.present', LANG) },
    { v: 'all', l: t('court.members', LANG) },
    { v: 'former', l: t('court.former', LANG) },
    { v: 'prior', l: 'Prior to 2024' }, { v: '2024', l: '2024' }, { v: '2025', l: '2025' }
  ], renderMembers, 'current');
}

function failed(err) {
  ['caselist', 'callist', 'presslist', 'stlist', 'home-news', 'volumes'].forEach(id => {
    const el = $(id);
    if (el) el.innerHTML = '<div class="note"><b>Records unavailable.</b> The Registry could not load the records. Reload the page, or check that the data files have been deployed.</div>';
  });
  console.error('[ICJ] data load failed:', err);
}

applyLang(LANG);
loadRecords('')
  .then(data => { Object.assign(DATA, data); renderAll(); route(); })
  .catch(err => { failed(err); route(); });
