'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=file=>fs.readFileSync(file,'utf8');
const bank=source('latihan-psikotes.js')+'\n'+source('bank/intensif.js');
const [engine,questions]=vm.runInNewContext(bank+';[intensive,bankPs]');
const {specs,generate,create,catchUp,lock,answer,deadline,summarize}=engine;
assert.equal(specs.reduce((sum,s)=>sum+s.minutes,0),135);
const sizes=[60,30,30,25,30,20,100,0];
for(let seed=0;seed<100;seed++){
 const {sets,manifest}=generate(seed,questions);
 assert.deepEqual(Array.from(sets,a=>a.length),sizes);
 assert.equal(new Set(sets.flat().map(q=>q.prompt)).size,295);
 assert.equal(manifest.length,10);
 for(const [i,set] of sets.entries())for(const q of set){
  assert.equal(new Set(q.options).size,i===6?5:4);
  assert(i===6?q.key===null:q.key>=0&&q.key<4);
  assert(q.reason&&!/undefined|NaN/.test(JSON.stringify(q)));
  if(i===4)assert(q.prompt.includes('<svg')&&q.options.every(v=>v.includes('<svg')));
 }
}
const {sets}=generate(9,questions);
assert.deepEqual(sets,generate(9,questions).sets);
const start=100000;
const s=create(start,9);
for(let i=0;i<8;i++){
 const p=s.parts[i],end=deadline(s);
 assert.equal(s.step,i);
 assert.equal(end-p.start,specs[i].minutes*60000);
 assert(!answer(s,sets,1,end));
 if(i===5)assert(!answer(s,sets,1,p.start+119999));
 if(i===7){
  for(let minute=0;minute<15;minute++)for(let j=0;j<10;j++){
   s.pair=18;
   assert(answer(s,sets,Number(j!==0),p.start+minute*60000+j*3000));
  }
 }else{
  sets[i].forEach((q,j)=>{
   s.pos=j;
   const began=p.start+(i===5?120000:0);
   assert(answer(s,sets,q.key??3,began+Math.floor((j+0.5)*(end-began)/sets[i].length)));
  });
 }
 assert(!catchUp(s,end-1));
 assert(catchUp(s,end));
}
assert.equal(s.step,8);
assert.equal(s.parts[7].end,start+135*60000);
assert(!answer(s,sets,1,s.parts[7].end+5));
const stats=summarize(s,sets);
assert.equal(stats.slice(0,6).reduce((sum,r)=>sum+r.right,0),195);
assert.equal(stats[6].accuracy,null);
assert.equal(stats[7].accuracy,90);
assert.equal(stats[7].speed,10);
assert.equal(stats[7].consistency,100);
const skipped=create(start,3);
catchUp(skipped,start+135*60000);
assert.equal(skipped.step,8);
assert(summarize(skipped,sets).every(r=>!r.done&&r.consistency===null));
const early=create(start,7);
lock(early,start+1000);
assert.equal(deadline(early),start+1000+1200000);

// Jalankan alur tombol aplikasi dengan jam dan penyimpanan yang dikendalikan.
const data=new Map();
let now=start;
function boot(){
 const nodes={},events={};
 const stub=()=>({classList:{toggle(){},add(){}},style:{},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},remove(){}});
 const $=sel=>nodes[sel]??=stub();
 const env={window:{addEventListener(){},scrollTo(){}},document:{querySelector:$,querySelectorAll:()=>[],addEventListener:(k,f)=>events[k]=f},
  localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},Date:{now:()=>now},setInterval(f){events.tick=f}};
 vm.runInNewContext(bank+'\n'+source('intensif.js'),env);
 return {tick:events.tick,view:()=>$('#view').innerHTML,click:(act,n=0)=>events.click({target:{closest:()=>({dataset:{act,n}})}}),dialog:$('#dialog')};
}
const saved=()=>JSON.parse([...data.values()][0]);
let app=boot();
app.click('start');
app.click('pick',2);
app.click('jump',9);
app=boot();
assert.match(app.view(),/Soal 10 /);
app.click('ask');
now+=600000;
app.click('lock');
assert(!app.dialog.open);
assert.equal(saved().step,1);
app.click('pick',1);
assert.equal(saved().parts[0].answers[0],2);
now=start+85*60000;
app=boot();
assert.match(app.view(),/Hafalkan tabel/);
now+=120000;
app.tick();
assert(!app.view().includes('<table>'));
now=start+120*60000;
app.tick();
app.click('sum',0);
assert.equal(saved().bins[0][0],1);
now=start+135*60000;
app.tick();
assert.equal((app.view().match(/class="metric"/g)||[]).length,8);
assert.match(app.view(),/Prioritas latihan/);
app=boot();assert.match(app.view(),/HASIL SIMULASI/);
app.click('again');app.click('reset');app.click('start');
assert.equal(saved().step,0);
console.log('OK: 100 paket, 295 soal, gambar, 8 timer, batas waktu, pemulihan, penguncian, memori, Tes Koran, penilaian dan laporan.');
