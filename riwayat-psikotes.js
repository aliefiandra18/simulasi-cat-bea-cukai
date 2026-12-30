'use strict';
const progressPs = (() => {
  const prefix = 'ruangCAT.psikotes.hasil.v1.';
  const modes = new Map([[-2,'Lengkap'],[-1,'Singkat'],[0,'Ketelitian'],[1,'Angka'],[2,'Verbal dan logika'],[3,'Visual dan ruang'],[4,'Kepribadian']]);
  const date = new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const fmt = n => n.toLocaleString('id-ID',{maximumFractionDigits:1});
  const scored = r => r.total>0;
  const percent = r => 100*r.right/r.total;
  const cache = new Map();
  let filter='all',difficulty='all';
  let expanded=true;
  function warn(){
    document.querySelector('#warning').textContent='Browser tidak dapat menyimpan atau membaca seluruh riwayat. Hasil sesi ini tetap tersedia selama halaman terbuka.';
  }
  function valid(r){
    // Nilai lama tetap menggunakan penyebut lima soal.
    const n=r?.total+r?.reflections;
    return r && modes.has(r.mode) && (r.mode===-2?[25,50,100].includes(n):r.mode===-1?n===25:[5,10,20,40].includes(n)) && [r.start,r.end,r.total,r.right,r.wrong,r.filled,r.reflections].every(n=>Number.isSafeInteger(n)&&n>=0)
      && r.end>=r.start && r.end<8640000000000000 && r.right+r.wrong<=r.total && r.filled<=r.reflections
      && r.total===(r.mode===-2?n*4/5:r.mode===-1?20:r.mode===4?0:n)
      && r.reflections===(r.mode===-2?n/5:r.mode===-1?5:r.mode===4?n:0);
  }
  function load(){
    try{
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(!key?.startsWith(prefix)) continue;
        try{
          const r=JSON.parse(localStorage.getItem(key));
          if(valid(r) && key===prefix+r.start) cache.set(r.start,r);
        }catch{warn();}
      }
    }catch{warn();}
  }
  function record(s){
    if(!s?.done || !Array.isArray(s.items) || !Array.isArray(s.answers))return;
    const r={difficulty:s.mode===4?null:tingkatPs.of(s)?.id??null,start:s.startTime,end:s.end,mode:s.mode,total:0,right:0,wrong:0,reflections:0,filled:0,timeout:!!s.timeout};
    s.items.forEach((q,i)=>{
      const answer=s.answers[i];
      if(q.key===null){
        r.reflections++;
        if(answer!=null)r.filled++;
      }else{
        r.total++;
        if(answer===q.key)r.right++;
        else if(answer!=null)r.wrong++;
      }
    });
    if(!valid(r))return;
    cache.set(r.start,r);
    try{
      const key=prefix+r.start;
      if(localStorage.getItem(key)===null)localStorage.setItem(key,JSON.stringify(r));
    }catch{warn();}
  }
  function chart(list){
    const history=list.filter(scored);
    if(!history.length) return '<p class="muted psEmpty">'+(list.length?'Sesi kepribadian dicatat sebagai refleksi tanpa nilai.':'Belum ada hasil untuk pilihan ini.')+'</p>';
    const recent=history.slice(-10);
    const last=recent.at(-1),previous=recent.at(-2);
    const values=history.map(percent);
    const average=values.reduce((a,b)=>a+b,0)/values.length;
    const best=values.reduce((a,b)=>Math.max(a,b),0);
    let delta='Sesi pertama';
    if(previous){
      const diff=(Math.round(percent(last)*10)-Math.round(percent(previous)*10))/10;
      delta=diff===0?'Sama dengan sesi sebelumnya':(diff>0?'+':'−')+fmt(Math.abs(diff))+' poin persentase';
    }
    const xy=recent.map((r,i)=>({x:recent.length===1?50:i*100/(recent.length-1),y:100-percent(r),r}));
    const grid=[0,25,50,75,100].map(y=>`<span class="ppAxis" style="top:${y}%"><span>${100-y}%</span></span>`).join('');
    const lines=xy.slice(1).map(({x,y},i)=>`<line x1="${xy[i].x}%" y1="${xy[i].y}%" x2="${x}%" y2="${y}%" stroke="currentColor" stroke-width="2.5" />`).join('');
    const dots=xy.map(({x,y,r})=>`<span class="ppPoint" style="left:${x}%;top:${y}%"><b>${fmt(percent(r))}%</b></span><span class="ppNum" style="left:${x}%">${r.no}</span>`).join('');
    return `<div class="ppStats"><div><span>Nilai terakhir</span><b>${fmt(percent(last))}%</b><small>${delta}</small></div>
      <div><span>Rata-rata</span><b>${fmt(average)}%</b></div><div><span>Tertinggi</span><b>${fmt(best)}%</b></div></div>
      <div class="ppScroller" tabindex="0" role="img" aria-label="Nilai per sesi. ${recent.map(r=>'Sesi '+r.no+' mendapat '+fmt(percent(r))+'%').join('. ')}">
      <div class="ppPlot" aria-hidden="true" style="min-width:${(xy.length-1)*62}px">${grid}<svg width="100%" height="100%">${lines}</svg>${dots}</div></div>
      <p class="muted">Grafik menampilkan ${recent.length} sesi terakhir yang memiliki nilai. Skor dihitung dari jumlah jawaban benar dibagi seluruh soal objektif, termasuk yang kosong.</p>`;
  }
  function packageLabel(r){
    const count=r.total+r.reflections;
    if(r.mode===-1||count===5)return count+' soal';
    const level=presets.findIndex(p=>(r.mode===-2?p.full:p.part)===count);
    const {name,minutes}=formatFor(r.mode,level);
    return 'Durasi '+name+' · '+count+' soal · '+minutes+' menit';
  }
  function row(r){
    const mark=scored(r)?'<b>'+fmt(percent(r))+'%</b>':'—';
    const answered=r.right+r.wrong+r.filled;
    const type=r.timeout?'Waktu habis':answered<r.total+r.reflections?'Diakhiri lebih awal':'Selesai';
    return `<tr><td>${r.no}</td><td>${modes.get(r.mode)}<small>${tingkatPs.label(r)} · ${packageLabel(r)}</small><small>${date.format(r.end)} WIB</small></td><td>${mark}</td>
      <td>${r.total?r.right+' / '+r.total:'—'}</td><td>${r.total?r.wrong:'—'}</td><td>${r.total?r.total-r.right-r.wrong:'—'}</td>
      <td>${r.reflections?r.filled+' / '+r.reflections:'—'}</td><td>${clock(r.end-r.start)}<small>${type}</small></td></tr>`;
  }
  function render(target){
    const all=Array.from(cache.values()).sort((a,b)=>a.end-b.end||a.start-b.start).map((r,i)=>({...r,no:i+1}));
    if(!all.length){
      target.innerHTML='<h2>Perkembangan Psikotes</h2><p class="muted">Selesaikan latihan pertama untuk melihat riwayat dan grafik nilai di browser ini.</p>';
      return;
    }
    target.innerHTML=`<div class="ppHead"><h2>Perkembangan Psikotes</h2>
      <div class="psFilters">${tingkatPs.filter('dailyLevel')}<select id="dailyMode" aria-label="Filter jenis latihan"><option value="all">Semua latihan</option>
      ${[...modes].filter(([id])=>id!==-1||all.some(r=>r.mode===-1)).map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select></div></div>
      <div class="ppData"></div>`;
    const select=target.querySelector('#dailyMode'),level=target.querySelector('#dailyLevel'),body=target.querySelector('.ppData');
    select.value=filter;
    level.value=difficulty;
    function update(){
      filter=select.value;
      if(filter==='4')level.value='all';
      level.disabled=filter==='4';
      difficulty=level.value;
      const list=all.filter(r=>(filter==='all'||r.mode===Number(filter))&&
        (difficulty==='all'||tingkatPs.of(r)?.id===difficulty));
      body.innerHTML=chart(list)+(list.length?`
        <details ${expanded?'open':''}><summary>Riwayat hasil (${list.length})</summary>
        <p class="muted">Terbaru di atas · Kolom benar, salah, dan kosong hanya mencakup soal objektif. Refleksi menunjukkan jumlah pernyataan yang diisi.</p>
        <div class="tableWrap" role="region" tabindex="0" aria-label="Riwayat hasil Psikotes"><table><thead><tr><th>Sesi</th><th>Latihan</th><th>Nilai</th><th>Benar / total</th><th>Salah</th><th>Kosong</th><th>Refleksi</th><th>Durasi</th></tr></thead><tbody>${list.slice().reverse().map(row).join('')}</tbody></table></div>
        </details>`:'');
      const table=body.querySelector('details');
      if(table)table.ontoggle=()=>{if(table.isConnected)expanded=table.open;};
      const scroll=body.querySelector('.ppScroller');
      if(scroll)scroll.scrollLeft=scroll.scrollWidth;
    }
    select.onchange=level.onchange=update;
    update();
  }
  function mount(){
    const target=document.querySelector('#psProgress');
    if(target)render(target);
  }
  function reset(){filter='all';difficulty='all';expanded=true;load();}
  load();
  window.addEventListener('storage',event=>{
    if(event.key?.startsWith(prefix)){load();mount();}
  });
  return {record,mount,reset};
})();
