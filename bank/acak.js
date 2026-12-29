'use strict';
function shuffled(values){
 const result=values.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

// 12 sesi. Tiap topik mendapat satu berkas dua soal pada 10 sesi.
// Dua sesi sisanya diisi soal tunggal. Giliran ini digeser antartopik.
function drawBank(bank,previous){
 const byTopic=new Map();
 const last=new Set(previous?.order ?? []);
 const used=new Set(previous?.rotationSize===bank.length?previous.used:[]);
 const round=used.size/100;
 bank.forEach(({topic,family,caseId},id)=>{
   if(used.has(id))return;
   if(!byTopic.has(topic))byTopic.set(topic,[new Map(),new Map(),new Map()]);
   const section=byTopic.get(topic)[caseId!==undefined?2:family<10?0:1];
   const key=caseId??family;
   if(!section.has(key))section.set(key,[]);
   section.get(key).push(id);
 });
 const blocks=[];
 // Urutan topik harus tetap, sekalipun soal awal suatu topik sudah ditarik.
 const topics=[...new Set(bank.map(q=>q.topic))];
 topics.forEach((topic,t)=>{
   const [early,later,cases]=byTopic.get(topic);
   const withCase=round%6!==t%6;
   if(withCase){
     const eligible=[...cases.values()].filter(ids=>ids.every(id=>!last.has(id)));
     blocks.push(shuffled(eligible)[0]);
   }
   for(const section of [early,later]){
     const groups=shuffled([...section.values()]).sort((a,b)=>b.length-a.length);
     for(const group of groups.slice(0,withCase?4:5)){
       const pool=group.filter(id=>!last.has(id));
       blocks.push([pool[Math.floor(Math.random()*pool.length)]]);
     }
   }
 });
 const order=shuffled(blocks).flat();
 if(order.length!==100||order.some(id=>!bank[id]))throw Error('Rotasi soal tidak valid');
 const seen=[...used,...order];
 return {order,used:seen.length===bank.length?[]:seen};
}

// Acak blok utuh agar dua soal satu kasus tetap berurutan.
function drawTopic(bank,name,previous,size){
 const last=new Set(previous?.order??[]);
 const used=new Set(previous?.rotationSize===bank.length?previous.used:[]);
 const pairs=new Map(),singles=[];
 let remaining=0;
 bank.forEach((q,id)=>{
  if(q.topic!==name||used.has(id))return;
  remaining++;
  if(q.caseId===undefined)singles.push([id]);
  else{
   if(!pairs.has(q.caseId))pairs.set(q.caseId,[]);
   pairs.get(q.caseId).push(id);
  }
 });
 // Bagi 10 kasus ke enam sesi. Pada awal putaran, hindari sesi terakhir.
 const nPairs=Math.ceil(pairs.size/(remaining/size));
 const take=(blocks,n)=>shuffled(blocks.filter(group=>group.every(id=>!last.has(id)))).slice(0,n);
 const blocks=[...take([...pairs.values()],nPairs),...take(singles,size-2*nPairs)];
 const order=shuffled(blocks).flat();
 if(order.length!==size)throw Error('Rotasi topik tidak valid');
 return {order,used:remaining===size?[]:[...used,...order]};
}
