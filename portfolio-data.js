// Upgrade older browser snapshots without replacing the owner's saved edits.
const PORTFOLIO_CONTENT_VERSION = 1;
function mergePortfolioData(defaults, saved) {
  const data = {...defaults, ...saved};
  for (const key of ['skills', 'projects', 'experience', 'education', 'certifications', 'blog']) {
    data[key] = Array.isArray(saved[key]) ? saved[key].map(item => ({...item})) : defaults[key].map(item => ({...item}));
  }
  data.about = {...defaults.about, ...saved.about};
  data.contact = {...defaults.contact, ...saved.contact};
  if ((saved.contentVersion || 0) >= PORTFOLIO_CONTENT_VERSION) return data;

  const norm = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  function projectKey(item) {
    const title = norm(item.title);
    if (title === 'airesearchagent' || title === 'agenticresearchbot') return 'researchbot';
    if (title.startsWith('friday')) return 'friday';
    if (title.startsWith('aadhya')) return 'aadhya';
    return title;
  }
  function mergeMissing(key, identity) {
    const items = data[key];
    for (const item of defaults[key]) {
      const existing = items.find(savedItem => identity(savedItem) && identity(savedItem) === identity(item));
      if (existing) {
        if (key === 'projects') existing.categories = [...new Set([...(existing.categories || []), ...(item.categories || [])])];
        continue;
      }
      const id = items.some(savedItem => savedItem.id === item.id)
        ? Math.max(0, ...items.map(savedItem => Number(savedItem.id) || 0)) + 1 : item.id;
      items.push({...item, id});
    }
  }
  mergeMissing('projects', projectKey);
  mergeMissing('experience', item => norm(item.company));
  mergeMissing('certifications', item => norm(item.title) + '|' + norm(item.issuer) + '|' + (String(item.description || '').match(/credential id:\s*([a-z0-9]+)/i)?.[1] || ''));
  data.contentVersion = PORTFOLIO_CONTENT_VERSION;
  return data;
}
