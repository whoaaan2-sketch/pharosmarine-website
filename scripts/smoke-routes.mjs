import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL || 'http://localhost:3000';
const locales=['ko','en','vi'];
const chapters=['home','products','technology','projects','about','contact'];
const path=(locale,chapter)=>'/'+locale+(chapter==='home'?'':'/'+chapter);
for (const locale of locales) {
  for (const chapter of chapters) {
    const url=path(locale,chapter);
    const res=await fetch(base+url);
    assert.equal(res.status,200,url);
    const html=await res.text();
    assert.ok(html.includes('<html lang="'+locale+'"'),url+' document lang');
    assert.ok(html.includes('data-chapter="'+chapter+'"'),url+' chapter');
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url+' heading count');
    for (const c of chapters) assert.ok(html.includes('href="'+path(locale,c)+'"'),url+' link '+c);
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<select\b[^>]*>[\s\S]*?<\/select>/gi,'').replace(/<[^>]+>/g,'');
    if(locale!=='ko')assert.ok(!/[가-힣]/.test(visible),url+' untranslated text');
    console.log('PASS',url);
  }
}
for (const url of ['/fr','/en/unknown']) assert.equal((await fetch(base+url)).status,404,url);
const root=await fetch(base+'/');assert.equal(root.status,200);assert.ok((await root.text()).includes('<html lang="ko"'));
console.log('PASS: 18 localized routes, Korean root, locale links, headings, translated text and invalid-route handling');
