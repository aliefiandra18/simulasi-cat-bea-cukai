'use strict';
const icons={
 book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
 list:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M11 8h6m-6 4h6m-6 4h6M7 8h.2M7 12h.2M7 16h.2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 award:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v6m-4 0h8"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.1"/>',
 flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>'
};
function icon(name,size=20){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}
const $=selector=>document.querySelector(selector);
const view=$('#view'),tools=$('#tools'),dialog=$('#dialog');
const params=new URLSearchParams(window.location.search);
const studying=params.get('mode')==='belajar';
const topics=[...new Set(questions.map(item=>item.topic))];
const requested=studying?params.get('topik'):null;
const focusTopic=topics.includes(requested)?requested:'';
const choosing=studying&&!focusTopic&&requested!=='semua';
const focusSize=20;
const total=focusTopic?focusSize:100;
const examKey='ruangCAT.skb100.20261228.v1';
const mixedKey='ruangCAT.skb100.belajar.v1';
const topicKey=name=>mixedKey+'.'+name;
const key=!studying?examKey:focusTopic?topicKey(focusTopic):mixedKey;
const indexes=Array.from({length:total},(_,i)=>i);
const studyLink='<a class="learnLink" href="?mode=belajar">Mode belajar</a>';
if(studying)document.title='Mode belajar • SKB Bea Cukai';
const backToCAT='<a class="studyBack" href="./">Kembali ke CAT</a>';
const letters='ABCD';
const duration=90*60*1000;
const choiceIndexes=Array.from(letters,(_,i)=>i);
function createSession(start,previous,untimed=false){
 const {order,used}=untimed&&focusTopic
  ?drawTopic(questions,focusTopic,previous,focusSize)
  :drawBank(questions,previous);
 // Index choice permutations by original question ID, even when its position changes.
 const options={};
 for(const id of order){
  const old=previous?.options?.[id];
  const next=shuffled(choiceIndexes);
  if(old && next.every((choice,i)=>choice===old[i])){
   const other=1+Math.floor(Math.random()*(next.length-1));
   [next[0],next[other]]=[next[other],next[0]];
  }
  options[id]=next;
 }
 return {
  start,deadline:untimed?null:start+duration,order,used,rotationSize:questions.length,options,
  answers:order.map(()=>null),flags:order.map(()=>false),position:0,end:null
 };
}

