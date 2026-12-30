'use strict';
// "level" pada sesi harian tetap menyatakan durasi, bukan tingkat kesulitan.
const tingkatPs=(()=>{
 const configs=[
  {id:'mudah',label:'Mudah',bank:bankMudah,version:4,tip:'Instruksi pendek, hitungan dasar, dan pola sederhana.'},
  {id:'sedang',label:'Sedang',bank:bankSedang,version:3,tip:'Satu atau dua langkah untuk latihan sehari-hari.'},
  {id:'sulit',label:'Sulit',bank:bankHots,version:2,tip:'Penalaran bertahap dan beberapa aturan sekaligus.'}
 ];
 const find=id=>configs.find(c=>c.id===id);
 const get=id=>find(id)??configs[1];
 const of=s=>find(s?.difficulty)??configs.find(c=>c.version===s?.bankVersion);
 const label=s=>s?.mode===4?'Refleksi':of(s)?.label??'Paket lama';
 function picker(id='sedang'){
  return `<fieldset class="psLevels"><legend>Tingkat kesulitan</legend><div class="psLevelOptions">
   ${configs.map((c,i)=>`<label><input type="radio" name="difficulty" value="${c.id}" ${c.id===get(id).id?'checked':''}>
    <span><svg width="18" height="15" viewBox="0 0 18 15" aria-hidden="true">${[0,1,2].map(j=>`<rect x="${j*6}" y="${10-j*5}" width="4" height="${5+j*5}" rx="1" fill="currentColor" opacity="${i>=j?1:.22}"/>`).join('')}</svg>${c.label}</span></label>`).join('')}
   </div>${configs.map(c=>`<small class="tip-${c.id}">${c.tip}</small>`).join('')}</fieldset>`;
 }
 const read=(container,fallback='sedang')=>get(container?.querySelector?.('input[name="difficulty"]:checked')?.value??fallback).id;
 const filter=id=>`<select id="${id}" aria-label="Filter tingkat kesulitan"><option value="all">Semua tingkat</option>${configs.map(c=>`<option value="${c.id}">${c.label}</option>`).join('')}</select>`;
 return {get,of,label,picker,read,filter};
})();
