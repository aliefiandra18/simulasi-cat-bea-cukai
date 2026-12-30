'use strict';
// Versi 3. Satu aturan visual per soal. ID, urutan dan opsi dipakai untuk memulihkan sesi.
const bankSedang=(()=>{
 let seed=324173;
 const range=n=>Array.from({length:n},(_,i)=>i);
 const rand=n=>Math.floor(((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)*n);
 function shuffle(values){
  const a=[...values];
  for(let i=a.length-1;i>0;i--){
   const j=rand(i+1);
   [a[j],a[i]]=[a[i],a[j]];
  }
  return a;
 }
 const figures=[];
 const svg=(w,h,body,label)=>`<svg class="hFig" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
 const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
 const pieces=[
  '<circle r="11" fill="#007569"/>',
  '<path d="M0 -13L13 0 0 13 -13 0Z" fill="#be590c"/>',
  '<rect x="-10" y="-10" width="20" height="20" rx="1" fill="#183c5c"/>'
 ];
 const names=['lingkaran','belah ketupat','persegi'];
 const describe=a=>a.map((p,i)=>names[i]+' di '+(p+1)).join(', ');
 const cells=range(9).map(i=>`<rect x="${i%3*34+1}" y="${Math.floor(i/3)*34+1}" width="32" height="32" rx="4" fill="#e3edf2"/>`).join('');
 const board=a=>cells+a.map((p,i)=>at(p%3*34+17,Math.floor(p/3)*34+17,pieces[i])).join('');
 const picture=a=>svg(102,102,board(a),'Nomor petak dari kiri atas per baris. '+describe(a));
 const note='Nomori petak 1–9 dari kiri atas, baris demi baris. ';
 const turn=p=>3*(p%3)+2-Math.floor(p/3);
 const mirror=p=>p+2-2*(p%3);
 const ops=[turn,p=>turn(8-p),mirror,p=>8-mirror(p)];
 const rules=['putar 90° searah jarum jam','putar 90° berlawanan arah jarum jam','tukar sisi kiri dan kanan','tukar sisi atas dan bawah'];
 const unique=new Set();
 function add(group,prompt,options,reason){
  if(unique.has(prompt)||new Set(options).size!==4)throw Error('Pola ganda '+group);
  unique.add(prompt);
  figures.push({topic:3,group:'sedang-'+group,prompt,options,key:0,reason});
 }
 function pattern(){
  // Dua penanda yang tidak segaris dengan pusat membuat setiap arah berbeda.
  const p=shuffle([0,2,6,8])[0],q=shuffle([1,3,5,7])[0];
  return [p,q,shuffle(range(9).filter(x=>x!==p&&x!==q&&x!==4))[0]];
 }
 const ring=[0,1,2,5,8,7,6,3];
 const observed=new Set();
 function fresh(){
  for(let i=0;i<1000;i++){
   const a=pattern(),id=a.join();
   if(!observed.has(id)){observed.add(id);return a}
  }
  throw Error('Variasi papan habis');
 }
 const arrow='<path d="M0 0H19M12 -7L19 0 12 7" fill="none" stroke="#006b61" stroke-width="3" stroke-linecap="round"/>';
 const missing='<rect x="1" y="1" width="100" height="100" rx="7" fill="#e3f5ef" stroke="#006b61" stroke-dasharray="5 4"/><text x="51" y="67" font-size="44" text-anchor="middle" fill="#006b61">?</text>';
 for(let g=0;g<4;g++)for(let j=0;j<10;j++){
  const a=fresh(),target=a.map(ops[g]);
  const opts=[target,...ops.filter((_,k)=>k!==g).map(fn=>a.map(fn))].map(picture);
  const prompt=['Putar papan 90° searah jarum jam.','Putar papan 90° berlawanan arah jarum jam.','Cerminkan papan sehingga sisi kiri dan kanan bertukar.','Cerminkan papan sehingga sisi atas dan bawah bertukar.'][g];
  add(g,prompt+' Pilih hasilnya.'+picture(a),opts,note+'Mulai dari lingkaran di petak '+(a[0]+1)+', lalu '+rules[g]+'. Hasilnya '+describe(target)+'.');
 }
 for(let g=0;g<4;g++)for(let j=0;j<10;j++){
  const n=[1,-1,2,-2][g],start=j%8;
  const point=i=>ring[(start+n*i+16)%8];
  const frame=i=>j<8?[point(i),4]:[4,point(i)];
  const next=frame(4),frames=range(4).map(frame);
  const diagram=svg(432,104,frames.map((a,i)=>at(110*i,1,board(a))).join(''),frames.map(describe).join('. '));
  const wrong=[1,-1,2].map(delta=>next.map(p=>p===4?p:ring[(ring.indexOf(p)+delta+8)%8]));
  add(4+g,'Satu tanda bergerak di tepi papan dengan langkah tetap. Pilih gambar berikutnya.'+diagram,
   [next,...wrong].map(picture),note+(j<8?'Lingkaran':'Belah ketupat')+' bergerak '+Math.abs(n)+' petak '+(n>0?'searah':'berlawanan arah')+' jarum jam. Urutannya '+range(5).map(i=>point(i)+1).join(' → ')+'. Tanda tengah tetap.');
 }
 for(let g=0;g<4;g++)for(let j=0;j<10;j++){
  const a=fresh(),b=a.map(ops[g]);
  const c=pattern(),target=c.map(ops[g]);
  const diagram=svg(256,222,at(2,2,board(a))+at(128-10,53,arrow)+at(152,2,board(b))+at(2,118,board(c))+at(118,169,arrow)+at(152,118,missing),
   'Contoh '+describe(a)+' menjadi '+describe(b)+'. Terapkan pada '+describe(c));
  const opts=[target,...ops.filter((_,i)=>i!==g).map(op=>c.map(op))];
  add(8+g,'Perhatikan perubahan di baris atas. Terapkan aturan yang sama pada papan kiri bawah.'+diagram,
   opts.map(picture),note+'Dari '+describe(a)+' menjadi '+describe(b)+'. Aturannya, '+rules[g]+'. Maka pada baris bawah diperoleh '+describe(target)+'.');
 }
 // Gabungkan dua papan tanpa tumpang tindih, atau tentukan potongan yang hilang.
 const filled=points=>`<rect width="102" height="102" rx="6" fill="#e3edf2"/><path d="M34 0V102M68 0V102M0 34H102M0 68H102" stroke="white" stroke-width="2"/>`+
  [...points].sort().map(p=>`<rect x="${p%3*34+3}" y="${Math.floor(p/3)*34+3}" width="28" height="28" rx="3" fill="#176679"/>`).join('');
 const numbers=a=>[...a].sort().map(p=>p+1).join(', ');
 for(let g=0;g<4;g++)for(let j=0;j<10;j++){
  const data=shuffle(range(9)),a=data.slice(0,2+g%2),b=data.slice(a.length,a.length+2+j%2),all=[...a,...b];
  const target=g<2?all:b;
  const diagram=svg(256,110,at(1,4,filled(g<2?a:all))+at(154,4,filled(g<2?b:a))+at(118,55,g<2?'<path d="M0 0H20M10 -10V10" stroke="#006b61" stroke-width="4"/>':'<path d="M0 0H20" stroke="#006b61" stroke-width="4"/>'),
    'Kiri terisi '+numbers(g<2?a:all)+', kanan terisi '+numbers(g<2?b:a));
  const rest=data.slice(all.length);
  const wrong=range(3).map(i=>[...target.slice(0,-1-i%target.length),rest[i%rest.length],...target.slice(target.length-i%target.length)]);
  add(12+g,(g<2?'Gabungkan semua petak berwarna pada kedua papan.':'Hapus dari papan kiri semua petak yang berwarna di papan kanan.')+' Pilih pola hasilnya.'+diagram,
   [target,...wrong].map(v=>svg(102,102,filled(v),'Petak terisi '+numbers(v))),
   note+'Papan kiri berisi '+numbers(g<2?a:all)+'. '+(g<2?'Tambahkan':'Hilangkan')+' petak '+numbers(g<2?b:a)+'. Hasilnya '+numbers(target)+'.');
 }
 // Tiap kolom tampak depan mengikuti tumpukan tertinggi.
 const view=h=>svg(100,82,h.map((n,x)=>range(n).map(y=>`<rect x="${x*25+1}" y="${56-y*25}" width="23" height="23" rx="2" fill="#007568"/>`).join('')).join(''),
   'Tinggi dari kiri '+h.join(', '));
 for(let g=0;g<4;g++)for(let j=0;j<10;){
  const a=range(4).map(()=>1+rand(3)),b=range(4).map(()=>1+rand(3));
  const heights=a.map((v,k)=>Math.max(v,b[k]));
  const choices=[heights,a,b,heights.slice().reverse()].map(view);
  if(new Set(choices).size!==4)continue;
  const plan=svg(140,94,[...a,...b].map((v,i)=>at(35*(i%4),34*(i>>2),`<rect width="33" height="32" rx="4" fill="#e3edf2"/><text x="16" y="23" font-size="20" text-anchor="middle" fill="#10374b">${v}</text>`)).join('')+at(69,91,'<path d="M0 0V-19M-7 -12L0 -19 7 -12" stroke="#006b61" stroke-width="3" fill="none"/>'),
    'Tinggi di belakang '+a.join(', ')+'. Di depan '+b.join(', ')+'. Lihat dari bawah denah.');
  const prompt='Angka menunjukkan tinggi tumpukan kubus. Pilih tampak depan dari arah panah.'+plan;
  if(unique.has(prompt))continue;
  add(16+g,prompt,choices,'Bandingkan dua angka di setiap kolom dan ambil yang lebih tinggi. Dari kiri ke kanan hasilnya '+heights.join(', ')+'.');
  j++;
 }
 // Utamakan latihan dasar. Sisipkan beberapa kasus dua langkah untuk variasi.
 function mix(topic,omit,include){
  return bankPs[topic].filter(q=>!omit.includes(q.group)).concat(bankHots[topic].filter(include));
 }
 const attention=mix(0,['lanjut-0-2','lanjut-0-7'],q=>q.group.startsWith('cek5-'));
 const numbersPool=mix(1,['lanjut-1-1','lanjut-1-5','lanjut-1-6'],q=>['hitung2','hitung5','hitung15'].includes(q.group));
 const reasoning=mix(2,['lanjut-2-3','lanjut-2-5'],q=>/^baca1[6-9]$/.test(q.group));
 return [attention,numbersPool,reasoning,figures,bankPs[4]];
})();
