'use strict';
// Pembuatan bank memakai PRNG yang sama dengan build.cjs, terpisah dari pengacakan ujian.
module.exports = function tambah({add,question,shuffle,scale,codeBlock}) {
 const grid=a=>'<span class="psMatrix">'+a.map(x=>'<span>'+x+'</span>').join('')+'</span>';
 const lines=rows=>codeBlock(rows.join('\n'));
 const count=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const different=(correct,all)=>all.filter(x=>x!==correct);
 const make=(t,g,p,key,wrong,reason)=>{
   if(!add(question(t,p,key,wrong,reason),'plus-'+t+'-'+g))throw Error('Soal tambahan sama: '+p);
 };
 const check=(...args)=>make(0,...args),num=(...args)=>make(1,...args);
 const logic=(...args)=>make(2,...args),space=(...args)=>make(3,...args);
 for(let i=0;i<5;i++){
   const [a,b,c,d,e]=shuffle('KMRSTVX');
   const base=314+i*83, digits=shuffle('123456789').slice(0,6);
   const [u,v,w,x,y,z]=digits;
   const raw=digits.join('');
   const rows=[1,2,3,4], pick=shuffle(rows)[0];
   const table=fn=>lines(rows.map(j=>j+'. '+fn(j)));
   const locate=(id,p,why)=>check(id,p,pick,different(pick,rows),`Baris ${pick}. ${why}`);
   locate(0,'Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?'+table(j=>j===pick?a+u+b+v+b+u+a:[a+u+b+v+b+w+a,a+u+b+v+c+u+a,a+u+b+v+b+u+d,a+w+b+x+b+v+a][j-1]),`Kode ${a+u+b+v+b+u+a} simetris terhadap angka tengah ${v}. Periksa pasangan karakter dari kedua ujung.`);
   const offset=2+i;
   locate(1,`Di setiap baris, nomor kanan seharusnya lebih besar ${offset} dari nomor kiri. Mana yang menyimpang?`+table(j=>`${base+j*17}  |  ${base+j*17+offset+(j===pick?1:0)}`),`Selisihnya ${offset+1}, sedangkan selisih yang diminta ${offset}.`);
   const n=2+i, target=a+b, list=shuffle([...Array(n).fill(target),...Array(8-n).fill(b+a),a+a,b+b]);
   check(2,`Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai ${b+a}?`+lines([list.slice(0,5).join(' '),list.slice(5).join(' ')]),n,[n-1,n+1,n+2],`Cari pasangan tercetak ${target} pada urutan ke-${list.map((s,j)=>s===target?j+1:null).filter(Boolean).join(', ')}. Ada ${n} pasangan.`);
   const series=shuffle([a+u,b+v,c+w,d+x,e+y,a+z]);
   const left=series.join(' '), right=series.map((s,j)=>j===i?s[0]+series[j+1][1]:j===i+1?s[0]+series[j-1][1]:s).join(' ');
   const pairs=count(5,j=>(j+1)+' dan '+(j+2));
   check(3,'Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.'+lines([left,right]),pairs[i],shuffle(different(pairs[i],pairs)).slice(0,3),`Angka ${series[i][1]} dan ${series[i+1][1]} bertukar di posisi ${pairs[i]}.`);
   const minute=12+i*3;
   locate(4,`Semua pencatatan seharusnya berlangsung tepat ${minute} menit. Baris mana yang tidak sesuai?`+table(j=>`0${j+5}.${j+10} – 0${j+5}.${j+10+minute-(pick===j?2:0)}`),`Waktu akhir dikurangi awal menghasilkan ${minute-2} menit, kurang 2 menit.`);
   const line=shuffle([a,a,a,b,b,b,c,c,d,d,e,e]);
   const keys=[a,b,c,d,e], pos=i+2;
   const ordered=line.slice().sort(), wanted=ordered[pos];
   check(5,`Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-${pos+1}?`+codeBlock(line.join(' ')),wanted,shuffle(different(wanted,keys)).slice(0,3),`Urutannya ${ordered.join(' ')}. Posisi ke-${pos+1} berisi ${wanted}.`);
   const match=j=>[a+b+c+d,b+d+c+a,c+a+d+b,d+c+b+a][j-1];
   locate(6,`Setiap baris wajib memuat masing-masing huruf ${a}, ${b}, ${c}, dan ${d} tepat sekali. Baris mana yang gagal?`+table(j=>j===pick?match(j).slice(0,3)+match(j)[1]:match(j)),`Huruf ${match(pick)[1]} muncul dua kali dan ${match(pick)[3]} tidak ada.`);
   const scan=shuffle(count(9,j=>base+j*11)), idx=(2*i+1)%9;
   const labels=scan.map((v,j)=>j===idx?'0'+v:String(v));
   check(7,'Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?'+lines([0,3,6].map(j=>labels.slice(j,j+3).join('  '))),scan[(idx+1)%9],[scan[(idx+8)%9],scan[(idx+3)%9],scan[(idx+2)%9]],`Penanda ${labels[idx]} berada pada urutan ke-${idx+1}. Nomor sesudahnya ialah ${scan[(idx+1)%9]}.`);
   const diff=shuffle([u,v,w,x,y,z]);
   const segment=diff.join(''), rev=diff.slice().reverse().join('');
   check(8,`Baca label ${a}-${segment}-${b}. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.`,b+'-'+rev+'-'+a,[a+'-'+rev+'-'+b,b+'-'+segment+'-'+a,b+'-'+rev.slice(0,4)+rev[5]+rev[4]+'-'+a],`Awalan menjadi ${b}, urutan terbalik adalah ${rev}, dan akhiran menjadi ${a}.`);
   const size=3+i, L=shuffle([...Array(size).fill(a+u),...Array(10-size).fill(a+v),b+u,b+v]);
   check(9,`Hitung semua label yang hurufnya ${a} sekaligus angkanya bukan ${v}.`+lines([0,4,8].map(j=>L.slice(j,j+4).join(' '))),size,[size-1,size+1,size+2],`Hanya ${a+u} yang memenuhi kedua syarat. Letaknya pada nomor ${L.map((s,j)=>s===a+u?j+1:null).filter(Boolean).join(', ')}.`);

   const h=4+i, m=6+i, k=8+2*i, total=100*h;
   num(0,`Dari ${total} paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?`,45*h,[35*h,55*h,60*h],`Setelah pagi tersisa ${60*h}. Kurangi seperempatnya (${15*h}) sehingga sisa akhir ${45*h}.`);
   num(1,`Tim A memeriksa ${h} berkas per menit. Tim B mulai 3 menit kemudian dengan laju ${m} berkas per menit. Berapa total saat A sudah bekerja ${k} menit?`,h*k+m*(k-3),[(h+m)*k,(h+m)*(k-3),h*(k-3)+m*k],`A memeriksa ${k} × ${h} = ${k*h}, B memeriksa ${k-3} × ${m} = ${(k-3)*m}. Jumlahnya ${h*k+m*(k-3)}.`);
   const seq=[h];for(let j=1;j<=6;j++)seq.push(j%2?seq.at(-1)+m:seq.at(-1)*2);
   num(2,`Lengkapi deret dengan dua operasi bergantian. ${seq.slice(0,6).join(', ')}, …`,seq[6],[seq[5]+m,seq[6]-m,seq[6]+m],`Pola tambah ${m}, lalu kali dua. Setelah ${seq[5]} lakukan perkalian sehingga diperoleh ${seq[6]}.`);
   num(3,`Baki A dan B bersama-sama memuat ${7*k} map. Setelah ${h} map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?`,4*k+h,[4*k-h,4*k,3*k],`Satu bagian bernilai ${k}. A setelah pemindahan berisi ${4*k}. Kembalikan ${h} map sehingga awalnya ada ${4*k+h}.`);
   num(4,`Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap ${2*h} menit dan lainnya tiap ${3*h} menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?`,6*h,[5*h,12*h,3*h],`Kelipatan persekutuan terkecil ${2*h} dan ${3*h} ialah ${6*h}. Ini pertemuan pertama setelah bunyi awal.`);
   num(5,`Median lima waktu dalam menit adalah ${m}. Empat waktunya ${m-4}, ${m+5}, ${m-1}, dan ${m+3}. Hitung total waktu kelima proses itu.`,5*m+3,[5*m,4*m+3,5*m+1],`Dua data di bawah dan dua di atas median. Data kelima harus ${m}, sehingga totalnya ${5*m+3} menit.`);
   num(6,`Ada ${h} peti masing-masing 10 kg dan ${2*h} peti masing-masing ${10+3*h} kg. Berapa rata-rata berat per peti dalam kg?`,10+2*h,[10+h,10+3*h,11+2*h],`Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × ${10+3*h}) dengan 3. Hasilnya ${10+2*h} kg.`);
   num(7,`Satu mesin mencetak ${k} label tiap menit. Setelah bekerja ${h} menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?`,k*(h+3),[k*(h+6),k*(h+4),k*(h+1)],`Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total ${k} × ${h+3} = ${k*(h+3)}.`);
   num(8,`Tersedia ${m} warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?`,m*(m-1)/2,[m*(m-1),m*m,m*(m+1)/2],`Ada ${m} pilihan pertama dan ${m-1} pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya ${m*(m-1)/2}.`);
   num(9,`Satu tim menuntaskan ${6*h} laporan pada hari pertama. Tiap hari berikutnya hasil naik ${m} laporan. Berapa jumlah laporan selama empat hari pertama?`,24*h+6*m,[24*h+3*m,24*h+4*m,24*h+10*m],`Total dasar 4 × ${6*h}, ditambah kenaikan (0 + 1 + 2 + 3) × ${m}. Hasilnya ${24*h+6*m}.`);


   const arrows=['↑','→','↓','←'], rot=j=>arrows[(i+j+8)%4];
   const mat=[a,b,c,d,e,u,v,w,x];
   const choose=(g,p,key,opts,why)=>space(g,p,key,different(key,opts),why);
   choose(0,'Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?'+grid(mat),c,[a,c,v,x],`Sudut kanan atas (${c}) berpindah ke kanan bawah. Pusat tetap di ${e}.`);
   choose(1,'Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan '+w+' di tengah baris bawah?'+grid(mat),u,[b,d,u,w],`Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu ${u}.`);
   const side=3+i;
   space(2,`Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi ${side} × ${side} × ${side} kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?`,12*(side-2),[12*side,12*(side-1),8*(side-2)],`Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi ${side-2} kubus seperti itu, total ${12*(side-2)}.`);
   const ht=[1+i,3+i,2+i,4+i];
   space(3,`Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan ${ht[0]} dan ${ht[1]}, baris belakang ${ht[2]} dan ${ht[3]}. Dilihat lurus dari depan, berapa kotak satuan pada siluet?`,ht[2]+ht[3],[ht[0]+ht[1],ht.reduce((a,b)=>a+b),ht[0]+ht[3]],`Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya ${ht[2]} + ${ht[3]} = ${ht[2]+ht[3]}.`);
   const shape=shuffle(['●','◆','■','▲','★']),[s,t,o,p,l]=shape;
   choose(4,'Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?'+grid([s+t,t+o,s+o,p+o,o+l,p+l,t+p,p+s,'?']),t+s,[t+s,t+p,p+s,p+p],`Hapus ${p} dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ${t+s}.`);
   const steps=[3,4,5,6,7][i];
   choose(5,`Panah awal ${rot(0)}. Putar 90° searah jarum jam sebanyak ${steps} kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?`,arrows[(4-arrows.indexOf(rot(steps)))%4],arrows,`Setelah rotasi panah menunjuk ${rot(steps)}. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya ${arrows[(4-arrows.indexOf(rot(steps)))%4]}.`);
   const block=[s,t,o,p], code=a=>a.slice(0,2).join('')+' / '+a.slice(2).join('');
   space(6,`Garis miring memisahkan baris. Bayangkan papan ${code(block)} diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?`,code([o,p,s,t]),[code([p,o,t,s]),code([t,s,p,o]),code([s,o,t,p])],`Setelah diputar diperoleh ${code([p,o,t,s])}. Tukar kiri dan kanan di kedua baris menjadi ${code([o,p,s,t])}.`);
   const span=6+2*i, mark=2+i;
   space(7,`Pita ${span} petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-${mark} dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?`,span+1-mark,[span-mark,span+2-mark,mark],`Dua posisi yang bertemu berjumlah ${span+1}. Kurangi ${mark} untuk mendapatkan petak ${span+1-mark}.`);
   const order=[s,t,o,p,l].join('');
   choose(8,`Lima penanda tersusun melingkar searah jarum jam dalam urutan ${order}. Mulai di ${o}. Maju ${h} langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?`,shape[h%5],different(shape[(h+1)%5],shape),`Dari penanda ketiga maju bersih ${h-2} langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ${shape[h%5]}.`);
   const path=[1,2,5,8,7,6,3,0];
   const start=path[i],dest=path[(i+3)%8];
   choose(9,`Mulai di kotak ${mat[start]}. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?`+grid(mat),mat[dest],[mat[start],mat[dest],mat[path[i+2]],mat[path[(i+5)%8]]],`Urutan dari titik awal ialah ${path.slice(i,i+4).map(j=>mat[j]).join(' → ')}. Kotak tengah tidak dilalui.`);

   const [thing,marking,verb]=[
    ['berkas','biru','dipindai'],['paket','prioritas','ditimbang'],['peti','ekspor','diukur'],['surat','rahasia','disegel'],['laporan','bulanan','ditinjau']
   ][i];
   const id=a+u;
   logic(0,`Semua ${thing} bertanda ${marking} sudah ${verb}. Tidak satu pun ${thing} yang sudah ${verb} ada di baki ${a}. Apa yang pasti benar?`,`Tidak ada ${thing} bertanda ${marking} di baki ${a}`,[`Semua ${thing} yang sudah ${verb} bertanda ${marking}`,`Baki ${a} kosong`,`Semua ${thing} di luar baki ${a} sudah ${verb}`],`Kelompok bertanda ${marking} merupakan bagian dari yang sudah ${verb}. Seluruh kelompok itu berada di luar baki ${a}, tetapi isi baki lainnya tidak diketahui.`);
   logic(1,`Hanya ${thing} yang sudah ${verb} boleh menerima tanda ${marking}. ${thing[0].toUpperCase()+thing.slice(1)} ${id} sudah ${verb}. Apa kesimpulan tentang tanda itu?`,'Belum dapat dipastikan',['Pasti sudah mendapat tanda','Pasti tidak boleh diberi tanda','Wajib diproses ulang'],`Sudah ${verb} merupakan syarat perlu. Aturan tidak menyatakan setiap ${thing} yang memenuhi syarat pasti menerima tanda ${marking}.`);
   const order4=[a,b,c,d].join('–');
   logic(2,`Empat tugas dilaksanakan berurutan. ${c} tepat setelah ${b}. ${a} sebelum ${b}. ${d} setelah ${c}. Pilih jadwal yang memenuhi seluruh syarat.`,order4,[[b,c,a,d],[a,b,d,c],[d,a,b,c]].map(v=>v.join('–')),`Gabungkan ${b}–${c} sebagai satu blok. ${a} wajib sebelumnya dan ${d} sesudahnya, sehingga tersusun ${order4}.`);
   logic(3,`Mulai dari ${raw}. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.`,w+x+z+u+v,[w+x+y+u+v,w+x+z+v+u,w+y+z+u+v],`Setelah dipindah menjadi ${w+x+y+z+u+v}. Digit ketiga adalah ${y}. Sisanya ${w+x+z+u+v}.`);
   const codes=shuffle([a+u,b+v,c+w,d+x]);
   const [first,second,third,fourth]=codes;
   logic(4,`Daftar tunggu dari depan ialah ${codes.join(', ')}. ${first} dipindahkan ke belakang, kemudian ${fourth} disisipkan tepat sebelum ${second}. Siapa urutan ketiga sekarang?`,third,different(third,codes),`Sesudah pemindahan pertama urutannya ${[second,third,fourth,first].join(', ')}. Setelah penyisipan menjadi ${[fourth,second,third,first].join(', ')}.`);
   const phrase=[
    ['menangguhkan','menunda','membatalkan','mempercepat','menyetujui','Pelaksanaan digeser ke waktu lain dan masih dapat dilakukan.'],
    ['memverifikasi','memeriksa kebenaran','mengirim salinan','mengurutkan','menerjemahkan','Verifikasi menguji apakah informasi sesuai dengan bukti.'],
    ['merangkum','mengambil pokok isi','menggandakan','merinci setiap unsur','mengacak susunan','Rangkuman mempertahankan gagasan utama dalam bentuk ringkas.'],
    ['mengalokasikan','menetapkan peruntukan','menghapus kebutuhan','menarik kembali','memperkirakan nilai','Alokasi menentukan bagian sumber daya untuk kebutuhan tertentu.'],
    ['merevisi','memperbaiki isi','mengesahkan','memusnahkan','menyebarkan','Revisi mencakup peninjauan dan perubahan untuk memperbaiki isi.']
   ][i];
   logic(5,`Dalam instruksi kerja, mana makna yang paling dekat dengan “${phrase[0]}”?`,phrase[1],phrase.slice(2,5),phrase[5]);
   const [lhs,rhs,startWord,endWord,no1,no2,no3]=[
    ['termometer','suhu','barometer','tekanan udara','kecepatan angin','curah hujan','kelembapan'],
    ['kompas','arah','stopwatch','selang waktu','jarak','kecepatan','langkah'],
    ['arsiparis','arsip','pustakawan','koleksi pustaka','anggaran','katalog harga','pesanan barang'],
    ['peta','wilayah','denah lantai','tata letak ruang','bahan bangunan','nilai properti','waktu tempuh'],
    ['kilogram','massa','liter','volume','panjang','luas','suhu']
   ][i];
   logic(6,`Hubungan ${lhs} dengan ${rhs} setara dengan hubungan ${startWord} dengan …`,endWord,[no1,no2,no3],`Pasangan pertama menghubungkan ${lhs} dengan ${rhs}. Dengan hubungan yang sama, ${startWord} berkaitan langsung dengan ${endWord}. ${'Dua alat ukur menunjukkan besaran yang berbeda.|Keduanya menunjukkan hal yang dapat diketahui dengan alat itu.|Keduanya merupakan profesi dan objek yang dikelola.|Keduanya menggambarkan susunan ruang pada skala tertentu.|Keduanya merupakan satuan dan besaran yang diukur.'.split('|')[i]}`);
   logic(7,`Tepat satu dari loket ${a}, ${b}, dan ${c} buka. Jika ${a} tutup, maka ${b} buka. Ternyata ${b} tutup. Apa yang pasti benar?`,`${a} buka dan ${c} tutup`,[`${c} buka`,`${a} dan ${c} tutup`,`${a} dan ${c} buka`],`Jika ${a} tutup, ${b} harus buka. Karena ${b} tutup, ${a} buka. Hanya satu yang buka sehingga ${c} tutup.`);
   const due=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
   logic(8,`Siklus pemeriksaan dimulai hari ${due[i]} dan berulang setiap ${h} hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?`,due[(i+3*h)%7],[1,2,3].map(j=>due[(i+3*h+j)%7]),`Ada tiga selang, total ${3*h} hari. Sisanya ${3*h%7} hari setelah minggu penuh dibuang, yaitu ${due[(i+3*h)%7]}.`);
   logic(9,`Nomor genap diarahkan ke jalur ${a}, sisanya ke ${b}. Nomor kelipatan tiga selalu dialihkan ke ${c} setelah aturan pertama. Tentukan jalur akhir untuk ${6*h} dan ${6*h+1} secara berurutan.`,c+' dan '+b,[a+' dan '+b,c+' dan '+a,a+' dan '+c],`${6*h} genap sekaligus kelipatan tiga sehingga berpindah ke ${c}. Nomor ${6*h+1} ganjil dan bukan kelipatan tiga sehingga menuju ${b}.`);
 }


 const reflections=`Saya menyiapkan contoh dokumen sebelum menjelaskan proses baru kepada rekan.|Kapan contoh konkret membantumu menjelaskan sesuatu dengan lebih jelas?
Saya menunda membalas pesan jika belum bisa memberi jawaban lengkap.|Bagaimana kamu menentukan kapan perlu memberi kabar sementara?
Saya meminta rekan menyebutkan kembali kesepakatan setelah rapat.|Apa cara yang kamu gunakan untuk menemukan perbedaan pemahaman?
Saya sering mengira rekan sudah memahami singkatan yang biasa saya pakai.|Ingat situasi saat kamu berbicara dengan orang di luar tim.
Saya lebih mudah menyampaikan keberatan secara tertulis daripada langsung.|Apa yang memengaruhi pilihanmu ketika topiknya sensitif?
Saya biasanya menanyakan alasan di balik perubahan pembagian tugas.|Seberapa banyak konteks yang kamu perlukan sebelum beradaptasi?
Saya menyisihkan waktu untuk mempelajari pekerjaan bagian lain.|Bagaimana pengalaman itu memengaruhi kerja sama sehari-hari?
Saya sering terlambat menyadari bahwa beban tugas antaranggota tidak merata.|Tanda apa yang biasanya kamu perhatikan ketika bekerja bersama?
Saya merasa canggung memberi arahan kepada rekan yang lebih senior.|Ingat bagaimana kamu menyampaikan informasi penting dalam kondisi itu.
Saya memilih membicarakan konflik kecil segera setelah terjadi.|Dalam situasi apa jeda justru membantu percakapan?
Saya menyiapkan rencana alternatif bila peralatan utama tidak tersedia.|Seberapa sering kamu menggunakan rencana itu dalam pekerjaan nyata?
Saya sulit menentukan kapan pencarian informasi tambahan perlu dihentikan.|Apa tanda bahwa data yang kamu punya sudah cukup untuk mengambil keputusan?
Saya nyaman mengerjakan tugas dengan hasil akhir yang jelas meski caranya belum ditentukan.|Bagaimana kamu menyusun langkah awal saat memiliki keleluasaan?
Saya mengalokasikan waktu cadangan ketika membuat janji penyelesaian.|Apa pengalaman yang paling memengaruhi perkiraan waktumu?
Saya cenderung membuka beberapa pekerjaan sekaligus meski tidak mendesak.|Apa dampaknya pada jumlah pekerjaan yang benar-benar selesai?
Saya menentukan batas waktu untuk mencoba cara baru sebelum mengevaluasinya.|Bagaimana kamu membandingkan hasil cara lama dan baru?
Saya sering mengandalkan ingatan untuk tindak lanjut yang dijanjikan secara lisan.|Ingat kembali janji kecil yang terakhir kamu buat dan cara melacaknya.
Saya meninjau kembali daftar tugas saat ada pekerjaan mendadak.|Bagaimana kamu memutuskan pekerjaan mana yang dapat digeser?
Saya sulit memulai tugas bila ruang kerja belum tertata.|Apa yang benar-benar kamu perlukan agar dapat mulai bekerja?
Saya lebih suka menyusun target harian sendiri daripada mendapat rincian per jam.|Seberapa rinci arahan yang paling membantumu menjaga ritme kerja?
Saya menelusuri asal angka yang tampak terlalu bagus untuk dipercaya.|Ceritakan dalam hati bagaimana kamu memeriksa satu angka yang meragukan.
Saya merasa enggan menyampaikan hasil sementara yang masih mengandung ketidakpastian.|Bagaimana kamu menjelaskan batas keyakinan atas suatu hasil?
Saya membedakan catatan pengamatan langsung dari informasi yang saya dengar.|Pikirkan contoh ketika sumber informasi memengaruhi keputusan tim.
Saya sering menerima hasil pertama yang terlihat masuk akal.|Dalam kondisi apa kamu mencari penjelasan lain?
Saya mencatat asumsi yang dipakai saat menyusun perkiraan.|Seberapa mudah kamu mengubah perkiraan ketika data baru masuk?
Saya meminta orang lain meninjau langkah saya ketika hasil dua cara berbeda.|Kapan sudut pandang kedua paling berguna bagimu?
Saya suka mencari contoh pengecualian ketika belajar suatu aturan.|Apakah contoh yang tidak biasa mempermudah atau memperlambat belajarmu?
Saya terkadang mengubah beberapa langkah sekaligus saat mencoba memperbaiki masalah.|Bagaimana kamu mengenali langkah mana yang sebenarnya berpengaruh?
Saya lebih percaya pada tabel daripada uraian panjang saat membuat perbandingan.|Apa yang sering terlewat dari bentuk informasi yang kamu sukai?
Saya bisa mengakui bahwa dugaan awal saya keliru di depan tim.|Bagaimana responsmu terakhir kali bukti baru mengubah kesimpulan?
Saya cenderung menunggu orang lain memulai percakapan dengan pengguna layanan.|Apa yang membuatmu mengambil inisiatif ketika seseorang tampak bingung?
Saya menyesuaikan pilihan kata dengan seberapa akrab orang lain pada prosedur.|Pikirkan satu istilah teknis yang pernah kamu jelaskan kepada pemula.
Saya merasa tidak sabar jika seseorang menceritakan masalah secara tidak berurutan.|Bagaimana kamu memperoleh kronologi tanpa kehilangan informasi penting?
Saya menanyakan hasil yang diharapkan orang sebelum menawarkan bantuan.|Kapan jawaban orang berbeda dari dugaan awalmu?
Saya berusaha menutup percakapan dengan merangkum langkah berikutnya.|Apa yang membantu pihak lain mengingat tindak lanjut yang disepakati?
Saya sulit menjaga nada bicara setelah berulang kali menjelaskan hal serupa.|Tanda apa yang membuatmu menyadari perubahan nada bicara?
Saya mengingat nama orang lebih mudah daripada rincian pertanyaannya.|Apa yang kamu lakukan untuk mencatat bagian percakapan yang sulit diingat?
Saya nyaman mengatakan bahwa suatu keputusan berada di luar wewenang saya.|Bagaimana kamu membantu orang menemukan pihak yang tepat?
Saya lebih suka menyelesaikan antrean satu per satu tanpa menyela untuk memberi pengumuman.|Kapan informasi untuk seluruh antrean dapat membantu?
Saya menanyakan apakah penjelasan saya sudah menjawab kebutuhan orang tersebut.|Ingat percakapan terakhir ketika pemahaman orang ternyata berbeda.
Saya mengecek siapa saja yang hadir sebelum membahas pekerjaan melalui panggilan bersama.|Apa yang membantumu memilih rincian yang sesuai bagi peserta?
Saya memisahkan catatan pribadi dan catatan tim saat bekerja bersama.|Bagaimana kamu menentukan informasi apa yang perlu tersedia bagi pengganti?
Saya sering merasa bertanggung jawab atas tugas yang sebenarnya sudah saya serahkan.|Apa tanda bahwa kamu sudah bisa mempercayakan tindak lanjut kepada orang lain?
Saya memberi tahu tim jika ada hubungan pribadi yang mungkin memengaruhi penugasan.|Situasi apa yang menurutmu perlu dikomunikasikan sebelum menerima tugas?
Saya membutuhkan waktu sendiri setelah menghadapi banyak percakapan beruntun.|Perhatikan jenis tugas yang paling cocok untukmu setelah periode pelayanan ramai.
Saya mencoba mengulang keterampilan baru tanpa melihat contoh terlebih dahulu.|Bagaimana kamu mengetahui bagian yang masih perlu dipelajari?
Saya cenderung memakai format lama meski tim sudah menyediakan pilihan baru.|Faktor apa yang memengaruhi keputusanmu beralih ke format lain?
Saya mencari kesempatan bertukar peran dalam latihan kelompok.|Keterampilan apa yang baru terlihat ketika kamu menjalankan peran berbeda?
Saya menilai kemajuan berdasarkan berkurangnya jenis kesalahan tertentu.|Ukuran apa yang menurutmu paling berguna selain jumlah tugas selesai?
Saya lebih mudah konsisten jika ada rekan yang ikut memantau target saya.|Bandingkan kebiasaan bekerja mandiri dengan bekerja bersama pendamping.`;
 reflections.split('\n').forEach((line,i)=>{
   const [prompt,reason]=line.split('|');
   if(!add({topic:4,prompt,reason,options:scale,key:null},'work-extra-'+i))throw Error(prompt);
 });
};
