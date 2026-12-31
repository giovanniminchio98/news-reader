// Single source of truth for the snapshot builder.
// (The app keeps its own copy of the journal *metadata* for styling; the builder
//  needs the feed URLs. Keep the id/lang/feeds here in sync with index.html.)

export const CAT_ORDER = ['Latest', 'World', 'Europe', 'Politics', 'Business', 'Tech', 'Science', 'Culture', 'Sports'];
export const AGG_CATS  = ['World', 'Europe', 'Politics', 'Business', 'Tech', 'Science', 'Culture', 'Sports'];
export const UI_LANGS  = ['it', 'en', 'fi'];

export const JOURNALS = [
  { id: 'guardian', lang: 'en', feeds: {
    Latest:'https://www.theguardian.com/international/rss', World:'https://www.theguardian.com/world/rss',
    Europe:'https://www.theguardian.com/world/europe-news/rss', Politics:'https://www.theguardian.com/politics/rss',
    Business:'https://www.theguardian.com/uk/business/rss', Tech:'https://www.theguardian.com/technology/rss',
    Science:'https://www.theguardian.com/science/rss', Culture:'https://www.theguardian.com/culture/rss',
    Sports:'https://www.theguardian.com/uk/sport/rss' } },
  { id: 'bbc', lang: 'en', feeds: {
    Latest:'https://feeds.bbci.co.uk/news/rss.xml', World:'https://feeds.bbci.co.uk/news/world/rss.xml',
    Europe:'https://feeds.bbci.co.uk/news/world/europe/rss.xml', Politics:'https://feeds.bbci.co.uk/news/politics/rss.xml',
    Business:'https://feeds.bbci.co.uk/news/business/rss.xml', Tech:'https://feeds.bbci.co.uk/news/technology/rss.xml',
    Science:'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', Culture:'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml' } },
  { id: 'dw', lang: 'en', feeds: {
    Latest:'https://rss.dw.com/xml/rss-en-all', World:'https://rss.dw.com/xml/rss-en-world',
    Europe:'https://rss.dw.com/xml/rss-en-eu', Business:'https://rss.dw.com/xml/rss-en-bus',
    Science:'https://rss.dw.com/xml/rss-en-sci', Culture:'https://rss.dw.com/xml/rss-en-cul',
    Sports:'https://rss.dw.com/xml/rss-en-spo' } },
  { id: 'france24', lang: 'en', feeds: {
    Latest:'https://www.france24.com/en/rss', World:'https://www.france24.com/en/world/rss',
    Europe:'https://www.france24.com/en/europe/rss', Business:'https://www.france24.com/en/business-tech/rss',
    Culture:'https://www.france24.com/en/culture/rss', Sports:'https://www.france24.com/en/sport/rss' } },
  { id: 'euronews', lang: 'en', feeds: {
    Latest:'https://www.euronews.com/rss?format=mrss&level=theme&name=news',
    Europe:'https://www.euronews.com/rss?format=mrss&level=vertical&name=my-europe',
    Business:'https://www.euronews.com/rss?format=mrss&level=vertical&name=business',
    Tech:'https://www.euronews.com/rss?format=mrss&level=vertical&name=next',
    Culture:'https://www.euronews.com/rss?format=mrss&level=vertical&name=culture' } },
  { id: 'repubblica', lang: 'it', feeds: {
    Latest:'https://www.repubblica.it/rss/homepage/rss2.0.xml', World:'https://www.repubblica.it/rss/esteri/rss2.0.xml',
    Politics:'https://www.repubblica.it/rss/politica/rss2.0.xml', Business:'https://www.repubblica.it/rss/economia/rss2.0.xml',
    Tech:'https://www.repubblica.it/rss/tecnologia/rss2.0.xml',
    Culture:'https://www.repubblica.it/rss/cultura/rss2.0.xml' } },
  { id: 'ansa', lang: 'it', feeds: {
    Latest:'https://www.ansa.it/sito/ansait_rss.xml', World:'https://www.ansa.it/sito/notizie/mondo/mondo_rss.xml',
    Politics:'https://www.ansa.it/sito/notizie/politica/politica_rss.xml', Business:'https://www.ansa.it/sito/notizie/economia/economia_rss.xml',
    Science:'https://www.ansa.it/canale_scienza_tecnica/notizie/scienzaetecnica_rss.xml',
    Culture:'https://www.ansa.it/sito/notizie/cultura/cultura_rss.xml', Sports:'https://www.ansa.it/sito/notizie/sport/sport_rss.xml' } },
  { id: 'ilpost', lang: 'it', feeds: {
    World:'https://www.ilpost.it/mondo/feed/', Politics:'https://www.ilpost.it/politica/feed/',
    Business:'https://www.ilpost.it/economia/feed/', Tech:'https://www.ilpost.it/tecnologia/feed/',
    Science:'https://www.ilpost.it/scienza/feed/', Culture:'https://www.ilpost.it/cultura/feed/',
    Sports:'https://www.ilpost.it/sport/feed/' } },
  { id: 'sole24ore', lang: 'it', feeds: {
    Latest:'https://www.ilsole24ore.com/rss/italia.xml', World:'https://www.ilsole24ore.com/rss/mondo.xml',
    Business:'https://www.ilsole24ore.com/rss/economia.xml', Tech:'https://www.ilsole24ore.com/rss/tecnologia.xml',
    Culture:'https://www.ilsole24ore.com/rss/cultura.xml' } },
  { id: 'rainews', lang: 'it', feeds: {
    Latest:'https://www.rainews.it/rss/tutti', World:'https://www.rainews.it/rss/esteri',
    Politics:'https://www.rainews.it/rss/politica', Sports:'https://www.rainews.it/rss/sport' } },
  // Corriere's public RSS is frozen (newest items May 2024, checked Dec 2026) — hidden until it works again
  { id: 'corriere', lang: 'it', disabled: true, feeds: {
    Latest:'https://xml2.corriereobjects.it/rss/homepage.xml', World:'https://xml2.corriereobjects.it/rss/esteri.xml',
    Politics:'https://xml2.corriereobjects.it/rss/politica.xml', Business:'https://xml2.corriereobjects.it/rss/economia.xml',
    Tech:'https://xml2.corriereobjects.it/rss/tecnologia.xml', Science:'https://xml2.corriereobjects.it/rss/scienze.xml',
    Culture:'https://xml2.corriereobjects.it/rss/cultura.xml', Sports:'https://xml2.corriereobjects.it/rss/sport.xml' } },
  { id: 'lemonde', lang: 'fr', feeds: {
    Latest:'https://www.lemonde.fr/rss/une.xml', World:'https://www.lemonde.fr/international/rss_full.xml',
    Europe:'https://www.lemonde.fr/europe/rss_full.xml', Politics:'https://www.lemonde.fr/politique/rss_full.xml',
    Business:'https://www.lemonde.fr/economie/rss_full.xml', Tech:'https://www.lemonde.fr/pixels/rss_full.xml',
    Science:'https://www.lemonde.fr/sciences/rss_full.xml', Culture:'https://www.lemonde.fr/culture/rss_full.xml',
    Sports:'https://www.lemonde.fr/sport/rss_full.xml' } },
  { id: 'elpais', lang: 'es', feeds: {
    Latest:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada',
    World:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/internacional/portada',
    Politics:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/espana/portada',
    Business:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/economia/portada',
    Tech:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada',
    Science:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/ciencia/portada',
    Culture:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/cultura/portada',
    Sports:'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/deportes/portada' } },
  { id: 'spiegel', lang: 'de', feeds: {
    Latest:'https://www.spiegel.de/schlagzeilen/index.rss', World:'https://www.spiegel.de/ausland/index.rss',
    Politics:'https://www.spiegel.de/politik/index.rss', Business:'https://www.spiegel.de/wirtschaft/index.rss',
    Tech:'https://www.spiegel.de/netzwelt/index.rss', Science:'https://www.spiegel.de/wissenschaft/index.rss',
    Culture:'https://www.spiegel.de/kultur/index.rss', Sports:'https://www.spiegel.de/sport/index.rss' } },

  // ── additional English-language sources ──
  { id: 'aljazeera', lang: 'en', feeds: {
    Latest:'https://www.aljazeera.com/xml/rss/all.xml' } },
  { id: 'cnn', lang: 'en', feeds: {
    Latest:'http://rss.cnn.com/rss/edition.rss', World:'http://rss.cnn.com/rss/edition_world.rss',
    Europe:'http://rss.cnn.com/rss/edition_europe.rss', Business:'http://rss.cnn.com/rss/edition_business.rss',
    Tech:'http://rss.cnn.com/rss/edition_technology.rss', Science:'http://rss.cnn.com/rss/edition_space_science.rss',
    Culture:'http://rss.cnn.com/rss/edition_entertainment.rss', Sports:'http://rss.cnn.com/rss/edition_sport.rss' } },
  { id: 'nyt', lang: 'en', feeds: {
    Latest:'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml', World:'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
    Europe:'https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml', Politics:'https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml',
    Business:'https://rss.nytimes.com/services/xml/rss/nyt/Business.xml', Tech:'https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml',
    Science:'https://rss.nytimes.com/services/xml/rss/nyt/Science.xml', Culture:'https://rss.nytimes.com/services/xml/rss/nyt/Arts.xml',
    Sports:'https://rss.nytimes.com/services/xml/rss/nyt/Sports.xml' } },
  { id: 'skynews', lang: 'en', feeds: {
    Latest:'https://feeds.skynews.com/feeds/rss/home.xml', World:'https://feeds.skynews.com/feeds/rss/world.xml',
    Politics:'https://feeds.skynews.com/feeds/rss/politics.xml', Business:'https://feeds.skynews.com/feeds/rss/business.xml',
    Tech:'https://feeds.skynews.com/feeds/rss/technology.xml', Culture:'https://feeds.skynews.com/feeds/rss/entertainment.xml' } },
  { id: 'politico', lang: 'en', feeds: {
    Latest:'https://www.politico.eu/feed/', Europe:'https://www.politico.eu/feed/' } },
];
