'use strict';
const el = id => document.getElementById(id);
const view = el('view'), dialog = el('dialog');
const storageKey = 'ruangcat-paritas-v1';
const intervals = new Map([[1,10],[3,20],[5,30],[10,60],[15,60]]);
const intervalLabel = seconds => seconds===60 ? '1 menit' : seconds+' detik';
let session, ticker;
const logKey='ruangcat-tes-koran-riwayat-v1';
let recordsById=new Map();
try {
  const past=JSON.parse(localStorage.getItem(logKey)||'[]');
  for (const item of past) if (validRecord(item)) recordsById.set(item.start,item);
} catch { storageWarning(); }


function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(session)); }
  catch { el('warning').textContent = 'Penyimpanan browser tidak tersedia. Biarkan halaman ini terbuka selama latihan.'; }
}
function nextPair(previous) {
  const prior = previous ? previous[0]*10+previous[1] : -1;
  let n = Math.floor(Math.random()*(prior<0?100:99));
  if (prior>=0 && n>=prior) n++;
  return [Math.floor(n/10),n%10];
}
const fmt = n => n.toLocaleString('id-ID',{maximumFractionDigits:1});
const accuracy = (correct,count) => count ? fmt(correct*100/count)+'%' : '—';
function clock(seconds) {
  return [Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function summarize(s) {
  const elapsed = s.end-s.start;
  const width = intervals.get(s.minutes)*1000;
  const bins = Array.from({length:Math.ceil(elapsed/width)},(_,i)=>({
    from:i*width,to:Math.min((i+1)*width,elapsed),total:0,right:0
  }));
  const errors=[];
  s.rows.forEach(([time,a,b,answer],i)=>{
    const bin=bins[Math.min(Math.floor(time/width),bins.length-1)];
    bin.total++;
    if ((a+b)%2===answer) bin.right++;
    else errors.push({number:i+1,a,b,answer});
  });
  const count=s.rows.length, right=count-errors.length;
  return {bins,errors,count,right,precision:accuracy(right,count),speed:fmt(count*60000/elapsed),width};
}
function setup() {
  view.replaceChildren(el('setup').content.cloneNode(true));
  const form=view.querySelector('form');
  if (session?.end) {
    form.elements.minutes.value=session.minutes;
    const data=summarize(session);
    el('last').innerHTML='<div class="panel"><div><h3>Latihan terakhir</h3><span class="muted">'+
      data.count+' dijawab · '+data.precision+' ketelitian · '+data.speed+' soal/menit</span></div><button>Lihat hasil</button></div>';
    el('last').querySelector('button').onclick=results;
  }
  mountProgress();
  function showInterval() {
    const minutes=Number(form.elements.minutes.value);
    const seconds=intervals.get(minutes);
    el('intervalHint').textContent='Grafik konsistensi · '+(minutes*60/seconds)+' interval × '+intervalLabel(seconds);
  }
  form.addEventListener('change',showInterval);
  showInterval();
  form.onsubmit=e=>{
    e.preventDefault();
    const minutes=Number(form.elements.minutes.value);
    session={minutes,start:Date.now(),pair:nextPair(),rows:[]};
    save();
    run();
  };
  window.scrollTo(0,0);
}
function display() {
  el('number').textContent='Soal '+(session.rows.length+1);
  el('sum').textContent=session.pair.join(' + ');
  el('answered').textContent=session.rows.length+' dijawab';
}
function run() {
  view.replaceChildren(el('run').content.cloneNode(true));
  el('tools').innerHTML='<span id="timer" role="timer" aria-label="Sisa waktu"></span>';
  view.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>answer(Number(btn.dataset.choice)));
  el('stop').onclick=()=>{
    dialog.innerHTML='<h2 id="dialogTitle">Akhiri latihan sekarang?</h2><p>Waktu tetap berjalan. Jika kamu selesai sekarang, kecepatan dihitung dari waktu yang sudah dipakai.</p><div class="flex"><button autofocus>Lanjutkan</button><button class="end">Lihat hasil</button></div>';
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.querySelector('.end').onclick=finish;
    dialog.showModal();
  };
  display();
  window.scrollTo(0,0);
  ticker=setInterval(tick,100);
  tick();
}
function tick() {
  if (!session || session.end) return;
  const duration=session.minutes*60000;
  const remaining=session.start+duration-Date.now();
  if (remaining<=0) return finish();
  el('timer').textContent=clock(Math.ceil(remaining/1000));
  if (intervals.get(session.minutes)===60) {
    const minute=Math.floor((duration-remaining)/60000)+1;
    const label='Menit '+minute+' dari '+session.minutes+' · Soal '+(session.rows.length+1);
    if (el('number').textContent!==label) el('number').textContent=label;
  }
  el('timer').classList.toggle('late',remaining<=10000);
  el('remaining').style.width=Math.min(100,100*remaining/duration)+'%';
}
function answer(value) {
  if (!session || session.end || dialog.open) return;
  const elapsed=Math.max(0,Date.now()-session.start);
  if (elapsed>=session.minutes*60000) return finish();
  session.rows.push([elapsed,...session.pair,value]);
  session.pair=nextPair(session.pair);
  display();
  tick();
  save();
}
document.addEventListener('keydown',event=>{
  if (!session || session.end || dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key!=='0' && event.key!=='1') return;
  event.preventDefault();
  if (!event.repeat) answer(Number(event.key));
});
document.addEventListener('visibilitychange',tick);
window.addEventListener('pageshow',tick);
function finish() {
  if (!session || session.end) return;
  clearInterval(ticker);
  if (dialog.open) dialog.close();
  session.end=Math.min(session.start+session.minutes*60000,Math.max(session.start+1,Date.now()));
  el('tools').replaceChildren();
  save();
  logResult(session);
  results();
}
function results() {
  const {bins,errors,count,right,precision,speed,width}=summarize(session);
  const duration=session.end-session.start;
  const complete=duration===session.minutes*60000;
  const perMinute=width===60000;
  const peak=Math.max(1,...bins.map(bin=>bin.total));
  const cols=bins.map(({total,right},i)=>`<div class="column">
    <div class="stack" style="height:${total/peak*100}%"><b>${total}</b>
    <div class="miss" style="height:${total?(total-right)/total*100:0}%"></div></div>
    <span>${i+1}</span></div>`).join('');
  const records=bins.map(({from,to,total,right},i)=>`<tr><td>${i+1}</td>
    <td>${clock(from/1000)} – ${clock(Math.ceil(to/1000))}</td>
    <td>${total}</td><td>${right}</td><td>${total-right}</td><td>${accuracy(right,total)}</td></tr>`).join('');
  const incorrect=errors.map(({number,a,b,answer})=>`<tr><td>${number}</td>
    <td>${a} + ${b} = ${a+b}</td><td>${answer}</td><td><b>${(a+b)%2}</b></td></tr>`).join('');
  const full=bins.filter(b=>b.to-b.from===width).map(b=>b.total);
  let note=full.length>=2?`Pada interval penuh, kamu menjawab ${Math.min(...full)}–${Math.max(...full)} soal per ${perMinute?'menit':intervalLabel(width/1000)}.`:'Selesaikan minimal dua interval penuh untuk membandingkan tempo.';
  if (!count) note='Belum ada jawaban. Ketelitian baru bisa dihitung setelah kamu menjawab soal.';
  if (duration%width) note+=' Interval terakhir lebih singkat karena latihan diakhiri lebih awal.';
  view.innerHTML=`<div class="reviewHead"><div><h1>Hasil Tes Koran</h1>
    <span class="muted">${complete?'Waktu habis':'Diakhiri lebih awal'} · ${clock(Math.ceil(duration/1000))} dari ${clock(session.minutes*60)}</span></div>
    <button class="primary" id="again">Latihan lagi</button></div>
    <section class="result">
    <div>Ketelitian<b>${precision}</b><small>Benar dari total dijawab</small></div>
    <div>Kecepatan<b>${speed}</b><small>Soal per menit</small></div>
    <div>Dijawab<b>${count}</b><small>Total soal</small></div>
    <div>Benar / salah<b>${right} / ${errors.length}</b><small>Jumlah jawaban</small></div></section>
    <section class="panel">
    <div class="chartHead"><h2>Grafik konsistensi</h2><div class="flex"><span class="key">Benar</span><span class="key err">Salah</span></div></div>
    <p class="muted">Jumlah jawaban per ${perMinute?'menit':'interval '+intervalLabel(width/1000)}</p>
    <div class="graphScroll"><div class="graph" style="--bins:${bins.length}" aria-hidden="true">${cols}</div></div>
    <p>${note}</p>
    <details><summary>Rincian per ${perMinute?'menit':'interval'}</summary><div class="tableWrap"><table><thead><tr><th>${perMinute?'Menit':'Interval'}</th><th>Waktu</th><th>Dijawab</th><th>Benar</th><th>Salah</th><th>Ketelitian</th></tr></thead><tbody>${records}</tbody></table></div></details>
    ${errors.length?`<details><summary>Tinjau ${errors.length} jawaban salah</summary><div class="tableWrap"><table><thead><tr><th>No.</th><th>Hitungan</th><th>Jawabanmu</th><th>Kunci</th></tr></thead><tbody>${incorrect}</tbody></table></div></details>`:''}
    </section>`;
  el('again').onclick=setup;
  mountProgress();
  window.scrollTo(0,0);
}
try {
  const stored=JSON.parse(localStorage.getItem(storageKey));
  if (stored && intervals.has(stored.minutes) && Number.isFinite(stored.start) &&
    Array.isArray(stored.rows) && Array.isArray(stored.pair)) session=stored;
} catch {}
if (session?.end) logResult(session);
if (session && !session.end) run();
else setup();

function validRecord(r) {
  return r && intervals.has(r.minutes) && [r.start,r.end,r.count,r.right].every(Number.isSafeInteger)
    && r.start>0 && r.end>r.start && r.end-r.start<=r.minutes*60000
    && r.right>=0 && r.count>=r.right && r.end<8640000000000000;
}
function storageWarning() {
  el('warning').textContent='Riwayat tidak bisa diakses atau disimpan di browser ini. Hasil sesi ini tetap bisa dilihat selama halaman terbuka.';
}
function logResult(s) {
  if (!s.end || recordsById.has(s.start)) return;
  const {count,right}=summarize(s);
  const item={start:s.start,end:s.end,minutes:s.minutes,count,right};
  if (!validRecord(item)) return;
  recordsById.set(s.start,item);
  try {
    const saved=JSON.parse(localStorage.getItem(logKey)||'[]');
    for (const r of saved) if (validRecord(r)) recordsById.set(r.start,r);
    localStorage.setItem(logKey,JSON.stringify([...recordsById.values()]));
  } catch { storageWarning(); }
}

function trendChart(items,metric) {
  const speed=metric==='speed';
  const title=speed?'Kecepatan':'Ketelitian', suffix=speed?'':'%';
  const values=items.map(r=>speed?r.count*60000/(r.end-r.start):r.count?r.right*100/r.count:null);
  const last=values.at(-1), prev=values.at(-2);
  const label=n=>n==null?'—':fmt(n)+suffix;
  let delta='';
  if (last!=null && prev!=null) {
    const diff=Math.round(last*10)/10-Math.round(prev*10)/10;
    delta='<span class="change">'+(Math.abs(diff)<0.01?'Tetap':(diff>0?'+':'−')+fmt(Math.abs(diff))+(speed?' soal/menit':' poin persentase'))+'</span>';
  }
  const top=speed?Math.max(2,Math.ceil(Math.max(...values)/2)*2):100;
  const points=values.map((v,i)=>({x:values.length===1?50:100*i/(values.length-1),y:v===null?null:100-v/top*100}));
  const lines=points.map(({x,y},i)=>i && y!==null && points[i-1].y!==null?
    `<line x1="${points[i-1].x}%" y1="${points[i-1].y}%" x2="${x}%" y2="${y}%" stroke="currentColor" stroke-width="2.5"/>`:'').join('');
  const dots=points.map(({x,y},i)=>`
    <span class="sessionTick" style="left:${x}%">${items[i].no}</span>
    ${y===null?`<span class="noPoint" style="left:${x}%">—</span>`:`<span class="trendDot" style="left:${x}%;top:${y}%"><b>${label(values[i])}</b></span>`}`).join('');
  const ticks=[0,50,100].map(y=>`<span class="trendLine" style="top:${y}%"><span>${label(top*(1-y/100))}</span></span>`).join('');
  return `<section class="trend ${metric}"><h3>${title}</h3>
    <div class="current"><b>${label(last)}</b>${speed?' soal/menit':''} ${delta}</div>
    <div class="trendScroll"><div class="trendPlot" style="min-width:${Math.max(1,items.length-1)*54}px" aria-hidden="true">
    ${ticks}<svg width="100%" height="100%" aria-hidden="true">${lines}</svg>${dots}</div></div></section>`;
}
function mountProgress() {
  const panel=document.createElement('section');
  panel.className='panel journal';
  view.append(panel);
  panel.innerHTML=`<div class="journalTitle"><h2>Perkembangan Tes Koran</h2>
    <select aria-label="Filter durasi latihan"><option value="0">Semua durasi</option>
    ${[...intervals.keys()].map(n=>`<option value="${n}">${n} menit</option>`).join('')}</select></div>
    <div class="journalContent"></div>`;
  const filter=panel.querySelector('select'), content=panel.querySelector('.journalContent');
  const all=[...recordsById.values()].sort((a,b)=>a.end-b.end || a.start-b.start).map((r,i)=>({...r,no:i+1}));
  filter.hidden=!all.length;
  function renderProgress() {
    const minutes=Number(filter.value);
    const list=all.filter(r=>!minutes||r.minutes===minutes);
    if (!list.length) {
      content.innerHTML='<p class="muted">'+(minutes?'Belum ada hasil untuk durasi ini.':'Selesaikan latihan pertama untuk melihat riwayat, kecepatan, dan ketelitian di browser ini.')+'</p>';
      return;
    }
    const recent=list.slice(-10);
    const dateFormat=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta',hourCycle:'h23'});
    const rows=list.slice().reverse().map(r=>{
      const elapsed=r.end-r.start;
      const early=elapsed<r.minutes*60000;
      return `<tr><td>${r.no}</td><td>${dateFormat.format(r.end)}</td>
        <td>${clock(Math.ceil(elapsed/1000))} / ${clock(r.minutes*60)}${early?'<small>Diakhiri lebih awal</small>':''}</td>
        <td><b>${fmt(r.count*60000/elapsed)}</b></td><td><b>${accuracy(r.right,r.count)}</b></td>
        <td>${r.count}</td><td>${r.right}</td><td>${r.count-r.right}</td></tr>`;
    }).join('');
    content.innerHTML=`<p class="muted">${list.length===1?'Sesi pertama tercatat. Selesaikan satu sesi lagi untuk melihat perubahan.':
      'Grafik menampilkan '+recent.length+' sesi terakhir berdasarkan nomor latihan. Perubahan dihitung dari dua sesi terakhir.'}</p>
      <div class="trends">${trendChart(recent,'speed')}${trendChart(recent,'accuracy')}</div>
      <div class="historyHeader"><h3>Riwayat hasil <span>(${list.length})</span></h3><span class="muted">Terbaru di atas · Tersimpan di browser ini</span></div>
      <div class="tableWrap" tabindex="0" role="region" aria-label="Riwayat Tes Koran"><table><thead><tr><th>Sesi</th><th>Selesai (WIB)</th><th>Waktu / target</th><th>Soal/menit</th><th>Ketelitian</th><th>Dijawab</th><th>Benar</th><th>Salah</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${list.some(r=>!r.count)?'<p class="muted">Tanda — berarti tidak ada soal yang dijawab sehingga ketelitian belum bisa dihitung.</p>':''}`;
    content.querySelectorAll('.trendScroll').forEach(box=>box.scrollLeft=box.scrollWidth);
  }
  filter.onchange=renderProgress;
  renderProgress();
}
