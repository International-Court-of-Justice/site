// Record loading.
//
// Every record lives as JSON in the db repository. CI copies those files into
// data/ at deploy time, and the site fetches them with relative URLs, so there
// is no API, no database and nothing to authenticate against.

const FILES = {
  cases: 'cases.json',
  press: 'press-releases.json',
  statements: 'statements.json',
  calendar: 'calendar.json',
  banner: 'banner.json',
  members: 'members.json',
  officers: 'officers.json',
  publications: 'publications.json',
  figures: 'figures.json',
  instruments: 'instruments.json'
};

export const state = { source: 'none', error: null };

/**
 * @param {string} base path prefix back to the site root ('' or '../')
 * @returns {Promise<{cases,press,statements,calendar,members,officers,publications,figures,instruments}>}
 */
export async function loadRecords(base = '') {
  const entries = await Promise.all(Object.entries(FILES).map(async ([key, file]) => {
    const res = await fetch(`${base}data/${file}`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
    return [key, await res.json()];
  }));
  state.source = 'files';
  return Object.fromEntries(entries);
}

export { FILES };
