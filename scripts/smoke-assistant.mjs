import assert from 'node:assert/strict';
const base=process.env.BASE_URL||'http://localhost:3000';
const ask=async(locale,question,previous='')=>{const r=await fetch(base+'/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({locale,question,previous})});assert.equal(r.status,200);return r.json();};
for(const [locale,question] of [['ko','2 kW 가격은?'],['en','How much is the 2 kW outboard?'],['vi','Giá mẫu 2 kW là bao nhiêu?']]){const r=await ask(locale,question);assert.match(r.text,/499/);assert.equal(r.chapter,'products');const p=await fetch(base+'/'+locale+'/products');assert.equal(p.status,200);const html=await p.text();assert.match(html,/model-75/);assert.match(html,/model-1/);assert.match(html,/PHAROS Assistant|assistant-launch/);console.log('PASS product and assistant',locale);}
const follow=await ask('en','What is the price?','Tell me about the 3 kW model');assert.match(follow.text,/599/);assert.doesNotMatch(follow.text,/11,900/);
const v=await ask('vi','Kết quả triển khai tại Việt Nam');assert.match(v.text,/100/);assert.equal(v.chapter,'projects');
const h=await ask('ko','수소 연료전지');assert.equal(h.chapter,'technology');assert.match(h.text,/PEMFC/);
const fallback=await ask('en','What is the weather on Mars?');assert.equal(fallback.chapter,'contact');assert.match(fallback.text,/reliable answer/);
const r=await fetch(base+'/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:''})});assert.equal(r.status,400);
console.log('PASS follow-up, project, hydrogen, unknown question and validation');
