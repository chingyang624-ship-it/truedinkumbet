import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolveCityTime, formatCityTime, CITIES } from '../src/lib/australian-time.mjs';
import { calculateRtpModel } from '../src/lib/rtp-model.mjs';

assert.equal(resolveCityTime('2026-12-02', '19:00', 'Australia/Sydney').instant.toISOString(), '2026-12-02T08:00:00.000Z');
assert.match(formatCityTime(new Date('2026-12-02T08:00Z'), 'Australia/Perth'), /4:00 pm/);
assert.match(formatCityTime(resolveCityTime('2027-07-02', '19:00', 'Australia/Sydney').instant, 'Australia/Perth'), /5:00 pm/);
assert.equal(resolveCityTime('2026-12-02', '19:00', 'Australia/Adelaide').instant.toISOString(), '2026-12-02T08:30:00.000Z');
assert.equal(resolveCityTime('2026-12-02', '19:00', 'Australia/Darwin').instant.toISOString(), '2026-12-02T09:30:00.000Z');
assert.equal(resolveCityTime('2026-12-02', '23:30', 'Australia/Perth').instant.toISOString(), '2026-12-02T15:30:00.000Z');
assert.match(formatCityTime(new Date('2026-12-02T15:30Z'), 'Australia/Sydney'), /3 Dec 2026/);
assert.throws(() => resolveCityTime('2026-10-04', '02:30', 'Australia/Sydney'), /does not exist/);
assert.throws(() => resolveCityTime('2027-02-30', '12:00', 'Australia/Sydney'), /valid date/);
const first = resolveCityTime('2027-04-04', '02:30', 'Australia/Sydney', 'earlier');
const second = resolveCityTime('2027-04-04', '02:30', 'Australia/Sydney', 'later');
assert(first.ambiguous && second.ambiguous);
assert.equal(second.instant - first.instant, 3600000);
assert.equal(first.instant.toISOString(), '2027-04-03T15:30:00.000Z');
assert.equal(second.instant.toISOString(), '2027-04-03T16:30:00.000Z');
for (const [, zone] of CITIES) assert(!resolveCityTime('2026-12-02', '19:00', zone).ambiguous);
const model = calculateRtpModel(2, 100, 96);
assert.equal(model.turnover, 200);
assert.equal(model.expectedReturn, 192);
assert(Math.abs(model.expectedLoss - 8) < 1e-9);
assert.equal(calculateRtpModel(1, 100, 100).expectedLoss, 0);
for (const values of [[-1,100,96],[1,1.5,96],[1,0,96],[1,100,101],[NaN,100,96]]) {
  assert.throws(() => calculateRtpModel(...values));
}
console.log('City conversion, half-hour offsets, date rollover, both DST transitions and RTP arithmetic passed.');

if (!process.argv.includes('--math-only')) {
  const domain = 'https://truedinkumbetaucasino.com';
  const paths = ['/guides/how-to-play-baccarat/', '/guides/slot-rtp-volatility/', '/guides/australian-sport-time-zones/'];
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const path of paths) {
    const html = readFileSync('dist' + path + 'index.html', 'utf8');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, path + ' single H1');
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, path + ' single canonical');
    assert(html.includes('href="' + domain + path + '"'));
    assert(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html));
    assert(!/\b(?:bk8|vk8)\b/i.test(html));
    assert(sitemap.includes('<loc>' + domain + path + '</loc>'));
    const graph = JSON.parse([...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)][0][1])['@graph'];
    assert.equal(graph.find(item => item['@type'] === 'Article').mainEntityOfPage, domain + path);
  }
  const time = readFileSync('dist/guides/australian-sport-time-zones/index.html', 'utf8');
  assert(time.includes('id="source-date"') && time.includes('id="clock-occurrence"'));
  assert.equal((time.match(/data-city-output=/g) || []).length, 8);
  const rtp = readFileSync('dist/guides/slot-rtp-volatility/index.html', 'utf8');
  assert(rtp.includes('id="rtp-form"') && rtp.includes('Theoretical loss'));
  assert(readFileSync('dist/slots/index.html','utf8').includes('/guides/slot-rtp-volatility/'));
  assert(readFileSync('dist/live-casino/index.html','utf8').includes('/guides/how-to-play-baccarat/'));
  assert(readFileSync('dist/index.html','utf8').includes('/guides/how-to-play-baccarat/'));
  console.log('New guide metadata, tools, structured data, sitemap and discovery links passed.');
}
