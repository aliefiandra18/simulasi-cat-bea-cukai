const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const load=files=>files.map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const [bankSedang,tingkatPs]=vm.runInNewContext(load(['latihan-psikotes','bank/figural','bank/hots','bank/sedang','bank/mudah','bank/tingkat'])+';[bankSedang,tingkatPs]');
const src=load(['riwayat-psikotes','psikotes']);
const base=src.slice(0,src.indexOf('try{session=JSON.parse'));
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),key:i=>[...store.keys()][i],get length(){return store.size}};
const ctx=()=>{let box={bankSedang,tingkatPs,localStorage:storage,window:{addEventListener(){}},document:{querySelector(){return {}},addEventListener(){}}};
vm.runInNewContext(base+';this.bank=bankSedang;this.next=(m,s,level)=>{session=s;return build(m,level)}',box);return box};
let context=ctx();
const bank=context.bank.flat();assert.equal(new Set(bank.map(q=>q.prompt)).size,1000);
assert.deepEqual(Array.from(context.bank,g=>g.length),[200,200,200,200,200]);
const indexed=new Map(bank.map(q=>[q.prompt,q]));
for(const q of bank){
 assert.equal(q.options.length,q.topic===4?5:4);
 assert.equal(new Set(q.options).size,q.options.length);
 assert(q.reason&&q.reason.length>10);
 assert(q.topic===4?q.key===null:q.key>=0&&q.key<4);
}
let last, cycles=0,patternDupes=0,sessions=0;
for (let mode of [-2,0,1,2,3,4,98,99]){
 store.clear();last=null;context=ctx();
 const recent=Array.from({length:10},()=>[]),seen=Array.from({length:10},()=>new Set());
 for(let j=0;j<500;j++){
  if(j%7===0)context=ctx();
  let m=mode===99?[-2,0,1,2,3,4][Math.floor(Math.random()*6)]:mode===98?j%5:mode;
  const items=context.next(m,last);
  sessions++;
  assert.equal(items.length,m===-2?50:20);
  for(let t=0;t<5;t++)assert.equal(items.filter(q=>q.topic===t).length,m===-2?10:t===m?20:0);
  assert.equal(new Set(items.map(q=>q.prompt)).size,items.length);
  if(new Set(items.map(q=>q.group)).size!==items.length)patternDupes++;
  for(const q of items){
    const base=indexed.get(q.prompt);
    if(q.topic!==4)assert.equal(q.options[q.key],base.options[base.key]);
    else assert.deepEqual([...q.options],[...base.options]);
    const stream=q.topic+(m===-2?5:0);
    const used=seen[stream],prev=recent[stream];
    assert(!prev.includes(q.prompt),'Repeated in last 10');
    assert(!used.has(q.prompt),'Repeated in cycle');
    prev.push(q.prompt);if(prev.length>10)prev.shift();
    used.add(q.prompt);if(used.size===200){cycles++;used.clear()}
  }
  last={items};
 }
}
assert.equal(patternDupes,0);console.log({sessions,cycles,patternDupes});

// Pemakai bank 500 soal dapat berada di awal, tengah, atau akhir putaran lama.
const step=10;
 for(let cursor=0;cursor<=100;cursor+=step){
  store.clear();
  const key='ruangCAT.psikotes.sedang.lengkap';
  const decks=Array.from({length:5},(_,t)=>({
    deck:Array.from({length:100},(_,j)=>(j*37+13*t)%100),cursor
  }));
  store.set(key,JSON.stringify(decks));
  const screen=ctx();
  const past=decks.map(r=>new Set(r.deck.slice(0,r.cursor)));
  for(let i=cursor;i<200;i+=step){
   const batch=screen.next(-2,null);
   assert.equal(batch.length,5*step);
   assert.equal(new Set(batch.map(q=>q.group)).size,batch.length);
   for(const q of batch){
    const id=screen.bank[q.topic].findIndex(item=>item.prompt===q.prompt);
    assert.ok(id>=0&&!past[q.topic].has(id));
    past[q.topic].add(id);
   }
  }
  assert.ok(past.every(s=>s.size===200));
 }
console.log('OK: migrasi putaran lama pada 11 posisi paket lengkap.');

// Mengganti durasi di tengah putaran tidak boleh melompati sisa soal.
for(const mode of [-2,0,1,2,3,4]){
 store.clear();
 const used=context.bank.map(()=>new Set());
 let previous=[];
 for(let i=0;i<120;i++){
  if(i%7===0)context=ctx();
  const level=[0,2,1,0,1,2,2][i%7];
  const items=context.next(mode,{items:previous},level);
  assert.equal(items.length,(mode===-2?[25,50,100]:[10,20,40])[level]);
  const prev=new Set(previous.map(q=>q.prompt));
  assert.equal(new Set(items.map(q=>q.prompt)).size,items.length);
  for(const q of items){
   assert(!prev.has(q.prompt));
   const seen=used[q.topic];
   assert(!seen.has(q.prompt));
   seen.add(q.prompt);
   if(seen.size===200)seen.clear();
  }
  previous=items;
 }
}
console.log('OK: 720 sesi berganti durasi, termasuk saat pergantian putaran.');
