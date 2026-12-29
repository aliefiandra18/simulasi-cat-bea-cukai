'use strict';
// Seluruh aturan dalam soal merupakan asumsi latihan.
const pickOne = a=>a[Math.floor(sample()*a.length)];
const randInt = (lo,hi)=>lo+Math.floor(sample()*(hi-lo+1));
const codeBlock = s=>'<span class="sampleCode">'+s+'</span>';
const fromRow = (topic,[prompt,key,b,c,d,reason])=>question(topic,prompt,key,[b,c,d],reason);
function fieldCheck(){
  const tasks=[];
  const d=shuffle([0,1,2,3,4,5,6,7,8,9]);
  if (!d[2] || !d[3]) { const zero=d.indexOf(0); [d[zero],d[9]]=[d[9],0]; }
  const ref=d.slice(0,6).join('');
  const p=randInt(0,4);
  const flipped=ref.slice(0,p)+ref[p+1]+ref[p]+ref.slice(p+2);
  const code='T'+d[7]+'K';
  const port='A'+d[8];
  const header='Bandingkan data asal dan salinan. Huruf besar, tanda baca, serta nol di depan ikut diperiksa.';
  const fields=['Nomor','Segel','Rak','Jumlah'];
  const values=[code+'-'+ref,'S'+d[9]+'-'+flipped,port+'-0'+d[1],d[2]+''+d[3]+' karton'];
  const altered=[code+'-'+flipped,'S'+d[9]+'-'+ref,port+'-0'+d[0],d[3]+''+d[2]+' karton'];
  const bad=randInt(0,3);
  const table='<span class="dataCompare"><b>Kolom</b><b>Asal</b><b>Salinan</b>'+fields.map((f,i)=>'<span>'+f+'</span><span>'+values[i]+'</span><span>'+(i===bad?altered[i]:values[i])+'</span>').join('')+'</span>';
  tasks.push(question(0,header+' Kolom mana yang berbeda?'+table, fields[bad],fields.filter((_,i)=>i!==bad),'Kolom '+fields[bad]+' berubah dari '+values[bad]+' menjadi '+altered[bad]+'. Tiga kolom lainnya identik.'));
  const target=pickOne(['B8','8B','0Q','Q0','5S','S5']);
  const count=randInt(3,6);
  const tokens=shuffle([...Array(count).fill(target),...Array.from({length:24-count},()=>pickOne([target[1]+target[0],target[0]+target[0],target[1]+target[1]]))]);
  tasks.push(question(0,'Berapa kali kelompok '+target+' muncul utuh? Hitung per kelompok, jangan gabungkan dua kelompok.'+codeBlock([0,6,12,18].map(i=>tokens.slice(i,i+6).join('  ')).join('<br>')),count,[3,4,5,6].filter(x=>x!==count),'Kelompok yang cocok ada di urutan '+tokens.map((t,i)=>t===target?i+1:null).filter(Boolean).join(', ')+', dibaca dari kiri ke kanan lalu ke baris berikutnya.'));
  const pos=randInt(1,4), shuffled=shuffle([1,2,3,4]);
  const pairs=shuffled.map((v,i)=>{
    const front='K'+(i+1)+' • ';
    const left=ref.slice(i)+ref.slice(0,i);
    const right=v===pos?left:left.slice(0,i)+left[i+1]+left[i]+left.slice(i+2);
    return front+left+'  /  '+right;
  });
  const exact=shuffled.indexOf(pos)+1;
  tasks.push(question(0,'Hanya satu baris berisi dua nomor identik. Pilih barisnya.'+codeBlock(pairs.join('<br>')),'K'+exact,[1,2,3,4].filter(n=>n!==exact).map(n=>'K'+n),'Pada baris K'+exact+' kedua nomor persis sama. Pada setiap baris lain, dua digit yang bersebelahan tertukar.'));
  const changes=randInt(1,4);
  const places=shuffle([0,1,2,3,4,5]).slice(0,changes).sort();
  const newCode=ref.split('').map((s,i)=>places.includes(i)?String((+s+1)%10):s).join('');
  tasks.push(question(0,'Berapa posisi digit yang berbeda antara kedua label?'+codeBlock('ID-'+ref+'<br>ID-'+newCode),changes,[1,2,3,4].filter(x=>x!==changes),'Setelah ID-, digit yang berubah berada di posisi '+places.map(x=>x+1).join(', ')+' dari kiri. Hitung posisi yang berbeda satu per satu.'));
  const unit=randInt(11,24);
  const error=randInt(0,3);
  const lines=[0,1,2,3].map(i=>'P'+(i+1)+' · '+(i+3)+' × '+unit+' = '+((i+3)*unit+(i===error?1:0)));
  tasks.push(question(0,'Satu baris rekap peti mencatat total yang keliru. Pilih baris tersebut.'+codeBlock(lines.join('<br>')),'P'+(error+1),[0,1,2,3].filter(i=>i!==error).map(i=>'P'+(i+1)),'Pada P'+(error+1)+', '+(error+3)+' × '+unit+' = '+((error+3)*unit)+'. Angka di rekap lebih satu unit.'));
  const k=randInt(1,6);
  const seen=shuffle(['BX-'+ref,'BX-'+flipped,'BX-0'+ref,'B8-'+ref,'XB-'+ref,'BX-'+ref.slice(1),'B8-'+flipped,'B8-0'+ref]);
  const repeat=randInt(7,9);
  seen.splice(repeat-1,0,seen[k-1]);
  const other=shuffle([1,2,3,4,5,6].filter(x=>x!==k));
  tasks.push(question(0,'Pasangan baris mana yang memuat nomor identik?'+codeBlock(seen.map((s,i)=>(i+1)+'. '+s).join('<br>')),'Baris '+k+' dan '+repeat,['Baris '+other[0]+' dan '+repeat,'Baris '+other[1]+' dan '+(repeat===9?7:9),'Baris '+k+' dan '+(repeat===9?7:9)],'Nomor '+seen[repeat-1]+' muncul di baris '+k+' dan '+repeat+'. Perhatikan awalan BX, XB, B8 dan panjang nomor.'));
  tasks.push(question(0,'Acuan segel tercetak sebagai berikut. Abaikan hanya spasi dan tanda hubung. Pilih kode yang memuat urutan karakter sama.'+codeBlock('B8-'+ref.slice(0,3)+' '+ref.slice(3)),'B8'+ref,['B8'+flipped,'88'+ref,'8B'+ref],'Setelah spasi dan tanda hubung dilepas, urutannya B8'+ref+'. Perhatikan huruf B dan angka 8.'));
  return tasks;
}
function advancedNumbers(){
  const n=randInt(4,12), m=randInt(3,8), h=randInt(6,14);
  const q=(prompt,key,others,reason)=>question(1,prompt,key,others,reason);
  const series=arr=>arr.join(', ')+', …';
  return [
    q(series([n,n+20,n+3,n+18,n+6,n+16,n+9]),n+14,[n+12,n+18,n+15],'Pisahkan suku ganjil dan genap. Suku ganjil naik 3, suku genap turun 2. Suku kedelapan adalah '+(n+16)+' − 2.'),
    q(series([n,2*n+1,4*n+3,8*n+7]),16*n+15,[16*n+14,16*n+16,16*n+13],'Setiap suku dikali dua, lalu ditambah satu. Jadi 2 × '+(8*n+7)+' + 1 = '+(16*n+15)+'.'),
    q(series([n,n+1,n+5,n+14,n+30]),n+55,[n+50,n+54,n+56],'Selisihnya 1, 4, 9, dan 16, yaitu kuadrat 1 sampai 4. Tambahkan 25 untuk suku berikutnya.'),
    q('Setelah '+(m*3)+' paket dipindahkan dari rak A ke rak B, isinya sama banyak. Jika totalnya '+(20*m)+' paket, berapa isi awal rak A?',13*m,[7*m,10*m,16*m],'Saat sama banyak, tiap rak berisi '+10*m+'. Tambahkan kembali '+3*m+' paket yang tadi keluar dari A.'),
    q('Dua loket bekerja bersamaan tanpa jeda. Loket A memproses '+n+' berkas tiap 3 menit, loket B memproses '+m+' berkas tiap 4 menit. Berapa total berkas dalam 12 menit?',4*n+3*m,[3*n+3*m,4*n+4*m,4*n+3*m+1],'Dalam 12 menit, A menyelesaikan 4 kelompok dan B menyelesaikan 3 kelompok. Totalnya 4 × '+n+' + 3 × '+m+' = '+(4*n+3*m)+'.'),
    q('Rata-rata berat 5 peti adalah '+(h+10)+' kg. Satu peti seberat '+(h+2)+' kg dikeluarkan. Berapa rata-rata berat empat peti yang tersisa?',h+12,[h+8,h+10,h+11],'Total awal '+5*(h+10)+' kg. Setelah dikurangi '+(h+2)+' kg, sisanya '+(4*(h+12))+' kg. Bagi empat.'),
    q('Sebanyak 20% dari '+(50*n)+' label perlu dicetak ulang. Dari kelompok tersebut, 30% sudah selesai. Berapa label yang masih perlu dicetak ulang?',7*n,[3*n,10*n,15*n],'Kelompok cetak ulang berisi '+(10*n)+' label. Sisanya 70% dari kelompok ini, yaitu '+(7*n)+' label.'),
    q('Berat bruto '+m+' kotak identik adalah '+m*(n+5)+' kg. Setiap kotak kosong beratnya 2 kg. Berapa berat bersih isi satu kotak?',n+3,[n+5,n+1,n+4],'Berat satu kotak beserta isinya '+(n+5)+' kg. Kurangi berat kemasan satu kali untuk mendapatkan '+(n+3)+' kg.'),
    q('Target pemeriksaan '+(12*n)+' paket. Pada jam pertama selesai sepertiga target. Jam kedua selesai seperempat dari sisanya. Berapa paket belum diperiksa?',6*n,[5*n,8*n,3*n],'Setelah jam pertama tersisa '+8*n+'. Jam kedua menyelesaikan '+2*n+' paket sehingga sisanya '+6*n+'.')
  ];
}
const verbalCases=[
 ['Setiap peti yang ditandai X masuk daftar P. Tidak satu pun peti dalam daftar P dikirim hari ini. Peti G dikirim hari ini. Apa yang pasti benar?', 'G tidak ditandai X','G ada dalam P','G diperiksa kemarin','G ditandai X','Jika G bertanda X, G masuk P dan tidak mungkin dikirim hari ini. Karena G dikirim, G tidak bertanda X.'],
 ['Berkas K, L, M, dan N ditangani satu per satu. L tepat setelah K. N sebelum K. M bukan yang terakhir. Manakah urutan yang mungkin?', 'M – N – K – L','N – K – L – M','N – K – M – L','K – L – N – M','Pasangan K dan L harus berdampingan. N harus mendahului pasangan itu dan M tidak boleh menutup urutan. M – N – K – L memenuhi ketiganya.'],
 ['Jika ada selisih, catatan dibuka kembali. Catatan hanya bisa dibuka kembali jika penyelia hadir. Diketahui penyelia tidak hadir. Menurut aturan soal, apa kesimpulannya?', 'Tidak ada selisih','Ada selisih','Catatan dibuka kembali','Penyelia sudah pulang','Ketidakhadiran penyelia membuat pembukaan kembali mustahil. Jika ada selisih, pembukaan wajib terjadi. Jadi tidak ada selisih menurut dua premis ini.'],
 ['“Sebagian kiriman yang tiba pagi ini belum ditimbang.” Kalimat mana yang harus benar?', 'Ada kiriman pagi ini yang belum ditimbang','Mayoritas kiriman belum ditimbang','Tidak ada kiriman yang ditimbang','Semua kiriman yang belum ditimbang tiba pagi ini','Sebagian menjamin keberadaan minimal satu kiriman seperti itu. Tidak ada informasi tentang persentase atau waktu kedatangan kiriman lain.'],
 ['Pasangan mana yang hubungannya paling mirip dengan timbangan dan massa?', 'Termometer dan suhu','Meteran dan jalan','Jam dan alarm','Kompas dan peta','Hubungannya alat dengan besaran yang diukur. Termometer mengukur suhu. Jalan adalah objek yang dapat diukur, sementara alarm dan peta bukan besaran.'],
 ['Pilih kata yang paling setara dengan “selisih” dalam kalimat “Petugas menemukan selisih antara catatan dan hasil hitung.”','Perbedaan','Perselisihan','Kelebihan','Kekurangan','Selisih menyatakan perbedaan. Arah perbedaannya belum diketahui, sehingga kelebihan dan kekurangan terlalu spesifik.'],
 ['Susun huruf pada K7M2R5 menurut abjad terbalik, diikuti digit dari kecil ke besar. Tukar karakter kedua dan kelima hasil itu. Pilih hasil akhir.','R5K2M7','RMK257','R2K5M7','K5M2R7','Urutan pertama RMK257. Karakter kedua M dan kelima 5 bertukar tempat menjadi R5K2M7.'],
 ['Kode A, B, C, D mewakili 3, 5, 2, 8. Ganti huruf pada BADC menjadi angka. Jika angkanya genap, kurangi satu. Jika ganjil, tambah dua. Apa hasilnya?', '7571','5371','7517','7573','BADC menjadi 5382. Angka 5 dan 3 berubah menjadi 7 dan 5. Angka 8 dan 2 berubah menjadi 7 dan 1.'],
 ['Tiga petugas menjaga loket 1, 2, dan 3, masing-masing satu orang. Dita tidak di loket 1. Rafi di sebelah kiri Dita. Nia tidak di loket 3. Nomor loket meningkat ke kanan. Di mana Dita?', 'Loket 3','Loket 2','Loket 1','Tidak dapat ditentukan','Jika Dita di loket 2, Rafi harus di 1 sehingga Nia di 3, bertentangan dengan syarat. Dita hanya bisa berada di loket 3.'],
 ['Pernyataan “semua label pada peti merah terbaca” dinyatakan salah. Apa yang pasti?', 'Ada label pada peti merah yang tidak terbaca','Semua label peti merah tidak terbaca','Hanya label peti merah yang rusak','Ada peti merah tanpa label','Untuk menyangkal klaim semua, diperlukan minimal satu contoh label yang tidak terbaca pada peti merah.'],
 ['Hanya satu dari dua jalur, A atau B, yang aktif. Ketika B aktif, petugas C berjaga. Hari ini C berjaga. Apa yang dapat disimpulkan?', 'Jalur aktif belum dapat dipastikan','Pasti B yang aktif','Pasti A yang aktif','Kedua jalur aktif','C dapat berjaga meski A aktif. Aturan menjamin kehadiran C jika B aktif, tetapi tidak membatasi C hanya untuk jalur B.'],
 ['Dalam latihan ini, kiriman dengan berat di atas 20 kg masuk meja B. Kiriman berlabel ungu selalu masuk meja C, termasuk yang beratnya di atas 20 kg. Sisanya masuk meja A. Ke mana kiriman ungu seberat 20 kg dan kiriman putih seberat 20 kg diarahkan, secara berurutan?', 'C dan A','C dan B','B dan A','A dan C','Label ungu langsung menuju C. Berat persis 20 kg belum melampaui batas, sehingga kiriman putih masuk A.'],
 ['Tiga peti memiliki berat berbeda. P lebih ringan dari Q, R lebih berat dari P. Informasi tambahan mana yang cukup untuk menentukan peti terberat?', 'Q lebih ringan dari R','P paling ringan','Q lebih berat dari P','R bukan yang paling ringan','Q dan R sudah diketahui lebih berat dari P. Perbandingan langsung antara Q dan R diperlukan untuk menetapkan yang paling berat.']
];
const reflectionCases=[
 ['Saat pergantian giliran, saya cenderung menyampaikan pekerjaan tertunda secara lisan saja.','Serah terima','Ingat proses serah terima terakhir. Informasi apa yang mungkin sulit diingat rekan setelah beberapa jam?'],
 ['Ketika ada dua catatan yang berbeda, saya bisa menunda kesimpulan sampai sumbernya jelas.','Pengambilan keputusan','Pikirkan satu kejadian saat data yang kamu pegang bertentangan. Apa yang kamu cek lebih dahulu?'],
 ['Saat orang di depan saya mulai meninggikan suara, tempo bicara saya ikut meningkat.','Pengelolaan emosi','Ingat peristiwa terakhir ketika lawan bicaramu tidak sabar. Apa dampak responsmu pada percakapan berikutnya?'],
 ['Saya lebih nyaman meminta pendapat rekan sebelum menyampaikan temuan yang belum lengkap.','Kerja sama','Coba ingat satu temuan yang masih meragukan. Kapan masukan rekan membantu dan kapan kamu perlu meneruskannya sendiri?'],
 ['Saya mudah kehilangan fokus ketika harus membandingkan banyak nomor yang serupa.','Perhatian berkelanjutan','Lihat kapan kesalahan mulai meningkat pada latihan terakhir. Apa yang berubah saat itu?'],
 ['Ketika rekan dekat meminta perlakuan khusus, saya merasa sulit menolak secara langsung.','Batas profesional','Ingat bagaimana kamu menyampaikan batas kepada seseorang yang kamu kenal baik.'],
 ['Saat urutan prioritas berubah, saya perlu waktu untuk menyesuaikan cara kerja.','Adaptasi','Coba ceritakan perubahan tugas terakhir dan langkah pertama yang kamu ambil.'],
 ['Saya biasanya menjelaskan ulang instruksi dengan kata-kata sendiri sebelum mulai bekerja dalam tim.','Pemahaman bersama','Ingat satu instruksi yang ditafsirkan berbeda oleh anggota tim. Apa yang membantu menyamakan pemahaman?'],
 ['Ketika target waktu semakin dekat, saya lebih sering berpindah tugas sebelum menyelesaikan tugas pertama.','Pengaturan tempo','Ingat tugas yang memiliki tenggat bersamaan. Bagaimana kamu menandai bagian yang belum selesai?'],
 ['Saya lebih suka menyelesaikan persoalan yang sulit sendiri sebelum meminta bantuan.','Kemandirian','Pikirkan batas waktu atau kondisi yang membuatmu memutuskan untuk mencari bantuan.'],
 ['Saya mudah mengingat bagian pekerjaan yang belum selesai meski tidak mencatatnya.','Pengorganisasian','Bandingkan ingatanmu dengan daftar pekerjaan nyata pada hari yang sibuk. Apa yang sempat luput?'],
 ['Ketika saya menemukan kesalahan pada pekerjaan rekan yang lebih senior, saya ragu membahasnya.','Komunikasi tim','Ingat situasi ketika kamu berbeda pendapat dengan orang yang lebih berpengalaman. Apa yang membuat diskusi mudah atau sulit?']
];
function matrices(){
  const board=(cells)=>'<span class="psMatrix">'+cells.map(c=>'<span>'+c+'</span>').join('')+'</span>';
  const q=(cells,key,other,reason)=>question(3,'Lengkapi kotak bertanda tanya.'+board([...cells,'?']),key,other,reason);
  const symbols=shuffle(['●','▲','■']);
  const [a,b,c]=symbols;
  const arrows=['↑','→','↓','←'], base=randInt(0,3);
  const dir=n=>arrows[(n+base)%4];
  const out=[];
  out.push(q([a,b,c,c,a,b,b,c],a,[b,c,a+a],'Setiap baris bergeser satu posisi ke kanan secara melingkar. Setiap kolom dan baris memuat ketiga bentuk tepat satu kali. Jadi yang kurang adalah '+a+'.'));
  out.push(q([0,1,2,2,3,4,4,5].map(dir),dir(6),[dir(0),dir(1),dir(3)],'Ke kanan, panah berputar 90° searah jarum jam. Ke bawah, arahnya berbalik 180°. Keduanya memberi '+dir(6)+'.'));
  out.push(q(['○○○','●●○','●●○','●○○','○●●','●●●','●●○','○●●'],'●○●',['●●●','○●○','○○○'],'Bandingkan posisi titik kiri dan tengah di setiap baris. Jika warna berbeda, hasilnya hitam. Jika sama, putih. Pada baris terakhir hanya posisi pertama dan ketiga yang berbeda.'));
  out.push(q([a,b,a+b,c,a,c+a,b,c],b+c,[c+b,b+b,c+c],'Kotak kanan menggabungkan bentuk di kiri lalu tengah dengan urutan tetap. Baris bawah menghasilkan '+b+c+'.'));
  out.push(q(['△','▲▲','△△△','○','●●','○○○','□','■■'],'□□□',['■■■','□□','△△△'],'Satu bentuk kosong menjadi dua bentuk penuh lalu tiga bentuk kosong. Bentuk dasar baris terakhir adalah persegi.'));
  const facing=pickOne([0,1,2,3]);
  out.push(question(3,'Pada denah, arah atas adalah utara. Kamu menghadap '+dir(facing)+', lalu berputar 90° ke kiri, berbalik 180°, dan berputar 90° ke kanan. Ke arah mana kamu menghadap?',dir(facing+2),[dir(facing),dir(facing+1),dir(facing+3)],'Putaran kiri dan kanan saling meniadakan. Yang tersisa adalah setengah putaran dari '+dir(facing)+' ke '+dir(facing+2)+'.'));
  out.push(question(3,'Sebuah label dilihat melalui cermin di sebelah kanan. Bagaimana bayangannya?<span class="psPattern">◀ ● ↑ □</span>','□ ↑ ● ▶',['□ ↑ ● ◀','▶ ● ↑ □','□ ↓ ● ▶'],'Cermin vertikal membalik urutan kiri dan kanan. Segitiga mengarah ke kanan, sedangkan panah atas tetap mengarah ke atas.'));
  out.push(question(3,'Mulai dari B2. Kolom A sampai E berurutan ke kanan dan nomor baris bertambah ke bawah. Bergerak dua kotak ke kanan, dua ke bawah, satu ke kiri, lalu satu ke atas. Di mana posisi akhir?', 'C3',['C4','D3','B3'],'Urutannya B2, D2, D4, C4, lalu C3. Perubahan kolom dan baris masing-masing bertambah satu.'));
  out.push(question(3,'Sebuah kubus memiliki tiga pasang sisi berlawanan, yaitu A–D, B–E, dan C–F. Jika A berada di atas dan B di depan, sisi mana yang mungkin berada di kanan?','C atau F',['D atau E','B atau C','A atau F'],'D pasti di bawah dan E di belakang. Sisi kiri dan kanan diisi C serta F. Tanpa orientasi tambahan kita tidak bisa memilih satu saja.'));
  return out;
}
const scale = ['Sangat tidak sesuai','Tidak sesuai','Netral','Sesuai','Sangat sesuai'];
const logic = [
  ['Semua paket bertanda R harus ditimbang ulang. Paket K ditimbang ulang. Apakah K pasti bertanda R?', 'Belum bisa dipastikan','Pasti ya','Pasti tidak','K pasti rusak','Aturan hanya menyebut akibat tanda R. Paket lain juga bisa ditimbang ulang. Penyebab lain dan kondisi K belum diketahui.'],
  ['Rina datang sebelum Arif. Dedi datang setelah Arif. Sari datang sebelum Rina. Siapa yang datang kedua?', 'Rina','Arif','Dedi','Sari','Susun dari paling awal. Sari mendahului Rina, lalu Arif dan terakhir Dedi. Jadi Rina berada di urutan kedua.'],
  ['Pilih kode yang dimulai huruf B, berakhir angka genap, dan jumlah dua digitnya lebih dari 10.', 'B-74','B-64','D-86','B-85','B-74 berakhir 4 dan jumlahnya 11. B-64 hanya berjumlah 10, D-86 berawalan D, dan B-85 berakhir ganjil.'],
  ['Jika sistem mati, lampu merah menyala. Lampu merah tidak menyala. Anggap aturan selalu berlaku. Apa yang pasti?', 'Sistem tidak mati','Sistem mati','Lampu rusak','Semua berkas lengkap','Jika sistem mati, kita wajib melihat lampu merah menyala. Karena itu tidak terjadi, sistem tidak mati. Kondisi lampu dan berkas lainnya tidak disebutkan.'],
  ['Balik urutan 2 7 4 9, buang angka pertama dari hasilnya, lalu tambahkan 1 pada angka terakhir. Apa hasilnya?', '4 7 3','9 4 8','4 7 2','3 7 4','Urutan terbalik menjadi 9 4 7 2. Buang 9 sehingga tersisa 4 7 2. Ubah angka terakhir dari 2 menjadi 3.'],
  ['Tidak ada berkas rusak yang boleh diarsipkan. Sebagian berkas biru rusak. Apa yang pasti?', 'Sebagian berkas biru tidak boleh diarsipkan','Semua berkas biru rusak','Semua berkas biru boleh diarsipkan','Semua berkas rusak berwarna biru','Larangan berlaku untuk bagian berkas biru yang rusak. Warna berkas rusak lainnya dan kondisi seluruh berkas biru tidak diketahui.']
];
const habits = [
  ['Saya memeriksa ulang kode saat antrean mulai panjang.','Ketelitian saat terdesak','Ingat kapan kamu terakhir mengecek angka di bawah tekanan. Bagian mana yang paling rawan terlewat?'],
  ['Saya meminta penjelasan ketika instruksi terasa ambigu.','Komunikasi','Coba rumuskan satu pertanyaan singkat yang bisa memperjelas tugas sebelum kamu mulai.'],
  ['Saat menerima koreksi, saya langsung membela keputusan saya.','Respons terhadap masukan','Ingat satu koreksi terakhir. Bagaimana kamu memastikan bahwa kamu memahami maksud pemberi masukan?'],
  ['Saya memberi tahu rekan ketika pekerjaan saya berpotensi terlambat.','Koordinasi','Pikirkan kapan rekan perlu diberi kabar dan informasi apa yang mereka butuhkan untuk menyesuaikan rencana.'],
  ['Setelah terganggu, saya sulit kembali ke langkah terakhir pekerjaan.','Pengelolaan fokus','Coba ingat gangguan terakhir. Apakah menandai langkah yang sudah selesai bisa membantumu melanjutkan pekerjaan?'],
  ['Saya mencatat kekeliruan yang saya buat meski sudah diperbaiki.','Evaluasi diri','Ingat kesalahan yang pernah berulang. Catatan singkat apa yang bisa membantumu mencegahnya?']
];