function questionAt(attempt,position){
 // Sessions saved before shuffling used the original PDF sequence.
 if(!attempt.order)return questions[position];
 const id=attempt.order[position];
 const original=questions[id];
 const permutation=attempt.options[id];
 return {
  ...original,
  choices:permutation.map(i=>original.choices[i]),
  key:permutation.indexOf(original.key)
 };
}
function outcome(i){
 if(session.answers[i]===null)return 'blank';
 return session.answers[i]===questionAt(session,i).key?'correct':'wrong';
}
function formatTime(ms){
 const secs=Math.max(0,Math.ceil(ms/1000));
 return [Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function noStorage(){
 $('#warning').textContent='Penyimpanan browser tidak tersedia. Jawaban dan hasil baru hanya bertahan selama halaman ini terbuka.';
}
function read(storageKey=key){
 try{
  const size=storageKey.startsWith(mixedKey+'.')?focusSize:100;
  const data=JSON.parse(localStorage.getItem(storageKey));
  if(data?.answers?.length===size && data.flags?.length===size &&
     data.deadline===(storageKey===examKey?data.start+duration:null) &&
     Number.isInteger(data.position)&&data.position>=0&&data.position<size)return data;
 }catch{noStorage()}
 return null;
}
function loadSession(){
 if(choosing)return null;
 const saved=read();
 if(!studying)recordAttempt(saved);
 if(studying&&!saved){
  const fresh=createSession(Date.now(),null,true);
  save(fresh);
  return fresh;
 }
 return saved;
}
let session=loadSession();
dialog.addEventListener('close',()=>dialog.classList.remove('historyDialog','glossary'));
let reviewIndex=0,filter='all',topic='';
function save(attempt=session){
 try{localStorage.setItem(key,JSON.stringify(attempt))}catch{noStorage()}
}
function finish(){
 if(!session||session.end)return;
 session.end=studying?Date.now():Math.min(Date.now(),session.deadline);
 if(!studying)recordAttempt(session);
 save();
 reviewIndex=0;
 filter='all';
 topic='';
 dialog.close();
 render();
 window.scrollTo(0,0);
}
function tick(){
 if(studying||!session||session.end)return;
 const left=session.deadline-Date.now();
 if(left<=0){finish();return}
 const time=$('#time');
 if(time){
  time.textContent=formatTime(left);
  $('#timer').classList.toggle('late',left<=300000);
 }
}
function showModal(title,content,buttons){
 dialog.innerHTML=`<h2 id="dialogTitle">${title}</h2>${content}<div class="flex">${buttons}</div>`;
 dialog.showModal();
}
const cancel='<button data-act="close">Kembali</button>';
function askFinish(){
 const empty=session.answers.filter(a=>a===null).length;
 if(studying){
  showModal('Akhiri sesi belajar?',`<p>Kamu sudah menjawab ${total-empty} dari ${total} soal. Setelah selesai, kamu bisa meninjau semua pembahasan, termasuk soal yang masih kosong.</p><p>Kalau ingin melanjutkan nanti, pilih Kembali lalu tekan Kembali ke CAT.</p>`,cancel+'<button class="primary" data-act="finish">Lihat rangkuman</button>');
  return;
 }
 const flagged=session.flags.filter(Boolean).length;
 showModal('Akhiri simulasi?',`<p>${100-empty} soal terjawab, ${empty} masih kosong, dan ${flagged} ditandai ragu-ragu.</p><p>Semua pilihan yang tersimpan akan dinilai, termasuk yang ditandai. Setelah selesai, jawaban dikunci.</p>`,cancel+'<button class="primary" data-act="finish">Selesai &amp; lihat nilai</button>');
}
function topicMenu(){
 const mixed=read(mixedKey),exam=read(examKey);
 tools.innerHTML=backToCAT;
 function stats(attempt,name){
  let answered=0,right=0;
  attempt?.answers.forEach((answer,i)=>{
   if(answer===null)return;
   const q=questionAt(attempt,i);
   if(name&&q.topic!==name)return;
   answered++;
   if(answer===q.key)right++;
  });
  return {answered,right};
 }
 function card(name){
  const saved=name?read(topicKey(name)):mixed;
  const size=name?focusSize:100;
  const {answered,right}=stats(saved);
  const action=saved?.end?'Lihat hasil':answered||saved?.position?'Lanjutkan':'Mulai';
  const detail=saved?.end||answered?`${answered}/${size} dijawab · ${right} benar`:
   name?`${size} soal per sesi`:'100 soal · 10 soal per topik';
  // Jangan tampilkan kunci atau hasil ujian yang sedang berjalan.
  const notes=[];
  if(name){
   for(const [label,attempt] of [['Campuran',mixed],['Simulasi',exam?.end?exam:null]]){
    const stat=stats(attempt,name);
    if(stat.answered)notes.push(`${label} · ${stat.right} dari ${stat.answered} benar`);
   }
  }
  return `<a class="topicCard${name?'':' mixedCard'}" href="?mode=belajar&amp;topik=${encodeURIComponent(name||'semua')}">
   <div class="row"><h3>${name||'Semua topik'}</h3><span>${action} →</span></div>
   <p>${detail}</p>
   ${answered? `<div class="bar"><div style="width:${100*answered/size}%"></div></div>`:''}
   ${notes.map(note=>'<small>'+note+'</small>').join('')}
  </a>`;
 }
 view.innerHTML=`<section class="topicMenu">
  <div class="studyTitle">${icon('book',19)}Mode belajar <span>Tanpa timer</span></div>
  <h1>Pilih topik</h1>
  <p class="muted">Pilih materi yang ingin kamu latih. Setiap jawaban langsung membuka pembahasan A–D. Progres tiap topik tersimpan di browser ini.</p>
  ${card('')}
  <h2>Fokus satu topik</h2>
  <p class="muted">20 soal acak dari 120 soal per topik. Hasil campuran dan simulasi terakhir yang tersedia bisa membantumu memilih materi.</p>
  <div class="topicGrid">${topics.map(card).join('')}</div>
 </section>`;
}

function intro(){
 tools.innerHTML=`<button class="plain" data-act="history">Riwayat</button><button class="plain" data-act="help">${icon('help')} Panduan</button>`;
 view.replaceChildren($('#welcome').content.cloneNode(true));
 view.querySelectorAll('i').forEach(el=>el.innerHTML=icon(el.dataset.icon,28));
}
function summary(){
 const right=indexes.filter(i=>outcome(i)==='correct').length;
 const wrong=indexes.filter(i=>outcome(i)==='wrong').length;
 const empty=total-right-wrong;
 if(studying)return `<section class="summary"><div><div class="kicker">HASIL BELAJAR · ${focusTopic||'Semua topik'}</div>
 <div class="score">${right} <small>jawaban benar</small></div>
 <div>Terpisah dari nilai simulasi</div></div>
 <div class="counts"><div><b>${wrong}</b>Salah</div><div><b>${empty}</b>Kosong</div></div>
 <button class="gold" data-act="again">Belajar lagi</button></section>`;
 return `<section class="summary"><div><div class="kicker">${session.end===session.deadline?'WAKTU HABIS':'HASIL SIMULASI'}</div>
 <div class="score">${right*5} <small>/ 500</small></div>
 <div>Durasi ${formatTime(session.end-session.start)}</div></div>
 <div class="counts"><div><b>${right}</b>Benar</div><div><b>${wrong}</b>Salah</div><div><b>${empty}</b>Kosong</div></div>
 <div class="summaryActions"><button class="gold" data-act="again">Ulangi latihan</button>${studyLink}</div></section><section class="panel progressPanel">${progressPanel(getRecords())}</section>`;
}
function subset(){
 return indexes.filter(i=>(!topic||questionAt(session,i).topic===topic) && (filter==='all'||filter===outcome(i)||(filter==='flagged'&&session.flags[i])));
}
function grid(list,current,done){
 return list.map(i=>{
  const picked=session.answers[i]!==null;
  const flag=session.flags[i];
  const status=done||studying?outcome(i):picked?'answered':'blank';
  const label={correct:'benar',wrong:'salah',blank:'kosong',answered:'terjawab'}[status];
  return `<button data-act="jump" data-num="${i}" class="num ${status}${flag&&!done?' flagged':''}${current===i?' current':''}" aria-label="Soal ${i+1}, ${label}${flag?', ragu-ragu':''}" ${i===current?'aria-current="true"':''}>${i+1}</button>`;
 }).join('');
}
function examMap(){
 const answered=session.answers.filter(a=>a!==null).length;
 const flagged=session.flags.filter(Boolean).length;
 return `<div class="row"><h3>Navigasi soal</h3><b>${answered}/${total}</b></div>
 <div class="bar"><div style="width:${100*answered/total}%"></div></div>
 <div class="legend">${studying?`<span style="--dot:var(--green)">Benar ${indexes.filter(i=>outcome(i)==='correct').length}</span><span style="--dot:var(--red)">Salah ${indexes.filter(i=>outcome(i)==='wrong').length}</span>`:`<span style="--dot:var(--green)">Dijawab ${answered}</span>`}<span style="--dot:#c9d6df">Kosong ${total-answered}</span><span style="--dot:#f5b433">Ragu-ragu ${flagged}</span></div>
 <div class="grid">${grid(indexes,session.position,false)}</div>
 <div class="sideEnd"><button data-act="empty" ${answered===total?'disabled':''}>Cari soal kosong</button>
 <button class="end" data-act="ask">${studying?'Selesaikan belajar':'Selesaikan ujian'}</button>
 ${studying?'':`<button class="plain" data-act="history">Riwayat nilai</button>
 ${studyLink}<small class="muted">Waktu simulasi tetap berjalan jika kamu membuka mode belajar.</small>`}</div>`;
}
function selectFilter(id,caption,options,value){
 return `<select aria-label="${caption}" id="${id}">${options.map(([key,label])=>`<option value="${key}" ${key===value?'selected':''}>${label}</option>`).join('')}</select>`;
}
function reviewMap(list){
 const statuses=[['all','Semua jawaban'],['wrong','Jawaban salah'],['blank','Belum dijawab'],['flagged','Ragu-ragu'],['correct','Jawaban benar']];
 const rows=focusTopic?[]:topics.map(t=>{
  const right=indexes.filter(i=>questionAt(session,i).topic===t&&outcome(i)==='correct').length;
  return `<div class="row"><span>${t}</span><b>${right} / 10</b></div>`;
 });
 return `<div class="row"><h3>Filter pembahasan</h3><b>${list.length} soal</b></div>
 ${selectFilter('status','Status jawaban',statuses,filter)}
 ${focusTopic?'':selectFilter('topic','Topik soal',[['','Semua topik'],...topics.map(t=>[t,t])],topic)+
 '<details><summary>Jumlah benar per topik</summary>'+rows.join('')+'</details>'}
 <div class="grid">${grid(list,reviewIndex,true)}</div>
 <div class="legend"><span style="--dot:var(--green)">Benar</span><span style="--dot:var(--red)">Salah</span><span style="--dot:#c9d6df">Kosong</span></div>`;
}
function termsBar(q,done){
 const matches=kamusSKB.relevant(q,done);
 const names=matches.slice(0,3).map(e=>e.name).join(', ');
 const more=matches.length>3?' +'+(matches.length-3):'';
 return `<button class="termsBar" data-act="terms">${icon('book',19)}<b>${matches.length?'Istilah soal':'Kamus SKB'}</b>${names?'<span>'+names+more+'</span>':''}<span class="seeTerms">Buka</span></button>`;
}
function canExplain(current){
 return Boolean(session.end)||(studying&&session.answers[current]!==null);
}
function openGlossary(fromQuestion){
 const active=session&&!session.end;
 const current=session?.end?reviewIndex:session?.position;
 const context=fromQuestion?kamusSKB.relevant(questionAt(session,current),canExplain(current)):[];
 const hint=active&&!studying?'<div class="termHint">Waktu latihan tetap berjalan.</div>':'';
 dialog.classList.add('glossary');
 dialog.innerHTML=`<div class="row"><h2 id="dialogTitle">Kamus SKB</h2><button data-act="close">Tutup</button></div>
 ${hint}<input type="search" id="termSearch" autocomplete="off" aria-label="Cari istilah atau kepanjangan" placeholder="Cari istilah, misalnya PIB atau invoice">
 <div class="row termTools"><span role="status" id="termStatus"></span>${context.length?'<button class="plain" id="termScope"></button>':''}</div>
 <div id="termResults" tabindex="0" role="region" aria-label="Daftar istilah"></div>`;
 const input=$('#termSearch'),results=$('#termResults'),scope=$('#termScope');
 let related=context.length>0;
 function refresh(){
  const query=input.value.trim();
  const entries=query?kamusSKB.search(query):related?context:kamusSKB.entries;
  $('#termStatus').textContent=query?entries.length+' hasil':related?entries.length+' istilah di soal ini':entries.length+' istilah';
  if(scope)scope.textContent=related&&!query?'Semua istilah':'Istilah soal ini';
  results.innerHTML=entries.map(e=>`<article><h3>${e.name}</h3><strong>${e.full}</strong><p>${e.meaning}</p></article>`).join('')||'<p>Tidak ditemukan. Coba kata yang lebih pendek.</p>';
  results.scrollTop=0;
 }
 input.oninput=refresh;
 if(scope)scope.onclick=()=>{related=input.value.trim()?true:!related;input.value='';refresh()};
 refresh();
 dialog.showModal();
}


function questionPanel(list,current,done){
 if(!list.length)return '<h2>Tidak ada soal dengan filter ini</h2><div class="sideEnd"><button data-act="resetFilter">Tampilkan semua pembahasan</button></div>';
 const q=questionAt(session,current);
 const choice=session.answers[current],flag=session.flags[current];
 const explain=canExplain(current);
 const options=q.choices.map(({label,reason},i)=>{
  const selected=choice===i;
  const letter=`<span class="letter">${letters[i]}</span>`;
  if(!explain)return `<button class="answer ${selected?'selected':''}" data-act="pick" data-num="${i}" aria-pressed="${selected}">${letter}<span>${label}</span></button>`;
  const right=q.key===i;
  return `<div class="answer feedback ${right?'correct':selected?'wrong':''}">${letter}<span><small>${right?'Benar':'Salah'}${selected?' · Jawabanmu':''}</small><strong>${label}</strong><span class="reason">${reason}</span></span></div>`;
 }).join('');
 const pos=list.indexOf(current);
 const last=pos===list.length-1;
 const flagButton=`<button data-act="flag" class="flag ${flag?'active':''}" aria-pressed="${flag}">${icon('flag',17)} Ragu-ragu</button>`;
 const result=done?`<p class="muted">${q.topic}${flag?' · Ditandai ragu-ragu':''}</p><h3>Jawabanmu ${choice===null?'kosong':letters[choice]} &nbsp; · &nbsp; Kunci ${letters[q.key]}</h3>`:'';
 const studyTitle=studying&&!done?'<div class="studyTitle">'+icon('book',19)+'Mode belajar <span>Tanpa timer</span></div>':'';
 let feedback='';
 if(studying&&!done){
  const correct=choice===q.key;
  feedback=explain?`<div class="verdict ${correct?'correct':'wrong'}" id="verdict" tabindex="-1" role="status">
   <h3>${correct?'Benar!':'Belum tepat.'} Jawabanmu ${letters[choice]} · Kunci ${letters[q.key]}</h3>
   <p>${q.topic} · Pembahasan tiap pilihan</p></div>`:
   '<p class="muted studyHint">Pilih satu jawaban untuk membuka pembahasan A–D. Pilihanmu langsung dikunci.</p>';
 }
 return `${studyTitle}${focusTopic?'<p class="focusName">'+focusTopic+'</p>':''}<div class="row"><h2>Soal ${current+1} <span>/ ${total}</span></h2>${done?'':flagButton}</div>${result}
 ${q.story?`<section class="dossier"><small>STUDI KASUS · ${q.step+1} DARI 2</small><h3>${q.title}</h3><p>${q.story}</p></section>`:''}
 <p class="prompt">${q.task||q.prompt}</p>${termsBar(q,explain)}${feedback}${options}
 ${explain?`<a href="${q.ref}" target="_blank" rel="noopener noreferrer">Baca rujukan materi</a>`:''}
 <div class="navbox">
 <button data-act="prev" ${pos===0?'disabled':''}>Sebelumnya</button>
 ${done||studying?'':'<button class="plain" data-act="clear" '+(choice===null?'disabled':'')+'>Hapus pilihan</button>'}
 ${last&&!done?'<button class="primary" data-act="ask">Selesai</button>':`<button class="primary" data-act="next" ${last?'disabled':''}>Selanjutnya</button>`}
 </div>`;
}
function render(){
 if(choosing){topicMenu();return}
 if(!session){intro();return}
 if(!studying&&!session.end&&Date.now()>=session.deadline){finish();return}
 const done=Boolean(session.end);
 const list=done?subset():indexes;
 const current=done?reviewIndex:session.position;
 const mapButton=`<button class="mobile" data-act="map">${done?'Filter':'Nomor'}</button>`;
 if(studying)tools.innerHTML='<a class="studyBack" href="?mode=belajar">Pilih topik</a>'+mapButton+(done?'<button class="desktop" data-act="top">Rangkuman</button>':'<button class="desktop" data-act="ask">Selesai</button>');
 else if(done)tools.innerHTML=mapButton+'<button data-act="top">Lihat skor</button>';
 else if(!$('#time')){
  tools.innerHTML=`<div class="flex" id="timer" role="timer" aria-label="Sisa waktu">${icon('clock',18)}<span id="time"></span></div>${mapButton}<button class="desktop" data-act="ask">Selesai</button>`;
 }
 view.innerHTML=`${done?summary():''}<div class="exam"><section class="panel question" id="question">${questionPanel(list,current,done)}</section><aside class="panel sidebar" id="map">${done?reviewMap(list):examMap()}</aside></div>`;
 if(done){
  const plot=$('.plotWindow');
  if(plot)plot.scrollLeft=plot.scrollWidth;
 }
 tick();
}
function jump(i){
 if(!indexes.includes(i))return;
 if(session.end)reviewIndex=i;
 else {session.position=i;save()}
 render();
 $('#question').scrollIntoView({block:'start'});
}
function changeFilter(){
 reviewIndex=subset()[0]??-1;
 render();
 $('#question').scrollIntoView({block:'start'});
}
document.addEventListener('change',event=>{
 if(event.target.id==='status')filter=event.target.value;
 else if(event.target.id==='topic')topic=event.target.value;
 else return;
 changeFilter();
});
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-act]');
 if(!button)return;
 const action=button.dataset.act;
 const num=Number(button.dataset.num);
 if(session&&!studying&&!session.end&&Date.now()>=session.deadline){finish();return}
 switch(action){
 case 'history':openHistory();return;
 case 'dictionary':openGlossary(false);return;
 case 'terms':openGlossary(true);return;
 case 'help':
  showModal('Panduan SKB CAT','<ul><li>Mode belajar tidak memakai timer. Pilihan pertama langsung dikunci dan pembahasan tiap opsi terbuka. Kembali ke CAT untuk keluar, lalu buka Mode belajar lagi di browser yang sama untuk melanjutkan.</li><li>Pilih topik untuk berlatih 20 soal per sesi. Progres tiap topik disimpan terpisah. Simulasi dan belajar semua topik mengambil 100 soal secara acak dari 1.200 soal, masing-masing 10 soal per topik. Soal tidak berulang selama satu putaran 12 sesi di browser yang sama.</li><li>Setiap studi kasus baru memiliki dua pertanyaan berurutan. Tombol Istilah soal menampilkan kepanjangan dan arti istilah. Dalam simulasi, waktu tetap berjalan saat kamus terbuka.</li><li>Timer dimulai saat kamu menekan Mulai simulasi. Urutan soal dan pilihan A–D tetap sama sampai sesi berakhir.</li><li>Pilih A–D, lalu tekan Selanjutnya. Klik nomor untuk berpindah langsung. Titik hijau pada nomor kuning berarti sudah dijawab.</li><li>Jawaban disimpan di browser ini. Waktu simulasi tetap berjalan saat tab ditutup.</li><li>Gunakan tarif dan kurs pada soal. Jika tidak disebutkan, gunakan ketentuan yang dirujuk dalam modul. Abaikan pembulatan dan pungutan tambahan.</li><li>Tekan Selesai untuk mengunci jawaban dan membuka hasil.</li></ul>',cancel);return;
 case 'close':dialog.close();return;
 case 'again':
  if(studying){
   showModal('Mulai sesi belajar baru?', `<p>Rangkuman ini akan diganti dengan ${total} soal acak baru tanpa timer. Riwayat nilai simulasi tetap tersimpan.</p>`,cancel+'<button data-act="start" class="primary">Mulai belajar</button>');return;
  }
  showModal('Ulangi latihan?', '<p>Skor saat ini tetap ada di riwayat. Pembahasan sesi ini akan diganti. Sistem akan memilih 100 soal acak dari bank 1.200 soal dan mengacak pilihan A–D. Waktu latihan kembali ke 90 menit.</p>',cancel+'<button data-act="start" class="primary">Mulai lagi</button>');return;
 case 'start':
  dialog.close();
  session=createSession(Date.now(),session,studying);
  save();render();window.scrollTo(0,0);return;
 case 'ask':askFinish();return;
 case 'finish':finish();return;
 case 'map':$('#map').scrollIntoView();return;
 case 'top':window.scrollTo(0,0);return;
 case 'jump':jump(num);return;
 case 'resetFilter':filter='all';topic='';changeFilter();return;
 case 'prev':
 case 'next':{
  const list=session.end?subset():indexes;
  const pos=list.indexOf(session.end?reviewIndex:session.position);
  jump(list[pos+(action==='prev'?-1:1)]);return;
 }
 }
 if(session.end)return;
 const i=session.position;
 if(action==='empty'){
  const order=indexes.slice(i+1).concat(indexes.slice(0,i+1));
  jump(order.find(n=>session.answers[n]===null));return;
 }
 if(studying&&session.answers[i]!==null&&(action==='pick'||action==='clear'))return;
 if(action==='pick')session.answers[i]=num;
 if(action==='clear')session.answers[i]=null;
 if(action==='flag')session.flags[i]=!session.flags[i];
 save();
 render();
 if(studying&&action==='pick'){
  const verdict=$('#verdict');
  verdict.focus({preventScroll:true});
  verdict.scrollIntoView({block:'start'});
  return;
 }
 if(event.detail===0){
  const selector=action==='flag'?'.flag':'.answer[data-num="'+(num||0)+'"]';
  $(selector)?.focus({preventScroll:true});
 }
});
function syncSession(){
 session=loadSession();
 dialog.close();
 filter='all';topic='';reviewIndex=0;
 render();
}
window.addEventListener('storage',event=>{
 if(choosing&&event.key?.startsWith('ruangCAT.skb100.'))topicMenu();
 else if(event.key===key)syncSession();
});
window.addEventListener('pageshow',event=>{
 // Halaman yang dipulihkan dari cache bisa tertinggal dari tab lain.
 if(event.persisted&&(choosing||read()))syncSession();
});
render();
if(!studying){
 document.addEventListener('visibilitychange',tick);
 window.addEventListener('pageshow',tick);
 setInterval(tick,250);
}
