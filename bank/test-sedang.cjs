'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=['latihan-psikotes','bank/figural','bank/hots','bank/sedang','bank/intensif'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n');
const [pool,engine]=vm.runInNewContext(src+';[bankSedang,intensive]',{},{timeout:10000});
assert.equal(new Set(pool.flat().map(q=>q.prompt)).size,1000);
for(const [i,part] of pool.entries()){
 assert.equal(part.length,200);
 for(const q of part){
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)));
  assert.equal(q.topic,i);
  assert(q.reason);
  assert.equal(new Set(q.options).size,i===4?5:4);
  assert(i===4?q.key===null:q.options.includes(q.options[q.key]));
 }
}
const ring=[0,1,2,5,8,7,6,3];
const transforms=[
 [2,5,8,1,4,7,0,3,6],
 [6,3,0,7,4,1,8,5,2],
 [2,1,0,5,4,3,8,7,6],
 [6,7,8,3,4,5,0,1,2]
];
const positions=svg=>[...svg.matchAll(/translate\((\d+) (\d+)\)/g)]
 .filter(([,x,y])=>x%34===17&&y%34===17)
 .map(([,x,y])=>(x-17)/34+3*(y-17)/34);
const dots=svg=>[...svg.matchAll(/rect x="(\d+)" y="(\d+)" width="28"/g)].map(([,x,y])=>(x-3)/34+3*(y-3)/34);
for(const q of pool[3]){
 for(const svg of [q.prompt,...q.options]){
  assert.equal((svg.match(/<svg /g)||[]).length,1);
  assert(svg.endsWith('</svg>')&&svg.includes('aria-label='));
 }
 assert.equal(new Set(q.options.map(s=>s.replace(/aria-label="[^"]*"/,''))).size,4);
 const g=Number(q.group.split('-')[1]),key=q.options[q.key];
 if(g<4||g>=8&&g<12){
  const src=positions(q.prompt),op=transforms[g%4];
  if(g>=8){
   assert.equal(src.length,9);
   assert.deepEqual(src.slice(0,3).map(n=>op[n]),src.slice(3,6));
  }
  assert.deepEqual(positions(key),src.slice(-3).map(n=>op[n]));
 }else if(g<8){
  const pos=positions(q.prompt).concat(positions(key)).filter(n=>n!==4).map(p=>ring.indexOf(p));
  assert.equal(pos.length,5);
  for(let i=1;i<5;i++)assert.equal((pos[i]-pos[i-1]+8)%8,[1,7,2,6][g-4]);
 }else if(g<16){
  const [,first,second]=q.prompt.split(/<g transform="translate\(\d+ 4\)">/);
  const a=dots(first),b=dots(second);
  assert.deepEqual(dots(key),(g<14?[...a,...b]:a.filter(n=>!b.includes(n))).sort());
 }else{
  const h=[...q.prompt.matchAll(/>([123])<\/text>/g)].map(m=>Number(m[1]));
  const heights=[0,0,0,0];
  for(const [,x] of key.matchAll(/rect x="(\d+)"/g))heights[(x-1)/25]++;
  assert.deepEqual(heights,h.slice(0,4).map((n,k)=>Math.max(n,h[k+4])));
 }
}
for(let seed=0;seed<30;seed++){
 const {sets,manifest}=engine.generate(seed,pool);
 assert(sets[4].every(q=>q.options.every(s=>s.includes('hFig'))));
 for(const q of sets[5]){
  const row=manifest.find(([code,item])=>q.prompt.includes('kode '+code+'?')||q.prompt.includes('kiriman '+item+' dikirim?'));
  assert(row);
  assert.equal(q.options[q.key],q.prompt.startsWith('Muatan')?row[1]:row[2]);
 }
}
console.log('OK: 1.000 soal, 200 kunci figural dari geometri, 800 opsi bergambar, 30 paket memori langsung.');
