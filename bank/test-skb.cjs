'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const load=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const context=vm.createContext({});
for(const file of ['soal.js','bank/kasus.js','bank/lapangan.js','bank/istilah.js','bank/acak.js'])vm.runInContext(load(file),context);
const source=load('app.js');
const {questions,createSession,questionAt}=vm.runInContext(
 source.slice(source.indexOf('const letters='),source.indexOf('function outcome('))+
 '\n;({questions,createSession,questionAt})',context);
assert.equal(questions.length,1200);
assert.equal(new Set(questions.map(q=>q.prompt.trim())).size,1200);
for(const q of questions){
 assert.ok(q.topic && q.prompt && /^https:\/\//.test(q.ref));
 assert.ok(Number.isInteger(q.key)&&q.key>=0&&q.key<4);
 assert.equal(q.choices.length,4);
 assert.equal(new Set(q.choices.map(c=>c.label.trim())).size,4,q.prompt);
 for(const c of q.choices)assert.ok(c.label.trim() && c.reason.trim() && !/undefined|NaN/.test(c.label+c.reason),q.prompt);
}
let last={order: Array.from({length:100},(_,i)=>5*i)};
const terms=vm.runInContext("kamusSKB",context);
assert.equal(new Set(terms.entries.map(e=>e.name)).size,terms.entries.length);
for(const e of terms.entries)assert(e.name&&e.full&&e.meaning);
for(const term of ['PIB','PEB','AWB','FOB','B/L','PPnBM','SPPBK','SPPB','SPPF','STCK-1','CIF']){
 assert.equal(terms.search(term)[0].name,term);
}
assert.equal(terms.search('Bill of lading')[0].name,'B/L');
const dummy={prompt:'SPPBK',choices:[{label:'invoice',reason:'NPPBKC'}]};
assert.deepEqual(Array.from(terms.relevant(dummy,false),e=>e.name),['Invoice','SPPBK']);
assert.equal(terms.relevant(dummy,true).length,3);
const cases=questions.filter(q=>q.story);
assert.equal(cases.length,200);
assert.equal(new Set(cases.map(q=>q.story)).size,100);
const keys=new Set();
for(let cycle=0;cycle<100;cycle++){
 const seen=new Set();
 for(let j=0;j<12;j++){
  const s=createSession(Date.now(),last);
  assert.equal(s.order.length,100);
  assert.equal(s.deadline-s.start,90*60000);
  const count=new Map(), families=new Set();
  s.order.forEach((id,pos)=>{
   const q=questions[id], visible=questionAt(s,pos);
   if(q.story){
    const other=questions[s.order[pos+(q.step?-1:1)]];
    assert.equal(other.caseId,q.caseId);
    assert.equal(other.step,1-q.step);
   }
   assert.ok(!seen.has(id)&&!last.order.includes(id));
   seen.add(id);
   count.set(q.topic,1+(count.get(q.topic)||0));
   families.add(q.topic+'-'+q.family);
   assert.equal(s.options[id].slice().sort().join(''),'0123');
   assert.equal(visible.choices[visible.key],q.choices[q.key]);
   visible.choices.forEach((c,k)=>assert.equal(c.reason,q.choices[s.options[id][k]].reason));
   keys.add(visible.key);
  });
  assert([16,18].includes(s.order.filter(id=>questions[id].story).length));
  assert.equal(families.size,100);
  assert.equal(count.size,10);
  for(const n of count.values())assert.equal(n,10);
  last=JSON.parse(JSON.stringify(s));
 }
 assert.equal(seen.size,1200);
}
assert.equal(keys.size,4);
console.log('OK: 1.200 soal, 4.800 opsi, 100 putaran × 12 sesi, pemerataan topik, rotasi, kunci dan pembahasan.');