function shuffle(items) {
  const result = [...items];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(sample()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function question(topic,prompt,answer,others,reason) {
  const options=shuffle([answer,...others].map(String));
  return {topic,prompt,options,key:options.indexOf(String(answer)),reason};
}
function precision(i){
  const digits=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,8);
  const code=arr=>['BC','DJ','KT','EX','IM'][i]+'-'+arr.join('');
  const original=code(digits);
  const positions=shuffle([0,1,2,3,4,5,6]).slice(0,3);
  const others=positions.map(n=>{
    const copy=digits.slice();
    [copy[n],copy[n+1]]=[copy[n+1],copy[n]];
    return code(copy);
  });
  const differences=others.map((item,j)=>item+' menukar digit ke-'+(positions[j]+1)+' dan ke-'+(positions[j]+2));
  return question(0,'Pilih salinan yang sama persis dengan kode ini.<span class="psPattern">'+original+'</span>',original,others,'Hitung posisi dari kiri setelah tanda hubung. '+differences.join('. ')+'.');
}
function numbers(){
  const a=3+Math.floor(sample()*8);
  const b=a+2;
  return [
    question(1,[a,a+3,a+9,a+18,a+30].join(', ')+', …',a+45,[a+42,a+48,a+44],'Selisihnya +3, +6, +9, +12. Tambahkan 15 pada '+(a+30)+' sehingga hasilnya '+(a+45)+'.'),
    question(1,'Ada '+b+' peti berisi 24 unit per peti. Seperempat dari seluruh unit sudah diperiksa. Berapa unit yang tersisa?',18*b,[6*b,24*b,20*b],'Satu peti setara 24 unit. Sisa tiga perempatnya setara 18 unit per peti. Jadi 18 × '+b+' = '+18*b+' unit.'),
    question(1,[a,a*2,a*2-1,a*4-2,a*4-3].join(', ')+', …',8*a-6,[4*a-4,8*a-5,8*a-4],'Operasinya bergantian, kali 2 lalu kurangi 1. Setelah pengurangan terakhir, kalikan '+(4*a-3)+' dengan 2.'),
    question(1,'Rasio paket kecil terhadap besar adalah 3 banding 5. Jika totalnya '+8*b+', berapa paket kecil?',3*b,[5*b,8*b,2*b],'Ada 8 bagian setara. Satu bagian berisi '+b+' paket. Paket kecil mengambil 3 bagian, jadi 3 × '+b+' = '+3*b+'.'),
    question(1,'Mesin memindai '+a*4+' label setiap 4 menit dengan laju tetap. Berapa label dalam 14 menit?',14*a,[10*a,12*a,16*a],'Bagi '+4*a+' dengan 4 untuk mendapat '+a+' label per menit. Kalikan dengan 14 untuk memperoleh '+14*a+' label.')
  ];
}
function shapes(){
  const offset=Math.floor(sample()*4);
  const arrows=['↑','→','↓','←'];
  const arrow=n=>arrows[(offset+n)%4];
  const patterns=[
    [[0,1,2,3].map(arrow),arrow(4),arrows,'Setiap panah berputar 90° searah jarum jam. Langkah kelima kembali ke arah awal.'],
    [[0,3,1,0,2].map(arrow),arrow(1),arrows,'Putar 90° berlawanan arah jarum jam, lalu 180°. Ulangi dua langkah itu. Berikutnya putar 90° berlawanan arah jarum jam.'],
    [['○','■','○○','■■','○○○'],'■■■',['■■■','□□□','■■','○○○○'],'Lingkaran kosong diikuti persegi penuh dengan jumlah yang sama. Setelah tiga lingkaran, pilih tiga persegi penuh.'],
    [['●○○','○●○','○○●','○●○'],'●○○',['●○○','○●○','○○●','●○●'],'Titik penuh bergerak ke kanan sampai ujung, lalu kembali ke kiri satu posisi tiap langkah.'],
    [['△','▴','□','■','○'],'●',['●','○','□','△'],'Setiap bentuk kosong muncul dua kali, pertama sebagai garis luar lalu sebagai bentuk penuh. Lingkaran kosong diikuti lingkaran penuh.']
  ];
  return patterns.map(([series,answer,options,reason])=>question(3,'Simbol mana yang melanjutkan pola ini?<span class="psPattern">'+series.join('　')+'　?</span>',answer,options.filter(x=>x!==answer),reason));
}

habits.push(
 ['Saya biasanya mengelompokkan dokumen yang mirip sebelum memeriksanya.','Penataan pekerjaan','Ingat pekerjaan dengan banyak berkas. Apa yang kamu jadikan dasar untuk mengelompokkannya?'],
 ['Ketika harus menunggu konfirmasi, saya beralih ke tugas yang dapat dikerjakan sendiri.','Pemanfaatan waktu','Bagaimana kamu kembali ke tugas awal setelah konfirmasi datang?'],
 ['Saya merasa lebih tenang saat urutan pemeriksaan ditetapkan sejak awal.','Kebutuhan akan struktur','Kapan urutan tetap membantumu dan kapan kamu perlu menyesuaikannya?'],
 ['Saat bertugas bersama orang baru, saya biasanya memulai percakapan pembagian pekerjaan.','Inisiatif','Siapa yang membuka pembicaraan tentang pembagian tugas di kelompok terakhirmu?'],
 ['Saya cenderung menunggu sampai rapat selesai untuk mengajukan pertanyaan.','Waktu berkomunikasi','Apa yang biasanya kamu pertimbangkan sebelum bertanya di tengah diskusi?'],
 ['Ketika mengejar tenggat, perhatian saya mudah terpusat pada jumlah pekerjaan yang selesai.','Orientasi hasil','Bagaimana kamu menilai mutu pekerjaan ketika batas waktu mendekat?'],
 ['Jika ada perubahan kecil pada formulir, saya lebih dulu membandingkannya dengan versi lama.','Adaptasi prosedur','Bagian apa yang paling sering berubah dan bagaimana kamu mengetahuinya?'],
 ['Saya merasa nyaman menyampaikan perkiraan waktu meski hasil akhir belum pasti.','Komunikasi ketidakpastian','Bagaimana kamu menjelaskan bahwa waktu tersebut masih berupa perkiraan?'],
 ['Saya membutuhkan suasana yang tenang ketika menyalin deretan angka.','Lingkungan kerja','Ingat pekerjaan di tempat ramai. Apa yang terjadi pada kecepatan dan ketelitianmu?'],
 ['Saya cenderung mengambil alih tugas rekan ketika cara kerjanya berbeda dari cara saya.','Pembagian tanggung jawab','Ingat kapan perbedaan cara kerja memengaruhi hasil dan kapan hasilnya tetap sama.'],
 ['Saya sering mengingat kembali percakapan yang tegang setelah jam kerja berakhir.','Pengelolaan pengalaman','Apa yang biasanya membantumu kembali fokus pada kegiatan berikutnya?'],
 ['Saya lebih mudah memahami arahan melalui contoh daripada penjelasan lisan.','Cara belajar','Pikirkan satu prosedur yang baru kamu pelajari. Bagian mana yang membutuhkan contoh?'],
 ['Saya membandingkan hasil hitung saya dengan rekan sebelum menyampaikan angka akhir.','Pemeriksaan silang','Bagaimana kamu dan rekan menangani hasil hitung yang berbeda?'],
 ['Saya agak sulit mengubah pendapat setelah menyampaikan kesimpulan kepada tim.','Keterbukaan pada bukti','Kapan terakhir kali informasi baru membuatmu memperbarui kesimpulan?'],
 ['Saya suka memecah pekerjaan panjang menjadi beberapa target kecil.','Perencanaan','Bandingkan tempo kerjamu ketika ada dan tidak ada target antara.'],
 ['Ketika diminta menjelaskan aturan yang sama berulang kali, jawaban saya cenderung makin singkat.','Kesabaran dalam pelayanan','Bagaimana kamu mengenali bahwa orang terakhir sudah menerima informasi yang cukup?'],
 ['Saat menerima informasi sensitif, saya memikirkan siapa saja yang memerlukan informasi itu.','Kehati-hatian','Pikirkan situasi tanpa menyebut data pribadi. Apa dasar pemilihan penerima informasimu?'],
 ['Saya lebih suka menerima umpan balik secara tertulis.','Penerimaan umpan balik','Format masukan seperti apa yang paling mudah kamu tindak lanjuti?'],
 ['Ketika melakukan tugas rutin, pikiran saya sering beralih pada pekerjaan berikutnya.','Konsentrasi','Ingat tanda pertama ketika perhatianmu mulai teralihkan. Apa yang kamu lakukan saat itu?'],
 ['Saya merasa perlu menanyakan kembali prioritas ketika dua orang memberi tugas bersamaan.','Penetapan prioritas','Bagaimana kamu menjelaskan keterbatasan waktu kepada kedua pihak?'],
 ['Saya biasanya mengingatkan rekan sebelum batas waktu bersama terlewati.','Koordinasi waktu','Ingat cara dan waktu kamu menyampaikan pengingat terakhir.'],
 ['Saya lebih nyaman bekerja di belakang layar daripada menjelaskan hasil kepada orang banyak.','Preferensi peran','Apa yang membantumu ketika pekerjaan memerlukan penjelasan di depan kelompok?'],
 ['Ketika ditanya hal yang belum saya pahami, saya merasa perlu segera memberi jawaban.','Respons terhadap ketidakpastian','Apa yang kamu lakukan ketika perlu memeriksa informasi sebelum menjawab?'],
 ['Setelah jeda, saya biasanya membaca ulang catatan terakhir sebelum melanjutkan.','Kesinambungan kerja','Pikirkan bagaimana kamu menentukan titik mulai setelah pergantian kegiatan.'],
 ['Saya menyukai tugas yang mengharuskan saya mencari penyebab selisih kecil.','Ketertarikan pada rincian','Apa yang membuatmu tetap tertarik atau cepat lelah saat menelusuri perbedaan kecil?'],
 ['Saya mudah merasa terburu-buru ketika seseorang mengamati pekerjaan saya.','Respons terhadap pengamatan','Bandingkan caramu bekerja sendiri dan saat didampingi orang lain.'],
 ['Saya terbiasa mengajak anggota tim yang pendiam untuk menyampaikan pendapatnya.','Pelibatan rekan','Bagaimana kamu memberi ruang bagi pendapat berbeda tanpa memaksa orang berbicara?'],
 ['Saya cenderung menyelesaikan satu jenis pekerjaan dalam jumlah banyak sebelum beralih ke jenis lain.','Pengaturan alur kerja','Apa dampak mengerjakan tugas sejenis sekaligus terhadap fokus dan antrean tugas lain?'],
 ['Saat penjelasan saya disalahpahami, saya cenderung mengulang kalimat yang sama.','Penyesuaian komunikasi','Coba ingat kapan contoh konkret lebih membantu daripada mengulang penjelasan.'],
 ['Saya sering membandingkan waktu yang saya perlukan dengan rencana awal.','Pemantauan diri','Kegiatan apa yang biasanya paling meleset dari perkiraanmu?'],
 ['Ketika usulan tidak dipakai, saya tetap tertarik mengetahui alasan pilihan tim.','Respons terhadap keputusan','Bagaimana keputusan terakhir tim memengaruhi kontribusimu setelahnya?'],
 ['Saya cenderung memikirkan masalah yang baru muncul sebelum merampungkan catatan pekerjaan sebelumnya.','Peralihan perhatian','Ingat satu gangguan mendadak. Bagaimana kamu memastikan catatan sebelumnya tetap utuh?']
);
verbalCases.push(
 ['Tiga loket dibuka berurutan. Loket biru dibuka sesudah hijau tetapi sebelum putih. Pernyataan apa yang pasti benar?','Hijau dibuka pertama','Biru dibuka pertama','Putih dibuka kedua','Hijau dibuka terakhir','Urutannya hijau, biru, putih. Ada tepat tiga loket sehingga hijau berada di posisi pertama.'],
 ['Semua dokumen di baki A sudah dipindai. Sebagian dokumen di baki A berwarna kuning. Apa yang pasti?','Ada dokumen kuning yang sudah dipindai','Semua dokumen kuning sudah dipindai','Tidak ada dokumen kuning di luar baki A','Semua dokumen pindai berwarna kuning','Ambil satu dokumen kuning dari baki A. Karena semua isi baki A dipindai, dokumen itu juga dipindai.'],
 ['Pilih kata yang paling dekat dengan arti “menelaah” pada kalimat “Ia menelaah laporan sebelum memberi catatan.”','Mengkaji','Mengantar','Merangkum','Mengesahkan','Menelaah berarti mempelajari atau mengkaji. Merangkum dan mengesahkan adalah kegiatan lain yang dapat dilakukan setelah kajian.'],
 ['Hubungan antara denah dan ruangan setara dengan hubungan antara apa?','Peta dan wilayah','Buku dan halaman','Meter dan panjang','Pintu dan kunci','Denah menggambarkan susunan ruangan sebagaimana peta menggambarkan wilayah.'],
 ['Pilih kata yang tidak termasuk kelompok yang sama jika dikelompokkan berdasarkan fungsi utama.','Palet','Stopwatch','Termometer','Neraca','Tiga pilihan merupakan alat ukur waktu, suhu, dan massa. Palet menjadi alas untuk menyusun atau memindahkan barang.'],
 ['Jika berkas selesai, pesan dikirim. Jika pesan dikirim, nomor tiket tercatat. Nomor tiket belum tercatat. Apa yang pasti menurut dua aturan ini?','Berkas belum selesai','Pesan sudah dikirim','Berkas sudah selesai','Sistem mengalami gangguan','Berkas selesai mengharuskan adanya pesan dan nomor tiket. Ketiadaan nomor meniadakan kemungkinan berkas sudah selesai.'],
 ['Hari pertama giliran tim A adalah Selasa. Tim A bertugas setiap empat hari sekali. Pada hari apa giliran keempat jatuh?','Minggu','Sabtu','Senin','Jumat','Dari giliran pertama ke keempat ada tiga jeda atau 12 hari. Dua belas hari setelah Selasa adalah Minggu.'],
 ['Ubah setiap huruf pada G4K7 menjadi huruf berikutnya dalam alfabet. Lalu tukar posisi kedua angka tanpa memindahkan huruf. Apa hasilnya?','H7L4','H4L7','G7K4','L7H4','G dan K menjadi H dan L. Setelah angka 4 dan 7 bertukar, diperoleh H7L4.'],
 ['Dalam kode tertentu, MERAH ditulis HAREM. Dengan aturan yang sama, bagaimana KAPAL ditulis?','LAPAK','LAKAP','PALAK','KALAP','Setiap huruf dibaca dari belakang ke depan. Membalik KAPAL menghasilkan LAPAK.'],
 ['Hanya kendaraan dengan izin yang dapat masuk. Mobil T memiliki izin. Apakah mobil T pasti masuk?','Belum tentu','Pasti masuk','Pasti ditolak','Izinnya pasti kedaluwarsa','Izin adalah syarat perlu. Tidak ada informasi bahwa semua pemegang izin benar-benar masuk.'],
 ['Empat orang berdiri berjajar. B tepat di kiri C. A di ujung kanan. D tidak di ujung kiri. Siapa di urutan ketiga dari kiri?','D','B','C','A','A di posisi keempat. D tidak boleh di posisi pertama, sehingga B dan C menempati dua posisi pertama dan D posisi ketiga.'],
 ['Sebuah nomor valid jika dan hanya jika diawali R dan memuat tepat dua angka berbeda. Pilih nomor valid.','R57','R55','T57','R507','R57 dimulai R dan memuat dua digit berlainan. R55 mengulang digit, T57 berawalan salah, dan R507 memuat tiga digit.'],
 ['Baca aturan ini berurutan. Hapus setiap huruf vokal dari PELABUHAN, lalu ambil tiga huruf terakhir yang tersisa. Apa hasilnya?','BHN','LBH','HAN','PLB','Konsonan yang tersisa adalah P L B H N. Tiga yang terakhir adalah B H N.'],
 ['“Jadwal pemeriksaan dimajukan dua hari dari Jumat.” Kapan pemeriksaan berlangsung pada minggu yang sama?','Rabu','Minggu','Kamis','Selasa','Dimajukan berarti lebih awal. Sehari sebelumnya Kamis dan dua hari sebelumnya Rabu.'],
 ['Tiga peti P, Q, dan R masing-masing berisi kain, sepatu, atau buku, satu jenis per peti dan masing-masing jenis dipakai sekali. P berisi buku. R tidak berisi kain. Apa isi Q?','Kain','Buku','Sepatu','Belum dapat ditentukan','Setelah buku masuk P, R harus berisi sepatu. Kain tersisa untuk Q.'],
 ['Jika tepat satu dari penanda A dan B menyala, bel berbunyi. Jika keduanya sama-sama hidup atau mati, bel diam. Bel diam dan A menyala. Bagaimana keadaan B?','Menyala','Mati','Berkedip bergantian','Tidak dapat dipastikan','Bel diam berarti keadaan kedua penanda sama. Karena A menyala, B juga menyala.'],
 ['Kalimat mana yang maknanya setara dengan “Tidak satu pun paket di rak itu tanpa label”?','Semua paket di rak itu memiliki label','Setiap label berada di rak itu','Tidak ada paket berlabel di rak itu','Hanya satu paket di rak itu berlabel','Peniadaan paket tanpa label berarti setiap paket di rak tersebut memiliki label.'],
 ['Sebuah catatan menyebutkan bahwa jumlah antrean menurun setelah loket kedua dibuka. Kesimpulan mana yang didukung langsung oleh catatan?','Penurunan terjadi sesudah pembukaan loket kedua','Loket kedua satu-satunya penyebab penurunan','Semua pemohon pindah ke loket kedua','Loket pertama pasti ditutup','Catatan memberi urutan peristiwa. Penyebab tunggal, perpindahan orang, dan penutupan loket tidak dinyatakan.'],
 ['Pilih pasangan dengan hubungan yang sama seperti “termometer terhadap derajat Celsius”, yaitu alat dan satuan yang dapat ditunjukkannya.','Neraca dan kilogram','Jam dan suhu','Timbangan dan meter','Kompas dan liter','Neraca dapat menunjukkan massa dalam kilogram. Pilihan lain menghubungkan alat dengan besaran atau satuan yang tidak cocok.'],
 ['Ganti semua angka ganjil pada 47263 dengan nol. Kemudian baca dari kanan ke kiri. Pertahankan nol di depan.','06204','40260','06274','60204','Setelah 7 dan 3 diganti, urutannya 40260. Dibalik menjadi 06204.'],
 ['Urutan prioritas dari tertinggi ke terendah ialah khusus, cepat, reguler. Untuk prioritas sama, nomor lebih kecil lebih dulu. Mana yang dipanggil kedua dari reguler 01, cepat 09, khusus 12, dan cepat 04?','Cepat 04','Khusus 12','Reguler 01','Cepat 09','Khusus 12 didahulukan, kemudian cepat 04, cepat 09, dan akhirnya reguler 01.'],
 ['Dua pernyataan diketahui benar. Semua arsip digital memiliki salinan. Tidak ada arsip yang memiliki salinan di lemari Z. Apa yang pasti?','Tidak ada arsip digital di lemari Z','Semua arsip digital di lemari Z','Lemari Z pasti kosong','Semua arsip bersalinan adalah digital','Arsip digital harus memiliki salinan sehingga tidak mungkin berada di Z. Z tetap dapat berisi arsip lain.'],
 ['Pilih lawan kata “sementara” dalam konteks penempatan sementara.','Permanen','Singkat','Berkala','Terjadwal','Penempatan sementara dibatasi waktu, sedangkan penempatan permanen bersifat tetap.'],
 ['Jika tanda merah ada, periksa berat. Jika tanda biru ada, periksa jumlah. Jika kedua tanda ada, periksa jumlah lebih dahulu. Sebuah peti memiliki kedua tanda. Langkah yang sesuai adalah …','Jumlah lalu berat','Berat lalu jumlah','Berat saja','Jumlah saja','Kedua aturan berlaku. Aturan ketiga menentukan urutan, bukan membatalkan salah satu pemeriksaan.'],
 ['Empat map diurutkan menurut huruf pertama lalu nilai angka dari kecil ke besar. Urutan mana yang benar?','A2, A11, B1, B7','A11, A2, B1, B7','B1, A2, B7, A11','A2, B1, B7, A11','Kelompok A mendahului B. Dalam kelompok A nilai 2 lebih kecil dari 11.'],
 ['Pada kode D–H–L–P, huruf maju dengan langkah tetap dalam alfabet. Huruf berikutnya adalah …','T','S','U','V','Nomor huruf berturut-turut 4, 8, 12, dan 16. Huruf ke-20 adalah T.'],
 ['P, Q, R mendapat tiga giliran berbeda. P tidak pertama, Q tidak terakhir, dan R sesudah P. Siapa pertama?','Q','P','R','Bisa P atau Q','P tidak pertama dan masih diikuti R, sehingga P kedua, R ketiga, dan Q pertama.'],
 ['Pilih ringkasan paling akurat. “Dari 12 kotak yang datang, 8 diperiksa pagi hari. Empat sisanya dijadwalkan sore hari.”','Delapan sudah diperiksa dan empat dijadwalkan','Semua sudah diperiksa','Empat dipastikan selesai sore hari','Ada empat kotak rusak','Jadwal menyatakan rencana. Teks hanya memastikan delapan kotak sudah diperiksa dan tidak menyebut kerusakan.'],
 ['Seorang petugas mengikuti pola kerja dua hari bertugas lalu satu hari libur, berulang dari hari pertama. Hari ke-17 berada pada tahap mana?','Hari bertugas kedua','Hari bertugas pertama','Hari libur','Tidak dapat ditentukan','Lima siklus penuh menghabiskan 15 hari. Hari ke-16 dan 17 adalah dua hari bertugas berikutnya.'],
 ['Berapa banyak pernyataan berikut yang benar untuk kode B-724? (1) Angka pertama ganjil. (2) Jumlah digitnya 14. (3) Angka terakhir lebih besar dari angka tengah.','Dua','Tidak ada','Satu','Tiga','Angka 7 ganjil dan 4 lebih besar dari 2. Jumlah digitnya 13, jadi pernyataan kedua salah.'],
 ['Kartu A mencantumkan “sebelum jam 9”, kartu B “pukul 9 atau sesudahnya”, kartu C “sesudah jam 9”. Kartu mana saja yang sesuai untuk kedatangan tepat pukul 09.00?','B saja','A dan B','B dan C','C saja','Hanya B yang menyertakan waktu tepat pada batas. A dan C menyatakan pertidaksamaan ketat.']
);

function moreNumbers(){
  const a=randInt(5,17), b=randInt(2,8), k=randInt(3,12), t=randInt(13,24);
  const q=(text,n,reason,delta=1)=>question(1,text,n,[n-delta,n+delta,n+2*delta],reason);
  const p=a*b+2;
  return [
    q('Ada '+p+' peti dan setiap kendaraan membawa paling banyak '+a+' peti. Berapa kendaraan paling sedikit agar semua peti berangkat sekaligus?',b+1,b+' kendaraan hanya memuat '+(p-2)+' peti. Dua peti sisanya membutuhkan satu kendaraan lagi.'),
    q('Setelah naik 25%, jumlah berkas harian menjadi '+5*t+'. Berapa jumlah sebelum kenaikan?',4*t,'Jumlah baru setara 5 bagian. Bagi '+5*t+' dengan 5 lalu kali 4 untuk kembali ke jumlah awal.',4),
    q('Sebuah palet memuat '+a+' lapis dengan '+b+' kotak di setiap lapis. Setiap kotak berisi '+k+' unit. Berapa unit dalam dua palet?',2*a*b*k,'Tiap palet memuat '+a*b+' kotak. Dua palet memuat '+2*a*b+' kotak, masing-masing '+k+' unit.',k),
    q('Petugas mulai mencatat pada pukul 08.'+t+' dan selesai pukul 10.'+(t+b)+'. Ada satu jeda '+a+' menit. Berapa menit ia aktif mencatat?',120+b-a,'Selang waktunya 120 + '+b+' menit. Kurangi '+a+' menit untuk jeda.'),
    q('Dari '+8*a+' label, '+3*a+' bertanda merah. Berapa label merah yang harus ditambahkan agar tepat separuh dari seluruh label berwarna merah?',2*a,'Jumlah label lain tetap '+5*a+'. Agar sama banyak, tambahkan '+5*a+' − '+3*a+' label merah.',a),
    q('Bilangan berapa yang jika dikali '+b+', lalu ditambah '+k+', menghasilkan '+(a*b+k)+'?',a,'Kurangi hasil dengan '+k+' menjadi '+a*b+', lalu bagi dengan '+b+'.'),
    q([a,a+b,2*a+b,3*a+2*b,5*a+3*b].join(', ')+', …',8*a+5*b,'Setiap suku mulai suku ketiga diperoleh dengan menjumlahkan dua suku sebelumnya. Jadi '+(3*a+2*b)+' + '+(5*a+3*b)+' = '+(8*a+5*b)+'.',b),
    q('Pada denah berskala 1 banding 500, jarak dua pintu adalah '+a+' cm. Berapa meter jarak sebenarnya?',5*a,'Setiap sentimeter mewakili 500 cm atau 5 meter. Kalikan '+a+' dengan 5.',5),
    q('Gudang menerima '+t+' ton barang. Sebanyak '+k+' ton dan '+b*100+' kg sudah keluar. Berapa kilogram yang tersisa?',(t-k)*1000-b*100,'Ubah ton ke kilogram. Selisih '+(t-k)+' ton setara '+(t-k)*1000+' kg. Kurangi lagi '+b*100+' kg.',100),
    q('Satu tim beranggotakan '+b+' orang menyelesaikan pekerjaan dalam '+2*k+' jam. Jika jumlah pekerja menjadi '+2*b+' dengan laju yang sama dan pekerjaan bisa dibagi rata, perlu berapa jam?',k,'Jumlah orang dua kali lipat, sehingga waktu untuk volume pekerjaan tetap menjadi separuh dari '+2*k+' jam.'),
    q('Dalam '+a+' kotak, tiap kotak berisi '+t+' botol. Dari setiap kotak, '+b+' botol dipindahkan. Berapa botol yang masih berada di seluruh kotak?',a*(t-b),'Sisa per kotak adalah '+t+' − '+b+' = '+(t-b)+' botol. Kalikan dengan '+a+' kotak.',a)
  ];
}
function moreChecks(){
  const qs=[];
  const num=(prompt,ans,reason)=>qs.push(question(0,prompt,ans,shuffle([0,1,2,3,4,5,6,7,8].filter(i=>i!==ans)).slice(0,3),reason));
  const select=(prompt,choices,key,reason)=>qs.push(question(0,prompt,choices[key],choices.filter((_,i)=>i!==key),reason));
  const letters=shuffle('KMNPQRST'.split(''));
  const [a,b,c,d]=letters, digits=shuffle('123456789'.split('')), [m,n,p,r]=digits;
  const pairs=shuffle([a+m,b+n,c+p,d+r]);
  const legend=pairs.map(t=>t[0]+' = '+t[1]).join('  ');
  const order=shuffle([a,b,c,d]);
  const key=order.map(t=>pairs.find(x=>t===x[0])[1]).join('');
  const swap=(s,i,j)=>[...s].map((x,k)=>k===i?s[j]:k===j?s[i]:x).join('');
  select('Gunakan kunci berikut untuk mengubah '+order.join('')+' menjadi empat angka.'+codeBlock(legend),[key,swap(key,0,1),swap(key,1,3),swap(key,2,3)],0,'Baca tiap huruf sesuai urutan pada soal. '+order.map((x,i)=>x+' menjadi '+key[i]).join(', ')+'.');
  const token=a+b, range=Array.from({length:18},()=>pickOne([a,b,c])), text=range.join('')+token;
  const hits=[...text].map((_,i)=>text.slice(i,i+2)===token?i+1:null).filter(Boolean);
  num('Berapa kali pasangan '+token+' muncul berdampingan dari kiri ke kanan?'+codeBlock(text),hits.length,'Pasangan itu dimulai di posisi '+hits.join(', ')+' dari kiri. Urutan sebaliknya tidak dihitung.');
  const seq=shuffle([m,n,p,r]), code=seq.join(''), diff=randInt(0,3);
  let opts=seq.map((_,i)=>letters[i]+'-'+code.slice(i)+code.slice(0,i));
  const original=opts.slice();opts[diff]=swap(opts[diff],2,4);
  select('Bandingkan daftar acuan dengan keempat pilihan. Kode mana yang tidak ada di daftar?'+codeBlock(shuffle(original).join('<br>')),opts,diff,'Acuan untuk huruf '+letters[diff]+' adalah '+original[diff]+'. Digit pertama dan ketiga pada pilihan itu tertukar.');
  const arr=shuffle([a+m,a+n,a+p,a+r,b+m,b+n,b+p,b+r,c+m,c+n,c+p,c+r]);
  const missing=randInt(0,3), block=[a+m,a+n,a+p,a+r];
  select('Kode mana yang belum tercatat dalam daftar?'+codeBlock(arr.filter(x=>x!==block[missing]).join(' ')),block,missing,'Periksa hanya kode berawalan '+a+'. Yang tercatat '+block.filter((_,i)=>i!==missing).join(', ')+'.');
  const x=randInt(1,4),y=randInt(1,4),z=randInt(1,4);
  const seals=shuffle([...Array(x).fill(a+m),...Array(y).fill(b+m),...Array(z).fill(a+n),...Array(4).fill(c+p)]);
  num('Hitung kode yang diawali '+a+' atau diakhiri '+m+'. Kode yang memenuhi keduanya dihitung sekali.'+codeBlock(seals.join(' ')),x+y+z,a+m+' muncul '+x+' kali, '+b+m+' muncul '+y+' kali, dan '+a+n+' muncul '+z+' kali. Ketiganya memenuhi setidaknya satu syarat.');
  const start=randInt(110,470),gap=randInt(1,7);
  select('Nomor label berurutan tanpa jeda. Temukan satu nomor yang hilang.'+codeBlock(shuffle(Array.from({length:9},(_,i)=>start+i).filter(v=>v!==start+gap)).join(' ')),[start+gap,start+gap-1,start+gap+1,start+(gap+3)%9],0,'Urutkan dari '+start+' hingga '+(start+8)+'. Di antara '+(start+gap-1)+' dan '+(start+gap+1)+' seharusnya ada '+(start+gap)+'.');
  const grid=shuffle(Array.from({length:16},(_,i)=>letters[i%4]+digits[Math.floor(i/4)]));
  const row=randInt(0,3),col=randInt(0,3),idx=row*4+col;
  select('Pilih isi baris ke-'+(row+1)+' dari atas dan kolom ke-'+(4-col)+' dari kanan.'+codeBlock([0,4,8,12].map(i=>grid.slice(i,i+4).join('  ')).join('<br>')),[grid[idx],grid[4*row+3-col],grid[4*(3-row)+col],grid[15-idx]],0,'Kolom ke-'+(4-col)+' dari kanan setara kolom ke-'+(col+1)+' dari kiri. Perpotongannya dengan baris '+(row+1)+' adalah '+grid[idx]+'.');
  const base=randInt(11,42), clocks=shuffle([base,base+1,base+2,base+3]), loc=randInt(0,3);
  select('Catatan harus diurutkan dari waktu paling awal. Kode apa yang menempati urutan ke-'+(loc+1)+'?'+codeBlock(clocks.map((v,i)=>letters[i]+'   09.'+v).join('<br>')),letters.slice(0,4),clocks.indexOf(base+loc),'Urutan waktunya '+[0,1,2,3].map(i=>letters[clocks.indexOf(base+i)]+' 09.'+(base+i)).join(', ')+'.');
  const raw=digits.join(''), odd=randInt(0,3);
  const options=[0,1,2,3].map(i=>{const field=raw.slice(i)+raw.slice(0,i);return field+' / '+(i===odd?swap(field,3,5):field);});
  select('Periksa empat pasangan nomor pada daftar '+a+'-'+raw.slice(0,4)+'. Pilih pasangan yang kedua nomornya berbeda.',options,odd,'Pada pasangan '+options[odd]+', digit keempat dan keenam bertukar tempat.');
  return qs;
}
function moreSpatial(){
  const out=[];
  const q=(prompt,key,opts,why)=>out.push(question(3,prompt,key,opts.filter(v=>v!==key),why));
  const board=cells=>'<span class="psMatrix">'+cells.map(c=>'<span>'+c+'</span>').join('')+'</span>';
  const [a,b,c,d]=shuffle(['●','■','▲','◆']);
  const arrows=['↑','→','↓','←'],n=randInt(0,3),dir=i=>arrows[(n+i+16)%4];
  const compass=['utara','timur','selatan','barat'],face=i=>compass[(n+i+16)%4];
  const word=pickOne(['kanan','kiri']),step=word==='kanan'?1:-1;
  const sequence=cells=>'<span class="psPattern">'+cells.join('　')+'　?</span>';
  const left=randInt(2,5),right=randInt(6,9);
  q('Kamu menghadap '+face(0)+'. Belok ke '+word+' 90°, maju '+left+' meter, lalu berbalik dan maju '+right+' meter. Di arah mana posisimu dari titik awal?',face(-step),compass,'Gerakan yang kedua lebih jauh '+(right-left)+' meter. Arahnya berlawanan dengan gerak pertama, yaitu '+face(-step)+'.');
  q('Lengkapi matriks. Perhatikan perpindahan posisi dua bentuk pada setiap baris.'+board([a+b,b+c,c+a,b+c,c+a,a+b,c+a,a+b,'?']),b+c,[b+c,c+b,a+b,c+a],'Pola sepasang bentuk bergeser satu kotak ke kiri pada setiap baris. Pasangan pertama baris kedua menjadi pasangan terakhir baris ketiga.');
  const spins=randInt(2,7);
  q('Panah '+dir(0)+' diputar seperempat putaran ke '+word+' sebanyak '+spins+' kali. Bagaimana arah akhirnya?',dir(step*spins),arrows,'Ikuti putarannya satu per satu. '+Array.from({length:spins+1},(_,i)=>dir(i*step)).join(' · ')+'.');
  const original=[a,b,c,d],rev=[c,d,a,b];
  const block=v=>v.slice(0,2).join('')+' / '+v.slice(2).join('');
  q('Garis miring memisahkan baris atas dan bawah. Jika susunan '+block(original)+' dicerminkan terhadap garis horizontal, bagaimana hasilnya?',block(rev),[block(rev),block([b,a,d,c]),block([d,c,b,a]),block([c,a,d,b])],'Cermin horizontal menukar baris atas dengan bawah tanpa mengubah urutan kiri dan kanan pada setiap baris.');
  const o=[a,b,c,d],re=pickOne([1,3]);
  const cycle=i=>o[(i*re)%4];
  q('Empat simbol berulang dengan urutan yang sama. Tentukan simbol selanjutnya.'+sequence(Array.from({length:7},(_,i)=>cycle(i))),cycle(7),o,'Setelah empat langkah, posisi dalam siklus kembali ke awal. Simbol kedelapan sama dengan simbol keempat, yaitu '+cycle(3)+'.');
  const k=randInt(3,7), l=randInt(1,k-1);
  q('Sebuah kubus besar tersusun dari '+k+' × '+k+' × '+k+' kubus kecil. Sebanyak '+l+' lapis teratas diangkat. Berapa kubus kecil yang tersisa?',k*k*(k-l),[k*k*(k-l),k*k*(k-l)+1,k*k*(k-l)-k,k*k*(k-l)+k],'Satu lapis berisi '+k*k+' kubus. Setelah pengangkatan, '+(k-l)+' lapis masih tersisa. Kalikan keduanya.');
  q('Pilih pasangan yang tepat untuk melanjutkan pola.'+sequence([a+b,b+a,a+c,c+a,a+d]),d+a,[d+a,a+d,d+b,b+d],'Setiap pasangan langsung diikuti kebalikannya. Membalik '+a+d+' menghasilkan '+d+a+'.');
  q('Tiap baris memakai aturan yang sama. Lengkapi sel terakhir.'+board([a+a+b,a,b,a+c+c,c,a,b+b+d,b,'?']),d,[a,b,c,d],'Hapus kedua salinan simbol yang ditunjukkan kotak tengah dari kotak kiri. Pada baris terakhir, setelah dua '+b+' dihapus, tersisa '+d+'.');
  q('Di denah, pos X berada di sebelah '+face(0)+' dari Y. Pos Z berada di sebelah '+face(step)+' dari Y. Dari X ke Y lalu ke Z, ke mana kamu harus berbelok di Y?',step===1?'Kiri 90°':'Kanan 90°',['Lurus','Berbalik','Kiri 90°','Kanan 90°'],'Dari X menuju Y kamu menghadap '+face(2)+'. Tujuan berikutnya '+face(step)+', sehingga harus berbelok ke '+(step===1?'kiri':'kanan')+'.');
  const center=randInt(1,3), outer=randInt(1,3);
  q('Berapa kali simbol '+a+' muncul pada dua diagonal utama? Kotak pusat hanya dihitung sekali.'+board([a,b,center===1?a:c,c,center===2?b:a,d,outer===1?a:b,c,outer===2?d:a]),1+Number(center===1)+Number(center!==2)+Number(outer===1)+Number(outer!==2),[1,2,3,4,5].filter(x=>x!==(1+Number(center===1)+Number(center!==2)+Number(outer===1)+Number(outer!==2)===1?5:1)),'Baca empat sudut dan pusat saja. Urut dari kiri atas, kanan atas, tengah, kiri bawah, dan kanan bawah diperoleh '+[a,center===1?a:c,center===2?b:a,outer===1?a:b,outer===2?d:a].join(' ')+'.');
  q('Urutan dua panah di setiap kotak mengikuti pola yang sama dari kiri ke kanan. Lengkapi kotak kosong.'+board([0,1,2,1,2,3,2,3].map(i=>dir(i)+dir(-i)).concat('?')),dir(4)+dir(-4),[dir(4)+dir(-4),dir(1)+dir(-1),dir(2)+dir(-2),dir(3)+dir(-3)],'Panah pertama berputar 90° ke kanan dan panah kedua 90° ke kiri di tiap langkah. Dari '+dir(3)+dir(-3)+' diperoleh '+dir(4)+dir(-4)+'.');
  const size=randInt(4,10), tiles=size*size;
  q('Sebuah lantai persegi terdiri dari '+size+' × '+size+' ubin. Hanya ubin pada bingkai terluar yang diwarnai. Berapa ubin berwarna?',4*size-4,[4*size-4,4*size,4*size-2,4*size-8],'Bagian dalam berukuran '+(size-2)+' × '+(size-2)+'. Dari '+tiles+' ubin, kurangi '+(size-2)**2+' ubin dalam agar sudut tidak dihitung dua kali.');
  return out;
}

// Bangun paket statis yang sama pada setiap build. Pengacakan sesi dilakukan terpisah.
let seed=627461;
function sample(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const bank=[[],[],[],[],[]];
const prompts=new Set();
function add(item,group){
  if(prompts.has(item.prompt))return false;
  const options=item.options;
  if(options.length!==(item.key===null?5:4)||new Set(options).size!==options.length||item.key===-1||!item.reason||/undefined|NaN/.test(JSON.stringify(item)))throw Error(JSON.stringify(item));
  prompts.add(item.prompt);
  bank[item.topic].push({...item,group});
  return true;
}
function variants(factory,reps,prefix){
  const first=factory();
  first.forEach((q,i)=>{
    const goal=typeof reps==='function'?reps(i):reps;
    let found=0;
    const keys=new Set();
    for(let j=0;j<500&&found<goal;j++){
      const candidate=j===0?q:factory()[i];
      const answer=candidate.options[candidate.key];
      if(keys.has(answer) && j<35)continue;
      if(add(candidate,prefix+i)){found++;keys.add(answer);}
    }
    if(found!==goal)throw Error(prefix+i);
  });
}
variants(()=>[...fieldCheck(),precision(randInt(0,4)),...moreChecks()],i=>i===7?2:3,'check');
variants(()=>[...numbers(),...advancedNumbers(),...moreNumbers()],2,'num');
[...logic,...verbalCases].forEach((r,i)=>add(fromRow(2,r),'logic'+i));
variants(()=>[...shapes(),...matrices()],1,'vis');
variants(moreSpatial,3,'space');
[...habits,...reflectionCases].forEach(([prompt,hint,reflection],i)=>add({topic:4,prompt,options:scale,key:null,reason:hint+'. '+reflection},'work'+i));
require('./tambahan.cjs')({add,question,shuffle,scale,codeBlock});
require('./lanjutan.cjs')({add,question,shuffle,scale,codeBlock});
console.log('Jumlah soal per bagian',bank.map(g=>g.length));
if(bank.some(g=>g.length!==200))throw Error('Jumlah tidak sesuai');
require('fs').writeFileSync('./latihan-psikotes.js',"'use strict';\n// Dibuat oleh node bank/build.cjs\nconst bankPs = "+JSON.stringify(bank,null,1)+';\n');
