'use strict';
const topics = [
  ['Ketelitian dan konsentrasi','Cocokkan kode, cari angka yang berbeda, dan periksa urutan data.'],
  ['Penalaran angka','Lengkapi deret dan hitung perbandingan, waktu, atau persentase.'],
  ['Verbal, logika, dan instruksi','Cari padanan kata, pahami instruksi, dan tarik kesimpulan singkat.'],
  ['Figural dan spasial','200 soal bergambar per tingkat, dari arah panah hingga lipatan kertas.'],
  ['Kepribadian dan kebiasaan kerja','Refleksikan cara kerja, komunikasi, dan respons saat tertekan.']
];
function shuffle(items) {
  const result = [...items];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
// Paket lengkap dan latihan per bagian memakai dua rotasi terpisah.
const params=window.location?new URLSearchParams(window.location.search):null;
const study=params?.get('mode')==='belajar';
const part=params?.get('bagian');
const studyMode=part==='semua'?-2:/^[0-4]$/.test(part)?Number(part):null;
const choosing=study&&studyMode===null;
const studyDifficulty=tingkatPs.get(params?.get('tingkat')).id;
const studyKey=(m,d=studyDifficulty)=>'ruangCAT.psikotes.belajar.'+(d==='sedang'||m===4?'':d+'.')+m;
const studyUrl=(m,d)=>'psikotes.html?mode=belajar&tingkat='+d+(m==null?'':'&bagian='+(m===-2?'semua':m));
const studyHome='<a class="psBack" href="psikotes.html?mode=belajar&amp;tingkat=' +studyDifficulty+'">Pilih bagian</a>';
function rotationKey(full,difficulty){
  const prefix=study?'belajar.':full?'':'waktu.';
  return 'ruangCAT.psikotes.'+prefix+difficulty+(full?'.lengkap':'.bagian20');
}
const presets=[
  {name:'Cepat',full:25,part:10,seconds:24},
  {name:'Sedang',full:50,part:20,seconds:36},
  {name:'Lama',full:100,part:40,seconds:45}
];
function formatFor(mode,level=1){
  const preset=presets[level];
  const count=mode===-2?preset.full:preset.part;
  return {...preset,count,minutes:count*preset.seconds/60};
}
const sectionSizeFor=full=>full?10:20;
function loadDecks(full,difficulty='sedang'){
  const bank=tingkatPs.get(difficulty).bank;
  const empty=()=>bank.map(()=>({deck:[],cursor:0}));
  try{
    const data=JSON.parse(localStorage.getItem(rotationKey(full,difficulty)));
    if(!Array.isArray(data)||data.length!==bank.length)return empty();
    const valid=data.every((r,t)=>{
      // Bank lama mempunyai 100 soal pertama yang sama di setiap bagian.
      const size=r?.deck?.length===100?100:bank[t].length;
      return r && Array.isArray(r.deck) && (r.deck.length===size||!r.deck.length) &&
        new Set(r.deck).size===r.deck.length && r.deck.every(i=>Number.isInteger(i)&&i>=0&&i<size) &&
        Number.isInteger(r.cursor)&&r.cursor>=0&&r.cursor<=r.deck.length&&r.cursor%(study?sectionSizeFor(full):sectionSizeFor(full)/2)===0 &&
        (!full || r.cursor===data[0].cursor);
    });
    return valid?data:empty();
  }catch{warning();return empty();}
}
function newDeck(pool,size,avoid){
  const groups=new Map();
  pool.forEach((q,id)=>{
    if(!groups.has(q.group))groups.set(q.group,[]);
    groups.get(q.group).push(id);
  });
  // Sebar variasi satu pola ke sesi berbeda sebelum mengacak urutan setiap sesi.
  const batches=Array.from({length:pool.length/size},()=>[]);
  let pos=0;
  for(const ids of shuffle([...groups.values()])){
    for(const id of shuffle(ids))batches[pos++%batches.length].push(id);
  }
  const group=id=>pool[id].group;
  // Saat berganti putaran, hindari soal dari sesi terakhir.
  const front=4; // Lindungi sesi yang melintasi putaran dan satu sesi panjang sesudahnya.
  for(const batch of batches.slice(0,front)){
    for(const [i,id] of batch.entries()){
      if(!avoid.has(id))continue;
      for(const other of shuffle(batches.slice(front))){
        const j=other.findIndex(v=>!avoid.has(v) && (group(v)===group(id) ||
          (!batch.some(x=>group(x)===group(v)) && !other.some(x=>group(x)===group(id)))));
        if(j<0)continue;
        [batch[i],other[j]]=[other[j],batch[i]];
        break;
      }
      // Utamakan soal baru bila tak ada pertukaran yang mempertahankan pola.
      if(avoid.has(batch[i])){
        const other=batches.slice(front).find(row=>row.some(v=>!avoid.has(v)));
        const j=other.findIndex(v=>!avoid.has(v));
        [batch[i],other[j]]=[other[j],batch[i]];
      }
    }
  }
  return shuffle(batches.slice(0,front)).concat(shuffle(batches.slice(front))).flatMap(shuffle);
}
// Pertahankan urutan, opsi, dan jawaban lima soal lama pada sesi aktif.
function expandStudy(){
  const pool=bankSedang[studyMode],size=sectionSizeFor(false);
  const rotation=loadDecks(false);
  const prefix=session.items.map(q=>pool.findIndex(p=>p.prompt===q.prompt));
  if(prefix.includes(-1))return;
  const groups=new Set(prefix.map(id=>pool[id].group));
  const deck=newDeck(pool,size,new Set(prefix));
  const extra=deck.slice(0,size).filter(id=>!groups.has(pool[id].group)).slice(0,size-prefix.length);
  const first=[...prefix,...extra];
  rotation[studyMode]={deck:first.concat(deck.filter(id=>!first.includes(id))),cursor:first.length};
  session.items.push(...extra.map(id=>makeItem(pool[id])));
  session.answers.push(...extra.map(()=>null));
  try{localStorage.setItem(rotationKey(false,'sedang'),JSON.stringify(rotation));}catch{warning();}
  save();
}
function makeItem(q){
  if(q.key===null)return {...q,options:[...q.options]};
  const options=shuffle(q.options);
  return {...q,options,key:options.indexOf(q.options[q.key])};
}
function draw(topic,size,state,blockSize,bank){
  const pool=bank[topic];
  if(state.deck.length===100&&pool.length===200){
    // Pertahankan seluruh awalan yang telah dibagikan di browser ini.
    const prefix=state.deck.slice(0,state.cursor);
    const seen=new Set(prefix);
    const rest=pool.map((_,i)=>i).filter(i=>!seen.has(i));
    const order=newDeck(rest.map(i=>pool[i]),blockSize,new Set());
    state.deck=prefix.concat(order.map(i=>rest[i]));
  }
  // Semua durasi memakai urutan yang sama. Habiskan sisa putaran dulu.
  const ids=[];
  while(ids.length<size){
    if(state.cursor===state.deck.length){
      const avoid=new Set(state.deck.slice(-2*blockSize));
      const last=new Set((session?.items??[]).filter(q=>q.topic===topic).map(q=>q.prompt));
      pool.forEach((q,id)=>{if(last.has(q.prompt))avoid.add(id);});
      state.deck=newDeck(pool,blockSize,avoid);
      state.cursor=0;
    }
    const end=Math.min(state.deck.length,state.cursor+size-ids.length);
    ids.push(...state.deck.slice(state.cursor,end));
    state.cursor=end;
  }
  return ids.map(id=>makeItem(pool[id]));
}
function build(selected,level=1,difficulty='sedang'){
  const bank=tingkatPs.get(difficulty).bank;
  const full=selected===-2;
  const rotation=loadDecks(full,difficulty);
  const sections=full?topics.map((_,i)=>i):[selected];
  const size=formatFor(selected,level).count/sections.length;
  const items=sections.flatMap(topic=>draw(topic,size,rotation[topic],sectionSizeFor(full),bank));
  try{localStorage.setItem(rotationKey(full,difficulty),JSON.stringify(rotation));}catch{warning();}
  return items;
}

const storageKey=study?studyKey(studyMode):'ruangCAT.psikotes.v1';
const view=document.querySelector('#view');
const tools=document.querySelector('#tools');
const dialog=document.querySelector('#dialog');
let session;

function warning(){
  document.querySelector('#warning').textContent='Penyimpanan browser tidak tersedia. Jika halaman ditutup, sesi dan urutan soal bisa hilang.';
}
function save(){
  try{ localStorage.setItem(storageKey,JSON.stringify(session)); }catch{ warning(); }
}
function studyMenu(){
  tools.innerHTML='<a class="psBack" href="psikotes.html">Menu Psikotes</a>';
  function card(mode,name){
    let saved;
    try{saved=JSON.parse(localStorage.getItem(studyKey(mode)))}catch{warning()}
    const count=saved?.done?saved.items.length:mode===-2?50:sectionSizeFor(false);
    const answered=saved?.answers.filter(a=>a!==null).length||0;
    const label=saved?.done?'Lihat hasil':saved?'Lanjutkan':'Mulai';
    return `<a class="koranLink" href="${studyUrl(mode,studyDifficulty)}">${name}<span class="muted">${label} · ${saved?answered+' dari '+count+' dijawab':count+' soal'}</span></a>`;
  }
  view.innerHTML=`<section class="panel"><h2>Mode belajar · Psikotes</h2>
    <p class="psNote">Tanpa timer. Pilihan pertama dikunci dan pembahasan langsung muncul. Bagian kepribadian berisi bahan refleksi.</p>
    ${tingkatPs.picker(studyDifficulty)}
    <div class="practiceList">${card(-2,'Semua bagian')}${topics.map(([name],i)=>card(i,name)).join('')}</div>
    <p class="muted">Progres belajar tiap tingkat disimpan terpisah di browser ini. Latihan kepribadian sama untuk semua tingkat.</p></section>`;
}
function menu(){
  const sectionSize=bankSedang[0].length;
  const bankSize=bankSedang.reduce((sum,part)=>sum+part.length,0);
  tools.innerHTML=session?.done?'<button data-action="review">Hasil terakhir</button>':'';
  view.innerHTML=`<section class="hero"><img src="pelabuhan.svg" alt=""><div class="heroText">
    <div class="kicker">BEA CUKAI · SMA / SEDERAJAT</div>
    <h1>Simulasi Psikotes</h1>
    <p>Petugas Lalu Lintas Barang Impor, Ekspor, dan Barang Kena Cukai</p>
    <div class="psStart"><button class="gold" data-action="choose" data-index="-2">Mulai simulasi</button>
    <a class="psLearn" href="psikotes.html?mode=belajar">Mode belajar</a>
    <span>25–100 soal · 10–75 menit</span><span>Tanpa timer</span></div></div></section>
    <a class="intensiveEntry" href="intensif.html"><span><strong>Simulasi Intensif</strong><small>8 subtes · 135 menit · 295 soal + Tes Koran</small></span><b>Buka →</b></a>
    <section class="psSections"><div class="row" style="flex-wrap:wrap"><h2>Latihan per bagian</h2><a href="#psProgress">Grafik dan riwayat</a></div>
    <p class="muted">Pilih bagian, tingkat kesulitan, dan durasi · 10–40 soal dalam 4–30 menit</p>
    <div class="psRotation"><strong>${bankSize.toLocaleString('id-ID')} soal per tingkat</strong><span>Mudah, Sedang, atau Sulit. Tiap tingkat punya putaran sendiri. Latihan per bagian berisi ${sectionSize} soal per putaran.</span></div>
    <div class="practiceList">${topics.map(([name,hint],i)=>`<button data-action="choose" data-index="${i}">${name}<span class="muted">${hint}</span></button>`).join('')}
      <a class="koranLink" href="tes-koran.html">Tes Koran<span class="muted">Latihan terpisah · Pilih 1–15 menit dan pantau konsistensi tiap interval.</span></a>
    </div></section>
    <section id="psProgress" class="panel"></section>
    <div class="psContext"><h3>Tentang latihan ini</h3>
    <p>Soal disusun untuk latihan mandiri dengan konteks pelayanan dan pengawasan barang. Lima bagian, waktu, dan cara penilaian adalah rancangan latihan. Rincian soal resmi untuk jabatan ini belum terverifikasi.</p>
    <p>Skor hanya mencakup soal objektif. Jawaban kepribadian digunakan untuk refleksi. Hasil latihan tidak menentukan kelulusan seleksi.</p>
    <a href="https://www.beacukai.go.id/faq-cpns-2026" target="_blank" rel="noopener">FAQ rekrutmen DJBC 2026</a> · <a href="https://rekrutmen.kemenkeu.go.id/api/Pengumuman/DokumenPengumuman/fc64ddd7-7a0d-40a1-9f47-07e5f11396ef#page=8" target="_blank" rel="noopener">Pengumuman Kemenkeu, hlm. 8</a></div>
    <footer>Timer tetap berjalan saat halaman ditutup. Riwayat nilai tersimpan di browser ini. Pembahasan lengkap tersedia untuk sesi terakhir.</footer>`;
  progressPs.mount();
  window.scrollTo(0,0);
}
function chooseDuration(mode,repeat=false){
  if(mode!==-2&&!topics[mode])return;
  const title=mode===-2?'Simulasi lengkap':topics[mode][0];
  const options=presets.map((preset,i)=>{
    const {count,minutes}=formatFor(mode,i);
    return `<label class="psDuration">
      <input type="radio" name="duration" value="${i}" ${i===(repeat?session.level??1:1)?'checked':''}>
      <span><b>${preset.name}</b><small>${preset.seconds} detik per soal</small></span>
      <span>${count} soal<b>${minutes} menit</b></span>
    </label>`;
  }).join('');
  const preferred=repeat?tingkatPs.of(session)?.id:'sedang';
  dialog.innerHTML=`<h2 id="dialogTitle">${title}</h2>
    ${mode===4?'<p>Refleksi kepribadian sama di semua tingkat dan tidak dinilai benar atau salah.</p>':tingkatPs.picker(preferred)}
    <h3>Durasi latihan</h3>
    <div role="radiogroup" aria-label="Durasi latihan">${options}</div>
    <p class="muted" id="remaining"></p>
    <p class="muted">Timer dimulai saat kamu menekan Mulai dan berlaku untuk seluruh sesi.</p>
    <div class="flex"><button data-action="cancel">Kembali</button>
    <button class="primary" data-action="begin" data-index="${mode}">Mulai</button></div>`;
  const remaining=dialog.querySelector('#remaining');
  function showCount(){
    const difficulty=mode===4?'sedang':tingkatPs.read(dialog);
    const full=mode===-2;
    const size=tingkatPs.get(difficulty).bank[0].length;
    const cursor=loadDecks(full,difficulty)[full?0:mode].cursor;
    remaining.textContent=(size-cursor%size)*(full?topics.length:1)+' soal tersisa di putaran ini.';
  }
  dialog.onchange=showCount;
  showCount();
  dialog.showModal();
}
function start(selected,level=1,difficulty=study?studyDifficulty:'sedang'){
  if(selected!==-2&&!topics[selected])return menu();
  const mode=selected;
  if(study||!presets[level])level=1;
  if(mode===4)difficulty='sedang';
  const items=build(mode,level,difficulty);
  const startTime=Date.now();
  session={items,bankVersion:tingkatPs.get(difficulty).version,difficulty:mode===4?null:difficulty,mode,level,startTime,deadline:study?null:startTime+items.length*presets[level].seconds*1000,answers:items.map(()=>null),index:0,done:false};
  save();
  render();
  window.scrollTo(0,0);
}
function status(i){
  const item=session.items[i], answer=session.answers[i];
  if(answer===null)return 'Kosong';
  if(item.key===null)return 'Diisi';
  return item.key===answer?'Benar':'Salah';
}
function sessionLabel(){
  const tag=session.mode===4||!tingkatPs.of(session)?tingkatPs.label(session):'Tingkat '+tingkatPs.label(session);
  if(study)return tag+' · Tanpa timer';
  const label=presets[session.level]?.name;
  return tag+' · '+(label?'Durasi '+label+' · ':'')+session.items.length+' soal · '+(session.deadline-session.startTime)/60000+' menit';
}
function result(){
  const {items,answers}=session;
  const total=items.filter(q=>q.key!==null).length;
  const right=items.filter((_,i)=>status(i)==='Benar').length;
  const blank=answers.filter(x=>x===null).length;
  const details=topics.map(([name],topic)=>{
    const indices=items.map((q,i)=>q.topic===topic?i:-1).filter(i=>i>=0);
    if(!indices.length)return '';
    const value=indices.filter(i=>status(i)===(topic===4?'Diisi':'Benar')).length;
    return `<button data-action="jump" data-index="${indices[0]}" aria-pressed="${items[session.index].topic===topic}">${name}<span class="muted">${value} dari ${indices.length} ${topic===4?'diisi · refleksi':'benar'}</span></button>`;
  }).join('');
  return `<section class="panel psReview"><div class="row"><h2>${total?'Skor latihan · '+right+' / '+total+' ('+(100*right/total).toLocaleString('id-ID',{maximumFractionDigits:1})+'%)':'Refleksi kebiasaan kerja'}</h2>${study?'<button data-action="repeat">Belajar lagi</button>':'<button data-action="menu">Pilih latihan</button>'}</div>
    <p>${session.mode===4?'':tingkatPs.label(session)+' · '}${session.timeout?'Waktu habis. ':''}${answers.length-blank} terjawab · ${blank} kosong${study?' · Terpisah dari skor simulasi':' · Durasi '+clock(session.end-session.startTime)}</p>
    ${items.some(q=>q.key===null)?'<p class="muted">Jawaban kepribadian hanya digunakan untuk refleksi dan tidak dihitung dalam skor.</p>':''}
    <div class="practiceList">${details}</div><div class="psQuick">${study?studyHome:'<a href="#psProgress">Grafik dan riwayat</a>'}<a href="#question">Lihat pembahasan</a></div></section>`;
}
function panel(){
  const {items,index,answers,done}=session;
  const q=items[index],answer=answers[index],reflection=q.key===null;
  const reveal=done||(study&&answer!==null);
  const choices=q.options.map((label,i)=>{
    const selected=i===answer;
    const content=`<span class="letter">${'ABCDE'[i]}</span><span class="${q.topic===0?'psCode':q.topic===3?'psVisual':''}">${label}</span>`;
    if(!reveal)return `<button class="answer ${selected?'selected':''}" data-action="pick" data-index="${i}" aria-pressed="${selected}">${content}</button>`;
    if(reflection)return '';
    return `<div class="answer feedback ${i===q.key?'correct':selected?'wrong':''}">${content}<small>${i===q.key?'Kunci ':''}${selected?'Jawabanmu':''}</small></div>`;
  }).join('');
  const change=!done&&!session.difficulty&&session.bankVersion!==3&&session.mode!==4&&session.mode!==-1?
    '<div class="psSwitch">Paket lama masih aktif.<button data-action="switch">Ganti ke tingkat sedang</button></div>':'';
  return `${change}<strong class="psBadge">${sessionLabel()}</strong><h2>${done?'Pembahasan':'Soal'} ${index+1} <span>/ ${items.length}</span></h2>
    <p class="muted">${topics[q.topic][0]}</p>
    ${reflection&&!reveal?'<p class="psNote">Pilih sesuai kebiasaanmu sehari-hari. Bagian ini tidak memiliki jawaban benar atau salah.</p>':''}
    <div class="prompt">${q.prompt}</div>
    ${reveal?`<h3 id="psFeedback" tabindex="-1" role="status">${reflection?'Pilihanmu · '+(q.options[answer]??'Kosong'):status(index)+' · Kunci '+ 'ABCD'[q.key]}</h3>`:study?'<p class="muted psHint">Pilihan pertama langsung dikunci.</p>':''}
    ${q.topic===3&&q.prompt.includes('class="hFig"')?'<div class="hChoices">'+choices+'</div>':choices}
    ${reveal?`<div class="psNote"><b>${reflection?'Bahan refleksi':'Cara menjawab'}</b><p>${q.reason}</p></div>`:''}
    <div class="navbox"><button data-action="jump" data-index="${index-1}" ${index===0?'disabled':''}>Sebelumnya</button>
    ${index<items.length-1?`<button class="primary" data-action="jump" data-index="${index+1}">Selanjutnya</button>`:done?study?studyHome:'<button class="primary" data-action="menu">Pilih latihan</button>':'<button class="primary" data-action="ask">Selesai</button>'}</div>`;
}
function navigation(){
  const {items,answers,index,done}=session;
  const buttons=items.map((q,i)=>{
    const state=done||study?status(i):answers[i]===null?'Kosong':'Diisi';
    const color={Benar:'correct',Salah:'wrong',Diisi:'answered',Kosong:''}[state];
    return `<button class="num ${color} ${i===index?'current':''}" aria-label="Soal ${i+1}, ${state}" data-action="jump" data-index="${i}">${i+1}</button>`;
  }).join('');
  const currentTopic=items[index].topic;
  const topicNav=session.mode<0?`<div class="psJump">${topics.map(([name],t)=>{
    const first=items.findIndex(q=>q.topic===t);
    if(first<0)return '';
    const section=items.filter(q=>q.topic===t);
    const answered=items.filter((q,i)=>q.topic===t&&answers[i]!==null).length;
    return `<button data-action="jump" data-index="${first}" aria-pressed="${currentTopic===t}">${['Ketelitian','Angka','Verbal dan logika','Figural dan spasial','Kepribadian'][t]} <span>${answered}/${section.length}</span></button>`;
  }).join('')}</div>`:'';
  return `<h3>${done?'Pilih pembahasan':'Navigasi soal'}</h3><p class="muted">${answers.filter(a=>a!==null).length} dari ${items.length} terjawab</p>
    ${topicNav}<div class="psGrid ${items.length>25?'psLarge':''}">${buttons}</div>${done&&session.mode===-1?'<button data-action="menu">Pilih latihan</button>':done?'<button data-action="repeat">Ulangi latihan</button>':'<button data-action="ask">Selesaikan latihan</button>'}`;
}
function render(){
  tools.innerHTML=study?studyHome+(session.done?'<a href="#view">Hasil</a>':'<button data-action="ask">Selesai</button>'):session.done?'<button data-action="menu">Menu Psikotes</button>':'<div id="timer" role="timer" aria-label="Sisa waktu"></div><button data-action="ask">Selesai</button>';
  const existing=document.querySelector('#psProgress');
  view.innerHTML=(session.done?result()+(study?'':'<section id="psProgress" class="panel"></section>'):'')+`<div class="exam"><section id="question" class="panel question" style="scroll-margin-top:88px">${panel()}</section><aside class="panel">${navigation()}</aside></div>`;
  if(session.done&&!study){
    if(existing?.dataset?.ready==='review')document.querySelector('#psProgress').replaceWith(existing);
    else {
      progressPs.mount();
      document.querySelector('#psProgress').dataset.ready='review';
    }
  }
  tick();
}
function clock(ms){
  const seconds=Math.ceil(ms/1000);
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function finish(){
  if(session.done)return;
  dialog.close();
  session.done=true;
  session.timeout=!study&&Date.now()>=session.deadline;
  session.end=study?Date.now():Math.min(Date.now(),session.deadline);
  session.index=0;
  if(!study){progressPs.reset();progressPs.record(session);}
  save();
  render();
  window.scrollTo(0,0);
}
function tick(){
  if(study||!session||session.done)return;
  const remaining=session.deadline-Date.now();
  if(remaining<=0)return finish();
  const timer=document.querySelector('#timer');
  timer.textContent=clock(remaining);
  timer.classList.toggle('late',remaining<=30000);
}
function confirmAction(repeat){
  if(repeat&&!study)return chooseDuration(session.mode,true);
  dialog.onchange=null;
  const blank=session.answers.filter(a=>a===null).length;
  const note=session.mode===4?'Mulai paket refleksi baru dengan pernyataan berikutnya.':
    'Tingkat yang sama memulai paket baru. Jika berganti tingkat, progres belajar yang sudah ada di tingkat itu akan dibuka.';
  dialog.innerHTML=`<h2 id="dialogTitle">${repeat?'Ulangi latihan?':'Akhiri latihan?'}</h2>
    ${repeat&&session.mode!==4?tingkatPs.picker(studyDifficulty):''}
    <p>${repeat?note:blank+' soal masih kosong. Setelah selesai, jawaban dikunci.'}</p>
    <div class="flex"><button data-action="cancel">Kembali</button><button class="primary" data-action="${repeat?'restart':'finish'}">${repeat?'Mulai lagi':'Lihat hasil'}</button></div>`;
  dialog.showModal();
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-action]');
  if(!button)return;
  if(!study&&session&&!session.done&&Date.now()>=session.deadline)return finish();
  const index=Number(button.dataset.index??-1);
  switch(button.dataset.action){
    case 'choose': return chooseDuration(index);
    case 'begin': {
      const level=Number(dialog.querySelector('input[name="duration"]:checked').value);
      const difficulty=tingkatPs.read(dialog);
      dialog.close();
      return start(index,level,difficulty);
    }
    case 'menu': return menu();
    case 'review': return render();
    case 'pick':
      if(session.done||(study&&session.answers[session.index]!==null))return;
      session.answers[session.index]=index;
      save();
      if(study){
        render();
        const feedback=document.querySelector('#psFeedback');
        feedback.focus({preventScroll:true});
        feedback.scrollIntoView({block:'start'});
        return;
      }
      document.querySelectorAll('.answer').forEach((option,i)=>{
        option.classList.toggle('selected',i===index);
        option.setAttribute('aria-pressed',String(i===index));
      });
      document.querySelector('aside').innerHTML=navigation();
      break;
    case 'jump':
      session.index=index;
      save();
      render();
      document.querySelector('#question').scrollIntoView();
      break;
    case 'switch':
      dialog.innerHTML='<h2 id="dialogTitle">Mulai ulang dengan soal tingkat sedang?</h2><p>Jawaban sesi yang sedang berjalan akan diganti dan tidak masuk riwayat. Nilai sesi yang sudah selesai tetap tersimpan.'+(study?'':' Timer akan dimulai dari awal.')+'</p><div class="flex"><button data-action="cancel">Kembali</button><button class="primary" data-action="restart">Mulai ulang</button></div>';
      return dialog.showModal();
    case 'ask': return confirmAction(false);
    case 'repeat': return confirmAction(true);
    case 'restart': {
      const difficulty=tingkatPs.read(dialog,study?studyDifficulty:'sedang');
      dialog.close();
      if(study&&session.mode!==4&&difficulty!==studyDifficulty){
        window.location.href=studyUrl(session.mode,difficulty);
        return;
      }
      return start(session.mode,session.level,difficulty);
    }
    case 'cancel': return dialog.close();
    case 'finish': return finish();
  }
});
document.addEventListener('change',event=>{
  if(choosing&&event.target.name==='difficulty')
    window.location.href=studyUrl(null,tingkatPs.get(event.target.value).id);
});
try{session=JSON.parse(localStorage.getItem(storageKey));}catch{warning();}
if(study){
  document.title='Mode belajar • Psikotes';
  if(choosing)studyMenu();
  else if(session?.items?.length){
    if(studyMode>=0&&!session.done&&session.items.length===5&&studyDifficulty==='sedang')expandStudy();
    render();
  }
  else start(studyMode);
}else{
  if(session?.done)progressPs.record(session);
  if(session?.items?.length)render();
  else menu();
  setInterval(tick,500);
}
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
