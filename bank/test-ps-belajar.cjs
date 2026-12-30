'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const data=new Map(),localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),get length(){return data.size},key:i=>[...data.keys()][i]};
function boot(search){
 const events={},els={};
 let timers=0;
 const node=()=>({dataset:{},querySelector:node,focus(){},replaceWith(){},showModal(){},close(){},scrollIntoView(){},classList:{toggle(){}}});
 const ctx=vm.createContext({URLSearchParams,document:{addEventListener:(e,f)=>events[e]=f,querySelector:s=>els[s]??=node(),querySelectorAll:()=>[]},window:{location:{search},addEventListener(){},scrollTo(){}},localStorage,setInterval(){timers++}});
 const run=s=>vm.runInContext(s,ctx);
 for(const [,src] of fs.readFileSync('psikotes.html','utf8').matchAll(/script defer src="([^"]+)"/g))run(fs.readFileSync(src.split('?')[0],'utf8'));
 assert.equal(timers,search?0:1);
 return {run,click:(action,index)=>events.click({target:{closest:()=>({dataset:{action,index}})}})};
}
const cat=boot('');
cat.click('start',-2);
cat.click('pick',1);
assert(!cat.run('panel().includes(session.items[0].reason)'));
const timed=[...data];
const home='?mode=belajar';
assert.equal(boot(home).run('view.innerHTML.split("koranLink").length-1'),6);
for(const mode of ['semua',0,1,2,3,4]){
 const url=home+'&bagian='+mode;
 const {run,click}=boot(url);
 assert.equal(run('session.deadline'),null);
 assert.doesNotMatch(run('tools.innerHTML'),/timer/);
 const items=run('session.items');
 assert.equal(items.length,mode==='semua'?50:20);
 items.forEach((q,i)=>{
  assert(mode==='semua'||q.topic===mode);
  click('jump',i);
  assert(!run('panel()').includes(q.reason));
  const answer=q.key===null?3:(q.key+i%2)%4;
  click('pick',answer);
  assert(run('panel()').includes(q.reason));
  assert(run('panel()').includes(q.key===null?'Bahan refleksi':answer===q.key?'Benar · Kunci':'Salah · Kunci'));
  click('pick',(answer+1)%4);
  assert.equal(run('session.answers[session.index]'),answer);
 });
 assert.equal(boot(url).run('panel()'),run('panel()'));
 click('finish');
 assert(!run('session.timeout'));
 assert(!run('view.innerHTML.includes("psProgress")'));
 click('restart');
 assert(run('session.items').every(q=>!items.some(old=>old.prompt===q.prompt)));
}
assert.deepEqual([...data].filter(([k])=>!k.startsWith('ruangCAT.psikotes.belajar.')),timed);
console.log('OK: 150 soal, enam paket tanpa timer, kunci, refleksi, progres, ulang dan isolasi simulasi.');
for(let t=0;t<5;t++){
 const url=home+'&bagian='+t;
 const old=boot(url).run('session');
 old.items=old.items.slice(0,5);
 old.answers=[null,2,null,null,null];
 old.index=1;
 data.set('ruangCAT.psikotes.belajar.'+t,JSON.stringify(old));
 const {run,click}=boot(url);
 assert.equal(run('session.index'),1);
 assert.equal(run('session.answers[1]'),2);
 assert.equal(run('JSON.stringify(session.items.slice(0,5))'),JSON.stringify(old.items));
 const seen=new Set();
 for(let i=0;i<10;i++){
  const items=run('session.items');
  assert.equal(items.length,20);
  for(const q of items){
   assert.equal(q.topic,t);
   assert(!seen.has(q.prompt));
   seen.add(q.prompt);
  }
  click('finish');click('restart');
 }
 assert.equal(seen.size,200);
}
console.log('OK: migrasi 5 ke 20 soal dan 10 sesi unik per bagian.');

// Latihan bertimer memiliki rotasi terpisah dan tetap menyimpan nilai lama.
for(let t=0;t<5;t++){
 const timedApp=boot('');
 timedApp.click('start',t);
 const {run}=timedApp;
 assert.equal(run('session.deadline-session.startTime'),720000);
 assert.equal(run('session.items.length'),20);
 assert.equal(run('clock(session.deadline-session.startTime)'),'12:00');
 timedApp.click('pick',0);
 assert(!run('panel().includes(session.items[0].reason)'));
 const resumed=boot('');
 assert.equal(resumed.run('session.deadline'),run('session.deadline'));
 resumed.run('session.answers=session.items.map(q=>q.key??2);Date.now=()=>session.deadline;tick()');
 assert(resumed.run('session.timeout&&session.done'));
 const row=JSON.parse(data.get('ruangCAT.psikotes.hasil.v1.'+run('session.startTime')));
 assert.equal(row.right,t===4?0:20);
 assert.equal(row.filled,t===4?20:0);
}
console.log('OK: 5 bagian bertimer, 20 soal, 12 menit, muat ulang, waktu habis dan penyimpanan nilai.');
