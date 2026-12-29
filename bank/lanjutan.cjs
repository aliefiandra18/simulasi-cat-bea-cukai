'use strict';
// Variasi data dibuat saat build. Satu group mewakili satu pola soal.
module.exports=function({add,question,shuffle,scale,codeBlock}){
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const matrix=arr=>'<span class="psMatrix">'+arr.map(v=>'<span>'+v+'</span>').join('')+'</span>';
 const lines=arr=>codeBlock(arr.join('\n'));
 const except=(xs,key)=>xs.filter(v=>v!==key);
 const make=t=>(g,p,k,wrong,reason)=>{
   if(!add(question(t,p,k,wrong,reason),'lanjut-'+t+'-'+g))throw Error(p);
 };
 const check=make(0),number=make(1),logic=make(2),space=make(3);
 const rowIds=[1,2,3,4];
 const names=['Agus','Bima','Citra','Dewi','Eka','Farah','Gita','Hadi','Intan','Joko'];
 const clock=m=>Math.floor(m/60)+'.'+String(m%60).padStart(2,'0');
 for(let i=0;i<10;i++){
  const n=i+3,k=2*n+1,base=170+31*i;
  const [a,b,c,d,e,f,g,h,j]=shuffle('ABCDEFGHKLMNPRSTUV');
  const [x,y,z,u,v,w]=shuffle('123456789');
  const labels=shuffle([a+x,b+y,c+z,d+u,e+v,f+w]);
  const pick=()=>shuffle(rowIds)[0];
  const audit=(id,p,fn,reason)=>{
    const bad=pick();
    const rows=lines(rowIds.map(t=>t+'. '+fn(t,t===bad)));
    check(id,p+rows,bad,except(rowIds,bad),`Baris ${bad}. ${reason(bad)}`);
  };
  audit(0,'Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?',
   (t,bad)=>`${base+t*20}–${base+t*20+n+t}  |  ${n+t+(bad?0:1)}`,
   t=>`Jumlahnya ${base+t*20+n+t} − ${base+t*20} + 1 = ${n+t+1}. Nomor pertama juga dihitung.`);
  audit(1,'Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?',
   (t,bad)=>`${a+x+t+b+y+c} / ${c+y+(bad?d:b)+t+x+a}`,
   t=>`Urutan yang benar dari belakang adalah ${c+y+b+t+x+a}. Periksa mulai dari kedua ujung.`);
  const target=labels[i%6],pos=shuffle(seq(12,t=>t)).slice(0,4).sort((p,q)=>p-q);
  const scan=seq(12,t=>pos.includes(t)?target:except(labels,target)[t%5]);
  check(2,`Berapa banyak kelompok di antara kemunculan pertama dan terakhir ${target}? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.`+lines([0,4,8].map(t=>scan.slice(t,t+4).join(' '))),pos[3]-pos[0]-1,[pos[3]-pos[0],pos[3]-pos[0]+1,pos[3]-pos[0]-2],`Kemunculan pertama di posisi ${pos[0]+1}, terakhir di posisi ${pos[3]+1}. Selisih posisi dikurangi satu menghasilkan ${pos[3]-pos[0]-1}.`);
  const time=530+i*13;
  audit(3,`Setiap jadwal bergeser ${n+18} menit ke waktu yang lebih siang. Pilih baris yang salah.`,
   (t,bad)=>`${clock(time+17*t)} → ${clock(time+17*t+n+18+(bad?2:0))}`,
   t=>`Dari ${clock(time+17*t)} seharusnya menjadi ${clock(time+17*t+n+18)}. Waktu tercetak lebih lambat dua menit.`);
  const raw=[x,y,z,u,v,w],part=raw.filter((_,t)=>t%2===0).join('');
  check(4,'Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.'+codeBlock(a+'-'+raw.join('-')+'-'+b),part,[y+u+w,x+z+w,x+u+v],`Digit ke-1, ke-3, dan ke-5 berturut-turut adalah ${x}, ${z}, dan ${v}.`);
  const start=10000+i*719;
  audit(5,'Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.',
   (t,bad)=>`${start+t*26} / ${String(start+t*26+(bad?1:0)).slice(-2)}${base+t}`,
   t=>`Kode kanan harus diawali ${String(start+t*26).slice(-2)}, sesuai akhiran ${start+t*26}.`);
  const counts=shuffle([2,3,4,5]);
  const chars=shuffle(counts.flatMap((qty,t)=>Array(qty).fill(labels[t])));
  const rare=labels[counts.indexOf(2)];
  check(6,'Kelompok mana yang paling jarang muncul?'+lines([0,5,10].map(t=>chars.slice(t,t+5).join(' '))),rare,except(labels.slice(0,4),rare),counts.map((qty,t)=>labels[t]+' muncul '+qty+' kali').join(', ')+'. Frekuensi terendah adalah dua.');
  const col=pick(),ls=labels.slice(0,4);
  const tab=seq(4,r=>ls.map((s,t)=>r===2&&t===col-1?s.toLowerCase():s));
  check(7,'Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?'+lines(tab.map(row=>row.join('  '))),col,except(rowIds,col),`Pada baris ketiga kolom ${col}, ${ls[col-1]} berubah menjadi ${ls[col-1].toLowerCase()}.`);
  const seqIds=seq(9,t=>base+t*k),missing=1+i%7;
  check(8,`Nomor urut bertambah ${k}. Satu nomor di tengah terlewat. Nomor berapa itu?`+lines([0,4].map(t=>except(seqIds,seqIds[missing]).slice(t,t+4).join(' '))),seqIds[missing],[seqIds[missing]+1,seqIds[missing]-1,seqIds[missing]+k],`Di antara ${seqIds[missing-1]} dan ${seqIds[missing+1]} terdapat loncatan ${2*k}. Tambahkan ${k} pada nomor pertama untuk memperoleh ${seqIds[missing]}.`);
  audit(9,`Kode harus berisi huruf ${a} tepat dua kali dan angka ${x} tepat sekali. Baris mana yang gagal?`,
   (t,bad)=>[a+b+x+a+y+c,a+y+a+c+x+b,b+a+a+x+c+y,x+a+y+c+b+a][t-1].replace(y,bad?x:y),
   ()=>`Angka ${x} muncul dua kali. Semua baris telah memuat dua huruf ${a}.`);

  number(0,`Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak ${4*n} peti penuh berisi ${25*n} unit. Berapa peti besar?`,3*n,[n,2*n,4*n],`Jika semuanya kecil, jumlahnya ${16*n}. Selisih ${9*n} berasal dari tambahan 3 unit per peti besar. Jadi ada ${3*n} peti besar.`);
  number(1,`Setelah berat kemasan dikurangi 20%, beratnya menjadi ${8*n} gram. Berapa gram berat kemasan sebelum pengurangan?`,10*n,[8*n,12*n,9*n],`Sisa 80% sama dengan ${8*n} gram. Bagi dengan 0,8 untuk mendapatkan ${10*n} gram.`);
  number(2,`Dua petugas memerlukan masing-masing ${3*n} dan ${6*n} menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?`,2*n,[n,3*n,4*n],`Dalam ${6*n} menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah ${6*n} dibagi 3.`);
  number(3,`Tim mencatat ${13*n} entri. Ada ${8*n} entri bertanda X dan ${7*n} bertanda Y. Tepat ${n} entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?`,3*n,[2*n,n,4*n],`Gabungan dua kelompok berjumlah ${12*n}. Jumlah kedua daftar adalah ${15*n}. Selisihnya ${3*n} dihitung ganda.`);
  number(4,`Sebuah kendaraan berangkat pukul ${clock(446+i*5)}. Jaraknya ${3*n} km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?`,clock(454+10*i+15),[clock(461+10*i),clock(470+10*i),clock(477+10*i)],`Tiap 3 km memerlukan 5 menit. Tambahkan ${5*n} menit perjalanan dan 8 menit berhenti ke waktu berangkat.`);
  const terms=[n,k];while(terms.length<7)terms.push(terms.at(-1)+terms.at(-2)-1);
  number(5,`Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret ${terms.slice(0,6).join(', ')}, …`,terms[6],[terms[6]-1,terms[6]+1,terms[6]+2],`${n} + ${k} − 1 = ${terms[2]}. Aturan yang sama memberi ${terms[4]} + ${terms[5]} − 1 = ${terms[6]}.`);
  number(6,`Biaya tetap Rp${n}.000 ditambah Rp2.500 per kotak. Jika total Rp${n+5*k}.000, berapa kotak yang dikirim?`,2*k,[k,2*k+1,2*k-1],`Kurangi biaya tetap terlebih dahulu. Sisa Rp${5*k}.000 dibagi Rp2.500 menghasilkan ${2*k} kotak.`);
  number(7,`Berapa perjalanan minimum untuk memindahkan ${n*k+1} peti jika tiap perjalanan memuat paling banyak ${k} peti utuh?`,n+1,[n,n-1,n+2],`${n} perjalanan mengangkut ${n*k} peti. Satu peti terakhir membutuhkan satu perjalanan lagi.`);
  number(8,`Di antara ${5*n} map, ${2*n} berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?`,n,[2*n,3*n,n+1],`Map selain biru tetap ${3*n}. Agar sama banyak, tambahkan ${3*n} − ${2*n} = ${n} map biru.`);
  number(9,`Dari ${6*n} tiket bernomor 1 sampai ${6*n}, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?`,4*n,[3*n,5*n,2*n],`Ada ${3*n} kelipatan 2 dan ${2*n} kelipatan 3. Kurangi ${n} kelipatan 6 yang terhitung dua kali.`);

  const [p,q,r,s]=seq(4,t=>names[(i+3*t)%10]),people=[p,q,r,s];
  const who=(id,prompt,key,reason)=>logic(id,prompt,key,except(people,key),reason);
  who(0,`Empat orang menyelesaikan pekerjaan pada waktu berbeda. ${p} lebih cepat dari ${q} tetapi lebih lambat dari ${r}. ${s} selesai di antara ${p} dan ${q}. Siapa yang selesai ketiga?`,s,`Urutan tercepat hingga terakhir adalah ${r}, ${p}, ${s}, ${q}. Posisi ketiga ditempati ${s}.`);
  who(1,`${r}, ${p}, ${q}, dan ${s} masing-masing menjaga satu meja bernomor 1–4 dari kiri. ${q} tepat di kiri ${r}. ${p} di ujung kanan dan ${s} tidak di ujung. Siapa di meja 2?`,r,`${p} menempati meja 4. Jika pasangan ${q} dan ${r} di 2 dan 3, ${s} harus di ujung. Jadi pasangan itu di 1 dan 2.`);
  who(2,`Dua dari empat orang akan bertugas. Jika ${q} bertugas, ${p} harus ikut. ${r} dan ${s} tidak boleh bersama. Hari ini ${r} sudah terpilih. Siapa pendampingnya?`,p,`${s} tidak dapat mendampingi ${r}. Memilih ${q} memerlukan tempat ketiga untuk ${p}. Jadi hanya ${p} yang dapat mengisi satu tempat tersisa.`);
  const input=[a,b,c,d,e];
  logic(3,`Pindahkan dua huruf pertama pada ${input.join('')} ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?`,c+d+a+b,[a+b+d+e,c+d+b+a,c+e+a+b],`Setelah digeser, urutannya ${c+d+e+a+b}. Coret huruf ketiga, yaitu ${e}, sehingga tersisa ${c+d+a+b}.`);
  const item=labels[0];
  logic(4,`Dalam latihan ini, jika kode ${item} muncul, lampu ${b} menyala atau bel ${c} berbunyi, atau keduanya. Kode ${item} muncul dan lampu ${b} padam. Apa yang pasti?`,`Bel ${c} berbunyi`,[`Bel ${c} diam`,`Kode ${item} tidak muncul`,`Lampu ${b} rusak`],`Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel ${c}. Penyebab lampu padam tidak diketahui.`);
  const tokens=shuffle([a,b,c,d,e,f]);
  const result=tokens.filter(ch=>ch!==b&&ch!==e);
  logic(5,`Coret ${b} dan ${e} dari ${tokens.join('')}. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?`,result[2],except(result,result[2]),`Sisa dari kiri adalah ${result.join('')}. Dari kanan, huruf pertama ${result[3]} dan kedua ${result[2]}.`);

  const mat=[a,b,c,d,e,f,g,h,j],board=matrix(mat);
  const sym=(id,prompt,key,others,reason)=>space(id,prompt,key,others,reason);
  sym(0,'Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.'+board,b+e+h,[h+e+b,d+e+f,f+e+d],`Kolom tengah menjadi baris tengah. Ujung atas ${b} berpindah ke kiri dan ujung bawah ${h} ke kanan.`);
  sym(1,'Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah '+c+'?'+board,f+e+d,[d+e+f,f+j+h,e+f+j],`Dari ${c} turun ke ${f}, lalu ke kiri melewati ${e} dan ${d}.`);
  sym(2,'Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?'+board,g+f+b,[a+e+j,g+e+c,h+f+a],`Baris baru ialah ${g+j+h}, ${d+f+e}, dan ${a+c+b}. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.`);
  const arrows=['↑','→','↓','←'],ar=t=>arrows[(t+40)%4],turn=i%2?1:-1;
  const path=seq(5,t=>ar(i+t*turn));
  sym(3,`Panah bergerak memutar pada empat arah. Setiap arah diulang ${n} kali sebelum berganti. Jika urutannya ${path.slice(0,4).join(' ')} lalu berulang, apa panah ke-${n*(1+i%3)+1}?`,path[1+i%3],except(arrows,path[1+i%3]),`Sesudah ${1+i%3} kelompok penuh, panah berikutnya memulai kelompok ke-${2+i%3}. Arahnya ${path[1+i%3]}.`);
  sym(4,`Balok berukuran ${n} × ${n+1} × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?`,(n-2)*(n-1),[n*(n+1),(n-1)*n,(n-2)*(n-1)*2+1],`Buang satu lapis pada tiap sisi. Bagian dalam berukuran ${n-2} × ${n-1} × 1, sehingga ada ${(n-2)*(n-1)} kubus tanpa cat.`);
  const rim=[a,b,c,f,j,h,g,d];
  const steps=n+3,idx=steps%8;
  sym(5,`Mulai di ${a} dan bergerak ${steps} langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?`+board,rim[idx],[rim[(idx+1)%8],rim[(idx+7)%8],e],`Lintasannya ${rim.join(' → ')} lalu kembali ke ${a}. Sisa pembagian ${steps} dengan 8 adalah ${idx}, sehingga posisi akhir ${rim[idx]}.`);
  const shapes=shuffle(['●','◆','■','▲','★']),[A,B,C,D,E]=shapes;
  sym(6,'Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.'+matrix([A+B,C+B,B,D+C,C+E,C,E+A,B+E,'?']),E,[A,B,C],`Bandingkan ${E+A} dan ${B+E}. Hanya ${E} muncul di kedua kotak.`);
  sym(7,'Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.'+matrix([A+B,C+D,A+D,E+C,A+B,E+B,C+B,D+E,'?']),C+E,[B+D,C+D,B+E],`Kotak kiri terakhir dimulai ${C}. Kotak tengah berakhir ${E}. Gabungkan keduanya menjadi ${C+E}.`);
  sym(8,`Petak persegi panjang terdiri dari ${n} baris dan ${n+2} kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?`,2*n,[2*n+2,2*n-1,2*n+1],`Tidak perlu menghitung petak awal. Turun ${n-1} kali dan ke kanan ${n+1} kali, total ${2*n} langkah.`);
  sym(9,`Susunan kubus memiliki ${n} tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?`,n*n,[n*(n+1),n*(n-1),n*n+1],`Tiap tingkat memuat 1, 3, 5, hingga ${2*n-1} kubus. Rata-ratanya ${n}, dikalikan ${n} tingkat menjadi ${n*n}.`);
 }

 const wordSets=[
  ['padu','utuh','renggang','seragam','padat','Sesuatu yang padu menyatu menjadi satu kesatuan.'],
  ['cermat','teliti','cepat','hemat waktu','sederhana','Dalam pemeriksaan, cermat berarti memperhatikan rincian dengan teliti.'],
  ['sahih','valid','terbaru','resmi','rapi','Data sahih dapat diterima kebenarannya. Data baru belum tentu sahih.'],
  ['lugas','terus terang','berulang','berlebihan','terburu-buru','Penyampaian lugas langsung pada pokok persoalan.'],
  ['kendala','hambatan','teguran','pilihan','perkiraan','Kendala menghalangi atau membatasi kemajuan suatu pekerjaan.'],
  ['rancu','kacau','rinci','ringkas','utuh','Penjelasan rancu mencampur hal-hal sehingga maknanya tidak jelas.'],
  ['tuntas','selesai sepenuhnya','selesai sebagian','hampir rampung','terjadwal','Pekerjaan yang tuntas sudah diselesaikan secara menyeluruh.'],
  ['selaras','sejalan','berlawanan','serentak','sebanding jumlahnya','Dua hal yang selaras sesuai satu sama lain meskipun waktunya berbeda.'],
  ['imbauan','ajakan','larangan mutlak','putusan','laporan','Imbauan mengajak seseorang melakukan sesuatu.'],
  ['ikhtisar','ringkasan','lampiran','kutipan','pembukaan','Ikhtisar memuat bagian penting secara singkat.'],
  ['stabil','labil','mantap','tetap','ajek','Stabil berarti mantap, sedangkan labil mudah berubah.'],
  ['parsial','menyeluruh','sebagian','terbatas','sepotong','Parsial hanya mencakup sebagian dari keseluruhan.'],
  ['permanen','sementara','abadi','tetap','menetap','Permanen bersifat tetap. Sementara memiliki batas waktu.'],
  ['tersurat','tersirat','tercatat','tertulis','tersusun','Tersurat dinyatakan jelas dalam tulisan. Tersirat perlu disimpulkan dari konteks.'],
  ['konkret','abstrak','nyata','berwujud','jelas','Konkret dapat dikenali secara nyata. Abstrak berupa gagasan atau konsep.'],
  ['seragam','beragam','sejenis','sama','senada','Seragam menunjukkan kesamaan. Beragam menunjukkan variasi.'],
  ['surplus','defisit','kelebihan','sisa','tambahan','Surplus menunjukkan kelebihan dan defisit menunjukkan kekurangan.'],
  ['objektif','subjektif','netral','faktual','tidak memihak','Subjektif dipengaruhi pandangan pribadi. Objektif bertumpu pada fakta.'],
  ['longgar','ketat','leluasa','renggang','lapang','Aturan ketat membatasi lebih banyak hal daripada aturan longgar.'],
  ['optimistis','pesimistis','yakin','penuh harapan','percaya diri','Pesimistis cenderung memperkirakan hasil buruk. Optimistis mengharapkan hasil baik.']
 ];
 wordSets.forEach(([word,key,...rest],i)=>logic(i<10?6:7,`Pilih ${i<10?'padanan':'lawan'} kata yang paling tepat untuk “${word}”.`,key,rest.slice(0,3),rest[3]));
 const analogies=[
  ['kompas','arah','jam','waktu','jarum','tangan','dinding','alat dan hal yang ditunjukkan'],
  ['kapal','nakhoda','pesawat','pilot','penumpang','mekanik','bandara','kendaraan dan orang yang mengemudikannya'],
  ['buku','halaman','rantai','mata rantai','gembok','besi','roda','kesatuan dan bagian penyusunnya'],
  ['hujan','payung','terik','naungan','awan gelap','panas','cahaya','kondisi dan pelindung terhadap kondisi itu'],
  ['padi','beras','gandum','tepung terigu','nasi','ladang','biji kopi','bahan dan hasil penggilingannya'],
  ['koki','dapur','apoteker','apotek','obat','resep','pasien','profesi dan tempat kerja khasnya'],
  ['huruf','kata','kata','kalimat','abjad','suku kata','tanda baca','unsur kecil yang disusun menjadi satuan lebih besar'],
  ['termometer','suhu','barometer','tekanan udara','kecepatan angin','jarak','curah hujan','alat ukur dan besaran yang diukur'],
  ['pintu','engsel','roda','poros','ban','jalan','rem','benda dan tumpuan gerak putarnya'],
  ['detik','menit','menit','jam','hari','pekan','tahun','satuan waktu dan satuan yang nilainya 60 kali lebih besar'],
  ['jarum','menjahit','gergaji','memotong','mengukur','melipat','mengecat','alat dan fungsi utamanya'],
  ['telinga','suara','mata','cahaya','rasa','aroma','suhu','indra dan rangsangan yang diterima'],
  ['perpustakaan','buku','garasi','kendaraan','bahan bakar','mekanik','pengemudi','tempat dan benda utama yang disimpan'],
  ['dokter','pasien','guru','murid','papan tulis','kelas','buku','profesi dan penerima langsung layanannya'],
  ['liter','volume','kilogram','massa','panjang','gaya','waktu','satuan dan besaran yang diukur'],
  ['benih','tanaman','telur ayam','anak ayam','sarang','bulu','pakan','tahap awal dan hasil perkembangannya'],
  ['roda','mobil','sayap','pesawat','udara','landasan','pilot','komponen dan kendaraan tempat komponen itu terpasang'],
  ['gelap','terang','bising','senyap','merdu','keras','ramai','dua kondisi yang berlawanan'],
  ['perahu','air','kereta api','rel','stasiun','lokomotif','gerbong','alat transportasi dan jalur yang dilalui'],
  ['penulis','novel','komponis','komposisi musik','panggung','penonton','alat musik','pencipta dan hasil karyanya']
 ];
 analogies.forEach(([a,b,c,k,x,y,z,why],i)=>logic(i<10?8:9,`Lengkapi analogi berikut. ${a} : ${b} = ${c} : …`,k,[x,y,z],`Hubungannya adalah ${why}. Pasangan yang sesuai ialah ${c} dan ${k}.`));
 // Setiap kelompok berisi lima perilaku terkait dan bahan refleksi bersama.
 const themes=[
 ['Prioritas','Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?',
  'Saya menilai akibat keterlambatan sebelum memilih tugas pertama.',
  'Saya cenderung mengikuti permintaan orang yang paling sering mengingatkan.',
  'Saya menyisihkan waktu cadangan untuk menangani pekerjaan mendadak.',
  'Saya menunda pekerjaan sulit sampai daftar tugas ringan habis.',
  'Saya meminta kejelasan urutan kerja ketika dua tenggat bertabrakan.'],
 ['Koreksi','Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?',
  'Saya butuh waktu untuk menerima koreksi yang disampaikan di depan tim.',
  'Saya menelusuri pekerjaan lain yang mungkin terkena kesalahan serupa.',
  'Saya merasa lega ketika ada rekan yang bersedia mengoreksi hasil saya.',
  'Saya biasanya menjelaskan alasan saya sebelum mendengar seluruh masukan.',
  'Saya menuliskan langkah pencegahan setelah memperbaiki kesalahan.'],
 ['Pelayanan','Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?',
  'Saya memberi kesempatan kepada pengunjung untuk merangkum langkah berikutnya.',
  'Saya merasa canggung saat harus mengulangi petunjuk sederhana.',
  'Saya mengganti istilah teknis dengan contoh yang dekat dengan keseharian.',
  'Saya memakai urutan penjelasan yang sama untuk setiap pengunjung.',
  'Saya sering mengira orang sudah paham ketika mereka berhenti bertanya.'],
 ['Pengelolaan perhatian','Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?',
  'Saya menandai baris terakhir sebelum menjawab panggilan.',
  'Saya sering membuka pesan baru di tengah proses pencocokan data.',
  'Saya membutuhkan suasana tenang ketika membaca deretan angka panjang.',
  'Saya bisa kembali ke pekerjaan sebelumnya tanpa membaca ulang catatan.',
  'Saya mengelompokkan tugas yang membutuhkan konsentrasi pada jam tertentu.'],
 ['Sikap dalam rapat','Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?',
  'Saya menuliskan keberatan sebelum mengambil giliran bicara.',
  'Saya lebih nyaman menyampaikan pandangan berbeda setelah rapat selesai.',
  'Saya mengajukan pertanyaan ketika alasan suatu keputusan belum jelas.',
  'Saya biasanya mengubah usulan setelah mendengar pendapat orang yang lebih senior.',
  'Saya senang merangkum titik temu ketika diskusi mulai berulang.'],
 ['Ketidakpastian','Bagaimana kamu membedakan informasi yang cukup dari dugaan?',
  'Saya mencatat asumsi yang masih perlu dikonfirmasi.',
  'Saya merasa kurang nyaman mengakui bahwa saya belum tahu jawabannya.',
  'Saya mencari contoh terdahulu sebelum menghadapi pekerjaan yang asing.',
  'Saya cenderung menunggu semua informasi tersedia sebelum membuat rencana awal.',
  'Saya memisahkan bagian tugas yang sudah jelas dari bagian yang masih perlu ditanyakan.'],
 ['Pembagian kerja','Apa pertimbanganmu ketika membagi beban kerja dengan rekan?',
  'Saya memilih tugas berdasarkan pengalaman terakhir saya.',
  'Saya lebih suka memegang bagian yang hasilnya paling mudah terlihat.',
  'Saya menanyakan kesibukan rekan sebelum mengalihkan pekerjaan.',
  'Saya merasa sulit menyerahkan tahap akhir kepada anggota tim lain.',
  'Saya bersedia bergantian mengerjakan tugas rutin yang kurang diminati.'],
 ['Belajar dari pengalaman','Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?',
  'Saya membandingkan cara saya dengan cara rekan yang lebih berpengalaman.',
  'Saya sering mengingat solusi tanpa mencatat penyebab masalah.',
  'Saya menguji pemahaman dengan menjelaskan proses kepada rekan baru.',
  'Saya jarang membuka catatan evaluasi setelah sebuah kegiatan selesai.',
  'Saya mengumpulkan contoh pekerjaan yang sulit sebagai bahan latihan.'],
 ['Menghadapi antrean','Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?',
  'Saya berbicara lebih cepat ketika antrean mulai panjang.',
  'Saya memberi perkiraan waktu tunggu jika informasinya tersedia.',
  'Saya merasa terdesak ketika orang di belakang memperhatikan pekerjaan saya.',
  'Saya tetap menyisakan waktu untuk pertanyaan terakhir setiap pengunjung.',
  'Saya memantau titik yang paling sering memperlambat alur pelayanan.'],
 ['Rutinitas','Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?',
  'Saya membagi tumpukan besar menjadi beberapa kelompok kecil.',
  'Saya lebih mudah melewatkan detail ketika hampir selesai.',
  'Saya menikmati tugas yang memiliki langkah tetap setiap hari.',
  'Saya mengubah urutan pemeriksaan untuk mengurangi rasa bosan.',
  'Saya membandingkan beberapa hasil awal dan akhir untuk memeriksa konsistensi.'],
 ['Batas peran','Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?',
  'Saya memeriksa ruang lingkup tugas sebelum memberi kepastian kepada orang lain.',
  'Saya cenderung menerima permintaan tambahan meski belum memahami tanggung jawabnya.',
  'Saya merasa tidak nyaman menolak permintaan dari kenalan.',
  'Saya menjelaskan alasan saat meneruskan pertanyaan kepada petugas lain.',
  'Saya mencari tahu siapa yang berwenang ketika tanggung jawab dua tim tumpang tindih.'],
 ['Pergantian rencana','Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?',
  'Saya memeriksa kegiatan lain yang ikut terdampak perubahan jadwal.',
  'Saya biasanya memerlukan waktu sendiri untuk menyusun ulang prioritas.',
  'Saya mudah kesal ketika persiapan yang panjang tidak jadi digunakan.',
  'Saya menawarkan beberapa pilihan waktu pengganti kepada rekan.',
  'Saya menunggu jadwal baru benar-benar pasti sebelum memberitahukan perubahan.'],
 ['Keteraturan berkas','Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.',
  'Saya memberi nama berkas berdasarkan tanggal dan jenis pekerjaan.',
  'Saya mengandalkan daftar berkas terbaru untuk mencari dokumen.',
  'Saya menandai versi yang sudah disetujui agar mudah dikenali.',
  'Saya sering menyimpan draf di beberapa tempat sekaligus.',
  'Saya mengatur folder bersama berdasarkan cara tim mencari dokumen.'],
 ['Menerima tugas baru','Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?',
  'Saya meminta contoh hasil akhir yang diharapkan.',
  'Saya biasanya langsung mencoba sebelum bertanya tentang tujuan tugas.',
  'Saya mengulangi instruksi penting dengan bahasa saya sendiri.',
  'Saya merasa ragu meminta penjelasan kedua dari pemberi tugas.',
  'Saya memeriksa apakah semua alat yang dibutuhkan sudah tersedia.'],
 ['Menjaga komitmen','Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?',
  'Saya memberi kabar lebih awal bila ada risiko terlambat.',
  'Saya sering memperkirakan waktu selesai berdasarkan kondisi paling lancar.',
  'Saya mencatat janji kecil yang muncul di sela percakapan.',
  'Saya menunggu ditanya sebelum melaporkan kemajuan tugas yang panjang.',
  'Saya menyepakati waktu pemeriksaan bersama sebelum tenggat akhir.'],
 ['Pendampingan','Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?',
  'Saya membiarkan rekan baru mencoba sambil saya amati.',
  'Saya cenderung mengambil alih saat rekan membutuhkan waktu lebih lama.',
  'Saya menanyakan bagian mana yang paling membingungkan selama latihan.',
  'Saya lebih nyaman memberi petunjuk tertulis daripada memperagakan langsung.',
  'Saya menyesuaikan banyaknya bantuan dengan pengalaman rekan.'],
 ['Perbedaan pendapat','Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?',
  'Saya berusaha mengulang sudut pandang pihak lain sebelum menanggapi.',
  'Saya cenderung menghindari percakapan dengan orang yang baru berselisih dengan saya.',
  'Saya mencari data yang bisa diperiksa bersama ketika pendapat berbeda.',
  'Saya sulit melepaskan usulan yang sudah lama saya persiapkan.',
  'Saya meminta bantuan pihak ketiga ketika pembicaraan tidak lagi menghasilkan kemajuan.'],
 ['Kemandirian','Dalam situasi apa kamu merasa perlu meminta bantuan?',
  'Saya mencoba menemukan letak masalah sebelum menghubungi rekan.',
  'Saya sering menunggu persetujuan untuk pekerjaan rutin yang biasa saya tangani.',
  'Saya menetapkan batas waktu untuk mencoba sendiri sebelum mencari bantuan.',
  'Saya menikmati kesempatan merancang urutan kerja sendiri.',
  'Saya merasa lebih yakin jika hasil sementara diperiksa orang lain.'],
 ['Serah terima','Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?',
  'Saya menyebutkan alasan suatu pekerjaan tertunda saat pergantian petugas.',
  'Saya lebih sering membahas pekerjaan selesai daripada tindak lanjut yang masih terbuka.',
  'Saya mengecek apakah pengganti mengetahui lokasi berkas pendukung.',
  'Saya merasa sulit merangkum kejadian panjang dalam beberapa kalimat.',
  'Saya menyepakati siapa yang akan menghubungi pihak yang masih menunggu kabar.'],
 ['Evaluasi diri','Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?',
  'Saya membandingkan waktu pengerjaan tugas yang tingkat kesulitannya serupa.',
  'Saya lebih mengingat satu kesalahan daripada beberapa keberhasilan hari itu.',
  'Saya mengubah target setelah meninjau penyebab hasil sebelumnya.',
  'Saya biasanya menilai hasil kerja dari banyaknya pujian yang diterima.',
  'Saya meminta masukan khusus tentang satu kebiasaan yang ingin saya perbaiki.']
 ];
 themes.forEach(([theme,reflect,...items],i)=>items.forEach(prompt=>{
  if(!add({topic:4,prompt,options:scale,key:null,reason:theme+'. '+reflect},'refleksi-'+i))throw Error(prompt);
 }));
};
