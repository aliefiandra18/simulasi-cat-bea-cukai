'use strict';
// Stabil lintas muat ulang. Jangan ubah urutan atau seed pada versi paket ini.
const bankHots=(()=>{
 let seed=427193;
 const rand=n=>Math.floor(((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)*n);
 const range=n=>Array.from({length:n},(_,i)=>i);
 const pick=a=>a[rand(a.length)];
 function shuffle(a){
  a=[...a];
  for(let i=a.length-1;i>0;i--){
   const k=rand(i+1);
   [a[k],a[i]]=[a[i],a[k]];
  }
  return a;
 }
 const pool=[[],[],[],[],bankPs[4]];
 const prompts=new Set();
 function add(topic,group,prompt,choices,reason){
  const options=choices.map(String);
  if(prompts.has(prompt)||options.length!==4||new Set(options).size!==4)throw Error('Periksa '+group+' '+prompt.slice(0,120));
  prompts.add(prompt);
  pool[topic].push({topic,group,prompt,options,key:0,reason});
 }
 figuralBank({range,rand,pick,shuffle,add});
 const code=s=>'<span class="sampleCode">'+s+'</span>';
 const chars='BCDFGHJKLMNPRSTVWXZ';
 const number=()=>shuffle(range(10)).slice(0,6).join('');
 const swap=(s,i,j)=>{let a=[...s];[a[i],a[j]]=[a[j],a[i]];return a.join('')};
 const pad=n=>String(n).padStart(2,'0');
 const time=n=>pad(Math.floor(n/60))+'.'+pad(n%60);
 const four=range(4),ABC='ABCD';
 function lines(a){return code(a.map((v,i)=>ABC[i]+' · '+v).join('\n'))}
 for(let g=0;g<10;g++)for(let j=0;j<20;j++){
  const s=number(),[a,b,c,d,e,f]=s.split(''),[x,y,z,w]=shuffle(chars);
  const group='cek'+g+'-'+j%2;
  const ask=(prompt,opts,reason)=>add(0,group,prompt,opts,reason);
  function rows(prompt,items,hint){
   const order=shuffle(four),key=order.indexOf(0);
   ask(prompt+lines(order.map(i=>items[i])),[ABC[key],...four.filter(i=>i!==key).map(i=>ABC[i])],
    'Baris '+ABC[key]+' memenuhi kedua syarat. '+order.map((i,k)=>ABC[k]+' → '+hint[i]).join('. ')+'.');
  }
  if(g===0){
   const target=y+c+b+a+'-'+f+e+d+x;
   ask('Balik digit di tiap blok secara terpisah. Tukar huruf ujung tanpa menukar blok. Pilih hasilnya.'+code(x+a+b+c+'-'+d+e+f+y),
    [target,swap(target,1,2),swap(target,5,6),swap(target,0,8)],'Blok menjadi '+c+b+a+' dan '+f+e+d+'. Setelah huruf ditukar, hasilnya '+target+'.');
  }
  if(g===1){
   const r=shuffle(four).map(i=>1000+17*j+i*13+rand(12)),k=pick([7,9,11,13]),v=rand(12)+10;
   const items=r.map((n,i)=>n+'–'+(n+v-1+(i&1))+'   '+(n+v-1+k+Number(i>=2)));
   rows(`Pilih baris dengan tepat ${v} nomor berurutan (kedua batas dihitung) dan angka kanan tepat ${k} di atas batas akhir.`,items,r.map((n,i)=>(v+(i&1))+' nomor, selisih '+(k+Number(i>=2)-(i&1))));
  }
  if(g===2){
   const k=pick([12,14,16,18]),pause=rand(5)+2;
   const starts=four.map(i=>470+rand(30)+i*40);
   rows(`Cari durasi kerja bersih ${k} menit dengan jeda tepat ${pause} menit. Kolom terakhir adalah lama jeda.`,
    starts.map((n,i)=>time(n)+'–'+time(n+k+pause+(i&1)+Number(i>1))+'   '+(pause+Number(i>1))),
    four.map(i=>(k+(i&1))+' menit bersih, jeda '+(pause+Number(i>1))));
  }
  if(g===3){
   const src=x+a+y+b+z+c+w+d,ev=j%2,tag=ev?'genap':'ganjil';
   const part=range(4).map(k=>src[k*2+ev]).reverse().join('');
   const other=range(4).map(k=>src[k*2+1-ev]).join('');
   const ans=part+other;
   ask('Baca karakter posisi '+tag+' dari kanan ke kiri, lalu sisanya dari kiri ke kanan. Posisi dihitung dari kiri mulai 1.'+code(src),
    [ans,swap(ans,1,2),swap(ans,5,6),part+[...other].reverse().join('')],'Bagian pertama '+part+', lalu '+other+'. Urutan akhir '+ans+'.');
  }
  if(g===4){
   const start=rand(40)+30,move=rand(12)+4,loss=rand(4)+1;
   const nums=four.map(i=>start+6*i);
   rows(`Dari tiap stok awal, pindahkan ${move} unit ke rak baru. Di rak baru, ${loss} unit rusak. Pilih catatan yang benar.\n`+'<br>Awal · sisa lama · baru utuh',
    nums.map((n,i)=>n+'     '+(n-move+(i&1))+'      '+(move-loss+Number(i>1))),
    nums.map((n,i)=>'seharusnya '+(n-move)+' dan '+(move-loss)));
  }
  if(g===5){
   const source=x+a+b+c+y+d+e+f;
   const target=swap(swap(source,1,3),5,6);
   ask('Tukar digit pertama dengan ketiga, lalu digit keempat dengan kelima. Huruf tidak ikut dihitung. Pilih salinan yang tepat.'+code(source),
   [target,swap(target,6,7),swap(target,2,3),swap(target,5,6)],'Tiga digit pertama menjadi '+c+b+a+', lalu tiga terakhir '+e+d+f+'. Kodenya '+target+'.');
  }
  if(g===6){
   const target=j%2?x:y,end=j%2?b:a;
   const extra=range(4).map(k=>k<j%5?target+c:(k%2?target+end:z+c));
   const tags=shuffle([x+a,y+a,x+b,y+b,z+a,x+c,z+b,y+c,...extra]);
   const match=tags.filter(v=>(v[0]===target)!==(v[1]===end));
   const count=match.length;
   ask('Hitung label yang memenuhi tepat satu syarat. Hurufnya '+target+' atau digitnya '+end+'. Abaikan label yang memenuhi keduanya.'+code(tags.slice(0,6).join(' ')+'\n'+tags.slice(6).join(' ')),
    [count,count+1,count-1,count+2],'Yang lolos sesuai urutan ialah '+match.join(', ')+'. Jumlahnya '+count+'.');
  }
  if(g===7){
   const key=[x,y,z,w],digits=[a,b,c,d],seq=shuffle(four);
   const out=seq.map(i=>digits[i]).reverse().join('');
   ask('Gunakan kunci untuk mengubah '+seq.map(i=>key[i]).join('')+', lalu balik hasilnya dan tukar dua digit tengah.'+code(key.map((ch,i)=>ch+'='+digits[i]).join('  ')),
    [swap(out,1,2),out,swap(out,0,3),swap(out,0,1)],'Setelah dikonversi menjadi '+[...out].reverse().join('')+', dibalik menjadi '+out+', lalu ditukar menjadi '+swap(out,1,2)+'.');
  }
  if(g===8){
   const pair=[a+b,b+c,d+e,e+f];
   rows('Cari baris yang menyalin dua digit pertama dalam urutan terbalik dan mempertahankan huruf terakhir persis sama.',
    pair.map((p,i)=>p+z+x+' → '+((i&1)?p:[...p].reverse().join(''))+y+(i>1?x.toLowerCase():x)),
    pair.map(p=>'awalan wajib '+[...p].reverse().join('')+', akhiran '+x));
  }
  if(g===9){
   const src=s+x+y,one=swap(src,2,3),two=swap(src,4,5);
   const opts=shuffle([src,one,two,swap(two,6,7)]);
   const target=opts.filter(v=>v[2]===c&&v[6]===x);
   const pair=target.map(v=>ABC[opts.indexOf(v)]).sort().join(' dan ');
   const others=['A dan B','A dan C','A dan D','B dan C','B dan D','C dan D'].filter(v=>v!==pair);
   ask('Pasangan mana yang identik jika hanya karakter ke-5 dan ke-6 diabaikan?'+lines(opts),[pair,...shuffle(others).slice(0,3)],
    'Hapus dua posisi itu dari tiap baris. Sisa '+a+b+c+d+x+y+' muncul di '+pair+'.');
  }
 }
 // Pengecoh menggunakan hasil antara atau kesalahan hitung yang lazim.
 for(let g=0;g<20;g++)for(let j=0;j<10;j++){
  const n=j+3,m=rand(6)+3,k=rand(5)+2;
  const ask=(prompt,result,wrong,reason)=>{
   const options=[...new Set([result,...wrong,result+1,result-1,result+2,result-2].filter(v=>v>=0))].slice(0,4);
   add(1,'hitung'+g,prompt,options,reason);
  };
  switch(g){
   case 0:{
    const all=100*n,p=pick([20,40,60]),r=all*(100-p)/100,fail=r/4;
    ask(`Dari ${all} paket, ${p}% langsung lolos. Seperempat sisanya ditahan. Dari paket yang belum lolos dan tidak ditahan, setiap paket ke-3 perlu dibuka. Berapa paket dibuka?`,fail,[r/3|0,all/4,3*fail],`Tersisa ${r}. Setelah ${fail} ditahan, ada ${3*fail} paket. Sepertiganya adalah ${fail}.`);break}
   case 1:{
    const a=m+2,b=m,total=a*n+b*(n+k);
    ask(`Mesin A memproses ${a} label/menit dan B ${b}. Keduanya mulai bersama. Setelah bekerja 2 menit, A berhenti selama ${k} menit lalu bekerja lagi. Kapan ${total} label selesai, dalam menit sejak awal?`,n+k,[n,Math.ceil(total/(a+b)),n+k*2],`Selama jeda, B memproses ${b*k} label. Sisa ${n*(a+b)} dibagi laju gabungan ${a+b}, yaitu ${n} menit. Tambahkan jeda ${k} menit.`);break}
   case 2:{
    const d=m*n,all=(2*m+1)*n;
    ask(`Dua rak memuat ${all} map. Setelah ${k} map dipindahkan dari A ke B, rasio A terhadap B menjadi ${m} : ${m+1}. Berapa isi A semula?`,d+k,[d,d-k,all-d+k],`Satu bagian = ${all} ÷ ${2*m+1} = ${n}. Setelah pindah A berisi ${d}, jadi awalnya ${d+k}.`);break}
   case 3:{
    const a=10+n,b=20+k,mean=(2*a+3*b)/5;
    const total=2*a+3*b,extra=5*Math.ceil(mean)+10-total;
    ask(`Dua peti rata-rata ${a} kg dan tiga lainnya rata-rata ${b} kg. Satu peti ${a} kg diganti sehingga rata-rata kelimanya menjadi ${Math.ceil(mean)+2} kg. Berapa kg berat peti pengganti?`,a+extra,[extra,b+extra,a+2],`Total awal ${total} kg, target ${total+extra} kg. Kenaikan ${extra} kg ditambahkan ke berat lama ${a} kg.`);break}
   case 4:{
    const both=k+3,none=m+3,a=3*n+10,b=2*n+10,total=a+b-both+none;
    ask(`Dari ${total} berkas, ${a} memiliki cap A, ${b} memiliki cap B, dan ${none} tanpa kedua cap. Berapa berkas dengan tepat satu jenis cap?`,a+b-2*both,[a+b-both,both,a+b],`Ada ${total-none} berkas bercap. Irisannya ${a} + ${b} − ${total-none} = ${both}. Keluarkan irisan dari gabungan, tersisa ${total-none-both}.`);break}
   case 5:{
    const small=3+k,big=small+m,units=n*big+(17-n)*small;
    ask(`Ada 17 peti penuh berkapasitas ${small} atau ${big} unit. Isinya ${units} unit. Jika dua peti besar dibongkar, berapa unit tersisa di semua peti kecil?`,(17-n)*small,[n*small,units-2*big,(17-n)*big],`Jika semuanya kecil totalnya ${17*small}. Selisih ${n*m} menunjukkan ${n} peti besar. Membongkar dua peti besar tidak memengaruhi ${17-n} peti kecil.`);break}
   case 6:{
    const a=4*n,b=6*n;
    ask(`A sendiri menyelesaikan satu arsip dalam ${a} menit, B dalam ${b} menit. A bekerja sendiri ${n} menit, lalu B ikut hingga selesai. Berapa detik lagi diperlukan sejak B ikut?`,108*n,[144*n,108*n+60*n,180*n],`Tersisa ¾ pekerjaan. Laju gabungan 5/${12*n} pekerjaan per menit. Waktu sisa = ¾ × ${12*n} ÷ 5 × 60 = ${108*n} detik.`);break}
   case 7:{
    const a=40*n,full=50*n;
    ask(`Setelah 20% paket dikeluarkan dari gudang, datang ${m*5} paket. Seperlima stok saat itu dikirim, menyisakan ${(a+5*m)*4/5} paket. Berapa stok awal?`,full,[a,a+5*m,full+5*m],`Balik urutannya. Bagi sisa dengan 0,8 menjadi ${a+5*m}, kurangi ${5*m}, lalu bagi ${a} dengan 0,8. Stok awal ${full}.`);break}
   case 8:{
    const cap=8+m,boxes=cap*n+3;
    ask(`Ada ${boxes} peti biasa dan ${2*cap-2} peti khusus. Truk memuat ${cap} peti per perjalanan. Kedua jenis tak boleh dicampur. Setelah satu perjalanan penuh peti biasa, berapa perjalanan tambahan minimum?`,n+2,[n+1,n+3,n],`Sisa biasa ${boxes-cap} perlu ${n} perjalanan dengan pembulatan ke atas. Peti khusus perlu 2 perjalanan terpisah. Jadi ${n+2}.`);break}
   case 9:{
    const p=n+8,h=4*m;
    ask(`Dalam ${p} hari kerja, 8 orang dijadwalkan menuntaskan ${8*p*h} entri. Setelah 3 hari, 2 orang pindah. Jika laju per orang sama dan tidak berubah, berapa entri yang belum selesai saat tenggat?`,2*(p-3)*h,[2*p*h,6*(p-3)*h,2*3*h],`Laju per orang = ${h} entri per hari. Dua orang absen selama ${p-3} hari, sehingga defisit 2 × ${p-3} × ${h} = ${2*(p-3)*h}.`);break}
   case 10:{
    const red=n+2,blue=m+1;
    ask(`Dalam kotak ada ${red} kartu merah dan ${blue} biru. Dua kartu diambil sekaligus. Dari semua pasangan yang mungkin, berapa pasangan yang setidaknya berisi satu merah? Setiap kartu berbeda.`,red*blue+red*(red-1)/2,[red*blue,red*(red-1)/2,(red+blue)*(red+blue-1)/2],`Pasangan campuran ${red*blue}, merah-merah ${red} × ${red-1} ÷ 2 = ${red*(red-1)/2}. Jumlahkan tanpa menghitung urutan dua kali.`);break}
   case 11:{
    const a=n*3,b=n*5,over=6*n;
    ask(`Dua pemeriksaan berkala bersamaan pada menit 0, lalu berulang setiap ${a} dan ${b} menit. Mulai menit ${over}, berapa menit lagi hingga keduanya bersamaan untuk kedua kalinya setelah menit 0?`,24*n,[15*n,30*n,9*n],`KPK kedua selang adalah ${15*n}. Pertemuan kedua terjadi pada menit ${30*n}. Kurangi ${over}, tersisa ${24*n} menit.`);break}
   case 12:{
    const a=n*2,b=3*m,arr=[a,b];for(let i=2;i<=7;i++)arr.push(arr[i-1]+arr[i-2]+(i%2?k:-k));
    ask('Dua suku sebelumnya dijumlahkan, lalu dikoreksi bergantian dengan bilangan tetap. Tentukan jumlah dua suku berikutnya.'+code(arr.slice(0,6).join(', ')+', …, …'),arr[6]+arr[7],[arr[7],arr[6]+arr[7]+2*k,arr[6]+arr[7]-k],`Koreksinya −${k}, +${k} berulang. Berikutnya ${arr[6]} dan ${arr[7]}, jadi total ${arr[6]+arr[7]}.`);break}
   case 13:{
    const d=6*n,v=36,w=60;
    ask(`Kendaraan menempuh ${d} km pada ${v} km/jam dan kembali lewat rute yang sama pada ${w} km/jam. Termasuk berhenti ${m} menit, berapa menit lebih lama dibanding perjalanan pulang-pergi tanpa berhenti pada 60 km/jam?`,4*n+m,[4*n,16*n+m,10*n+m],`Pergi ${10*n} menit, pulang ${6*n}. Acuan ${12*n} menit. Selisih termasuk berhenti adalah ${16*n+m} − ${12*n} = ${4*n+m} menit.`);break}
   case 14:{
    const fixed=10*m,rate=k+2;
    ask(`Biaya sewa terdiri dari biaya tetap dan tarif per jam. Sewa 3 jam Rp${fixed+3*rate}.000 dan 7 jam Rp${fixed+7*rate}.000. Dengan anggaran Rp${fixed+n*rate+rate-1}.000, berapa jam penuh maksimum?`,n,[n+1,n+Math.floor(fixed/rate),n-1],`Selisih harga 4 jam memberi tarif Rp${rate}.000/jam. Biaya tetap Rp${fixed}.000. Sisa anggaran setelah biaya tetap cukup untuk ${n} jam penuh.`);break}
   case 15:{
    const N=5*n;
    ask(`Dari ${N} tiket, 40% prioritas. Hanya tiket reguler baru yang ditambahkan. Berapa tiket baru minimal agar proporsi prioritas tidak lebih dari 25%?`,3*n,[2*n,8*n,3*n+1],`Tiket prioritas tetap ${2*n}. Total minimal empat kali jumlah itu, yakni ${8*n}. Tambahan yang dibutuhkan ${3*n}.`);break}
   case 16:{
    const x=10+n,y=8+k;
    ask(`Dua palet A dan satu B berbobot ${2*x+y} kg. Satu A dan tiga B berbobot ${x+3*y} kg. Berapa kg berat tiga A dan dua B?`,3*x+2*y,[2*x+3*y,3*x+y,x+2*y],`Kalikan persamaan pertama dengan 3 lalu kurangi persamaan kedua. Lima A berbobot ${5*x} kg. A = ${x}, B = ${y}. Jadi 3A + 2B = ${3*x+2*y}.`);break}
   case 17:{
    const initial=n*15;
    ask(`Gudang memuat ${initial} peti. Sepertiga dipindahkan, lalu masuk ${m*5}. Dari stok yang ada, 40% dikirim. Berapa selisih absolut stok akhir dan stok awal?`,Math.abs(initial-(6*n+3*m)),[6*n+3*m,4*n+2*m,5*n],`Setelah pindah dan masuk, ada ${10*n+5*m}. Sisa 60% = ${6*n+3*m}. Selisih mutlak terhadap ${initial} ialah ${Math.abs(initial-6*n-3*m)}.`);break}
   case 18:{
    const a=2*n,b=3*n;
    ask(`Dua roda gigi terhubung langsung. Roda A memiliki ${a} gigi dan B ${b}. A berputar ${3*m} kali searah jarum jam, lalu berbalik ${3*k} kali. Berapa putaran bersih B tanpa memperhatikan arah?`,2*Math.abs(m-k),[2*(m+k),3*Math.abs(m-k),2*m],`Putaran bersih A adalah ${3*Math.abs(m-k)}. Setiap putaran A menggerakkan B sebesar ${a}/${b} putaran. Hasilnya ${2*Math.abs(m-k)}.`);break}
   case 19:{
    const a=n+4,b=m+5;
    ask(`Pada denah 1 : 200, gudang berukuran ${a} × ${b} cm. Lorong selebar 2 m dibuat di sepanjang keempat sisi bagian dalam. Berapa m² luas yang tersisa di tengah?`,(2*a-4)*(2*b-4),[(2*a-2)*(2*b-2),4*a*b-8,4*a*b],`Dimensi sebenarnya ${2*a} × ${2*b} m. Setiap dimensi dikurangi 4 m karena ada lorong di kedua ujung. Luas bersih ${2*a-4} × ${2*b-4} m².`);break}
  }
 }
 const contexts=[
  ['peti','segel utuh','label terbaca','bobot sesuai','rak A','rak B'],
  ['berkas','tanda tangan lengkap','kode terbaca','tanggal sesuai','baki P','baki Q'],
  ['truk','izin aktif','nomor cocok','muatan tercatat','jalur 2','jalur 4'],
  ['kiriman','alamat lengkap','resi aktif','nama cocok','zona timur','zona barat'],
  ['laporan','nomor unik','lampiran lengkap','total sesuai','folder X','folder Y'],
  ['alat','baterai penuh','sensor aktif','jam akurat','lemari 3','lemari 5'],
  ['paket','kode unik','alamat cocok','berat tercatat','meja 7','meja 8'],
  ['kartu','foto jelas','nama sesuai','nomor aktif','kotak hijau','kotak biru'],
  ['kontainer','nomor cocok','pintu terkunci','segel tercatat','blok C','blok D'],
  ['tiket','kode aktif','jadwal cocok','nama terdaftar','loket 5','loket 6']
 ];
 let reading=0;
 const verbal=(g,p,o,r)=>add(2,'baca'+(g<16?reading++%16:g),p,o,r);
 // Tafsir, cakupan klaim, syarat perlu/cukup dan penilaian bukti.
 contexts.forEach(([item,a,b,c,x,y],i)=>{
  const A='“'+a+'”',B='“'+b+'”',C='“'+c+'”';
  const v=(g,p,o,r)=>{
   // Dua versi bahasa dengan pola penalaran sama. Sisanya memakai tugas berbeda.
   if(i<2)verbal(2*g+i%2,p,o,r);
  };
  v(0,`“Tidak semua ${item} di ${x} memenuhi syarat ${A}. Namun, semua yang tidak memenuhi syarat itu memenuhi ${B}.” Manakah yang pasti benar?`,
   [`Ada ${item} di ${x} yang memenuhi ${B} tetapi tidak memenuhi ${A}.`,`Setiap ${item} di ${x} memenuhi ${B}.`,`Sebagian ${item} di ${x} pasti memenuhi kedua syarat.`,`Tak satu pun ${item} di ${x} memenuhi ${A}.`],
   '“Tidak semua” memastikan ada setidaknya satu pengecualian. Kalimat kedua mengharuskan pengecualian itu memenuhi '+B+'. Tidak ada informasi tentang banyaknya yang memenuhi kedua syarat.');
  v(1,`“Hanya ${item} yang memenuhi ${A} dan ${B} yang boleh masuk ${x}, kecuali yang mendapat dispensasi.” Satu ${item} diizinkan masuk meskipun tidak memenuhi ${B}. Apa simpulan terkuat?`,
   ['Ada dispensasi, sedangkan status syarat pertama belum diketahui.','Ada dispensasi dan kedua syarat pasti gagal.','Syarat pertama pasti dipenuhi sehingga dispensasi tidak diperlukan.','Setiap yang memenuhi syarat kedua pasti diizinkan masuk.'],
   'Tanpa dispensasi, izin mensyaratkan kedua kondisi sekaligus. Gagal satu kondisi saja menuntut pengecualian. Status '+A+' tidak bisa ditentukan dari data itu.');
  v(2,`Seorang penyelia menyatakan, “Setiap ${item} yang memenuhi ${A} tetapi tidak memenuhi ${B} pasti berada di ${y}.” Temuan tunggal mana yang membantahnya?`,
   [`Di luar ${y}, memenuhi ${A} saja dari dua syarat itu.`,`Di ${y}, tidak memenuhi keduanya.`,`Di luar ${y}, memenuhi keduanya.`,`Di ${y}, memenuhi ${A} tetapi tidak ${B}.`],
   'Satu contoh penyangkal harus memenuhi seluruh bagian “jika” tetapi melanggar akibatnya. Data di luar '+y+' baru membantah klaim jika syarat pertama terpenuhi dan kedua gagal.');
  v(3,`Satu ${item} berstatus ${C} jika dan hanya jika tepat satu di antara ${A} dan ${B} terpenuhi. Diketahui status ${C} tidak diberikan. Kalimat mana yang setara dengan informasi tersisa?`,
   ['Kedua syarat memiliki status sama, keduanya terpenuhi atau keduanya gagal.','Kedua syarat pasti gagal bersamaan.','Satu atau kedua syarat pasti terpenuhi.','Kedua syarat tidak mungkin terpenuhi bersama.'],
   'Negasi “tepat satu” mencakup nol atau dua. Frasa “jika dan hanya jika” memastikan hubungan berlaku dalam dua arah.');
  v(4,`“Belum ada bukti bahwa semua ${item} di ${y} memenuhi ${A}. Semua sampel yang diperiksa memenuhi ${B}.” Pilih ringkasan yang mempertahankan tingkat kepastian penulis.`,
   [`${B} terkonfirmasi pada sampel. Cakupan ${A} di seluruh populasi belum dipastikan.`,`Semua ${item} memenuhi ${B}, tetapi sebagian gagal ${A}.`,`Sampel membuktikan ${A} tidak pernah terpenuhi.`,`Jika sampel memenuhi ${B}, seluruh populasi pasti memenuhi ${A}.`],
   'Belum ada bukti menyeluruh tidak berarti sudah ditemukan pelanggaran. Hasil tentang sampel juga tidak otomatis berlaku untuk populasi.');
  v(5,`Pemeriksaan ${item} di ${x} dipercepat setelah panduan baru dipasang. Penyelia menyimpulkan panduan itu penyebabnya. Temuan mana yang paling melemahkan kesimpulan tersebut?`,
   [`Pada hari yang sama, kasus rumit dialihkan ke ${y}. Waktu per kasus sejenis tetap sama.`,`Di ${y} jumlah kasus berbeda dari ${x}.`,'Sebagian petugas telah membaca panduan beberapa hari sebelumnya.','Sebagian besar petugas menilai panduan itu mudah dipahami.'],
   'Perubahan komposisi kasus dapat menurunkan rata-rata tanpa mempercepat satu jenis pekerjaan pun. Perbandingan kasus sejenis secara langsung menguji dugaan penyebab.');
  v(6,`“Kecuali jika ${A} dan ${B} sama-sama terpenuhi, setiap ${item} harus diperiksa ulang.” Pernyataan setara mana yang tidak menambahkan aturan baru?`,
   [`Bila setidaknya satu syarat gagal, pemeriksaan ulang wajib.`,`Pemeriksaan ulang wajib hanya bila kedua syarat gagal.`,`Jika dua syarat terpenuhi, pemeriksaan ulang dilarang.`,`Jika diperiksa ulang, setidaknya satu syarat pasti gagal.`],
   'Pengecualian dari kewajiban tidak sama dengan larangan. Cukup satu syarat gagal agar kewajiban berlaku. Arah implikasinya tidak boleh dibalik.');
  v(7,`Tim menyarankan menghentikan pemeriksaan tambahan atas ${item} di ${x} karena tiga bulan ini tidak ada kesalahan pada laporan akhir. Informasi apa yang paling penting sebelum menerima alasan itu?`,
   ['Jumlah kesalahan yang ditemukan dan diperbaiki oleh pemeriksaan tambahan sebelum laporan final.',`Jumlah seluruh ${item} yang masuk ke ${y} selama tahun lalu.`,'Jumlah petugas yang setuju laporan akhir sudah akurat.','Lama waktu untuk mencetak setiap laporan final bulan ini.'],
   'Laporan akhir menggambarkan kondisi setelah koreksi. Tanpa mengetahui kesalahan yang dicegah, kita tidak bisa menilai akibat menghapus tahap tersebut.');
 });
 // Sebuah kesimpulan sah hanya bila benar di setiap keadaan yang memenuhi premis.
 const criteria=[
  ['tepat satu dari @ dan # terpenuhi',(a,b)=>a!==b],
  ['setidaknya satu dari @ dan # terpenuhi',(a,b)=>a||b],
  ['@ terpenuhi hanya jika # terpenuhi',(a,b)=>!a||b],
  ['@ dan # tidak boleh sama-sama terpenuhi',(a,b)=>!(a&&b)],
  ['@ terpenuhi jika dan hanya jika # terpenuhi',(a,b)=>a===b],
  ['jika @ tidak terpenuhi maka # juga tidak terpenuhi',(a,b)=>a||!b]
 ];
 const conjunction=['terpenuhi','gagal'];
 for(let i=0;i<24;i++){
  const [item,...fields]=contexts[i%10],letters=['P','Q','R'];
  const pairs=[[0,1],[1,2],[2,0]];
  const states=range(8).map(k=>[!!(k&4),!!(k&2),!!(k&1)]);
  const describe=row=>row.map((flag,k)=>letters[k]+' '+conjunction[Number(!flag)]).join(', ');
  const codeFor=row=>row.map(b=>b?'ya':'tidak').join(' / ');
  const kind=i%3;
  let valid=false;
  for(let pass=0;!valid;pass++){
   if(pass===1000)throw Error('Periksa batasan verbal');
   const clauses=shuffle(criteria).slice(0,3);
   const fits=state=>clauses.map(([,fn],j)=>fn(...pairs[j].map(k=>state[k])));
   const matches=states.filter(row=>fits(row).every(Boolean));
   if(matches.length!==2)continue;
   const question='Pada satu '+item+', '+letters.map((v,k)=>v+' berarti “'+fields[k]+'”').join(', ')+'. Semua aturan ini berlaku. '+
    clauses.map(([text],j)=>'('+(j+1)+') '+text.replace('@',letters[pairs[j][0]]).replace('#',letters[pairs[j][1]])+'.').join(' ');
   const why='Coba delapan kombinasi status P / Q / R. Yang memenuhi ketiga aturan hanya '+matches.map(codeFor).join(' dan ')+'. ';
   let prompt,opts,hint;
   if(kind===0){
    const wrong=states.filter(row=>fits(row).filter(Boolean).length===2);
    if(wrong.length<3)continue;
    prompt='Manakah status yang mungkin untuk ketiga syarat?';
    opts=[pick(matches),...shuffle(wrong).slice(0,3)].map(describe);
    hint='Setiap pengecoh melanggar tepat satu aturan.';
   }else if(kind===1){
    const fixed=range(3).filter(j=>matches[0][j]===matches[1][j]);
    if(fixed.length!==1)continue;
    const j=fixed[0];
    const sentence=(k,flag)=>letters[k]+(flag?' selalu terpenuhi.':' selalu gagal.');
    prompt='Apa yang pasti benar, apa pun status dua syarat lainnya yang diizinkan aturan?';
    opts=[sentence(j,matches[0][j]),sentence(j,!matches[0][j]),...range(3).filter(k=>k!==j).map(k=>sentence(k,!!rand(2)))];
    hint='Periksa kolom yang sama pada kedua kemungkinan. '+opts[0];
   }else{
    const j=pick(range(3).filter(k=>matches[0][k]!==matches[1][k]));
    const [ok,other]=shuffle(matches);
    const remaining=range(3).filter(k=>k!==j);
    prompt='Jika '+letters[j]+' '+conjunction[Number(!ok[j])]+', bagaimana status dua syarat lain?';
    const status=r=>remaining.map((k,t)=>letters[k]+' '+conjunction[Number(!r[t])]).join(' dan ');
    const answer=status(remaining.map(k=>ok[k]));
    opts=[answer,...states.slice(0,4).map(row=>status(row.slice(1))).filter(v=>v!==answer)];
    hint='Informasi tambahan menyingkirkan '+codeFor(other)+'. Jadi '+answer+'.';
   }
   valid=!prompts.has(question+' '+prompt);
   if(valid)verbal(i%16,question+' '+prompt,opts,why+hint);
  }
 }
 // Perbandingan sebelum/sesudah, bias sampel dan agregasi data.
 const changes=[
  ['pembacaan label','alat pindai','label kotor','label bersih'],
  ['pemeriksaan dokumen','formulir','berkas revisi','berkas baru'],
  ['pembongkaran peti','alat angkut','peti berat','peti ringan'],
  ['pengarahan kendaraan','rambu','truk panjang','mobil kecil'],
  ['pencarian arsip','indeks','arsip lama','arsip baru'],
  ['pemeriksaan barang','meja kerja','barang rapuh','barang standar'],
  ['penghitungan stok','aplikasi','rak campuran','rak seragam'],
  ['verifikasi tiket','prosedur','tiket manual','tiket digital']
 ];
 changes.forEach(([task,tool,hard,easy],i)=>{
  const a=6+i,b=a+4;
  const item=(k,question,opts,why)=>verbal((i+8*k+8)%16,question,opts,why);
  item(0,`Waktu ${task} turun setelah memakai ${tool} baru. Untuk ${hard} rata-rata tetap ${b} menit, untuk ${easy} tetap ${a} menit. Hanya dua kategori ini yang ada. Penjelasan apa yang diperlukan oleh data?`,
   [`Proporsi ${easy} meningkat.`,`Jumlah mutlak ${hard} pasti turun.`,`Setiap kasus ${easy} selesai lebih cepat.`,`Jumlah seluruh kasus meningkat.`],
   'Rata-rata gabungan adalah rata-rata tertimbang. Karena kedua rata-rata kelompok tetap, penurunan hanya terjadi jika proporsi kelompok yang lebih cepat meningkat. Jumlah mutlak belum diketahui.');
  item(1,`Dalam uji ${task}, ${tool} lama dipakai hanya untuk ${hard} dan yang baru hanya untuk ${easy}. Rancangan mana yang paling membantu memisahkan pengaruh jenis kasus dari pengaruh alat atau metode?`,
   [`Di masing-masing jenis kasus, bagi secara acak ke ${tool} lama dan baru dengan kondisi kerja setara.`,`Perbesar kedua kelompok tanpa mengubah pembagian jenis kasus.`,`Bandingkan median dua kelompok awal agar kasus ekstrem kurang berpengaruh.`,`Gunakan ${tool} baru pada semua ${easy} selama sebulan penuh.`],
   'Pembagian awal mencampur dua faktor. Perbandingan dalam jenis kasus yang sama dengan pengacakan mengurangi bias tersebut. Menambah ukuran sampel saja tidak menghilangkannya.');
  const total=100*(i+2),p=10+i;
  item(2,`Dalam survei ${task}, hanya ${total/5} dari ${total} pengguna menjawab. Sebanyak ${p} responden menolak ${tool} baru. Tanpa asumsi tentang yang diam, klaim mana yang pasti benar?`,
   [`Paling banyak ${total-total/5+p} pengguna menolak.`,`Tepat ${5*p} pengguna menolak.`,`Paling sedikit ${total-p} pengguna mendukung.`,`Paling banyak ${p} pengguna menolak.`],
   `Ada ${total-total/5} orang yang tidak menjawab. Jika seluruhnya menolak, batas atasnya ${total-total/5+p}. Mengalikan jumlah penolak dengan lima mengasumsikan responden mewakili populasi.`);
 });
 const cases=[
  ['Kebijakan berlaku sekurang-kurangnya sampai akhir Juni.','Apa yang dapat disimpulkan tentang Juli?','Kebijakan mungkin berlanjut, tetapi belum pasti.','Kebijakan pasti dicabut pada 1 Juli.','Kebijakan pasti berlaku sepanjang Juli.','Kebijakan sudah berakhir sebelum Juni.','Batas minimal tidak menyatakan kapan akhir sebenarnya.'],
  ['Pengajuan bisa diproses paling cepat dua hari setelah diterima dan paling lambat empat hari setelah diterima. Gunakan hari kalender.','Jika diterima Jumat, hari mana yang mustahil?','Sabtu','Minggu','Senin','Selasa','Hari pertama sesudah Jumat adalah Sabtu. Rentang yang mungkin ialah Minggu hingga Selasa.'],
  ['Semua petugas yang mendapat peringatan sudah diberi kesempatan menjelaskan. Hanya petugas yang meminta pendamping yang ditemani.','Apa yang harus diketahui untuk memastikan Raka tidak ditemani?','Raka tidak meminta pendamping.','Raka menerima peringatan.','Raka belum mendapat peringatan.','Raka meminta pendamping.','Ditemani mensyaratkan permintaan. Permintaan saja tidak memastikan pendamping hadir.'],
  ['Sebuah sampel diambil hanya dari antrean yang masih tersisa menjelang penutupan.','Apa kelemahan terbesar jika dipakai untuk mengukur lama layanan seluruh hari?','Kasus cepat yang telah selesai lebih awal tidak terwakili.','Jumlah sampel pasti melebihi populasi.','Seluruh sampel pasti selesai pada jam yang sama.','Rata-rata waktu pasti lebih rendah dari keadaan sebenarnya.','Cara pengambilan sampel menyisihkan peserta yang sudah pulang. Besar dan arah bias tidak bisa dipastikan tanpa data lain.'],
  ['“Tim belum menemukan bukti yang cukup untuk menolak dugaan awal.”','Kalimat mana yang paling setara?','Dugaan awal belum dapat disingkirkan berdasarkan bukti saat ini.','Dugaan awal sudah dibuktikan benar.','Tidak satu pun bukti telah ditemukan.','Dugaan awal sudah dibuktikan salah.','Bukti yang belum cukup berbeda dari tidak adanya bukti maupun pembuktian kebenaran.'],
  ['“Jadwal baru hanya mengikat petugas yang sudah menerima pemberitahuan tertulis.” Nia mengikuti jadwal baru.','Apa yang belum dapat dipastikan?','Apakah Nia terikat aturan atau mengikuti jadwal secara sukarela.','Apakah Nia mengikuti jadwal baru.','Apakah aturan mensyaratkan pemberitahuan tertulis agar mengikat.','Apakah petugas yang terikat harus sudah menerima pemberitahuan tertulis.','Perilaku mengikuti jadwal tidak mengungkap kewajiban yang melatarbelakanginya.'],
  ['Setiap gudang memiliki petugas yang memegang kunci cadangan.','Pernyataan mana yang tidak harus benar?','Ada satu petugas yang memegang kunci cadangan semua gudang.','Jika dipilih satu gudang, ada petugas yang memegang kunci cadangannya.','Tidak ada gudang tanpa petugas pemegang kunci cadangan.','Setidaknya satu pemegang kunci cadangan tersedia untuk tiap gudang.','Satu orang untuk semua gudang lebih kuat daripada setidaknya satu orang per gudang.'],
  ['“Sebagian petugas tidak menolak usul tersebut.” Sikap netral diperbolehkan.','Pernyataan mana yang pasti benar?','Ada petugas yang mendukung atau bersikap netral.','Ada petugas yang pasti mendukung.','Tidak satu pun petugas menolak.','Jumlah pendukung lebih besar daripada penolak.','Tidak menolak mencakup netral dan mendukung. Kalimat itu tidak membedakan kedua sikap tersebut.'],
  ['“Jika rapat batal, pengarahan ditunda. Jika pengarahan ditunda, jadwal baru diumumkan.” Jadwal baru diumumkan.','Kesimpulan mana yang sah?','Rapat mungkin batal, tetapi pengumuman saja tidak membuktikannya.','Rapat pasti batal.','Pengarahan pasti ditunda.','Rapat pasti terlaksana.','Akibat dapat memiliki penyebab lain. Dua implikasi tidak memberi hubungan balik.'],
  ['“Kepala unit tidak menyetujui seluruh rekomendasi.”','Penjelasan mana yang menjaga kemungkinan persetujuan sebagian maupun penolakan seluruhnya?','Setidaknya satu rekomendasi tidak disetujui.','Semua rekomendasi ditolak.','Tepat satu rekomendasi diterima.','Sebagian pasti diterima dan sebagian pasti ditolak.','Negasi dari seluruhnya disetujui hanya memerlukan satu yang tidak disetujui.'],
  ['Kenaikan produktivitas hanya diukur dari jumlah berkas selesai per hari. Jam lembur meningkat dua kali lipat.','Data tambahan apa yang paling membantu menilai efisiensi tenaga kerja?','Berkas setara yang selesai per jam-orang sebelum dan sesudah perubahan.','Jumlah semua berkas yang menunggu tahun lalu.','Jumlah meja yang tersedia pada hari terakhir.','Jumlah petugas yang menyukai lembur.','Jumlah hasil perlu dibandingkan dengan sumber daya yang digunakan dan tingkat kesulitan pekerjaan.'],
  ['Dua tim mendapat jumlah kasus yang sama. Tim X menyelesaikan dua kali lebih banyak kasus berat, tetapi jumlah selesai kedua tim sama.','Data apa yang diperlukan untuk membandingkan produktivitas berbobot secara adil?','Bobot tiap jenis kasus dan jam kerja yang dipakai tiap tim.','Hanya jumlah total kasus selesai.','Urutan abjad anggota tim.','Hanya jumlah laporan yang dicetak.','Output yang setara membutuhkan bobot kasus dan waktu kerja sebagai penyebut.'],
  ['Batas pengajuan diperpanjang dua hari, tanpa perubahan tanggal pemeriksaan.','Jika pemeriksaan dilakukan setelah pengajuan ditutup, apa dampak pasti pada selang antara dua tanggal tersebut?','Berkurang dua hari.','Bertambah dua hari.','Tetap sama.','Pemeriksaan maju dua hari.','Tanggal awal selang bergerak maju dua hari di kalender, sedangkan tanggal akhir tetap.'],
  ['“Izin sementara dapat dicabut apabila ditemukan pelanggaran.”','Apa yang membedakan kalimat tersebut dari “izin wajib dicabut apabila ditemukan pelanggaran”?','Kalimat pertama memberi kewenangan tanpa mewajibkan tindakan.','Kalimat pertama melarang pencabutan.','Keduanya selalu mewajibkan pencabutan.','Kalimat kedua hanya menyatakan kemungkinan.','Kata dapat menyatakan kemungkinan atau wewenang. Kata wajib menetapkan keharusan.'],
  ['Sebuah catatan merevisi “pengiriman ditunda” menjadi “pengiriman dibatalkan”.','Perubahan makna utama apa yang terjadi?','Rencana yang semula diundur kini tidak jadi dilaksanakan.','Tanggal pelaksanaan kini lebih pasti.','Kegiatan dipindahkan ke lokasi lain.','Kegiatan selesai lebih awal.','Menunda mempertahankan rencana pelaksanaan, sedangkan membatalkan mengakhiri rencana tersebut.'],
  ['Semua penerima salinan diminta membalas. Ada penerima yang belum membalas.','Apa yang membuat simpulan “ada penerima yang melanggar tenggat” belum kuat?','Belum diketahui apakah batas waktu membalas sudah terlewati.','Belum diketahui jenis huruf pada salinan.','Tidak semua salinan dicetak berwarna.','Penerima menerima salinan yang sama.','Belum melakukan sesuatu belum tentu terlambat. Status tenggat menentukan ada tidaknya pelanggaran.']
 ];
 cases.forEach(([text,p,a,b,c,d,why],i)=>verbal(i,text+' '+p,[a,b,c,d],why));
 const analogies=[
  ['barometer','tekanan udara','higrometer','kelembapan udara','uap air','suhu udara','kecepatan angin','besaran yang diukur secara langsung, bukan benda yang diperiksa'],
  ['indeks','letak topik dalam buku','legenda peta','arti simbol pada peta','skala pada peta','arah utara','luas wilayah','alat bantu baca dan informasi yang dijelaskannya'],
  ['koreksi','kesalahan yang sudah terjadi','pencegahan','risiko yang belum terjadi','akibat yang telah terlihat','laporan hasil evaluasi','biaya yang telah timbul','tindakan dan status waktu masalah yang ditangani'],
  ['kompresi data','ukuran berkas','peredam suara','intensitas bunyi','sumber bunyi','frekuensi nada','kecepatan rambat bunyi','proses atau perangkat dan besaran yang diturunkannya'],
  ['hipotesis','pengujian','rancangan peraturan','pembahasan sebelum disahkan','pelaksanaan sanksi','pengawasan setelah berlaku','pencabutan aturan lama','usulan awal dan kegiatan untuk menilainya sebelum diterima'],
  ['arsip','indeks pencarian','jalan raya','rambu penunjuk arah','batas kecepatan','pembatas jalur','permukaan aspal','lingkungan dan sarana untuk menemukan tujuan di dalamnya'],
  ['kaca pembesar','detail kecil','mikrofon penguat','suara lemah','suara nyaring','gelombang cahaya','kebisingan yang diredam','alat bantu dan rangsangan yang dibuat lebih mudah ditangkap'],
  ['meter persegi','luas','meter kubik per detik','debit volume','volume total','kecepatan linear','percepatan','satuan dan jenis besaran yang dinyatakan'],
  ['prakata','buku','prolog','drama','babak terakhir','dialog','tokoh utama','bagian pengantar dan keseluruhan karya'],
  ['editor','naskah sebelum terbit','penguji perangkat lunak','aplikasi sebelum dirilis','panduan sesudah terbit','perangkat yang sudah rusak','pengguna baru','profesi dan objek yang ditelaah sebelum dipublikasikan']
 ];
 analogies.forEach(([a,b,c,d,e,f,h,reason],j)=>{
  verbal(16+j%2,`“${a} → ${b}” sepadan dengan “${c} → …”. Pertahankan arah dan tingkat kekhususan relasi.`,[d,e,f,h],'Hubungan yang dicari ialah '+reason+'. Pasangan kedua adalah '+c+' dan '+d+'.');
 });
 const reports=[
  ['Keluhan naik dari 8 menjadi 12 saat transaksi naik dari 200 menjadi 400.','Jumlah keluhan naik, proporsinya turun satu poin persentase.','Proporsi keluhan naik 50%.','Proporsi keluhan turun 50%.','Jumlah dan proporsi keluhan sama-sama turun.','Bandingkan 8/200 = 4% dengan 12/400 = 3%. Bedakan perubahan jumlah dari perubahan proporsi.'],
  ['Dua pemeriksa menilai berkas yang sama. Keduanya sependapat pada 95% berkas. Tidak tersedia kunci pembanding.','Kesepakatan tinggi, tetapi akurasi belum diketahui.','Masing-masing pasti benar 95%.','Tepat 5% berkas salah dinilai keduanya.','Sedikitnya satu pemeriksa benar pada setiap berkas.','Dua penilai bisa sama-sama keliru. Kesepakatan mengukur kesamaan penilaian, sedangkan akurasi memerlukan pembanding.'],
  ['Seluruh berkas yang ditolak diaudit. Sebagian berkas yang diterima juga diaudit. Ada satu berkas yang tidak diaudit. Status hanya diterima atau ditolak.','Berkas itu diterima.','Berkas itu pasti ditolak.','Sebagian yang ditolak lolos dari audit.','Tidak ada berkas diterima yang diaudit.','Tidak diaudit menutup kemungkinan ditolak. Hanya ada dua status.'],
  ['Pemindai baru diuji hanya pada label yang bersih. Semua label dalam uji itu berhasil dibaca.','Keberhasilan telah ditunjukkan pada label bersih dalam uji tersebut.','Setiap label bersih di luar uji pasti terbaca.','Label kotor terbukti tidak dapat dibaca.','Pemindai baru lebih baik daripada pemindai lama.','Data tidak memuat label kotor, keseluruhan populasi, ataupun pembanding pemindai lama.'],
  ['Sebelum listrik padam, paling sedikit 8 dari 13 berkas telah tersimpan. Sesudahnya, 3 berkas yang dipastikan belum tersimpan dicatat ulang.','Antara 0 dan 2 berkas mungkin masih belum tersimpan.','Tepat 2 berkas pasti hilang.','Sedikitnya 3 berkas belum tersimpan.','Ketiga berkas pasti merupakan duplikat.','Paling banyak lima belum tersimpan. Tiga yang berbeda telah dicatat lagi, sehingga tersisa paling banyak dua.'],
  ['Rata-rata waktu layanan turun, tetapi mediannya naik.','Sebagian waktu yang sangat panjang mungkin berkurang meski nilai tengah naik.','Seluruh layanan pasti lebih cepat.','Semua layanan pasti melambat.','Dua perubahan itu mustahil bersamaan.','Contoh menit 1, 2, 30 menjadi 2, 3, 4. Rata-rata turun dari 11 ke 3, median naik dari 2 ke 3.'],
  ['Sistem mencatat “belum diverifikasi” pada semua entri yang tidak mempunyai tanda verifikasi. Tanda dapat hilang ketika data dipindah.','Status tersebut belum cukup untuk membuktikan verifikasi tidak pernah dilakukan.','Setiap entri berstatus itu pasti pernah dipindah.','Semua tanda hilang saat pemindahan.','Setiap entri tanpa tanda pasti belum pernah diperiksa.','Tanda yang hilang dan verifikasi yang tidak dilakukan bisa memberikan status sama.'],
  ['Semua keputusan final ditandatangani. Tidak semua keputusan yang ditandatangani diumumkan.','Ada keputusan bertanda tangan yang tidak diumumkan, tetapi status finalnya belum pasti.','Sebagian keputusan final pasti tidak diumumkan.','Setiap keputusan yang diumumkan pasti final.','Keputusan tanpa tanda tangan mungkin final.','Kelompok bertanda tangan bisa lebih luas daripada kelompok keputusan final.'],
  ['Jumlah antrean pada pukul 12 lebih rendah daripada pukul 10. Tidak ada catatan di antaranya.','Antrean berkurang secara bersih, tetapi bisa sempat bertambah.','Antrean menurun terus setiap menit.','Tidak ada kedatangan baru selama dua jam.','Semua orang yang hadir pukul 10 sudah dilayani.','Dua titik waktu hanya menunjukkan selisih akhir dan awal, tanpa rincian aliran masuk maupun keluar.'],
  ['Semua pengiriman rute X diasuransikan. Beberapa pengiriman yang diasuransikan tidak memakai pelacak.','Belum pasti ada pengiriman rute X tanpa pelacak.','Sebagian rute X pasti tanpa pelacak.','Setiap pengiriman berpelacak menggunakan rute X.','Tak satu pun pengiriman rute X memakai pelacak.','Pengiriman tanpa pelacak bisa seluruhnya berada di luar rute X.']
 ];
 reports.forEach(([p,a,b,c,d,r],j)=>verbal(18+j%2,p+' Mana penafsiran yang paling dapat dipertanggungjawabkan?',[a,b,c,d],r));
 const permute=a=>a.length?a.flatMap(x=>permute(a.filter(y=>y!==x)).map(row=>[x,...row])):[[]];
 const orders=permute(range(5));
 const teams=orders.filter(a=>a[0]<a[1]&&a[1]<a[2]&&a[3]<a[4]);
 const people=['Ardi','Beni','Citra','Dita','Eka','Farah','Gita','Hadi','Intan','Joni','Kiki','Lina','Mira','Niko','Oki','Putu','Rina','Sari','Tono','Vina'];
 for(let g=0;g<10;g++)for(let j=0;j<10;j++){
  const ask=(p,o,r)=>add(2,'nalar'+g,p,o,r);
  const names=shuffle(people).slice(0,5),[a,b,c,d,e]=names;
  const fmt=order=>order.map(v=>names[v]).join(' – ');
  const namesList=names.slice().sort().join(', ');
  if(g<5){
   // Predikat memakai posisi, bukan nomor peserta.
   const rules=[
    [`${a} tepat sebelum ${b}`,p=>p[0]+1===p[1]],
    [`${c} lebih awal dari ${a}`,p=>p[2]<p[0]],
    [`${d} bukan di ujung`,p=>p[3]>0&&p[3]<4],
    [`Ada satu orang di antara ${e} dan ${a}`,p=>Math.abs(p[4]-p[0])===2],
    [`${b} lebih awal dari ${d}`,p=>p[1]<p[3]],
    [`${e} tidak berdampingan dengan ${c}`,p=>Math.abs(p[4]-p[2])>1],
    [`${b} berada di antara ${a} dan ${d}, tidak harus berdampingan`,p=>(p[0]-p[1])*(p[3]-p[1])<0],
    [`${c} tepat setelah ${d}`,p=>p[2]===p[3]+1],
    [`${e} datang sebelum ${d}`,p=>p[4]<p[3]],
    [`${b} tidak di urutan ketiga`,p=>p[1]!==2],
    [`${a} dan ${d} terpisah oleh dua orang`,p=>Math.abs(p[0]-p[3])===3],
    [`${c} datang lebih awal daripada ${e} tetapi setelah ${b}`,p=>p[1]<p[2]&&p[2]<p[4]]
   ];
   let puzzle;
   for(let attempt=0;attempt<200&&!puzzle;attempt++){
    const ruleset=shuffle(rules).slice(0,4);
    const positions=row=>range(5).map(n=>row.indexOf(n));
    const result=orders.map(row=>({row,fails:ruleset.filter(([,fn])=>!fn(positions(row))).length}));
    const ok=result.filter(r=>!r.fails).map(r=>r.row);
    if(!ok.length||ok.length>4)continue;
    const prompt=`Lima orang datang pada waktu berbeda (${namesList}). `+ruleset.map(([s])=>s+'.').join(' ');
    const why='Urutan yang memenuhi seluruh syarat dari awal ke akhir adalah '+ok.map(fmt).join(' atau ')+'.';
    if(g===0){
     const bad=shuffle(result.filter(r=>r.fails===1)).slice(0,3);
     if(bad.length===3)puzzle=[prompt+' Manakah urutan yang mungkin?',[fmt(pick(ok)),...bad.map(v=>fmt(v.row))],why+' Uji pasangan yang berjarak tetap dahulu, lalu saring berdasarkan urutan relatif.'];
    }else if(g===1||g===2){
     const fixed=range(5).filter(k=>ok.every(r=>r[k]===ok[0][k]));
     if(!fixed.length||ok.length===1)continue;
     const k=pick(fixed),who=ok[0][k];
     const opts=g===1?names:range(5).map(v=>'Urutan ke-'+(v+1)),idx=g===1?who:k;
     puzzle=[prompt+(g===1?' Siapa yang pasti di urutan ke-'+(k+1)+'?':' Di posisi berapa '+names[who]+' selalu berada?'),[opts[idx],...shuffle(opts.filter((_,l)=>l!==idx)).slice(0,3)],why+' Di semua susunan, '+names[who]+' selalu di posisi '+(k+1)+'.'];
    }else if(g===3){
     const candidates=range(5).filter(k=>new Set(ok.map(r=>r[k])).size===3);
     if(!candidates.length)continue;
     const k=pick(candidates),possible=[...new Set(ok.map(r=>r[k]))];
     puzzle=[prompt+' Siapa yang tidak mungkin berada di posisi ke-'+(k+1)+'?', [pick(range(5).filter(v=>!possible.includes(v))),...possible].map(v=>names[v]),why+' Posisi itu hanya bisa ditempati '+possible.map(v=>names[v]).join(', ')+'.'];
    }else{
     if(ok.length<2)continue;
     const q=range(5).flatMap(x=>range(5).filter(y=>x!==y).map(y=>({text:names[x]+' sebelum '+names[y],num:ok.filter(r=>r.indexOf(x)<r.indexOf(y)).length})));
     const maybe=shuffle(q.filter(v=>v.num>0&&v.num<ok.length));
     if(maybe.length>=3)puzzle=[prompt+' Hubungan mana yang pasti benar?', [pick(q.filter(v=>v.num===ok.length)),...maybe.slice(0,3)].map(v=>v.text),why+' Bandingkan posisi kedua nama pada setiap kemungkinan, bukan hanya pada satu susunan.'];
    }
   }
   if(!puzzle)throw Error('Urutan '+g);
   ask(...puzzle);
  }else if(g===5||g===6){
   const rules=[
    [`Jika ${a} ikut, ${b} harus ikut`,r=>!r.includes(0)||r.includes(1)],
    [`${c} dan ${d} tidak boleh bersama`,r=>!(r.includes(2)&&r.includes(3))],
    [`Tepat satu dari ${b} dan ${e} ikut`,r=>r.includes(1)!==r.includes(4)],
    [`Jika ${c} absen, ${a} harus ikut`,r=>r.includes(2)||r.includes(0)],
    [`${d} hanya boleh ikut bersama ${e}`,r=>!r.includes(3)||r.includes(4)],
    [`${a} dan ${e} ikut bersama atau sama-sama absen`,r=>r.includes(0)===r.includes(4)],
    [`Minimal satu dari ${b} dan ${d} ikut`,r=>r.includes(1)||r.includes(3)]
   ];
   const rs=pick(g===5?[[0,1,2],[1,2,3],[0,3,4],[2,4,6]]:[[0,1,2],[1,3,5],[0,2,4],[0,1,6]]).map(k=>rules[k]);
   const good=teams.map(v=>v.slice(0,3)).filter(r=>rs.every(([,fn])=>fn(r)));
   const bad=teams.map(v=>v.slice(0,3)).filter(r=>rs.filter(([,fn])=>!fn(r)).length===1);
   const prompt='Pilih tiga petugas dari '+namesList+'. '+shuffle(rs).map(([s])=>s+'.').join(' ');
   const explain='Dari sepuluh kombinasi, yang lolos setelah menguji ketiga syarat adalah '+good.map(fmt).join(' atau ')+'. Urutan nama tidak berpengaruh.';
   if(g===5)ask(prompt+' Tim mana yang sah?',[pick(good),...shuffle(bad).slice(0,3)].map(fmt),explain);
   else ask(prompt+' Ada berapa tim berbeda yang mungkin?',[good.length,...shuffle([0,1,2,3,4,5].filter(n=>n!==good.length)).slice(0,3)],explain);
  }else if(g===7){
   const contestants=shuffle(names.slice(0,4));
   const [x,y,z]=contestants;
   const statements=shuffle([[a,x,true],[b,y,false],[c,z,true],[d,x,false]]);
   const truth=t=>statements.filter(([,s,yes])=>(s===t)===yes);
   const num=pick([1,3]),key=contestants.find(t=>truth(t).length===num);
   if(contestants.filter(t=>truth(t).length===num).length!==1)throw Error('Kesaksian');
   ask(`Tepat satu dari ${names.slice(0,4).sort().join(', ')} bertugas. Tepat ${num} pernyataan benar. `+statements.map(([v,s,yes])=>v+' mengatakan '+s+(yes?' bertugas. ':' tidak bertugas. ')).join('')+'Siapa yang bertugas?',
    [key,...contestants.filter(t=>t!==key)],'Andaikan setiap orang bertugas secara bergantian. Jumlah pernyataan benar untuk '+contestants.map(t=>t+' = '+truth(t).length).join(', ')+'. Hanya '+key+' yang cocok.');
  }else if(g===8){
   const codes=shuffle(chars).slice(0,6).map((v,i)=>v+(i+1));
   const [u,v,w,x,y,z]=codes;
   const initial=[u,v,w,x,y,z],mid=[u,y,v,w,x,z],end=[u,y,w,x,v,z];
   const out=end.slice(2).concat(end.slice(0,2));
   ask('Antrean dari depan '+initial.join(', ')+'. Pindahkan '+y+' tepat sebelum '+v+', lalu sisipkan '+v+' tepat setelah '+x+'. Dua terdepan kini pindah ke belakang tanpa bertukar urutan. Pilih tiga kode pertama.',
    [out.slice(0,3),[w,v,x],[v,w,x],[w,x,z]].map(a=>a.join(' – ')),'Setelah langkah pertama '+mid.join(', ')+'. Setelah kedua '+end.join(', ')+'. Putar antrean dua tempat sehingga menjadi '+out.join(', ')+'.');
  }else{
   const [x,y,z,w]=shuffle(chars),n=rand(7)+2;
   const out=[n+2,n+5,n+4,n+1];
   const target=j%2===0?'kedua terbesar':'kedua terkecil';
   const key=j%2===0?z:x;
   ask(`Nilai ${y} tiga poin di atas ${x}. Nilai ${w} empat poin di bawah ${y}. Rata-rata ${w} dan ${z} adalah ${n+2.5}. Nilai ${x} adalah ${n+2}. Kode mana yang memiliki nilai ${target}?`,
    [key,...[x,y,z,w].filter(v=>v!==key)],`Dari ${x}, hitung ${y}, kemudian ${w}. Nilai ${z} = 2 × ${n+2.5} − ${out[3]} = ${out[2]}. Urutan menurun adalah ${y}, ${z}, ${x}, ${w}.`);
  }
 }
 return pool;
})();
