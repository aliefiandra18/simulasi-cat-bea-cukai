'use strict';
const intensive=(()=>{
 const specs=[
  ['Ketelitian dan konsentrasi',60,10,'Bandingkan kode per kelompok. Periksa nol di depan, huruf kapital, dan posisi digit.',0],
  ['Penalaran numerik',30,20,'Tulis satuan dan cari nilai satu bagian sebelum menghitung rasio, persen, atau laju.',1],
  ['Verbal dan analogi',30,15,'Sebutkan hubungan antara dua kata dengan kalimat pendek. Coba gunakan kalimat yang sama untuk setiap pilihan.',2],
  ['Logika analitis',25,20,'Susun urutan dalam tabel. Bedakan syarat yang perlu dan syarat yang cukup.',2],
  ['Figural dan spasial',30,20,'Ikuti satu tanda dari gambar pertama ke gambar berikutnya. Gunakan tanda kedua untuk memeriksa arah gerak.',3],
  ['Memori dan daya ingat',20,10,'Pasangkan kode dengan muatan, lalu muatan dengan kota tujuan. Tutup tabel dan coba ingat tiap pasangan.',null],
  ['Kepribadian',100,25,'Gunakan pengalaman nyata saat menilai kebiasaan kerja. Tidak ada jawaban ideal atau skor kepribadian.',4],
  ['Tes Koran',null,15,'Latih penjumlahan pasangan digit. Gunakan angka satuan untuk menentukan ganjil atau genap.',null]
 ].map(([name,count,minutes,tip,link])=>({name,count,minutes,tip,link,ms:minutes*60000}));
 const range=n=>Array.from({length:n},(_,i)=>i);
 function generate(seed,bank){
  // Seed disimpan agar urutan dan gambar sama setelah halaman dimuat ulang.
  function rand(n){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   return Math.floor(seed/4294967296*n);
  }
  function shuffle(arr){
   const a=[...arr];
   for(let i=a.length-1;i>0;i--){
    const j=rand(i+1);
    [a[i],a[j]]=[a[j],a[i]];
   }
   return a;
  }
  function choice(prompt,answer,others,reason){
   const options=shuffle([answer,...others]);
   return {prompt,options,key:options.indexOf(answer),reason};
  }
  function sample(pool,count){
   const groups=new Map();
   for(const q of shuffle(pool)){
    if(!groups.has(q.group))groups.set(q.group,[]);
    groups.get(q.group).push(q);
   }
   const out=[];
   while(out.length<count){
    const available=shuffle([...groups.values()].filter(g=>g.length));
    if(!available.length)throw Error('Bank soal tidak cukup');
    for(const g of available.slice(0,count-out.length)){
     const q=g.pop();
     out.push(q.key===null?q:choice(q.prompt,q.options[q.key],q.options.filter((_,i)=>i!==q.key),q.reason));
    }
   }
   return shuffle(out);
  }
  const hots=bank[3][0].group.startsWith('fig');
  const sedang=bank[3][0].group.startsWith('sedang-');
  const mudah=bank[3][0].group.startsWith('mudah-');
  const verbal=q=>mudah?q.group.startsWith('kata-'):hots?q.group.startsWith('baca'):(sedang&&q.group.startsWith('baca'))||/^(logic(10|11|21|22|23|32|35|37|41|46)|plus-2-[56]|lanjut-2-[6789])$/.test(q.group);
  const words=bank[2].filter(verbal);
  const logical=bank[2].filter(q=>!verbal(q));
  let figures;
  if(hots||sedang||mudah){
   figures=sample(bank[3],30);
  }else{
  // Pertahankan konsumsi angka acak untuk memulihkan sesi intensif versi awal.
  // Diagram dibentuk dari posisi asli, bukan dari teks opsi.
  const svg=(w,h,body,alt)=>`<svg class="diagram" role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  function tile(points){
   const symbols=['<circle r="10" fill="#00796b"/>','<path d="M0 -12L12 0 0 12 -12 0Z" fill="#cf7500"/>','<rect x="-9" y="-9" width="18" height="18" fill="#173b58"/>'];
   const cells=range(9).map(i=>`<rect x="${i%3*32+1}" y="${Math.floor(i/3)*32+1}" width="30" height="30" rx="4" fill="#e7eff3"/>`).join('');
   const shapes=points.map((p,i)=>`<g transform="translate(${16+p%3*32} ${16+Math.floor(p/3)*32})">${symbols[i]}</g>`).join('');
   return svg(96,96,cells+shapes,'Posisi lingkaran, belah ketupat dan persegi pada petak 1–9 dari kiri atas per baris: '+points.map(p=>p+1).join(', '));
  }
  const rot=i=>3*(i%3)+2-Math.floor(i/3);
  const flip=i=>i+2-2*(i%3);
  const ops=[i=>i,rot,i=>rot(rot(i)),i=>rot(rot(rot(i))),flip,i=>8-flip(i),i=>flip(rot(i)),i=>rot(flip(i))];
  const instructions=['','diputar 90° searah jarum jam','diputar 180°','diputar 90° berlawanan arah jarum jam','dicerminkan dari kiri ke kanan','dicerminkan dari atas ke bawah','dicerminkan pada diagonal kiri atas ke kanan bawah','diputar 90° searah jarum jam setelah dicerminkan dari kiri ke kanan'];
  figures=[];
  const seen=new Set();
  while(figures.length<14){
   const src=shuffle(range(9)).slice(0,3);
   const variants=ops.map(op=>src.map(op));
   const code=src.join('');
   if(seen.has(code)||new Set(variants.map(v=>v.join(''))).size!==8)continue;
   seen.add(code);
   const target=figures.length%7+1;
   const answer=variants[target];
   figures.push(choice(`Papan berikut ${instructions[target]}. Pilih hasilnya.${tile(src)}`,
    tile(answer),shuffle(variants.filter(v=>v!==answer)).slice(0,3).map(tile),
    'Nomori petak 1–9 dari kiri atas per baris. Lingkaran, belah ketupat, dan persegi berpindah dari '+src.map(p=>p+1).join(', ')+' ke '+answer.map(p=>p+1).join(', ')+'.'));
  }
  // Deret dua penanda yang bergerak secara mandiri di delapan posisi tepi.
  const loop=[0,1,2,5,8,7,6,3];
  for(const step of [1,-1,2,-2]){
   for(const gap of [1,3]){
    const origin=rand(8);
    const frame=(i,j)=>tile([loop[(origin+i*step+32)%8],loop[(origin+gap-j*step+32)%8],4]);
    const row=range(4).map(i=>frame(i,i)).join('');
    figures.push(choice('Kedua penanda di tepi bergerak dengan langkah tetap. Pilih gambar kelima.<span class="strip">'+row+'</span>',
      frame(4,4),[frame(3,4),frame(4,3),frame(3,3)],
      `Lingkaran maju ${Math.abs(step)} petak ${step>0?'searah':'berlawanan arah'} jarum jam. Belah ketupat bergerak sama jauh ke arah sebaliknya. Persegi tetap di tengah.`));
   }
  }
  function silhouette(heights){
   const body=heights.map((n,x)=>range(n).map(y=>`<rect x="${x*24+2}" y="${74-y*24}" width="22" height="22" rx="2" fill="#12695f"/>`).join('')).join('');
   return svg(100,100,body,'Tinggi kolom dari kiri '+heights.join(', '));
  }
  const rows=()=>range(4).map(()=>rand(4)+1);
  while(figures.length<30){
   const front=rows(),back=rows(),max=front.map((n,i)=>Math.max(n,back[i]));
   const opts=[max,front,back,max.slice().reverse()].map(silhouette);
   if(new Set(opts).size<4||seen.has(front.join('')+back.join('')))continue;
   seen.add(front.join('')+back.join(''));
   const plan=back.concat(front).map((n,i)=>`<rect x="${i%4*32}" y="${Math.floor(i/4)*32}" width="30" height="30" rx="5" fill="#dcece7"/><text x="${15+i%4*32}" y="${21+Math.floor(i/4)*32}" text-anchor="middle" fill="#103c4d" font-size="16">${n}</text>`).join('');
   const drawing=svg(128,86,plan+'<path d="M63 84V67m-6 6 6-6 6 6" fill="none" stroke="#ad5300" stroke-width="3"/>','Denah. Belakang '+back.join(', ')+'. Depan '+front.join(', ')+'.');
   figures.push(choice('Denah menunjukkan tinggi tumpukan kubus. Dilihat dari arah panah di bawah, bagaimana siluet tampak depan?'+drawing,
    opts[0],opts.slice(1),'Tumpukan yang lebih tinggi menentukan siluet tiap kolom. Ambil maksimum depan dan belakang dari kiri, yaitu '+max.join(', ')+'.'));
  }
  }
  const goods=shuffle(['Teh','Kopi','Kertas','Kain','Kaca','Sepatu','Beras','Gula','Kakao','Rotan']);
  const cities=shuffle(['Medan','Bitung','Ambon','Batam','Sorong','Padang','Kupang','Palu','Dumai','Kendari']);
  const codes=shuffle([...'ABCDHKLMPT']).map(c=>c+(10+rand(90)));
  const manifest=codes.slice(0,mudah?5:10).map((code,i)=>[code,goods[i],cities[i]]);
  const recall=shuffle(manifest.flatMap(([code,item,city],i)=>{
   if(mudah){
    const ask=(label,v,k)=>choice(label,v,shuffle(manifest.filter(r=>r[k]!==v)).slice(0,3).map(r=>r[k]),
     'Baris '+(i+1)+' menunjukkan kode '+code+', muatan '+item+', dan tujuan '+city+'.');
    return [ask('Apa muatan dengan kode '+code+'?',item,1),
     ask('Ke mana '+item+' dikirim?',city,2),
     ask('Apa kode untuk muatan '+item+'?',code,0),
     ask('Muatan apa yang dikirim ke '+city+'?',item,1)];
   }
   if(hots){
    const next=manifest[(i+1)%10],prev=manifest[(i+9)%10];
    const neighbor=rand(2)?next:prev;
    const direction=neighbor===next?'setelah':'sebelum';
    const pair=r=>r[1]+' – '+r[2];
    const pos=i===0||i===9?' (urutan melingkar, baris terakhir tersambung ke baris pertama)':'';
    const a=choice('Pasangan muatan dan tujuan mana yang sesuai dengan kode '+code+'?',pair(manifest[i]),
      [item+' – '+next[2],prev[1]+' – '+city,pair(next)],
      'Baris '+(i+1)+' menghubungkan '+code+' dengan '+item+' dan '+city+'. Periksa kedua atribut, karena satu saja belum cukup.');
    const b=choice('Apa kode baris tepat '+direction+' kiriman ke '+city+'?'+pos,neighbor[0],
      [code,(neighbor===next?prev:next)[0],manifest[(i+2)%10][0]],
      'Tujuan '+city+' ada di baris '+(i+1)+'. Baris tepat '+direction+'nya memuat '+neighbor[1]+' dengan kode '+neighbor[0]+'.');
    return [a,b];
   }
   const ask=(label,value,list)=>choice(label,value,shuffle(list.filter(v=>v!==value)).slice(0,3),'Dalam tabel awal, '+code+' memuat '+item+' dengan tujuan '+city+'.');
   return [ask('Muatan apa yang memiliki kode '+code+'?',item,goods),ask('Ke kota mana kiriman '+item+' dikirim?',city,cities)];
  }));
  return {manifest,sets:[sample(bank[0],60),sample(bank[1],30),sample(words,30),sample(logical,25),shuffle(figures),recall,sample(bank[4],100),[]]};
 }
 function create(start,seed){
  return {start,seed,rev:0,step:0,pos:0,parts:specs.map(({count},i)=>({
   start:i===0?start:null,end:null,answers:Array(count||0).fill(null),times:Array(count||0).fill(null)
  })),bins:range(15).map(()=>[0,0]),pair:Math.floor(Math.random()*100)};
 }
 function deadline(s){return s.parts[s.step].start+specs[s.step].ms}
 function memorizing(s,now){
  return s.step===5&&now<(s.recallAt??s.parts[5].start+120000);
 }
 function lock(s,time){
  const p=s.parts[s.step];
  p.end=Math.max(p.start+1,Math.min(time,deadline(s)));
  s.step++;s.pos=0;
  if(s.step<specs.length)s.parts[s.step].start=p.end;
 }
 function catchUp(s,now){
  const old=s.step;
  while(s.step<specs.length&&now>=deadline(s))lock(s,deadline(s));
  return old!==s.step;
 }
 function answer(s,sets,value,now){
  if(s.step>=specs.length||now>=deadline(s)||memorizing(s,now))return false;
  const p=s.parts[s.step];
  if(now<p.start)return false;
  if(s.step===7){
   if(value!==0&&value!==1)return false;
   const bin=s.bins[Math.floor((now-p.start)/60000)];
   bin[0]++;
   if((Math.floor(s.pair/10)+s.pair%10)%2===value)bin[1]++;
   s.pair=(s.pair+1+Math.floor(Math.random()*99))%100;
  }else{
   if(sets[s.step][s.pos]?.options[value]===undefined)return false;
   p.answers[s.pos]=value;
   p.times[s.pos]??=now;
  }
  return true;
 }
 function summarize(s,sets){
  return s.parts.map((p,i)=>{
   const koran=i===7,personal=i===6;
   const from=i===5?Math.min(p.end,s.recallAt??p.start+120000):p.start;
   const elapsed=Math.max(1,p.end-from);
   const done=koran?s.bins.reduce((sum,b)=>sum+b[0],0):p.answers.filter(v=>v!==null).length;
   const right=personal?null:koran?s.bins.reduce((sum,b)=>sum+b[1],0):p.answers.filter((v,j)=>v===sets[i][j].key).length;
   const bins=[0,0,0];
   if(koran){
    // Bandingkan menit penuh agar menit parsial tidak menurunkan konsistensi.
    bins.splice(0,3,...s.bins.slice(0,Math.floor(elapsed/60000)).map(b=>b[0]));
   }else{
    for(const t of p.times)if(t!==null)bins[Math.min(2,Math.floor((t-from)*3/elapsed))]++;
   }
   const mean=bins.reduce((sum,x)=>sum+x,0)/bins.length;
   const spread=Math.sqrt(bins.reduce((sum,x)=>sum+(x-mean)**2,0)/bins.length);
   const consistency=bins.length>=3&&mean>=2?Math.max(0,100*(1-spread/mean)):null;
   const accuracy=personal||!done?null:100*right/done;
   const count=specs[i].count;
   const score=koran?accuracy:100*(personal?done:right)/count;
   return {done,right,accuracy,score,consistency,speed:elapsed>=1000?60000*done/elapsed:null};
  });
 }
 return {specs,generate,create,deadline,memorizing,lock,catchUp,answer,summarize};
})();
