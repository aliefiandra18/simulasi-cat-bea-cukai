'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=name=>fs.readFileSync(name+'.js','utf8');
const banks=['latihan-psikotes','bank/figural','bank/hots','bank/sedang','bank/mudah','bank/tingkat','bank/intensif'];
const env=vm.runInNewContext(banks.map(source).join('\n')+';({bankPs,bankSedang,bankMudah,bankHots,tingkatPs,intensive})');
const {tingkatPs,intensive}=env;
const levels=['mudah','sedang','sulit'];
assert.equal(tingkatPs.get('tidak-ada').id,'sedang');
assert.equal(tingkatPs.label({}),'Paket lama');
for(const [index,id] of levels.entries()){
 const {bank,version}=tingkatPs.get(id);
 assert.equal(bank,[env.bankMudah,env.bankSedang,env.bankHots][index]);
 assert.equal(tingkatPs.of({bankVersion:version}).id,id);
 assert.equal(bank[4],env.bankPs[4]);
 assert.equal(new Set(bank.flat().map(q=>q.prompt)).size,1000);
 for(const [topic,pool] of bank.entries()){
  assert.equal(pool.length,200);
  for(const q of pool){
   assert.equal(q.topic,topic);
   assert(q.reason&&!/NaN|undefined|Infinity/.test(JSON.stringify(q)));
   assert.equal(new Set(q.options).size,topic===4?5:4);
   assert(topic===4?q.key===null:q.options[q.key]);
   if(topic===3){
    assert([q.prompt,...q.options].every(x=>x.includes('<svg')&&x.includes('aria-label=')));
    assert.equal(new Set(q.options.map(x=>x.replace(/aria-label="[^"]*"/,''))).size,4);
   }
  }
 }
 for(let seed=0;seed<30;seed++){
  const {sets,manifest}=intensive.generate(seed,bank);
  assert.deepEqual(Array.from(sets,s=>s.length),[60,30,30,25,30,20,100,0]);
  assert.equal(new Set(sets.flat().map(q=>q.prompt)).size,295);
  assert.equal(manifest.length,id==='mudah'?5:10);
  if(seed===0)assert.deepEqual(sets,intensive.generate(seed,tingkatPs.of({bankVersion:version}).bank).sets);
  if(id==='mudah'){
   assert(sets[2].every(q=>bank[2].some(p=>p.prompt===q.prompt&&p.group.startsWith('kata-'))));
   assert(sets[3].every(q=>bank[2].some(p=>p.prompt===q.prompt&&p.group.startsWith('logika-'))));
   for(const q of sets[5]){
    const row=manifest.find(r=>r.some(val=>q.prompt.includes(' '+val+'?')||q.prompt.includes(' '+val+' dikirim?')));
    assert(row);
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.options[q.key],row[q.prompt.startsWith('Apa kode')?0:q.prompt.startsWith('Ke mana')?2:1]);
   }
  }
 }
}
const store=new Map();
const localStorage={get length(){return store.size},key:i=>[...store.keys()][i],getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
const daily=new vm.Script(source('riwayat-psikotes')+'\n'+source('psikotes'));
let now=100000;
function open(id,level,search=''){
 const events={},elements={};
 const $=s=>elements[s]??={dataset:{},querySelector:$,classList:{toggle(){}},showModal(){},close(){},focus(){},scrollIntoView(){},replaceWith(){}};
 $('input[name="difficulty"]:checked').value=id;
 $('input[name="duration"]:checked').value=String(level);
 const ctx=vm.createContext({...env,Date:{now:()=>now},localStorage,URLSearchParams,setInterval(){},
  window:{location:{search},scrollTo(){},addEventListener(){}},
  document:{addEventListener:(key,f)=>events[key]=f,querySelector:$,querySelectorAll:()=>[]}});
 daily.runInContext(ctx);
 return {$,click:(action,index)=>events.click({target:{closest:()=>({dataset:{action,index}})}}),session:()=>vm.runInContext('session',ctx)};
}
for(const id of levels){
 const pool=new Map(tingkatPs.get(id).bank.flat().map(q=>[q.prompt,q]));
 for(const mode of [-2,0,1,2,3,4])for(const level of [0,1,2]){
  now+=1000;
  const {click,session,$}=open(id,level);
  click('choose',mode);
  assert.equal($('#dialog').innerHTML.includes('Tingkat kesulitan'),mode!==4);
  click('begin',mode);
  const s=session();
  assert.equal(s.difficulty,mode===4?null:id);
  assert.equal(s.items.length,(mode===-2?[25,50,100]:[10,20,40])[level]);
  assert.equal(s.deadline-s.startTime,(mode===-2?[10,30,75]:[4,12,30])[level]*60000);
  for(const q of s.items){
   const src=pool.get(q.prompt);
   assert(src);
   if(q.key!==null)assert.equal(q.options[q.key],src.options[src.key]);
  }
  click('pick',0);
  const resumed=open('sedang',1);
  assert.equal(JSON.stringify(resumed.session()),JSON.stringify(s));
  resumed.click('finish');
  assert.equal(JSON.parse(store.get('ruangCAT.psikotes.hasil.v1.'+s.startTime)).difficulty,s.difficulty);
 }
 const url='?mode=belajar&tingkat='+id+'&bagian=3';
 const learn=open(id,1,url);
 assert.equal(learn.session().deadline,null);
 assert.equal(learn.session().difficulty,id);
 assert.equal(learn.session().items.length,20);
 learn.click('pick',0);
 assert(learn.$('#view').innerHTML.includes(learn.session().items[0].reason));
}
for(const id of levels){
 const study=open(id,1,'?mode=belajar&tingkat='+id+'&bagian=3').session();
 assert.equal(study.answers[0],0);
 assert.equal(study.difficulty,id);
 const app=open(id,1);
 app.$('#dailyLevel').value=id;
 app.$('#dailyLevel').onchange();
 assert.match(app.$('.ppData').innerHTML,/Riwayat hasil \(15\)/);
 assert(app.$('.ppData').innerHTML.includes(tingkatPs.get(id).label+' · Durasi '));
}
console.log('OK: tiga tingkat, 54 kombinasi bertimer, progres belajar, filter riwayat, 90 paket intensif dan memori.');

// Bergantian tingkat di setiap sesi tidak boleh menghabiskan jatah tingkat lain.
store.clear();
const seen=new Map(levels.map(id=>[id,new Set()]));
for(let i=0;i<20;i++)for(const id of levels){
 const app=open(id,1);
 app.click('begin',-2);
 for(const q of app.session().items){
  assert(!seen.get(id).has(q.prompt));
  seen.get(id).add(q.prompt);
 }
}
for(const questions of seen.values())assert.equal(questions.size,1000);
console.log('OK: 20 sesi lengkap per tingkat tanpa pengulangan dalam satu putaran.');
