'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=file=>fs.readFileSync(file,'utf8');
const bank=['latihan-psikotes.js','bank/figural.js','bank/hots.js','bank/sedang.js','bank/mudah.js','bank/tingkat.js','bank/intensif.js'].map(source).join('\n');
const [engine,questions]=vm.runInNewContext(bank+';[intensive,bankSedang]');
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
function boot(blockHistory=false){
 const nodes={},events={};
 const stub=()=>({classList:{toggle(){},add(){}},style:{},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},remove(){}});
 const $=sel=>nodes[sel]??=stub();
 const env={window:{addEventListener(){},scrollTo(){}},document:{querySelector:$,querySelectorAll:()=>[],addEventListener:(k,f)=>events[k]=f},
  localStorage:{get length(){return data.size},key:i=>[...data.keys()][i],getItem:k=>data.get(k)??null,
   setItem:(k,v)=>{if(blockHistory&&k.includes('.hasil.'))throw Error('Kuota');data.set(k,v)}},Date:{now:()=>now},setInterval(f){events.tick=f}};
 vm.runInNewContext(bank+'\n'+source('riwayat-intensif.js')+'\n'+source('intensif.js'),env);
 return {$,tick:events.tick,view:()=>$('#view').innerHTML,click:(act,n=0)=>events.click({target:{closest:()=>({dataset:{act,n}})}}),dialog:$('#dialog')};
}
const saved=()=>JSON.parse(data.get('ruangCAT.intensif.v1'));
const historyKeys=()=>[...data.keys()].filter(k=>k.startsWith('ruangCAT.intensif.hasil.v1.'));
const graph=()=>app.$('#trendBody').innerHTML;
function select(i){const el=app.$('#trendPart');el.value=String(i);el.onchange()}
let app=boot();
assert.match(app.$('#intHistory').innerHTML,/Selesaikan satu simulasi/);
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
assert.equal(historyKeys().length,0);
now=start+135*60000;
app.tick();
assert.equal((app.view().match(/class="metric"/g)||[]).length,8);
assert.match(app.view(),/Prioritas latihan/);
assert.equal(historyKeys().length,1);
assert.match(graph(),/Selesaikan satu sesi lagi/);
const first=JSON.parse(data.get(historyKeys()[0]));
assert.equal(first.parts.length,8);
assert.equal(first.parts[7].done,1);
assert(!JSON.stringify(first).includes('answers'));
// Impor laporan lama sekali saja meski halaman dimuat ulang.
data.delete(historyKeys()[0]);
app=boot();
assert.deepEqual(JSON.parse(data.get(historyKeys()[0])),first);
app=boot();assert.match(app.view(),/HASIL SIMULASI/);
assert.equal(historyKeys().length,1);
app.click('again');app.click('reset');app.click('start');
assert.equal(saved().step,0);
assert.equal(historyKeys().length,1);
const second=generate(saved().seed,questions);
for(let i=0;i<8;i++){
 now+=3000;
 if(i===5){app.click('hide');app.click('recall');now+=1000}
 if(i!==7)app.click('pick',second.sets[i][0].key??0);
 app.click('ask');app.click('lock');
}
assert.equal(historyKeys().length,2);
app=boot();
assert.equal(historyKeys().length,2);
assert.match(graph(),/Rincian 2 sesi/);
assert(graph().indexOf('id="intSession1"')<graph().indexOf('id="intSession0"'));
for(let i=0;i<8;i++){
 select(i);
 assert.equal((graph().match(/data-session=/g)||[]).length,2);
 assert(!/NaN|undefined|Infinity/.test(graph()));
 assert.match(graph(),/class="highlight"/);
 if(i===5)assert.match(graph(),/Nilai terakhir <b>5%/);
 if(i===6)assert.match(graph(),/Keterisian terakhir <b>1%/);
 if(i===7){
  assert.match(graph(),/Ketelitian terakhir <b>—/);
  assert.match(graph(),/trendPoint missing/);
  assert(!graph().includes(' L'));
 }
}
const row=app.$('#intSession0');
row.querySelector=()=>({focus(){}});
app.$('#intHistory').onclick({target:{closest:()=>({dataset:{session:'0'}})}});
assert.equal(row.open,true);
app.click('again');app.click('reset');
assert.match(graph(),/Rincian 2 sesi/);
app.click('start');now+=135*60000;
app=boot(true);
assert.match(app.$('#warning').textContent,/riwayat/);
assert.match(graph(),/Rincian 3 sesi/);
assert.equal(historyKeys().length,2);
app=boot();
assert.equal(historyKeys().length,3);
data.set('ruangCAT.intensif.hasil.v1.bad','{');
data.set('ruangCAT.psikotes.hasil.v1.1','{}');
app=boot();
assert.match(graph(),/Rincian 3 sesi/);
assert.match(app.view(),/Prioritas latihan/);
console.log('OK: 100 paket, 8 timer, pemulihan sesi, penilaian, riwayat, migrasi, grafik 8 subtes, rincian, data rusak dan kuota.');

// Sesi HOTS hanya diganti setelah pengguna menyetujui penggantian.
const older=create(now,9123);
older.bankVersion=2;
older.parts[0].answers[0]=1;
data.set('ruangCAT.intensif.v1',JSON.stringify(older));
app=boot();
assert.match(app.view(),/Ganti ke tingkat sedang/);
app.click('switch');app.click('cancel');
assert.deepEqual(saved(),JSON.parse(JSON.stringify(older)));
const oldKeys=historyKeys();
app.click('switch');app.click('replace');
assert.equal(saved().bankVersion,3);
assert.equal(saved().step,0);
assert.equal(saved().parts[0].answers[0],null);
assert.deepEqual(historyKeys(),oldKeys);
assert.doesNotMatch(app.view(),/Ganti ke tingkat sedang/);

// Paket yang dipilih sendiri harus bertahan setelah muat ulang, termasuk Sulit.
data.clear();
app=boot();
for(const [difficulty,version] of [['mudah',4],['sedang',3],['sulit',2]]){
 app.$('#view').querySelector=sel=>sel.includes('difficulty')?{value:difficulty}:null;
 app.click('start');
 assert.equal(saved().difficulty,difficulty);
 assert.equal(saved().bankVersion,version);
 app.click('pick',1);
 app=boot();
 assert.equal(saved().parts[0].answers[0],1);
 assert.doesNotMatch(app.view(),/Ganti ke tingkat sedang/);
 now+=85*60000;
 app.tick();
 assert.equal((app.view().match(/<tbody>(.*?)<\/tbody>/s)[1].match(/<tr>/g)||[]).length,difficulty==='mudah'?5:10);
 now+=50*60000;
 app.tick();
 const level=app.$('#intLevel');
 level.value=difficulty;level.onchange();
 assert.match(graph(),/Rincian 1 sesi/);
 app.click('again');app.click('reset');
}
app=boot();
assert.match(graph(),/Rincian 3 sesi/);
console.log('OK: tiga tingkat intensif, jumlah baris memori, muat ulang dan filter grafik.');
