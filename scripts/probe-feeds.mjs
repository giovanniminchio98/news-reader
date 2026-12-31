// One-off: check candidate RSS feeds (item count + newest/oldest date).
// Usage: node scripts/probe-feeds.mjs
import { XMLParser } from 'fast-xml-parser';

const CANDIDATES = {
  // Corriere della Sera — possible current feeds
  'corriere/home-www':     'https://www.corriere.it/rss/homepage.xml',
  'corriere/home-xml2':    'https://xml2.corriereobjects.it/rss/homepage.xml',
  'corriere/ultimora':     'https://xml2.corriereobjects.it/rss/ultima_ora.xml',
  'corriere/dyn-home':     'https://www.corriere.it/dynamic-feed/rss/section/homepage.xml',
  // la Repubblica — replacements for dead sections
  'repubblica/cultura':    'https://www.repubblica.it/rss/cultura/rss2.0.xml',
  'repubblica/spettacoli': 'https://www.repubblica.it/rss/spettacoli/rss2.0.xml',
  'repubblica/sport':      'https://www.repubblica.it/rss/sport/rss2.0.xml',
  'repubblica/scienze':    'https://www.repubblica.it/rss/scienze/rss2.0.xml',
  // ANSA
  'ansa/home':      'https://www.ansa.it/sito/ansait_rss.xml',
  'ansa/mondo':     'https://www.ansa.it/sito/notizie/mondo/mondo_rss.xml',
  'ansa/europa':    'https://www.ansa.it/europa/notizie/europa_rss.xml',
  'ansa/politica':  'https://www.ansa.it/sito/notizie/politica/politica_rss.xml',
  'ansa/economia':  'https://www.ansa.it/sito/notizie/economia/economia_rss.xml',
  'ansa/tecnologia':'https://www.ansa.it/sito/notizie/tecnologia/tecnologia_rss.xml',
  'ansa/scienza':   'https://www.ansa.it/canale_scienza_tecnica/notizie/scienzaetecnica_rss.xml',
  'ansa/cultura':   'https://www.ansa.it/sito/notizie/cultura/cultura_rss.xml',
  'ansa/sport':     'https://www.ansa.it/sito/notizie/sport/sport_rss.xml',
  // Il Post
  'ilpost/home':      'https://www.ilpost.it/feed/',
  'ilpost/mondo':     'https://www.ilpost.it/mondo/feed/',
  'ilpost/politica':  'https://www.ilpost.it/politica/feed/',
  'ilpost/economia':  'https://www.ilpost.it/economia/feed/',
  'ilpost/tecnologia':'https://www.ilpost.it/tecnologia/feed/',
  'ilpost/scienza':   'https://www.ilpost.it/scienza/feed/',
  'ilpost/cultura':   'https://www.ilpost.it/cultura/feed/',
  'ilpost/sport':     'https://www.ilpost.it/sport/feed/',
  // Sky TG24
  'skytg24/home':     'https://tg24.sky.it/rss/tg24.xml',
  'skytg24/mondo':    'https://tg24.sky.it/rss/tg24_mondo.xml',
  'skytg24/politica': 'https://tg24.sky.it/rss/tg24_politica.xml',
  'skytg24/economia': 'https://tg24.sky.it/rss/tg24_economia.xml',
  'skytg24/tecnologia':'https://tg24.sky.it/rss/tg24_tecnologia.xml',
  'skytg24/scienze':  'https://tg24.sky.it/rss/tg24_scienze.xml',
  'skytg24/spettacolo':'https://tg24.sky.it/rss/tg24_spettacolo.xml',
  'skysport/home':    'https://sport.sky.it/rss/sport.xml',
  // Il Sole 24 Ore
  'sole24/italia':    'https://www.ilsole24ore.com/rss/italia.xml',
  'sole24/mondo':     'https://www.ilsole24ore.com/rss/mondo.xml',
  'sole24/economia':  'https://www.ilsole24ore.com/rss/economia.xml',
  'sole24/tecnologia':'https://www.ilsole24ore.com/rss/tecnologia.xml',
  'sole24/cultura':   'https://www.ilsole24ore.com/rss/cultura.xml',
  // Rai News
  'rainews/tutti':    'https://www.rainews.it/rss/tutti',
  'rainews/esteri':   'https://www.rainews.it/rss/esteri',
  'rainews/politica': 'https://www.rainews.it/rss/politica',
  'rainews/economia': 'https://www.rainews.it/rss/economia',
  'rainews/tecnologia':'https://www.rainews.it/rss/tecnologia',
  'rainews/scienza':  'https://www.rainews.it/rss/scienza',
  'rainews/cultura':  'https://www.rainews.it/rss/cultura',
  'rainews/sport':    'https://www.rainews.it/rss/sport',
};

const parser = new XMLParser({ ignoreAttributes: false, cdataPropName: '__cdata' });
const txt = v => (v == null ? '' : typeof v === 'object' ? (v.__cdata || v['#text'] || '') : String(v));

async function get(url) {
  for (const u of [url, `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`]) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; EuroPressBot/1.0)', Accept: 'application/rss+xml, application/xml, */*' }, signal: AbortSignal.timeout(20000) });
      const t = await r.text();
      if (r.ok && t.includes('<')) return { status: r.status, body: t, via: u === url ? 'direct' : 'proxy' };
      if (u === url) var lastStatus = r.status;
    } catch (e) { var lastErr = e.name; }
  }
  return { status: lastStatus || lastErr || 'fail' };
}

for (const [name, url] of Object.entries(CANDIDATES)) {
  const r = await get(url);
  if (!r.body) { console.log(`PROBE ${name}: FAIL (${r.status})`); continue; }
  let items = [];
  try {
    const d = parser.parse(r.body);
    items = d?.rss?.channel?.item || d?.feed?.entry || d?.['rdf:RDF']?.item || [];
    if (!Array.isArray(items)) items = [items];
  } catch { console.log(`PROBE ${name}: NOT XML`); continue; }
  const dates = items.map(i => Date.parse(txt(i.pubDate) || txt(i.published) || txt(i.updated) || txt(i['dc:date']))).filter(x => !isNaN(x));
  const day = t => new Date(t).toISOString().slice(0, 10);
  const span = dates.length ? `newest ${day(Math.max(...dates))}, oldest ${day(Math.min(...dates))}` : 'no dates';
  console.log(`PROBE ${name}: ${items.length} items, ${span} [${r.via}]`);
}
