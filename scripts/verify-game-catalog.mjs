import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const catalog = JSON.parse(readFileSync('src/data/game-catalog.json','utf8'));
const css = readdirSync('dist/_astro').filter(file=>file.endsWith('.css')).map(file=>readFileSync('dist/_astro/'+file,'utf8')).join('\n');
assert(css.includes('.md\\:w-72'), 'Active React component responsive search width is missing');
assert(css.includes('.lg\\:grid-cols-6'), 'Active React component provider grid breakpoint is missing');
const routes = {slots:'/slots/',live:'/live-casino/',sports:'/sports/',fishing:'/fishing/'};
const site='https://truedinkumbetaucasino.com';
const sitemap=readFileSync('dist/sitemap.xml','utf8');
const decode = value => value.replace(/&amp;/g,'&').replace(/&#x27;|&#39;|&apos;/g,"'").replace(/&quot;/g,'"');
for (const [kind,path] of Object.entries(routes)) {
  const html=readFileSync('dist'+path+'index.html','utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,'Single H1: '+path);
  assert(html.includes('href="'+site+path+'"'),'Canonical: '+path);
  assert(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html),'Indexable: '+path);
  assert(!/Truedinkumbet Game \d|\b(?:bk8|vk8)\b/i.test(html),'Placeholder or unrelated operator: '+path);
  const entries=catalog.providers[kind];
  assert.equal((html.match(/data-provider-id="/g)||[]).length,entries.length,'Provider count: '+path);
  for(const entry of entries) {
    assert(html.includes('id="provider-'+entry.id+'"'),'Stable provider anchor: '+entry.id);
    assert(decode(html).includes(entry.name),'Visible provider name: '+entry.id);
    assert(!/^Game \d+$/i.test(entry.name),'Placeholder name: '+entry.id);
  }
  const script=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(script.length,1,'Server-rendered schema: '+path);
  const graph=JSON.parse(script[0][1])['@graph'];
  assert.equal(graph.find(item=>item['@type']==='CollectionPage').url,site+path);
  const list=graph.find(item=>item['@type']==='ItemList');
  assert.equal(list.numberOfItems,entries.length);
  assert.deepEqual(list.itemListElement.map(item=>item.name),entries.map(entry=>entry.name));
  const faq=graph.find(item=>item['@type']==='FAQPage');
  for(const question of faq.mainEntity) assert(decode(html).includes(question.name),'Visible FAQ: '+question.name);
  assert(sitemap.includes('<loc>'+site+path+'</loc>\n    <lastmod>'+catalog.updated+'</lastmod>'),'Refreshed sitemap: '+path);
}
assert.equal(catalog.providers.slots.length,61);
assert.equal(catalog.providers.live.length,4);
assert.equal(catalog.providers.sports.length,2);
assert.equal(catalog.providers.fishing.length,5);
const home=decode(readFileSync('dist/index.html','utf8'));
for(const name of ['Egypt Fire 2','Thunder Coins XXL','Pragmatic Play Live','SexyBCRT']) assert(home.includes(name),'Homepage sync: '+name);
for(const oldName of ['Candy Bonanza','Triple Panda','Magical Lamp']) assert(!home.includes(oldName),'Outdated homepage game label: '+oldName);
assert.equal((home.match(/data-overview-provider-id="/g)||[]).length,8,'Homepage provider overview');
const slots=readFileSync('dist/slots/index.html','utf8');
for(const game of catalog.featuredSlots) assert(decode(slots).includes(game.name),'Featured slot: '+game.name);
assert(!/RTP:\s*97\.05|RTP 96\.73/.test(slots),'Unverified fixed RTP badge');
console.log('Four game routes, 72 provider entries, covers, FAQ/schema, canonicals and sitemap checks passed.');
if(process.argv.includes('--assets')) {
  const urls=[...new Set([...Object.values(catalog.providers).flat().map(item=>item.image),...catalog.featuredSlots.map(item=>item.image)])];
  const failures=[];
  let index=0;
  async function worker(){
    while(index<urls.length){
      const url=urls[index++];
      let error;
      for(let attempt=0;attempt<2;attempt++){
        try{
          const response=await fetch(url,{method:'HEAD',signal:AbortSignal.timeout(18000)});
          assert(response.ok,'HTTP '+response.status);
          assert((response.headers.get('content-type')||'').startsWith('image/'),'Not an image');
          error=null; break;
        }catch(e){error=e;}
      }
      if(error)failures.push(url+' — '+String(error));
    }
  }
  await Promise.all(Array.from({length:6},worker));
  assert.equal(failures.length,0,'Broken catalogue artwork:\n'+failures.join('\n'));
  console.log('All '+urls.length+' unique catalogue and featured images responded successfully.');
}
