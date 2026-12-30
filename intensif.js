'use strict';
(()=>{
 const {specs,create,generate,catchUp,deadline,memorizing,lock,answer,summarize}=intensive;
 const $=sel=>document.querySelector(sel);
 const view=$('#view'),tools=$('#tools'),dialog=$('#dialog');
 const key='ruangCAT.intensif.v1';
 const fmt=n=>n===null?'—':n.toLocaleString('id-ID',{maximumFractionDigits:1});
 const pct=n=>n===null?'—':fmt(n)+'%';
 const clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const link='<a href="psikotes.html">Menu Psikotes</a>';
 const historyPanel='<section class="panel" id="intHistory"></section>';
 const historyLink='<a class="intHistoryLink" href="#intHistory">Grafik dan riwayat</a>';
 const btn=(act,label,cls='',n='')=>`<button type="button" class="${cls}" data-act="${act}" data-n="${n}">${label}</button>`;
 let state,pack,memoryScreen=false,localOnly=false;
 function warn(){
  localOnly=true;
  $('#warning').textContent='Penyimpanan tidak tersedia. Tetap buka halaman ini agar progres tidak hilang.';
 }
 function read(){
  try{return JSON.parse(localStorage.getItem(key))}catch{warn();return null}
 }
 function save(){
  state.rev++;
  try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}
 }
 function restore(s){
  dialog.close();
  state=s;
  if(!state){landing();return}
  pack=generate(state.seed,tingkatPs.of(state)?.bank??bankPs);
  if(catchUp(state,Date.now()))save();
  render();
 }
 function sync(){
  if(localOnly)return false;
  const latest=read();
  if(localOnly||latest?.start===state?.start&&latest?.rev===state?.rev)return false;
  restore(latest);
  return true;
 }
 function landing(){
  tools.innerHTML=link;
  view.innerHTML=`<section class="hero"><img src="pelabuhan.svg" alt=""><div class="heroText">
   <div class="kicker">PSIKOTES · LATIHAN MANDIRI</div><h1>Simulasi<br>Intensif</h1>
   <p>8 subtes · 135 menit<br>295 soal dan Tes Koran</p>
   ${tingkatPs.picker(tingkatPs.of(state)?.id)}
   <div class="intActions">${btn('start','Mulai simulasi','gold')}${historyLink}</div></div></section>
   <section class="brief"><div class="panel"><h2>Urutan subtes</h2>
   ${specs.map((s,i)=>`<div class="schedule"><b>${i+1}</b><span>${s.name}<small>${s.count?s.count+' soal':'Angka acak'}</small></span><strong>${s.minutes} menit</strong></div>`).join('')}</div>
   <div class="panel"><h2>Sebelum mulai</h2><ul>
   <li>Setiap subtes punya timer sendiri. Saat waktu habis, subtes berikutnya langsung dimulai tanpa jeda. Waktu terus berjalan meskipun tab ditutup.</li>
   <li>Kamu boleh berpindah soal di subtes aktif. Setelah dikunci, jawaban tidak bisa diubah dan sisa waktu tidak dibawa ke subtes berikutnya.</li>
   <li>Memori dimulai dengan 2 menit menghafal. Mudah memakai 5 baris, Sedang 10 baris, dan Sulit juga menguji urutan 10 baris.</li>
   <li>Tingkat kesulitan berlaku untuk enam subtes objektif. Kepribadian dan Tes Koran tetap sama.</li>
   <li>Untuk Tes Koran, tekan <b>1</b> jika jumlah kedua angka ganjil dan <b>0</b> jika genap.</li>
   <li>Gunakan satu tab. Riwayat intensif tersimpan di browser ini, terpisah dari latihan harian.</li></ul>
   <p class="muted">Paket latihan mandiri. Susunan, durasi, dan skor bukan ketentuan resmi seleksi CPNS.</p></div></section>${historyPanel}`;
  intensiveHistory.mount();
 }
 function confirm(title,text,action,label){
  dialog.innerHTML=`<h2 id="dialogTitle">${title}</h2><p>${text}</p><div class="flex">${btn('cancel','Kembali')}${btn(action,label,'primary')}</div>`;
  dialog.showModal();
 }
 function table(){
  return `<table><thead><tr><th>Kode</th><th>Muatan</th><th>Tujuan</th></tr></thead><tbody>${pack.manifest.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
 }
 function render(){
  if(state.step===8){report();return}
  const i=state.step,s=specs[i],p=state.parts[i];
  memoryScreen=memorizing(state,Date.now());
  tools.innerHTML=`<span id="timer" role="timer" aria-label="Sisa waktu subtes"></span>${memoryScreen?'':btn('ask',i===7?'Selesai':'Lanjut subtes')}`;
  const change=!state.difficulty&&state.bankVersion===2?`<div class="psSwitch">Paket HOTS masih aktif.${btn('switch','Ganti ke tingkat sedang')}</div>`:'';
  const header=`${change}<section class="phase"><div class="row"><strong>Subtes ${i+1} dari 8 · ${tingkatPs.label(state)}</strong><span>${s.minutes} menit</span></div><h2>${s.name}</h2>
    <div class="track">${specs.map((x,k)=>`<span class="${k<i?'locked':k===i?'active':''}"></span>`).join('')}</div></section>`;
  if(memoryScreen){
   view.innerHTML=header+`<section class="panel memory"><h2>Hafalkan tabel · <span id="recall"></span></h2>
    <p>Tabel akan tertutup otomatis. Ingat ${state.bankVersion===2?'urutan baris serta ':''}hubungan antara kode, muatan, dan kota tujuan. Waktu menghafal termasuk dalam 10 menit subtes ini.</p>${table()}
    ${btn('hide','Saya siap menjawab','primary')}</section>`;
  }else if(i===7){
   view.innerHTML=header+`<section class="panel paper"><p>Jumlahkan kedua angka. Tekan 1 untuk ganjil atau 0 untuk genap.</p>
   <div id="pair"></div><div class="digits">${btn('sum','1','primary',1)}${btn('sum','0','end',0)}</div>
   <p class="muted" id="counter"></p><p id="minute"></p></section>`;
   showPair();
  }else{
   const j=state.pos,q=pack.sets[i][j],answered=p.answers.filter(a=>a!==null).length;
   view.innerHTML=header+`<div class="exam"><section class="panel question" id="question">
     <div class="row"><h2>Soal ${j+1} <span>/ ${s.count}</span></h2>${btn('map','Nomor','mobile')}</div>
     ${i===6?'<p class="psNote">Pilih sesuai kebiasaanmu. Tidak ada jawaban benar atau salah.</p>':''}
     <div class="prompt">${q.prompt}</div>
     <div class="${i===4?'figAnswers':''}">${q.options.map((opt,n)=>`<button class="answer ${p.answers[j]===n?'selected':''}" aria-pressed="${p.answers[j]===n}" data-act="pick" data-n="${n}"><span class="letter">${'ABCDE'[n]}</span><span>${opt}</span></button>`).join('')}</div>
     <div class="navbox">${j?btn('jump','Sebelumnya','',j-1):'<span></span>'}${j+1<s.count?btn('jump','Selanjutnya','primary',j+1):btn('ask','Lanjut subtes','primary')}</div></section>
     <aside class="panel sidebar" id="map"><h3>${answered} dari ${s.count} terjawab</h3>
     <div class="bar"><div style="width:${100*answered/s.count}%"></div></div>
     <div class="psGrid psLarge">${p.answers.map((a,n)=>btn('jump',n+1,'num '+(a===null?'':'answered ')+(j===n?'current':''),n)).join('')}</div>
     <div class="sideEnd">${answered<s.count?btn('empty','Cari soal kosong'):''}${btn('ask','Kunci dan lanjut','end')}</div>
     <small class="muted">Jawaban hanya bisa diubah di subtes aktif.</small></aside></div>`;
  }
  updateClock(Date.now());
 }
 function showPair(){
  $('#pair').textContent=Math.floor(state.pair/10)+' + '+state.pair%10;
  $('#counter').textContent=state.bins.reduce((sum,b)=>sum+b[0],0)+' dijawab';
 }
 function updateClock(now){
  const left=deadline(state)-now;
  const timer=$('#timer');
  timer.textContent=clock(left);
  timer.classList.toggle('late',left<=30000);
  if(memoryScreen)$('#recall').textContent=clock(state.parts[5].start+120000-now);
  if(state.step===7)$('#minute').textContent='Menit '+Math.min(15,1+Math.floor((now-state.parts[7].start)/60000))+' dari 15';
 }
 function tick(){
  if(!state||state.step===8)return false;
  const now=Date.now();
  if(now>=deadline(state)||memoryScreen&&!memorizing(state,now)){
   if(sync())return true;
   if(catchUp(state,now))save();
   dialog.close();render();window.scrollTo(0,0);
   return true;
  }
  updateClock(now);
  return false;
 }
 function recommendation(r,i){
  const spec=specs[i];
  if(!r.done)return 'Belum ada jawaban. Coba bagian ini saat kamu punya waktu penuh.';
  if(i===6)return spec.tip;
  if(r.accuracy<80)return spec.tip;
  if(spec.count&&r.done<spec.count*.9){
   const seconds=Math.floor((spec.minutes-(i===5?2:0))*60/spec.count);
   return 'Jawabanmu cukup teliti, tetapi banyak soal kosong. Targetkan rata-rata '+seconds+' detik per soal dan lewati soal sulit dahulu.';
  }
  if(r.consistency!==null&&r.consistency<65)return 'Kecepatanmu berubah antarinterval. Coba tiga putaran pendek dan pertahankan jumlah jawaban benar per menit.';
  return i===7?'Bandingkan jumlah benar per menit sebelum menaikkan kecepatan.':spec.tip;
 }
 function report(){
  tools.innerHTML=link;
  const stats=summarize(state,pack.sets);
  intensiveHistory.record(state,stats);
  const total=stats.slice(0,6).reduce((sum,r)=>sum+r.right,0);
  const focus=stats.map((r,i)=>({i,...r})).filter(r=>r.i!==6&&r.done>0)
   .sort((a,b)=>a.score-b.score).slice(0,3);
  const graph=stats.map((r,i)=>{
   const spec=specs[i],label=i===7?'ketelitian':i===6?'terisi':'benar';
   return `<div class="metric"><div class="row"><h3>${spec.name}</h3><strong>${pct(r.score)} ${label}</strong></div>
    <div class="bar"><div style="width:${r.score??0}%"></div></div>
    <p>${r.done}${spec.count?' / '+spec.count:''} dijawab${i===6?'':' · '+r.right+' benar · '+(r.done-r.right)+' salah'}</p>
    <div class="stats"><span>Tempo <b>${fmt(r.speed)}</b> soal/menit</span>${i===6?'':`<span>Ketelitian <b>${pct(r.accuracy)}</b></span>`}<span>Konsistensi tempo <b>${pct(r.consistency)}</b></span></div></div>`;
  }).join('');
  const max=Math.max(1,...state.bins.map(b=>b[0]));
  const minutes=Math.ceil((state.parts[7].end-state.parts[7].start)/60000);
  const bars=state.bins.slice(0,minutes).map(([all,yes],i)=>`<div class="column" title="Menit ${i+1} · ${yes} benar dari ${all}"><b>${all}</b><div style="height:${all*110/max}px"><div style="height:${yes*110/max}px"></div></div><small>${i+1}</small></div>`).join('');
  view.innerHTML=`<section class="summary"><div><div class="kicker">HASIL SIMULASI INTENSIF</div>
   <div class="score">${total} <small>/ 195 benar</small></div><p>${tingkatPs.label(state)} · Enam subtes objektif · ${clock(state.parts[7].end-state.start)}</p></div>
   <div class="intActions">${historyLink}${btn('again','Paket baru','gold')}</div></section>
   <section class="panel focus"><h2>Prioritas latihan</h2>
    <p class="muted">Tiga persentase terendah dari bagian yang kamu coba, di luar kepribadian. Ini saran latihan, bukan batas kelulusan.</p>
    <div class="ideas">${focus.map(r=>{
     const s=specs[r.i];
     const href=r.i===7?'tes-koran.html':s.link!==null?'psikotes.html?mode=belajar&amp;tingkat='+(tingkatPs.of(state)?.id??'sedang')+'&amp;bagian='+s.link:'#review';
     return `<article><h3>${s.name} · ${pct(r.score)}</h3><p>${recommendation(r,r.i)}</p><a href="${href}">${r.i===5?'Tinjau tabel':'Latih lagi'} →</a></article>`;
    }).join('')||'<p>Belum cukup data untuk menentukan prioritas. Coba latihan per bagian terlebih dahulu.</p>'}</div>
    ${stats.some(r=>!r.done)?'<p>Belum dijawab · '+specs.filter((_,i)=>!stats[i].done).map(s=>s.name).join(', ')+'</p>':''}
   </section>
   ${historyPanel}
   <section class="panel performance"><h2>Grafik tiap subtes</h2>
   <p class="muted">Batang menunjukkan jawaban benar dari semua soal. Untuk kepribadian, batang hanya menunjukkan keterisian. Tes Koran memakai ketelitian dari pasangan yang dijawab.</p>
   ${graph}
   <h3>Tempo Tes Koran per menit</h3><p class="muted">Angka di atas batang menunjukkan jumlah jawaban. Hijau berarti benar, jingga berarti salah. Menit terakhir bisa lebih pendek.</p>
   <div class="columns">${bars}</div>
   <details><summary>Cara membaca hasil</summary><p>Tempo dihitung dari jumlah soal terjawab dibagi waktu yang digunakan. Ketelitian adalah persentase benar dari yang dijawab. Waktu menghafal tidak dihitung dalam tempo memori.</p>
   <p>Konsistensi membandingkan jumlah jawaban pertama dalam tiga bagian waktu yang sama. Tes Koran memakai menit penuh. Skor = 100 × (1 − simpangan baku populasi / rata-rata), minimal 0. Tanda — berarti datanya belum cukup, misalnya kurang dari tiga interval atau rata-rata di bawah dua jawaban.</p>
   <p>Tempo stabil tidak selalu berarti cepat atau tepat. Skor ini tidak mengukur karakter atau kelayakan psikologis. Kepribadian dan Tes Koran tidak masuk total 195 soal.</p></details>
   </section>
   <section class="panel" id="review"><h2>Pembahasan</h2>
    <select id="reviewPart" aria-label="Pilih subtes untuk ditinjau">${specs.slice(0,7).map((s,i)=>`<option value="${i}" ${i===5?'selected':''}>${s.name}</option>`).join('')}</select><div id="reviewBody"></div>
   </section>`;
  intensiveHistory.mount();
  const select=$('#reviewPart');
  select.onchange=()=>review(Number(select.value));
  review(5);
 }
 function review(i){
  const p=state.parts[i];
  $('#reviewBody').innerHTML=(i===5?table():'')+pack.sets[i].map((q,j)=>{
   const a=p.answers[j],status=a===null?'Kosong':i===6?'Diisi':a===q.key?'Benar':'Salah';
   return `<details><summary>Soal ${j+1} · ${status}</summary><div class="prompt">${q.prompt}</div>
   ${i===6?'<p>Pilihanmu · '+(q.options[a]??'Kosong')+'</p>':q.options.map((opt,n)=>`<div class="answer feedback ${n===q.key?'correct':n===a?'wrong':''}"><b>${'ABCD'[n]}</b><div>${opt}<b>${n===q.key?' · Kunci':''}${n===a?' · Jawabanmu':''}</b></div></div>`).join('')}
   <p class="psNote">${q.reason}</p></details>`;
  }).join('');
 }
 function act(action,n){
  if(sync()||tick())return;
  if(action==='cancel'){dialog.close();return}
  if(action==='again'&&state?.step===8){confirm('Mulai paket baru?','Saat simulasi baru dimulai, pembahasan paket sebelumnya akan diganti. Riwayat nilai dan grafik tetap tersimpan di browser ini.','reset','Paket baru');return}
  if(action==='reset'&&state?.step===8){dialog.close();landing();window.scrollTo(0,0);return}
  const previous=!state?.difficulty&&state?.bankVersion===2&&state.step<8;
  if(action==='switch'&&previous){
   confirm('Mulai ulang dengan soal tingkat sedang?','Paket baru dimulai dari subtes pertama dengan timer baru. Jawaban sesi aktif akan diganti dan tidak masuk riwayat. Riwayat yang sudah tersimpan tetap ada.','replace','Mulai ulang');
   return;
  }
  if((action==='start'&&(!state||state.step===8))||(action==='replace'&&previous)){
   dialog.close();
   state=create(Date.now(),Math.floor(Math.random()*4294967296));
   const config=tingkatPs.get(action==='replace'?'sedang':tingkatPs.read(view));
   state.difficulty=config.id;
   state.bankVersion=config.version;
   pack=generate(state.seed,config.bank);
   save();render();window.scrollTo(0,0);return;
  }
  if(!state||state.step>=8)return;
  const i=state.step,p=state.parts[i],now=Date.now();
  if(action==='hide'&&memoryScreen){
   confirm('Tutup tabel?','Tabel tidak bisa dibuka lagi selama ujian. Sisa waktu bisa dipakai untuk menjawab.','recall','Mulai menjawab');return;
  }
  if(action==='recall'&&memoryScreen){dialog.close();state.recallAt=now;save();render();window.scrollTo(0,0);return}
  if(memoryScreen)return;
  if(action==='ask'){
   const empty=p.answers.filter(a=>a===null).length;
   confirm(i===7?'Selesaikan simulasi?':'Kunci subtes ini?',i===7?'Tes Koran akan berhenti dan laporan akan dibuat.':`${empty} soal masih kosong. Kamu tidak bisa kembali. Timer ${specs[i+1].name} langsung dimulai. Timer saat ini tetap berjalan.`,'lock',i===7?'Lihat hasil':'Kunci dan lanjut');return;
  }
  if(action==='lock'){
   dialog.close();lock(state,now);save();render();window.scrollTo(0,0);return;
  }
  if(i===7){
   if(action==='sum'&&answer(state,pack.sets,n,now)){save();showPair()}
   return;
  }
  if(action==='map'){$('#map').scrollIntoView();return}
  if(action==='pick'&&answer(state,pack.sets,n,now)){
   save();
   document.querySelectorAll('.answer').forEach((el,j)=>{
    el.classList.toggle('selected',j===n);
    el.setAttribute('aria-pressed',String(j===n));
   });
   const count=p.answers.filter(a=>a!==null).length;
   $('#map h3').textContent=count+' dari '+p.answers.length+' terjawab';
   $('#map .bar div').style.width=100*count/p.answers.length+'%';
   $('#map .current').classList.add('answered');
   if(count===p.answers.length)$('#map [data-act="empty"]')?.remove();
   return;
  }
  if(action==='empty')n=p.answers.findIndex(a=>a===null);
  if((action==='jump'||action==='empty')&&Number.isInteger(n)&&n>=0&&n<p.answers.length){
   state.pos=n;save();render();$('#question').scrollIntoView();
  }
 }
 document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-act]');
  if(b&&!b.disabled)act(b.dataset.act,Number(b.dataset.n));
 });
 document.addEventListener('keydown',event=>{
  if(state?.step!==7||dialog.open||event.repeat||event.ctrlKey||event.altKey||event.metaKey)return;
  if(['0','1'].includes(event.key)){event.preventDefault();act('sum',Number(event.key))}
 });
 window.addEventListener('storage',e=>{if(e.key===key)sync()});
 window.addEventListener('pageshow',()=>{if(!sync())tick()});
 document.addEventListener('visibilitychange',()=>{if(!sync())tick()});
 restore(read());
 setInterval(tick,250);
})();
