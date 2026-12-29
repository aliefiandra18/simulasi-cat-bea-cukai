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
function boot(study){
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
 const window={location:{search:study?'?mode=belajar':''},addEventListener(){},scrollTo(){}};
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
