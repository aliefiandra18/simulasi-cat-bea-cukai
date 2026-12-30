'use strict';
// Semua geometri dihitung dalam koordinat gambar. Tidak ada berkas gambar eksternal.
const figuralBank=({range,rand,pick,shuffle,add})=>{
 const grid=range(16), edge=[0,1,2,3,7,11,15,14,13,12,8,4];
 const rot=p=>4*(p%4)+3-(p>>2), mirror=p=>p^3, flip=p=>p^12;
 const turn=(p,n)=>{for(let i=0;i<n;i++)p=rot(p);return p};
 const sort=a=>[...new Set(a)].sort((x,y)=>x-y);
 const positions=a=>sort(a).map(p=>p+1).join(', ');
 const coord='Nomori petak 1–16 per baris dari kiri atas. ';
 const svg=(w,h,content,alt)=>`<svg class="hFig" role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
 const path=(d,fill='#143e58')=>`<path d="${d}" fill="${fill}"/>`;
 const style='fill="none" stroke="#648599" stroke-width="1.5"';
 const shape=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
 function board(a){
  return '<rect x="1" y="1" width="78" height="78" rx="4" fill="#edf4f7"/><path d="M20 1V79M40 1V79M60 1V79M1 20H79M1 40H79M1 60H79" stroke="#b6ccd5"/>'+
    path(sort(a).map(p=>'M'+(p%4*20+2)+' '+((p>>2)*20+2)+'h16v16h-16Z').join(''));
 }
 const image=a=>svg(80,80,board(a),'Petak terisi '+positions(a));
 const missing='<rect x="1" y="1" width="78" height="78" rx="6" fill="#e3f5ef" stroke="#007367" stroke-dasharray="4 3"/><text x="40" y="54" text-anchor="middle" font-size="40" fill="#006b61">?</text>';
 const panel=(items,cols)=>svg(cols*88-8,Math.ceil(items.length/cols)*88-8,items.map((a,i)=>shape(i%cols*88,Math.floor(i/cols)*88,a?board(a):missing)).join(''),
   items.map((a,i)=>'Papan '+(i+1)+' · '+(a?positions(a):'kosong')).join('. '));
 const sample=n=>shuffle(grid).slice(0,n);
 function altered(a,k=1){return [...shuffle(a).slice(k),...shuffle(grid.filter(p=>!a.includes(p))).slice(0,k)]}
 function options(a,others=[]){
  const unique=new Set([image(a)]);
  for(const b of others)if(b.length===a.length)unique.add(image(b));
  while(unique.size<4)unique.add(image(altered(a)));
  return [...unique].slice(0,4);
 }
 const xor=(a,b)=>sort([...a,...b].filter(p=>a.includes(p)!==b.includes(p)));
 const merge=(a,b)=>sort([...a,...b]);
 const diff=(a,b)=>a.filter(p=>!b.includes(p));
 const both=(a,b)=>a.filter(p=>b.includes(p));
 const seen=new Set();
 function put(group,prompt,choices,reason){
  if(seen.has(prompt)||new Set(choices).size!==4)throw Error('Figural ganda '+group);
  seen.add(prompt);
  add(3,'fig'+group,prompt,choices,reason);
 }
 // Setiap matriks harus menyisakan tepat satu kaidah dari keluarga yang diuji.
 const rules=[
  [xor,'Sisakan petak yang terisi pada tepat satu papan'],
  [merge,'Gabungkan petak dari kedua papan, termasuk yang bertumpuk'],
  [diff,'Hapus dari papan pertama semua posisi yang juga terisi pada papan kedua'],
  [both,'Ambil hanya petak yang terisi pada kedua papan']
 ];
 const moves=[[rot,'putar 90° searah jarum jam'],[mirror,'cerminkan kiri–kanan'],[flip,'cerminkan atas–bawah'],[p=>15-p,'putar 180°']];
 for(let g=0;g<8;g++)for(let n=0;n<10;){
  const [combine,rule]=rules[g%4],side=g>>2;
  const [move,desc]=pick(moves);
  const rows=range(3).map(()=>{
   const a=sample(7),b=sample(7);
   return [a,b,combine(side?a:a.map(move),side?b.map(move):b)];
  });
  if(rows.some(([, ,c])=>c.length<3||c.length>12))continue;
  const [a,b,c]=rows[2];
  const candidates=[];
  for(const [op] of rules)for(const [fn] of [...moves,[p=>p]])for(let d=0;d<2;d++){
   const apply=(x,y)=>sort(op(d?x:x.map(fn),d?y.map(fn):y)).join();
   if(rows.slice(0,2).every(([x,y,z])=>apply(x,y)===sort(z).join()))candidates.push(apply(a,b));
  }
  if(new Set(candidates).size!==1)continue;
  put(g,'Pada tiap baris, satu papan diubah orientasinya sebelum kedua pola dibandingkan. Pilih hasil baris terakhir.'+
   panel([...rows[0],...rows[1],a,b,null],3),options(c,[combine(a,b),combine(a.map(move),b.map(move))]),
   coord+'Di tiap baris, '+desc+' papan '+(side?'kedua':'pertama')+'. '+rule+'. Pada baris terakhir, papan yang diubah berisi '+positions((side?b:a).map(move))+'. Hasilnya '+positions(c)+'.');
  n++;
 }
 // Dua operasi berurutan pada papan, termasuk pergeseran yang melintasi tepi.
 for(let g=0;g<4;g++)for(let n=0;n<10;){
  const [move,desc]=moves[g],src=sample(7);
  const right=pick([1,2,3]),down=pick([1,2,3]);
  const slide=p=>4*(((p>>2)+down)%4)+(p%4+right)%4;
  const a=src.map(move),b=a.map(slide),target=b.map(mirror);
  const wrong=[src.map(slide).map(move).map(mirror),a.map(slide),a.map(mirror).map(slide),b.map(flip)];
  if(new Set([target,...wrong].map(v=>positions(v))).size<4)continue;
  put(8+g,`Pertama, ${desc} papan. Geser setiap isi ${right} petak ke kanan dan ${down} ke bawah. Jika keluar, lanjutkan dari sisi seberang. Terakhir, cerminkan kiri–kanan. Pilih hasil akhir.`+image(src),
   options(target,wrong),coord+'Sesudah langkah pertama terisi '+positions(a)+'. Setelah bergeser menjadi '+positions(b)+'. Cermin terakhir menghasilkan '+positions(target)+'.');
  n++;
 }
 // Empat bingkai, tiga penanda. Bentuk membedakan penanda tanpa bergantung pada warna.
 const marks=[
  '<circle r="8" fill="#006b61"/>',path('M0 -9L9 7H-9Z','#b95515'),path('M-7 -7h14v14h-14Z'),
  path('M0 -10L9 0 0 10 -9 0Z','#763e8e'),path('M-3 -9h6v6h6v6h-6v6h-6v-6h-6v-6h6Z','#14699a'),
  '<circle r="7" fill="none" stroke="#9c3939" stroke-width="4"/>'
 ];
 const names=['lingkaran','segitiga','persegi','belah ketupat','tanda tambah','cincin'];
 const frame=a=>board([])+a.map((p,i)=>shape(10+p%4*20,10+(p>>2)*20,marks[i])).join('');
 const describe=a=>a.map((p,i)=>names[i]+' di '+(p+1)).join(', ');
 for(let g=0;g<2;g++)for(let n=0;n<10;){
  const x=rand(12),y=rand(12),z=rand(4),s=g?-1:1,t=pick([-3,-2,2,3]),u=pick([1,3]);
  const at=(a,b,c)=>[edge[(x+s*a*(a+1)/2+60)%12],edge[(y+t*b+60)%12],[5,6,10,9][(z+c*u)%4]];
  const frames=range(5).map(i=>at(i,i,i));
  const opts=[at(5,5,5),at(4,5,5),at(5,4,5),at(5,5,4)];
  if([...frames,...opts].some(a=>new Set(a).size<3))continue;
  const figure=svg(432,80,frames.map((a,i)=>shape(i*88,0,frame(a))).join(''),frames.map(describe).join('. '));
  const way=k=>k>0?'searah jarum jam':'berlawanan arah jarum jam';
  if([...seen].some(key=>key.endsWith(figure)))continue;
  put(12+g,'Dua tanda mengikuti tepi luar dan satu mengikuti empat petak tengah. Salah satu tanda memperbesar langkahnya secara teratur. Pilih bingkai keenam.'+figure,
   opts.map(a=>svg(80,80,frame(a),describe(a))),coord+`Lingkaran bergerak 1, 2, 3, 4, lalu 5 langkah ${way(s)}. Segitiga selalu ${Math.abs(t)} langkah ${way(t)}. Persegi maju satu langkah ${way(u===1?1:-1)}. Hasilnya ${describe(opts[0])}.`);
  n++;
 }
 // Jaring-jaring dengan empat sisi mengelilingi sabuk, tutup atas dan bawah dapat bergeser.
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
 const normals=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]];
 const faceNames=a=>a.map(i=>names[i]).join(', ');
 function cube(a){
  const faces=path('M4 24L44 4 84 24 44 44Z','#eff7fb')+path('M4 24L44 44V90L4 70Z','#cee5ed')+path('M44 44L84 24V70L44 90Z','#b5d5dd');
  return svg(88,94,faces+'<path d="M4 24L44 4 84 24V70L44 90 4 70ZM4 24L44 44 84 24M44 44V90" '+style+'/>'+
   [[44,24,1,0,0,.6],[24,57,1,.5,0,1],[64,57,1,-.5,0,1]].map(([x,y,a1,b,c,d],i)=>`<g transform="matrix(${a1} ${b} ${c} ${d} ${x} ${y})">${marks[a[i]]}</g>`).join(''),'Atas, depan kiri, kanan · '+faceNames(a));
 }
 for(let g=0;g<3;g++)for(let n=0;n<10;n++){
  const symbols=shuffle(range(6)),up=rand(4),bottom=rand(4);
  const cells=[[0,1],[1,1],[2,1],[3,1],[up,0],[bottom,2]];
  const net=svg(162,122,cells.map(([x,y],i)=>shape(21+x*40,21+y*40,'<rect x="-20" y="-20" width="40" height="40" '+style+'/>'+marks[symbols[i]])).join(''),
   'Sabuk dari kiri '+faceNames(symbols.slice(0,4))+'. Atas kolom '+(up+1)+' '+names[symbols[4]]+'. Bawah kolom '+(bottom+1)+' '+names[symbols[5]]);
  if([...seen].some(key=>key.endsWith(net))){n--;continue}
  const top=pick([[4,5],[0,2],[1,3]][g]),opp=[2,3,0,1,5,4];
  const front=pick(range(6).filter(k=>k!==top&&k!==opp[top]));
  const right=normals.findIndex(v=>v.join()===cross(normals[top],normals[front]).join());
  const faces=[top,front,right].map(k=>symbols[k]);
  const choices=[[top,front,right],[top,right,front],[top,front,opp[right]],[opp[top],front,right]].map(a=>cube(a.map(k=>symbols[k])));
  put(14+g,'Lipat jaring-jaring dengan tanda di luar. Abaikan arah hadap tiap tanda. Kubus mana yang mungkin terlihat setelah diputar?'+net,
   choices,'Pasangan berlawanan adalah '+[0,1,4].map(i=>names[symbols[i]]+' dan '+names[symbols[opp[i]]]).join(', ')+'. Bayangkan sabuk dilipat, lalu tempatkan '+names[faces[0]]+' di atas dan '+names[faces[1]]+' di depan kiri. Sisi kanan harus '+names[faces[2]]+'. Menukar dua sisi saja akan menghasilkan bayangan cermin.');
 }
 // Lipat setengah bidang 6×6, lalu lipatan diagonal. Buka dalam urutan terbalik.
 const transpose=p=>p%3*3+Math.floor(p/3),anti=p=>8-transpose(p);
 const dotGrid=(holes,size,folded=false,diagonal=false)=>{
  const d=size*16;
  const lines=range(size+1).map(i=>'M'+i*16+' 0v'+d+'M0 '+i*16+'h'+d).join('');
  const paper=folded?path(diagonal?'M0 0H48L0 48Z':'M0 0H48V48Z','#cce8df'):'';
  return paper+'<path d="'+lines+'" fill="none" stroke="#94afbd" stroke-width=".8"/>'+
   (folded?'<path d="'+(diagonal?'M0 48L48 0':'M0 0L48 48')+'" stroke="#ad5200" stroke-width="2"/>':'')+
   path(holes.map(p=>'M'+(p%size*16+8)+' '+(Math.floor(p/size)*16+4)+'a4 4 0 1 0 0 8a4 4 0 1 0 0 -8').join(''));
 };
 for(let g=0;g<3;g++)for(let n=0;n<10;){
  const diag=!!(n%2),fn=diag?anti:transpose;
  const small=sort(shuffle(range(9).filter(p=>diag?p%3+(p/3|0)<=2:p%3>=(p/3|0))).slice(0,2));
  if(small.every(p=>fn(p)===p))continue;
  const right=g===1,bottom=g===2;
  const unfold=(holes,r,b)=>{
   const q=holes.map(p=>p%3+(r?3:0)+6*((p/3|0)+(b?3:0)));
   const side=q.map(p=>p+5-2*(p%6));
   return sort([...q,...side].flatMap(p=>[p,p%6+6*(5-(p/6|0))]));
  };
  const holes=sort([...small,...small.map(fn)]);
  const sets=[unfold(holes,right,bottom),unfold(holes,!right,bottom),unfold(holes,right,!bottom),unfold(holes,!right,!bottom)];
  if(new Set(sets.map(a=>a.join())).size<4)continue;
  const paper=svg(56,56,shape(4,4,dotGrid(small,3,true,diag)),'Lipatan diagonal '+(diag?'kanan atas ke kiri bawah':'kiri atas ke kanan bawah')+'. Lubang di '+positions(small));
  const prompt=`Kertas 6 × 6 dilipat ke ${right?'kanan':'kiri'}, lalu ke ${bottom?'bawah':'atas'}. Lipat lagi pada garis jingga sehingga tersisa segitiga hijau. Dua lubang dibuat menembus semua lapisan. Titik di garis lipatan tetap satu saat lipatan itu dibuka. Pilih pola setelah dibuka.`+paper;
  if(seen.has(prompt))continue;
  put(17+g,prompt,sets.map(a=>svg(100,100,shape(2,2,dotGrid(a,6)),'Lubang di '+positions(a))),
   'Buka diagonal dahulu. Lubang pada garis lipatan tetap satu. Di petak 3 × 3 bernomor per baris, lubang berada di '+positions(holes)+'. Tempatkan pola di kuadran '+(bottom?'bawah':'atas')+' '+(right?'kanan':'kiri')+', lalu pantulkan terhadap garis tengah horizontal dan vertikal.');
  n++;
 }
};
