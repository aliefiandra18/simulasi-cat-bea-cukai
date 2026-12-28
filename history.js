'use strict';
const recordsPrefix='ruangCAT.skb100.20261228.history.';
const localRecords=new Map();
const dateFormat=new Intl.DateTimeFormat('id-ID',{
 timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric',
 hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});

function recordAttempt(attempt){
 if(!attempt?.end)return;
 const id=recordsPrefix+attempt.start;
 if(localRecords.has(id))return;
 const right=attempt.answers.filter((choice,i)=>choice===questionAt(attempt,i).key).length;
 const blank=attempt.answers.filter(choice=>choice===null).length;
 const row={start:attempt.start,end:attempt.end,right,blank,wrong:100-right-blank,score:right*5};
 localRecords.set(id,row);
 try{
  // One key per start time lets reloads and multiple tabs reuse the same record.
  if(localStorage.getItem(id)===null)localStorage.setItem(id,JSON.stringify(row));
 }catch{noStorage()}
}

function getRecords(){
 const rows=new Map(localRecords);
 try{
  for(let i=0;i<localStorage.length;i++){
   const id=localStorage.key(i);
   if(!id?.startsWith(recordsPrefix))continue;
   let row;
   try{row=JSON.parse(localStorage.getItem(id))}catch{continue}
   if(!row||id!==recordsPrefix+row.start||!Number.isSafeInteger(row.start)||!Number.isSafeInteger(row.end))continue;
   if(row.end<row.start||row.end>row.start+duration||row.end>8640000000000000)continue;
   if(![row.right,row.wrong,row.blank].every(n=>Number.isInteger(n)&&n>=0))continue;
   if(row.right+row.wrong+row.blank!==100||row.right*5!==row.score)continue;
   rows.set(id,row);
  }
 }catch{noStorage()}
 return Array.from(rows.values()).sort((a,b)=>a.end-b.end||a.start-b.start);
}

function changeText(current,previous){
 if(!previous)return '<span class="muted">Latihan pertama</span>';
 const diff=current.score-previous.score;
 const label=diff>0?'+'+diff:String(diff);
 return `<span class="delta ${diff<0?'down':''}">${diff===0?'Tetap':label+' poin'}</span>`;
}

function scoreGraph(rows){
 const start=Math.max(0,rows.length-10);
 const points=rows.slice(start).map((r,i,list)=>({
  ...r,number:start+i+1,x:list.length===1?50:4+92*i/(list.length-1),y:142-116*r.score/500
 }));
 const path=points.map(p=>p.x+','+p.y).join(' ');
 const line=points.length===1?'':`<svg viewBox="0 0 100 170" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="tint" x2="0%" y2="100%"><stop stop-color="#12a68b" stop-opacity=".22"/><stop offset="1" stop-color="#12a68b" stop-opacity=".02"/></linearGradient></defs>
 <polygon points="4,142 ${path} 96,142" fill="url(#tint)"/>
 <polyline points="${path}" stroke="#007869" fill="none" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
 const ticks=[0,125,250,375,500].map(v=>`<div class="axis" style="top:${142-116*v/500}px"><span>${v}</span></div>`).join('');
 const dots=points.map(p=>`<div class="point" style="left:${p.x}%;top:${p.y}px" title="Latihan ${p.number} · ${p.score} poin"><b>${p.score}</b></div><span class="axisLabel" style="left:${p.x}%">${p.number}</span>`).join('');
 const description=points.map(p=>'Latihan '+p.number+' mendapat '+p.score+' poin').join('. ');
 return `<div class="plotWindow"><div class="plot" style="min-width:${Math.max(160,points.length*44)}px" role="img" aria-label="${description}">${ticks}${line}${dots}</div></div>`;
}

function progressPanel(rows){
 if(!rows.length)return '<p>Riwayat akan muncul setelah kamu menyelesaikan latihan pertama di browser ini.</p>';
 const best=rows.reduce((max,r)=>Math.max(max,r.score),0);
 const average=rows.reduce((sum,r)=>sum+r.score,0)/rows.length;
 const total=rows.length;
 return `<div class="row progressTitle"><h2>Perkembangan skor</h2>${changeText(rows.at(-1),rows.at(-2))}</div>
 <div class="stats"><span><b>${total}</b> latihan</span><span>Terbaik <b>${best}</b></span><span>Rata-rata <b>${average.toLocaleString('id-ID',{maximumFractionDigits:1})}</b></span></div>
 ${scoreGraph(rows)}
 <div class="row graphFooter"><span class="muted">${total===1?'Selesaikan satu latihan lagi untuk melihat perubahan skor.':total>10?'Nomor latihan · 10 sesi terakhir':'Nomor latihan · Skala 0–500'}</span>
 <button data-act="history">Riwayat nilai</button></div>`;
}

function openHistory(){
 const rows=getRecords();
 dialog.classList.add('historyDialog');
 const body=rows.map((row,i)=>`<tr>
 <td>${i+1}</td><td>${dateFormat.format(row.end)}</td><td><b>${row.score}</b></td>
 <td>${changeText(row,rows[i-1])}</td><td>${row.right}</td><td>${row.wrong}</td><td>${row.blank}</td>
 <td>${formatTime(row.end-row.start)}</td></tr>`).reverse().join('');
 const table=`<div class="tableWrap" tabindex="0"><table>
 <thead><tr>${['Latihan','Selesai (WIB)','Skor','Perubahan','Benar','Salah','Kosong','Durasi'].map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead>
 <tbody>${body}</tbody></table></div>`;
 showModal('Riwayat nilai',`<p>Hasil latihan disimpan di browser ini. Menghapus data situs juga menghapus riwayat.</p>
 ${rows.length?table:'<p>Belum ada latihan yang selesai.</p>'}${session&&!session.end?'<p>Timer latihan tetap berjalan.</p>':''}`,'<button class="primary" data-act="close">Tutup</button>');
}
