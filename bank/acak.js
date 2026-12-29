'use strict';
// ID adalah posisi tetap dalam bank. Satu topik berisi 50 soal awal dan 50 soal tambahan.
function shuffled(values){
 const result=values.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

function drawBank(bank,previous){
 const byTopic=new Map();
 const last=new Set(previous?.order ?? []);
 const used=new Set(previous?.used ?? []);
 bank.forEach(({topic,family},id)=>{
  if(!byTopic.has(topic))byTopic.set(topic,[new Map(),new Map()]);
  const section=byTopic.get(topic)[family<10?0:1];
  if(!section.has(family))section.set(family,[]);
  if(!used.has(id))section.get(family).push(id);
 });
 const picked=[];
 for(const sections of byTopic.values()){
  for(const section of sections){
   // Seimbangkan sisa varian agar tiap putaran habis tepat pada sesi kesepuluh.
   const groups=shuffled([...section.values()]).sort((a,b)=>b.length-a.length);
   for(const group of groups.slice(0,5)){
    const pool=group.filter(id=>!last.has(id));
    if(!pool.length)throw new Error('Rotasi soal tidak valid');
    picked.push(pool[Math.floor(Math.random()*pool.length)]);
   }
  }
 }
 const seen=[...used,...picked];
 return {order:shuffled(picked),used:seen.length===bank.length?[]:seen};
}
