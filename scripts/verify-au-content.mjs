import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const site = 'https://truedinkumbetaucasino.com';
const slugs = ['wbbl-final-2026-date-time-australia','bbl-2026-27-dates-schedule','australian-open-2027-dates','payid-vs-payto-australia','australian-sport-time-zones'];
const paths = ['/guides/', ...slugs.map(slug => '/guides/' + slug + '/'), '/e-wallet-casino/', '/app-download/'];
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const home = readFileSync('dist/index.html', 'utf8');
for (const path of paths) {
  const file = 'dist' + path + 'index.html';
  assert(existsSync(file), 'Missing generated page: ' + path);
  const html = readFileSync(file, 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Single H1: ' + path);
  assert(html.includes('href="' + site + path + '"'), 'Self canonical: ' + path);
  assert(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html), 'Indexable: ' + path);
  assert(!/\b(?:bk8|vk8)\b/i.test(html), 'Unexpected other operator brand: ' + path);
  assert(html.includes('2 December 2026'), 'Visible update date: ' + path);
  assert(sitemap.includes('<loc>' + site + path + '</loc>\n    <lastmod>2026-12-02</lastmod>'), 'Current sitemap entry: ' + path);
  for (const match of html.matchAll(/href="(\/guides\/[^"#?]*)"/g)) {
    assert(existsSync('dist' + match[1].replace(/\/$/, '') + '/index.html'), 'Broken guide link: ' + match[1]);
  }
  if (slugs.some(slug => path === '/guides/' + slug + '/')) {
    const script = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    assert.equal(script.length, 1, 'Structured data: ' + path);
    const graph = JSON.parse(script[0][1])['@graph'];
    const article = graph.find(item => item['@type'] === 'Article');
    assert.equal(article.mainEntityOfPage, site + path);
    assert.equal(article.dateModified, '2026-12-02');
    assert(graph.some(item => item['@type'] === 'BreadcrumbList'));
    assert(article.citation.length >= 2, 'Original sources: ' + path);
  }
}
assert(home.replace(/&amp;/g, '&').includes('Australian sport & payment guides'), 'Homepage guide entry missing');
assert(home.includes('/guides/'), 'Guides not linked from homepage');
assert(sitemap.includes('<loc>' + site + '/about/</loc>\n    <lastmod>2026-12-02</lastmod>'), 'Updated About page date missing');
assert(sitemap.includes('<loc>' + site + '/terms-conditions/</loc>\n    <lastmod>2026-08-10</lastmod>'), 'Untouched page date changed');
const final = new Date('2026-12-05T08:20:00Z');
for (const [zone, expected] of [['Australia/Sydney','19:20'],['Australia/Brisbane','18:20'],['Australia/Adelaide','18:50'],['Australia/Darwin','17:50'],['Australia/Perth','16:20']]) {
  const actual = new Intl.DateTimeFormat('en-AU',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(final);
  assert.equal(actual, expected, zone + ' final conversion');
}
console.log('Eight content routes, metadata, structured data, internal links, sitemap and city conversions passed.');
