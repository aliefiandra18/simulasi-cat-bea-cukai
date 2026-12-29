'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const load=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const context=vm.createContext({});
for(const file of ['soal.js','bank/kasus.js','bank/acak.js'])vm.runInContext(load(file),context);
const source=load('app.js');
const {questions,createSession,questionAt}=vm.runInContext(
 source.slice(source.indexOf('const letters='),source.indexOf('function outcome('))+
 '\n;({questions,createSession,questionAt})',context);
assert.equal(questions.length,1000);
assert.equal(new Set(questions.map(q=>q.prompt.trim())).size,1000);
for(const q of questions){
 assert.ok(q.topic && q.prompt && /^https:\/\//.test(q.ref));
 assert.ok(Number.isInteger(q.key)&&q.key>=0&&q.key<4);
 assert.equal(q.choices.length,4);
 assert.equal(new Set(q.choices.map(c=>c.label.trim())).size,4,q.prompt);
 for(const c of q.choices)assert.ok(c.label.trim() && c.reason.trim() && !/undefined|NaN/.test(c.label+c.reason),q.prompt);
}
let last={order: Array.from({length:100},(_,i)=>5*i)};
const keys=new Set();
for(let cycle=0;cycle<100;cycle++){
 const seen=new Set();
 for(let j=0;j<10;j++){
  const s=createSession(Date.now(),last);
  assert.equal(s.order.length,100);
  assert.equal(s.deadline-s.start,90*60000);
  const count=new Map(), families=new Set();
  s.order.forEach((id,pos)=>{
   const q=questions[id], visible=questionAt(s,pos);
   assert.ok(!seen.has(id)&&!last.order.includes(id));
   seen.add(id);
   count.set(q.topic,1+(count.get(q.topic)||0));
   families.add(q.topic+'-'+q.family);
   assert.equal(s.options[id].slice().sort().join(''),'0123');
   assert.equal(visible.choices[visible.key],q.choices[q.key]);
   visible.choices.forEach((c,k)=>assert.equal(c.reason,q.choices[s.options[id][k]].reason));
   keys.add(visible.key);
  });
  assert.equal(families.size,100);
  assert.equal(count.size,10);
  for(const n of count.values())assert.equal(n,10);
  last=JSON.parse(JSON.stringify(s));
 }
 assert.equal(seen.size,1000);
}
assert.equal(keys.size,4);
console.log('OK: 1.000 soal, 4.000 opsi, 100 putaran × 10 sesi, pemerataan topik, rotasi, kunci dan pembahasan.');
