'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const load=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const files=[...load('index.html').matchAll(/script defer src="([^"?]+)/g)].map(m=>m[1]);
const data=new Map();
const localStorage={
 getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),
 get length(){return data.size},key:i=>[...data.keys()][i]
};
function boot(study,selected='semua'){
 const events={},nodes={};
 let timers=0;
 const node={content:{cloneNode(){}},querySelectorAll:()=>[],replaceChildren(){},
  addEventListener(){},classList:{toggle(){},remove(){},add(){}},
  focus(){},scrollIntoView(){},close(){},showModal(){}};
 const document={
  addEventListener:(name,fn)=>events[name]=fn,
  querySelector:selector=>{
   if(selector==='#time'&&!nodes['#tools'].innerHTML?.includes('id="time"'))return null;
   return nodes[selector]??={...node,value:''};
  }
 };
 const window={location:{search:study?'?mode=belajar'+(selected?'&topik='+encodeURIComponent(selected):''):''},addEventListener(){},scrollTo(){}};
 const ctx=vm.createContext({URLSearchParams,document,window,localStorage,setInterval(){timers++}});
 const run=code=>vm.runInContext(code,ctx);
 for(const file of files)run(load(file));
 assert.equal(timers,study?0:1);
 return {run,click:(act,num)=>events.click({target:{closest:()=>({dataset:{act,num}})}}),
  html:()=>nodes['#view'].innerHTML,tools:()=>nodes['#tools'].innerHTML};
}
const exam=boot(false);
exam.click('start');
exam.click('pick',2);
assert.match(exam.tools(),/role="timer"/);
assert.doesNotMatch(exam.html(),/class="reason"/);
const original=exam.run('JSON.stringify(session)');
let app=boot(true);
const first=app.run('session.order.slice()');
assert.equal(app.run('session.deadline'),null);
assert.doesNotMatch(app.tools(),/role="timer"/);
app.run('Date.now=()=>session.start+86400000;tick()');
assert.equal(app.run('session.end'),null);
for(let i=0;i<100;i++){
 assert.equal(app.run('session.position'),i);
 assert.doesNotMatch(app.html(),/class="reason"|id="verdict"/);
 const q=app.run('questionAt(session,session.position)');
 const picked=(q.key+i%2)%4;
 app.click('pick',picked);
 const html=app.html();
 assert.ok(html.includes(i%2?'Belum tepat.':'Benar!'));
 assert.ok(html.includes('Jawabanmu '+'ABCD'[picked]+' · Kunci '+'ABCD'[q.key]));
 assert.equal(html.split('class="reason"').length-1,4);
 for(const choice of q.choices)assert.ok(html.includes('<strong>'+choice.label+'</strong><span class="reason">'+choice.reason+'</span>'));
 assert.doesNotMatch(html,/data-act="(pick|clear)"/);
 app.click('pick',(picked+1)%4);
 app.click('clear');
 assert.equal(app.run('session.answers[session.position]'),picked);
 if(i===4){
  app.click('terms');
  assert.doesNotMatch(app.run('dialog.innerHTML'),/Waktu latihan tetap berjalan/);
  app.click('close');
  app=boot(true);
  assert.equal(app.html(),html);
 }
 if(i!==99)app.click('next');
}
app.click('finish');
assert.match(app.html(),/HASIL BELAJAR/);
assert.equal(app.run('getRecords().length'),0);
app=boot(true);
app.click('again');
app.click('start');
assert.ok(app.run('session.order').every(id=>!first.includes(id)));
assert.equal(app.run('session.deadline'),null);
assert.doesNotMatch(app.html(),/class="reason"/);
app.click('finish');
assert.match(app.html(),/HASIL BELAJAR/);
const resumed=boot(false);
assert.equal(resumed.run('JSON.stringify(session)'),original);
resumed.click('finish');
assert.equal(resumed.run('getRecords().length'),1);
assert.match(resumed.html(),/mode=belajar/);
console.log('OK: 100 soal belajar, 400 pembahasan, tanpa timer, muat ulang, rotasi dan pemisahan nilai simulasi.');

const menu=boot(true,'');
const names=menu.run('topics');
assert.equal(menu.run('session'),null);
assert.equal(menu.html().split('class="topicCard').length-1,11);
assert.match(menu.html(),/Simulasi · [01] dari 1 benar/);
assert.match(boot(true,'asing').html(),/Pilih topik/);
const mixedState=app.run('JSON.stringify(session)');
for(const name of names){
 assert.ok(menu.html().includes('topik='+encodeURIComponent(name)+'"'));
 const practice=boot(true,name);
 const seen=new Set();
 for(let round=0;round<6;round++){
  const attempt=practice.run('session');
  assert.equal(attempt.deadline,null);
  assert.equal(attempt.order.length,20);
  assert.equal(attempt.answers.length,20);
  assert.match(practice.html(),/0\/20/);
  const visible=practice.run('indexes.map(i=>questionAt(session,i))');
  visible.forEach((q,i)=>{
   assert.equal(q.topic,name);
   if(q.story){
    const other=visible[i+(q.step?-1:1)];
    assert.equal(q.caseId,other.caseId);
    assert.notEqual(q.step,other.step);
   }
   assert.ok(!seen.has(attempt.order[i]));
   seen.add(attempt.order[i]);
  });
  practice.click('jump',19);
  practice.click('pick',visible[19].key);
  assert.equal(practice.html().split('class="reason"').length-1,4);
  if(round===0){
   assert.equal(boot(true,name).html(),practice.html());
   assert.match(boot(true,'').html(),/1\/20 dijawab · 1 benar/);
   assert.equal(boot(true).run('JSON.stringify(session)'),mixedState);
  }
  practice.click('ask');
  assert.match(practice.run('dialog.innerHTML'),/1 dari 20 soal/);
  practice.click('finish');
  assert.match(practice.html(),/19<\/b>Kosong/);
  assert.doesNotMatch(practice.html(),/id="topic"/);
  practice.click('again');
  practice.click('start');
  assert.ok(practice.run('session.order').every(id=>!attempt.order.includes(id)));
 }
 assert.equal(seen.size,120);
}
assert.equal(boot(false).run('getRecords().length'),1);
console.log('OK: 10 topik × 6 sesi × 20 soal unik, studi kasus, pindah topik, rangkuman dan rotasi ulang.');
