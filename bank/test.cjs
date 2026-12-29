const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=['latihan-psikotes','riwayat-psikotes','psikotes'].map(x=>fs.readFileSync('./'+x+'.js','utf8')).join('\n');
const base=src.slice(0,src.indexOf('try{session=JSON.parse'));
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),key:i=>[...store.keys()][i],get length(){return store.size}};
const ctx=()=>{let box={localStorage:storage,window:{addEventListener(){}},document:{querySelector(){return {}},addEventListener(){}}};
vm.runInNewContext(base+';this.bank=bankPs;this.next=(m,s)=>{session=s;return build(m)}',box);return box};
let context=ctx();
const bank=context.bank.flat();assert.equal(new Set(bank.map(q=>q.prompt)).size,500);
const indexed=new Map(bank.map(q=>[q.prompt,q]));
for(const q of bank){
 assert.equal(q.options.length,q.topic===4?5:4);
 assert.equal(new Set(q.options).size,q.options.length);
 assert(q.reason&&q.reason.length>10);
 assert(q.topic===4?q.key===null:q.key>=0&&q.key<4);
}
let last, cycles=0,patternDupes=0,sessions=0;
for (let mode of [-2,-1,0,1,2,3,4,99]){
 store.clear();last=null;context=ctx();
 const recent=Array.from({length:10},()=>[]),seen=Array.from({length:10},()=>new Set());
 for(let j=0;j<500;j++){
  if(j%7===0)context=ctx();
  let m=mode===99?Math.floor(Math.random()*7)-2:mode;
  const items=context.next(m,last);
  sessions++;
  assert.equal(items.length,m===-2?50:m===-1?25:5);
  for(let t=0;t<5;t++)assert.equal(items.filter(q=>q.topic===t).length,m===-2?10:m===-1||t===m?5:0);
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
    used.add(q.prompt);if(used.size===100){cycles++;used.clear()}
  }
  last={items};
 }
}
assert.equal(patternDupes,0);console.log({sessions,cycles,patternDupes});
