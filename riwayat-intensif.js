'use strict';
const intensiveHistory=(()=>{
 const {specs}=intensive;
 const prefix='ruangCAT.intensif.hasil.v1.';
 const sessions=new Map();
 const date=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const fmt=n=>n===null?'—':n.toLocaleString('id-ID',{maximumFractionDigits:1});
 const pct=n=>n===null?'—':fmt(n)+'%';
 const total=r=>r.parts.slice(0,6).reduce((sum,p)=>sum+p.right,0);
 const value=(r,i)=>i<0?100*total(r)/195:r.parts[i].score;
 const when=r=>date.format(r.end)+' WIB';
 const label=i=>i===6?'Keterisian':i===7?'Ketelitian':'Nilai';
 const failure=()=>{
  document.querySelector('#warning').textContent='Sebagian riwayat intensif tidak dapat dibaca atau disimpan. Catat hasilmu sebelum menutup halaman.';
 };
 const count=n=>Number.isSafeInteger(n)&&n>=0;
 const percentage=n=>n===null||(Number.isFinite(n)&&n>=0&&n<=100);
 function valid(r){
  return count(r?.start)&&count(r.seed)&&count(r.end)&&r.end>=r.start&&r.end<8640000000000000&&
   Array.isArray(r.parts)&&r.parts.length===specs.length&&r.parts.every((p,i)=>
    count(p?.done)&&(i===7||p.done<=specs[i].count)&&
    (i===6?p.right===null:count(p.right)&&p.right<=p.done)&&
    [p.accuracy,p.consistency,p.score].every(percentage)&&
    (p.speed===null||Number.isFinite(p.speed)&&p.speed>=0));
 }
 const id=r=>prefix+r.start+'.'+r.seed;
 function load(){
  try{
   for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(!key?.startsWith(prefix))continue;
    try{
     const r=JSON.parse(localStorage.getItem(key));
     if(valid(r)&&key===id(r))sessions.set(key,r);
     else failure();
    }catch{failure()}
   }
  }catch{failure()}
 }
 // Laporan versi lama juga melewati jalur ini saat dibuka kembali.
 function record(state,stats){
  if(state.step!==specs.length)return;
  const r={difficulty:tingkatPs.of(state)?.id??null,start:state.start,seed:state.seed,end:state.parts[7].end,parts:stats};
  if(!valid(r)){failure();return}
  const key=id(r);
  if(sessions.has(key))return;
  sessions.set(key,r);
  try{localStorage.setItem(key,JSON.stringify(r))}catch{failure()}
 }
 function chart(list,i){
  const values=list.map(r=>value(r,i));
  const latest=values.at(-1),previous=values.at(-2);
  const available=values.filter(n=>n!==null);
  const delta=latest==null||previous==null?null:Math.round((latest-previous)*10)/10;
  const note=i===7?'Persentase benar dari pasangan yang dijawab. Tanda — berarti tidak ada jawaban.':
   i===6?'Persentase pernyataan yang diisi. Bagian ini untuk refleksi dan tidak dinilai benar atau salah.':
   i===-1?'Persentase jawaban benar dari 195 soal objektif. Kepribadian dan Tes Koran dihitung terpisah.':
   'Persentase jawaban benar dari seluruh '+specs[i].count+' soal, termasuk yang dikosongkan.';
  const summary=`<p class="muted">${note}</p>
   <div class="trendStats"><span>${label(i)} terakhir <b>${pct(latest)}</b></span>
   <span>Tertinggi <b>${available.length?pct(Math.max(...available)):'—'}</b></span>
   ${delta===null?'':`<span class="delta ${delta<0?'down':''}">${delta>0?'+':''}${fmt(delta)} poin persentase dari sesi sebelumnya</span>`}</div>`;
  if(!available.length)return summary+'<p class="muted">Belum ada jawaban untuk membuat grafik ini.</p>';
  const x=j=>100*(j+.5)/values.length;
  let path='';
  const points=values.map((v,j)=>{
   if(v!==null)path+=(values[j-1]==null?' M':' L')+x(j)+' '+(100-v);
   const title='Sesi '+list[j].no+' · '+tingkatPs.label(list[j])+' · '+when(list[j])+' · '+pct(v);
   return `<button type="button" class="trendPoint${v===null?' missing':''}" style="left:${x(j)}%;top:${100-(v??0)}%"
    aria-label="${title}, buka rincian" title="${title}" data-session="${j}"><b>${pct(v)}</b></button>
    <span class="trendIndex" style="left:${x(j)}%">S${list[j].no}</span>`;
  }).join('');
  return summary+`<div class="trendChart"><div class="trendScale">${[100,75,50,25,0].map(v=>`<span style="top:${100-v}%">${v}%</span>`).join('')}</div>
    <div class="trendScroll" tabindex="0" aria-label="Grafik perkembangan dari sesi pertama ke terbaru"><div class="trendPlot" style="min-width:${values.length*76}px">
     <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
     ${points}</div></div></div>
    <p class="muted">${values.length===1?'Selesaikan satu sesi lagi untuk melihat perubahan. ':''}Pilih titik untuk membuka rincian sesi.</p>`;
 }
 function detail(r,j,i){
  const seconds=Math.ceil((r.end-r.start)/1000);
  return `<details id="intSession${j}"><summary><span>Sesi ${r.no} · ${tingkatPs.label(r)} <small>${when(r)}</small></span>
   <strong>${label(i)} ${pct(value(r,i))}</strong></summary>
   <p>${total(r)} dari 195 benar · ${Math.floor(seconds/60)} menit ${seconds%60} detik</p>
   <div class="tableWrap"><table aria-label="Hasil sesi ${r.no}"><thead><tr><th>Subtes</th><th>Hasil</th><th>Dijawab</th><th>Benar</th><th>Soal/menit</th><th>Ketelitian</th><th>Konsistensi tempo</th></tr></thead>
   <tbody>${r.parts.map((p,k)=>`<tr${i===k?' class="highlight"':''}><td>${specs[k].name}</td>
    <td>${pct(p.score)}${k===6?' terisi':k===7?' teliti':''}</td><td>${p.done}${k===7?'':' / '+specs[k].count}</td>
    <td>${p.right??'—'}</td><td>${fmt(p.speed)}</td><td>${pct(p.accuracy)}</td><td>${pct(p.consistency)}</td></tr>`).join('')}</tbody></table></div></details>`;
 }
 function mount(){
  const root=document.querySelector('#intHistory');
  load();
  const all=[...sessions.values()].sort((a,b)=>a.end-b.end||a.start-b.start).map((r,i)=>({...r,no:i+1}));
  root.innerHTML=`<div class="row"><h2>Riwayat simulasi intensif</h2>
   ${all.length?`<div class="psFilters">${tingkatPs.filter('intLevel')}<select id="trendPart" aria-label="Pilih grafik perkembangan"><option value="-1">Total objektif</option>
    ${specs.map((s,i)=>`<option value="${i}">${s.name}</option>`).join('')}</select></div>`:''}</div>
   <div id="trendBody" aria-live="polite"></div>`;
  if(!all.length){
   root.innerHTML+='<p class="muted">Selesaikan satu simulasi untuk melihat grafik perkembangan tiap subtes. Riwayat hanya tersimpan di browser ini.</p>';
   return;
  }
  const select=document.querySelector('#trendPart'),level=document.querySelector('#intLevel');
  function draw(i){
   const list=all.filter(r=>!level.value||level.value==='all'||tingkatPs.of(r)?.id===level.value);
   if(!list.length){
    document.querySelector('#trendBody').innerHTML='<p class="muted">Belum ada hasil untuk tingkat ini.</p>';
    return;
   }
   document.querySelector('#trendBody').innerHTML=chart(list,i)+
    `<h3>Rincian ${list.length} sesi</h3><p class="muted">Ringkasan tersimpan di browser ini. Pembahasan lengkap tersedia untuk paket terakhir.</p>`+
    list.map((r,j)=>detail(r,j,i)).reverse().join('');
   const scroll=document.querySelector('.trendScroll');
   if(scroll)scroll.scrollLeft=scroll.scrollWidth;
  }
  select.onchange=level.onchange=()=>draw(Number(select.value??-1));
  root.onclick=e=>{
   const point=e.target.closest('button[data-session]');
   if(!point)return;
   const row=document.querySelector('#intSession'+point.dataset.session);
   row.open=true;
   row.querySelector('summary').focus({preventScroll:true});
   row.scrollIntoView({block:'start'});
  };
  draw(-1);
 }
 return {record,mount};
})();
