'use strict';
// Paket versi 4. Urutan tetap agar sesi intensif dapat dibangun ulang dari seed.
const bankMudah=(()=>{
 const bank=[[],[],[],[],bankPs[4]];
 const range=n=>Array.from({length:n},(_,i)=>i);
 const prompts=new Set();
 let seed=830154;
 function random(n){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return Math.floor(seed*n/4294967296);
 }
 function shuffle(values){
  const a=[...values];
  for(let i=a.length-1;i>0;i--){
   const j=random(i+1);
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 function add(topic,group,prompt,options,reason){
  options=options.map(String);
  if(prompts.has(prompt)||options.length!==4||new Set(options).size!==4)
   throw Error('Periksa soal mudah '+group+' '+prompt.slice(0,60));
  prompts.add(prompt);
  bank[topic].push({topic,group,prompt,options,key:0,reason});
 }
 const code=s=>'<span class="sampleCode">'+s+'</span>';
 const near=n=>[n,n+1,n-1,n+2];
 const letters='BCDFGHJKLMNPRSTVWXZ';
 const swap=(s,i,j)=>{const a=[...s];[a[i],a[j]]=[a[j],a[i]];return a.join('')};
 for(let j=0;j<10;j++){
  for(let g=0;g<20;g++){
   const [a,b,c,d,e]=shuffle(range(10)).map(String);
   const [x,y,z]=shuffle(letters);
   const q=(prompt,options,why)=>add(0,'cek-mudah-'+g,prompt,options,why);
   const s=[x+a+b+c,a+b+y+c+d,x+a+b+'-'+c+d,x+y+a+b+c+d][g%4];
   if(g<4){
    const changes=[[1,2],[2,3],[0,1],[0,2],[1,3],[0,3],[3,4],[4,5]];
    const others=shuffle(changes.filter(([i,k])=>k<s.length&&s[i]!==s[k])).slice(0,3).map(([i,k])=>swap(s,i,k));
    q('Pilih salinan yang sama persis.'+code(s),[s,...others],'Baca satu karakter setiap kali dari kiri. Urutan yang tepat adalah '+[...s].join(' · ')+'.');
   }else if(g<8){
    const pos=g-4;
    const items=[a,b,c,d,e,x,y,z].slice(0,5+(g%2));
    if(g>5)items[0]=z;
    const index=g%2?items.length-1-pos:pos;
    q('Karakter ke-'+(pos+1)+' dari '+(g%2?'kanan':'kiri')+' yang mana?'+code(items.join(' ')),
     [items[index],...shuffle(items.filter((_,k)=>k!==index)).slice(0,3)],
     'Dari '+(g%2?'kanan':'kiri')+' urutannya '+(g%2?[...items].reverse():items).join(', ')+'. Jadi jawabannya '+items[index]+'.');
   }else if(g<12){
    const tags=[x+a,x+b,y+a,y+b],count=1+random(4),target=tags[g-8];
    const other=tags.filter(t=>t!==target);
    const list=shuffle([...Array(count).fill(target),...range(8-count).map(k=>other[k%3])]);
    q('Berapa kali kode '+target+' muncul?'+code(list.join(' ')),[count,...[1,2,3,4].filter(v=>v!==count)],
     'Kode '+target+' ada pada urutan '+list.flatMap((t,i)=>t===target?[i+1]:[]).join(', ')+'. Hitung satu kali per kode.');
   }else if(g<16){
    const base=x+a+b+c+d,idx=random(4)+1;
    const changed=base.slice(0,idx)+e+base.slice(idx+1);
    q('Digit ke berapa dari kiri yang berubah? Abaikan huruf pertama.'+code(base+'\n'+changed),
     [idx,...[1,2,3,4].filter(i=>i!==idx)],'Bandingkan empat digitnya. Digit ke-'+idx+' berubah dari '+base[idx]+' menjadi '+e+'.');
   }else{
    const start=11+(g-16)*20+j,missing=start+random(4)+1;
    const list=range(6).map(i=>start+i).filter(n=>n!==missing);
    q('Nomor '+z+' berurutan. Mana yang terlewat?'+code(list.map(v=>z+v).join(' ')),
     [missing,...shuffle(list).slice(0,3)].map(v=>z+v),'Di antara '+z+(missing-1)+' dan '+z+(missing+1)+' seharusnya ada '+z+missing+'.');
   }
  }
  const n=j+2,m=3+j%4;
  const num=(g,p,v,why)=>add(1,'angka-mudah-'+g,p,near(v),why);
  num(0,'Lanjutkan pola penjumlahan.'+code(range(4).map(i=>n+i*m).join(', ')+', …'),n+4*m,'Tambahkan '+m+' setiap kali. Suku berikutnya '+(n+4*m)+'.');
  num(1,'Lanjutkan pola pengurangan.'+code(range(4).map(i=>5*n-i*2).join(', ')+', …'),5*n-8,'Setiap suku berkurang 2. Berikutnya '+(5*n-8)+'.');
  num(2,'Lanjutkan pola perkalian.'+code([n,2*n,4*n,8*n].join(', ')+', …'),16*n,'Kalikan suku terakhir dengan dua. '+8*n+' × 2 = '+16*n+'.');
  num(3,`Setiap rak menyimpan ${m} kotak. Ada ${n} rak penuh. Berapa kotak semuanya?`,m*n,`Jumlah rak × isi per rak = ${n} × ${m} = ${n*m}.`);
  num(4,`Sebanyak ${n*m} tiket dibagi rata ke ${m} loket. Berapa tiket per loket?`,n,`Bagi jumlah tiket dengan jumlah loket. ${n*m} ÷ ${m} = ${n}.`);
  num(5,`Hitung 10% dari ${n*20}.`,2*n,`Sepuluh persen sama dengan sepersepuluh. ${n*20} ÷ 10 = ${2*n}.`);
  num(6,`Seperempat dari ${n*8} berkas sudah dipindai. Berapa yang sudah dipindai?`,2*n,`Seperempat berarti dibagi empat. ${n*8} ÷ 4 = ${n*2}.`);
  num(7,`Dalam satu jam ada 60 menit. Berapa menit tersisa setelah ${n*5} menit berlalu?`,60-n*5,`Kurangi waktu yang sudah berlalu. 60 − ${n*5} = ${60-n*5}.`);
  num(8,`Peti A memiliki berat ${n+3} kg dan B ${n+7} kg. Berapa rata-ratanya dalam kg?`,n+5,`Jumlahkan dua berat, lalu bagi dua. ${2*n+10} ÷ 2 = ${n+5}.`);
  num(9,`Ada ${n} pasang sepatu. Berapa sepatu jika dihitung satu per satu?`,n*2,`Satu pasang terdiri dari dua sepatu. ${n} × 2 = ${n*2}.`);
  num(10,`Berapa sentimeter panjang tali ${n} meter?`,100*n,`Satu meter sama dengan 100 cm. ${n} × 100 = ${100*n} cm.`);
  num(11,`Dari ${n+14} peti, ${m} sudah dikirim. Berapa yang tersisa?`,n+14-m,`Jumlah awal dikurangi yang dikirim. ${n+14} − ${m} = ${n+14-m}.`);
  num(12,`Loket memproses ${n} orang setiap menit. Dalam 5 menit berapa orang terlayani?`,5*n,`Laju × waktu = ${n} × 5 = ${5*n} orang.`);
  num(13,`Jika satu dus berisi ${n} kaleng, berapa isi 3 dus yang sama?`,n*3,`Tiga dus berisi 3 × ${n} = ${3*n} kaleng.`);
  num(14,`Berapa selisih antara ${n*4+10} dan ${n*2+5}?`,2*n+5,`Kurangi yang lebih kecil dari yang besar. ${4*n+10} − ${n*2+5} = ${2*n+5}.`);
  num(15,`Rasio map merah terhadap biru adalah 1 banding 3. Jika ada ${3*n} map biru, ada berapa map merah?`,n,`Tiga bagian biru mewakili ${3*n} map. Satu bagian merah berisi ${3*n} ÷ 3 = ${n}.`);
  num(16,`Sebuah angka ditambah ${m} menjadi ${n+m+9}. Berapa angka awalnya?`,n+9,`Balik operasi tambah dengan mengurangi. ${n+m+9} − ${m} = ${n+9}.`);
  num(17,`Berapa lusin pensil jika jumlahnya ${12*n} buah?`,n,`Satu lusin berisi 12. Jadi ${12*n} ÷ 12 = ${n} lusin.`);
  num(18,`Tim pagi mencatat ${3*n} paket dan tim siang ${n+4} paket lain. Berapa totalnya?`,4*n+4,`Jumlahkan kedua catatan. ${3*n} + ${n+4} = ${4*n+4}.`);
  num(19,`Dua puluh persen dari ${10*n} berapa?`,2*n,`Dua puluh persen sama dengan seperlima. ${10*n} ÷ 5 = ${2*n}.`);
 }
 const synonyms=[
  ['cepat','lekas'],['tepat','akurat'],['cermat','teliti'],['rapi','teratur'],['mudah','gampang'],
  ['selesai','tuntas'],['hemat','irit'],['ragu','bimbang'],['aman','terlindung'],['luas','lapang'],
  ['sulit','sukar'],['rajin','tekun'],['lugas','langsung'],['gembira','senang'],['tenang','tenteram'],
  ['lazim','umum'],['ringkas','singkat'],['rusak','cacat'],['jujur','lurus hati'],['mahir','terampil'],
  ['memeriksa','mengecek'],['menolong','membantu'],['mengawali','memulai'],['menyusun','menata'],['memilih','menyeleksi'],
  ['menunda','menangguhkan'],['menjawab','merespons'],['menghitung','membilang'],['melihat','memandang'],['menerima','mendapatkan']
 ];
 const opposites=[
  ['besar','kecil'],['maju','mundur'],['ramai','sepi'],['awal','akhir'],['naik','turun'],
  ['panjang','pendek'],['buka','tutup'],['sering','jarang'],['dekat','jauh'],['tinggi','rendah'],
  ['cepat','lambat'],['terang','gelap'],['berat','ringan'],['tua','muda'],['penuh','kosong'],
  ['luar','dalam'],['masuk','keluar'],['benar','salah'],['atas','bawah'],['tetap','berubah'],
  ['panas','dingin'],['kering','basah'],['malam','siang'],['dahulu','kemudian'],['kurang','lebih'],
  ['depan','belakang'],['bersih','kotor'],['baru','lama'],['hidup','mati'],['kuat','lemah']
 ];
 for(const [k,rows] of [synonyms,opposites].entries())rows.forEach(([word,key],i)=>{
  const choices=shuffle(rows.slice(i<20?0:20,i<20?20:30).map(v=>v[1]).filter(s=>s!==key)).slice(0,3);
  add(2,'kata-'+(3*k+Math.floor(i/10)),(k?'Apa lawan kata':'Mana kata yang maknanya paling dekat dengan')+' “'+word+'”?',
   [key,...choices],k?`“${word}” dan “${key}” memiliki arti berlawanan.`:`Dalam penggunaan umum, “${word}” memiliki arti yang dekat dengan “${key}”.`);
 });
 const pairs=[
  ['pensil','menulis'],['gunting','memotong'],['sapu','menyapu'],['timbangan','menimbang'],['penggaris','mengukur panjang'],
  ['payung','melindungi dari hujan'],['senter','menerangi'],['kompas','menunjukkan arah'],['termometer','mengukur suhu'],['jam','menunjukkan waktu'],
  ['dokter','rumah sakit'],['guru','sekolah'],['koki','dapur'],['pilot','pesawat'],['masinis','kereta'],
  ['petani','sawah'],['nelayan','laut'],['apoteker','apotek'],['pustakawan','perpustakaan'],['montir','bengkel'],
  ['apel','buah'],['bayam','sayuran'],['melati','bunga'],['hiu','ikan'],['merpati','burung'],
  ['emas','logam'],['biola','alat musik'],['sepeda','kendaraan'],['kemeja','pakaian'],['sendok','alat makan'],
  ['mata','melihat'],['telinga','mendengar'],['hidung','mencium bau'],['lidah','mengecap'],['kaki','berjalan'],
  ['gigi','mengunyah'],['tangan','menggenggam'],['paru-paru','bernapas'],['jantung','memompa darah'],['otak','berpikir']
 ];
 pairs.forEach(([word,key],i)=>{
  const k=Math.floor(i/10),set=pairs.slice(k*10,k*10+10);
  const [a,b]=set[(i+3)%10];
  const other=shuffle(set.map(v=>v[1]).filter(s=>s!==key&&s!==b)).slice(0,3);
  add(2,'kata-'+(6+k),`Lengkapi analogi. ${a} → ${b}, maka ${word} → …`,[key,...other],
   'Gunakan hubungan '+['alat dan kegunaan','profesi dan tempat bekerja','contoh dan kelompok','bagian tubuh dan fungsi'][k]+'. Pasangannya adalah '+word+' dan '+key+'.');
 });
 const people=['Ayu','Bayu','Cici','Dian','Eka','Fani','Gita','Hadi','Intan','Joko','Kiki','Lina','Mira','Nina','Oki','Putri','Raka','Sari','Toni','Vina'];
 for(let j=0;j<10;j++){
  const [a,b,c,d]=people.slice(j,j+4),list=[a,b,c,d];
  const logic=(g,p,answer,others,reason)=>add(2,'logika-mudah-'+g,p,[answer,...others],reason);
  const who=(g,p,i,reason)=>logic(g,p,list[i],list.filter((_,k)=>k!==i),reason);
  who(0,`${a} tiba sebelum ${b}. ${c} sesudah ${b} dan ${d} terakhir. Siapa yang datang pertama?`,0,'Urutannya '+list.join(', ')+'. Orang paling awal adalah '+a+'.');
  who(1,`${a} lebih tinggi dari ${b} dan ${c}. ${d} lebih tinggi dari ${a}. Siapa yang tertinggi?`,3,`${d} lebih tinggi dari ${a}, sedangkan dua orang lain lebih pendek dari ${a}.`);
  const days=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],step=1+Math.floor(j/7);
  logic(2,`Hari ini ${days[j%7]}. Hari apa ${step} hari lagi?`,days[(j+step)%7],[0,3,4].map(k=>days[(j+k)%7]),'Maju '+step+' hari dari '+days[j%7]+' sampai '+days[(j+step)%7]+'.');
  const line=shuffle(list);
  who(3,'Urutan dari kiri adalah '+line.join(', ')+'. Siapa tepat di kanan '+line[1]+'?',list.indexOf(line[2]),'Bergerak satu tempat ke kanan dari '+line[1]+', kamu menemukan '+line[2]+'.');
  const tag=letters[j];
  logic(4,`Setiap peti bertanda ${tag} masuk rak ${j+2}. Peti ini bertanda ${tag}. Ke rak mana peti ini masuk?`,j+2,[j+1,j+3,j+4],`Terapkan aturan untuk tanda ${tag}. Peti masuk rak ${j+2}.`);
  const s=shuffle(letters).slice(0,4).join(''),rev=[...s].reverse().join('');
  logic(5,'Balik urutan huruf '+s+'.',rev,[s,swap(rev,0,1),swap(rev,2,3)],'Mulai dari huruf paling kanan. Hasilnya '+rev+'.');
  const names=shuffle(list),selected=j%3+1;
  who(6,'Antrean dari depan adalah '+names.join(', ')+'. Jika orang pertama pergi, siapa di urutan ke-'+selected+' sekarang?',list.indexOf(names[selected]),'Hapus nama pertama. Urutan baru menjadi '+names.slice(1).join(', ')+'.');
  const start=j+1;
  logic(7,'Lengkapi urutan alfabet. '+[0,1,2].map(i=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[start+i]).join(', ')+', …',
   'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[start+3],[4,5,6].map(i=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[start+i]),'Lanjutkan satu huruf setelah '+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[start+2]+', yaitu '+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[start+3]+'.');
  const word=['KAPAL','PETI','GUDANG','BERKAS','LABEL','KARTON','MEJA','SEGEL','RAK','LOKET'][j];
  const vowels=word.replace(/[^AIUEO]/g,'').length;
  logic(8,'Berapa huruf vokal dalam kata '+word+'?',vowels,range(4).filter(k=>k!==vowels),'Vokal yang muncul adalah '+word.replace(/[^AIUEO]/g,'').split('').join(', ')+'. Setiap kemunculan dihitung.');
  const [p,q,r,t]=shuffle(letters),digit=String(j);
  logic(9,'Kode mana yang berawalan '+p+' dan berakhiran '+digit+'?',p+q+digit,[p+r+(j+1)%10,q+p+digit,t+r+digit],'Periksa huruf pertama dan digit terakhir. Hanya '+p+q+digit+' yang cocok.');
 }
 // Setiap gambar hanya menuntut satu pengamatan atau satu perubahan.
 const svg=(w,h,body,label)=>`<svg class="hFig" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
 const at=(x,y,shape)=>`<g transform="translate(${x} ${y})">${shape}</g>`;
 const shapes=[
  '<circle r="11" fill="#007569"/>','<rect x="-10" y="-10" width="20" height="20" rx="1" fill="#193c58"/>',
  '<path d="M0 -13L13 10H-13Z" fill="#b4510c"/>','<path d="M0 -14L13 0 0 14 -13 0Z" fill="#734494"/>',
  '<path d="M-4 -12h8v8h8v8h-8v8h-8v-8h-8v-8h8Z" fill="#a13742"/>',
  '<circle r="10" fill="none" stroke="#245ca2" stroke-width="4"/>'
 ];
 const names=['lingkaran','persegi','segitiga','belah ketupat','tanda tambah','cincin'];
 const cells=range(9).map(k=>`<rect x="${k%3*34+1}" y="${Math.floor(k/3)*34+1}" width="32" height="32" rx="4" fill="#e5eef2"/>`).join('');
 const board=(pos,shape)=>svg(102,102,cells+pos.map(k=>at(17+k%3*34,17+Math.floor(k/3)*34,shapes[shape])).join(''),
  names[shape]+' di petak '+pos.map(k=>k+1).join(', '));
 const strip=ids=>svg(36*ids.length,36,ids.map((id,k)=>at(k*36+18,18,shapes[id])).join(''),ids.map(i=>names[i]).join(', '));
 const arrow=k=>`<g transform="rotate(${90*k})"><path d="M-4 14V0H-13L0 -15 13 0H4V14Z" fill="#11695e"/></g>`;
 const directions=['atas','kanan','bawah','kiri'];
 const single=k=>svg(46,46,at(23,23,arrow(k)),'Panah ke '+directions[k]);
 const positionNote='Nomori petak 1–9 per baris dari kiri atas. ';
 for(let j=0;j<40;j++){
  const group=Math.floor(j/10);
  const fig=(g,p,o,why)=>add(3,'mudah-'+(g*4+group),p,o,why);
  const pos=shuffle(range(9)),shape=j%6;
  const size=2+group%2;
  const key=pos.slice(0,size).sort();
  const image=board(key,shape);
  if(prompts.has('Pilih gambar yang sama persis dengan contoh.'+image)){j--;continue}
  fig(0,'Pilih gambar yang sama persis dengan contoh.'+image,
   [image,...[0,1,2].map(n=>board([...key.slice(1),pos[size+n]].sort(),shape))],
   positionNote+'Gambar yang sama menempatkan semua tanda di petak '+key.map(n=>n+1).join(', ')+'.');
  const i=range(6).flatMap(a=>range(6).filter(b=>b!==a).map(b=>[a,b]))[j%30];
  const pattern=j<30?[...i,...i,i[0]]:[i[0],i[0],i[1],i[0],i[0]];
  const others=shuffle(range(6).filter(k=>!i.includes(k)));
  fig(1,'Gambar apa yang melanjutkan pola berulang ini?'+strip(pattern),[i[1],i[0],...others.slice(0,2)].map(k=>strip([k])),
    'Ulangi kelompok '+pattern.slice(0,j<30?2:3).map(k=>names[k]).join(' – ')+'. Berikutnya adalah '+names[i[1]]+'.');
  const start=j%4,length=3+Math.floor((j%20)/4),delta=j<20?1:3;
  const seq=range(length).map(k=>(start+k*delta)%4);
  const answer=(start+length*delta)%4;
  const drawing=svg(length*38,38,seq.map((v,k)=>at(19+38*k,19,arrow(v))).join(''),seq.map(k=>directions[k]).join(', '));
  fig(2,'Panah berputar seperempat putaran setiap langkah. Pilih arah berikutnya.'+drawing,
   [answer,...range(4).filter(v=>v!==answer)].map(single),
   'Setiap langkah bergerak '+(delta===1?'searah':'berlawanan arah')+' jarum jam. Dari arah '+directions[seq.at(-1)]+' panah menuju '+directions[answer]+'.');
  const step=[1,-1,3,-3][group];
  const from=range(9).filter(p=>step===1?p%3!==2:step===-1?p%3!==0:step===3?p<6:p>=3)[j%6];
  const symbol=Math.floor((j%10)/6)+group;
  const to=from+step;
  const move=['kanan','kiri','bawah','atas'][group];
  fig(3,'Geser tanda satu petak ke '+move+'. Pilih hasilnya.'+board([from],symbol),
   [to,from,...shuffle(range(9).filter(k=>k!==from&&k!==to)).slice(0,2)].map(v=>board([v],symbol)),
   positionNote+'Satu langkah ke '+move+' dari petak '+(from+1)+' berakhir di petak '+(to+1)+'.');
  const a=Math.floor(j/8),n=1+j%8;
  const example=board(pos.slice(0,n).sort(),a);
  const target=(a+1)%6;
  const countImg=v=>board(range(v),target);
  fig(4,'Pilih gambar dengan jumlah tanda yang sama. Abaikan bentuk dan letaknya.'+example,
   [n,...shuffle(range(9).map(k=>k+1).filter(v=>v!==n)).slice(0,3)].map(countImg),
   'Ada '+n+' tanda pada contoh. Cari pilihan yang berisi tepat '+n+' tanda.');
 }
 return bank;
})();
