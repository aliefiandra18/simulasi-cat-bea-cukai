'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const source=['latihan-psikotes','bank/figural','bank/hots','bank/intensif'].map(x=>fs.readFileSync(x+'.js','utf8')).join('\n');
const load=()=>vm.runInNewContext(source+';({bankHots,bankPs,intensive})',{}, {timeout:10000});
const {bankHots:bank,bankPs:legacy,intensive}=load();
assert.equal(JSON.stringify(load().bankHots),JSON.stringify(bank));
assert.equal(new Set(bank.flat().map(q=>q.prompt)).size,1000);
assert.equal(bank[4],legacy[4]);
for(const [t,part] of bank.entries()){
 assert.equal(part.length,200);
 for(const q of part){
  assert.equal(q.topic,t);
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)));
  assert(q.reason.length>10);
  assert.equal(new Set(q.options).size,t===4?5:4);
  if(t!==4)assert(q.options.includes(q.options[q.key]));
 }
}
const coords=svg=>[...svg.matchAll(/M(\d+) (\d+)h16v16h-16Z/g)].map(([,x,y])=>(+y-2)/5+(+x-2)/20);
const sorted=a=>[...new Set(a)].sort((x,y)=>x-y);
const same=(a,b)=>sorted(a).join()===sorted(b).join();
for(const q of bank[3]){
 for(const svg of [q.prompt,...q.options]){
  assert.equal((svg.match(/<svg /g)||[]).length,1);
  assert(svg.endsWith('</svg>')&&svg.includes('aria-label=')&&svg.includes('viewBox='));
  assert(!/href=|<script|<image/.test(svg));
 }
 assert.equal(new Set(q.options.map(o=>o.replace(/aria-label="[^"]*"/,''))).size,4);
 const g=Number(q.group.slice(3)),key=q.options[q.key];
 if(g<8){
  // Uji dua baris contoh tanpa memakai teks pembahasan.
  const masks=[...q.prompt.matchAll(/<path d="(M[^"]+h16v16h-16Z)" fill=/g)].map(m=>coords(m[1]));
  assert.equal(masks.length,8);
  const possibilities=new Set();
  for(const transform of [p=>p,p=>4*(p%4)+3-Math.floor(p/4),p=>p+3-2*(p%4),p=>12-p+2*(p%4),p=>15-p]){
   for(const left of [true,false])for(const op of [(x,y)=>x!==y,(x,y)=>x||y,(x,y)=>x&&!y,(x,y)=>x&&y]){
    function apply(j){
     const a=masks[j].map(p=>left?transform(p):p);
     const b=masks[j+1].map(p=>left?p:transform(p));
     return Array.from({length:16},(_,p)=>p).filter(p=>op(a.includes(p),b.includes(p)));
    }
    if(same(apply(0),masks[2])&&same(apply(3),masks[5]))possibilities.add(apply(6).join());
   }
  }
  assert.deepEqual([...possibilities],[coords(key).join()]);
 }else if(g<12){
  const [dx,dy]=q.prompt.match(/Geser setiap isi (\d) petak ke kanan dan (\d)/).slice(1).map(Number);
  const target=coords(q.prompt).map(p=>{
   const x=p%4,y=p>>2;
   const [u,v]=[[3-y,x],[3-x,y],[x,3-y],[3-x,3-y]][g-8];
   return (3-(u+dx)%4)+4*((v+dy)%4);
  });
  assert(same(target,coords(key)));
 }else if(g>=17){
  const holes=(svg,size)=>[...svg.matchAll(/M(\d+) (\d+)a4 4/g)].map(([,x,y])=>(+y-4)/16*size+(+x-8)/16);
  const folded=holes(q.prompt,3),expected=[];
  for(let p=0;p<36;p++){
   const col=p%6,row=Math.floor(p/6);
   const x=g===18?Math.abs(col-2.5)-.5:Math.min(col,5-col);
   const y=g===19?Math.abs(row-2.5)-.5:Math.min(row,5-row);
   const other=q.prompt.includes('M0 48L48 0')?8-3*x-y:3*x+y;
   if(folded.includes(3*y+x)||folded.includes(other))expected.push(p);
  }
  assert(same(holes(key,6),expected));
 }
}
const baseline=intensive.generate(427,legacy);
assert(baseline.sets[4][0].prompt.includes('diagram'));
for(let seed=0;seed<20;seed++){
 const pack=intensive.generate(seed,bank);
 assert(pack.sets[4].every(q=>q.prompt.includes('hFig')&&q.options.every(o=>o.startsWith('<svg'))));
 assert.equal(pack.sets[4].length,30);
 assert.equal(pack.sets[5].length,20);
 for(const q of pack.sets[5]){
  const row=pack.manifest.findIndex(([id,,city])=>q.prompt.includes(id)||q.prompt.includes('ke '+city+'?'));
  assert(row>=0);
  const expected=q.prompt.startsWith('Pasangan')?pack.manifest[row].slice(1).join(' – '):pack.manifest[(row+(q.prompt.includes('setelah')?1:9))%10][0];
  assert.equal(q.options[q.key],expected);
 }
}
console.log('OK: 1.000 butir, 200 soal dan 800 opsi SVG, matriks, transformasi, lipatan, memori dan pemulihan paket lama.');
