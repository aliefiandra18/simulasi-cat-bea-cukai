'use strict';
// Satu berkas menghadirkan dua keputusan. Pertahankan urutan untuk sesi tersimpan.
(() => {
 const topics=[...new Set(questions.map(q=>q.topic))];
 const references=['keberatan-penetapan-nilai-pabean','faq-cukai-nppbkc','faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk','fasilitas-kite','faq-tatalaksana-ekspor','barangkiriman','impor-untuk-dipakai','faq-impor-pengangkutan-dan-manifest','impor-untuk-dipakai','faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk'];
 const add=(t,id,title,story,first,second)=>{
  [first,second].forEach(([task,answers,src],step)=>{
   const ref=src||references[t];
   questions.push({topic:topics[t],family:20+id*2+step,caseId:t+'-'+id,step,title,story,task,
    prompt:story+' '+task,choices:answers.map(([label,reason])=>({label,reason})),key:0,
    ref:ref.startsWith('https:')?ref:'https://beacukai.go.id/'+ref});
  });
 };
 // Tiap baris menyimpan satu temuan, keputusan dan alasan. Dua temuan diuji per berkas.
 function decisions(t,title,intro,task1,rows1,task2,rows2,src2){
   const rows=s=>s.trim().split('\n').map(line=>line.split('|'));
   const a=rows(rows1),b=rows(rows2);
   const ask=(task,set,key,variant,ref)=>{
     const [,,why]=set[key];
     const choices=[0,1,2,variant?4:3].map(n=>{
       const [,label,rule]=set[(key+n)%5];
       if(n===0)return [label,why];
       if(t===4 && set===b)return [label,label+' tidak sesuai dengan peristiwa acuan pada pengiriman kedua. '+why];
       return [label,rule+' Pilihan yang sesuai dengan temuan ialah “'+set[key][1]+'”. '+why];
     });
     return [task,choices,ref];
   };
   for(let i=0;i<10;i++){
     const x=i%5,y=(2*x+(i<5?0:1))%5;
     add(t,i,title,intro+' '+a[x][0]+' '+b[y][0],ask(task1,a,x,i>=5),ask(task2,b,y,i>=5,src2));
   }
 }
 decisions(0,'Pemeriksaan berkas keberatan','Loket menerima draf keberatan badan usaha. Pemohon perlu memastikan ketepatan waktu dan kelengkapan pengajuan.',
 'Objek keberatan dan batas pengajuan mana yang sesuai dengan surat tersebut?',`
Koreksi nilai transaksi menimbulkan kurang bayar dalam SPTNP yang baru diterima lima hari setelah ditetapkan.|Tarif atau nilai pabean · 60 hari sejak penetapan|Koreksi dalam SPTNP termasuk keberatan kepabeanan. Selisih waktu pengiriman tidak menggeser tanggal awal.
Perusahaan menerima STCK-1 atas kekurangan cukai dua hari setelah tanggal surat.|Tagihan cukai · 30 hari sejak diterima|Keberatan STCK-1 memakai tanggal diterimanya surat tagihan cukai.
Eksportir mempermasalahkan SPPBK karena berat ekspor yang dipakai berbeda dari hasil survei.|Bea keluar · 60 hari sejak penetapan|Sengketa perhitungan bea keluar dalam SPPBK mengikuti tenggat kepabeanan.
Pengangkut menerima SPSA berupa denda kepabeanan akibat pelanggaran manifes.|Sanksi administrasi kepabeanan · 60 hari sejak penetapan|Denda dalam SPSA kepabeanan mengikuti batas sejak tanggal penetapan.
Perusahaan menyanggah SPBL karena menurutnya barang di luar spesifikasi yang dibatasi.|Ketentuan lartas · 60 hari sejak penetapan|Penetapan mengenai larangan atau pembatasan termasuk objek kepabeanan selain tarif dan nilai.`,
 'Tindakan apa yang langsung memperbaiki kelemahan draf?',`
Draf berbahasa Inggris, sedangkan seluruh lampiran dan penandatangan sudah sesuai.|Siapkan naskah berbahasa Indonesia|Permohonan tertulis wajib berbahasa Indonesia. Bahasa faktur pendukung tidak menentukan bahasa permohonan.
Seluruh lampiran benar, tetapi petugas pengiriman tanpa kewenangan menandatangani atas nama badan hukum.|Minta pihak yang berhak menandatangani|Wewenang mewakili badan hukum perlu dibuktikan melalui akta atau dokumen pendirian yang relevan.
Nomor surat sudah diketik, tetapi pemohon hanya menyertakan kontrak dan bukti transaksi tanpa salinan keputusan yang disengketakan.|Lampirkan salinan penetapan terkait|Nomor yang dicantumkan dalam uraian tidak menggantikan salinan penetapan yang diwajibkan.
Manajer ingin menambahkan sengketa atas penetapan lain ke dalam satu surat yang sama.|Buat surat terpisah per penetapan|Setiap surat keberatan hanya mencakup satu penetapan, meskipun pihaknya sama.
Pemohon berencana mengajukan dua surat terpisah untuk dua alasan atas penetapan yang sama.|Satukan alasan dalam satu pengajuan|Satu penetapan hanya dapat diajukan keberatan satu kali. Kedua alasan harus masuk pengajuan itu.`);
 decisions(1,'Pemeriksaan toko dan pemasok','Tim memisahkan temuan pada sigaret wajib pita dari penilaian izin unit usaha lain di alamat yang sama.',
 'Apa kategori temuan pada kemasan sigaret?',`
Terdapat stiker harga dan hologram merek, tetapi tidak ada pita cukai.|Rokok polos|Ketiadaan pita pada kemasan wajib pita adalah ciri rokok polos. Stiker merek tidak melunasi cukai.
Pita menyerupai cetakan resmi, namun hasil uji menyatakan pita itu tiruan.|Pita palsu|Hasil uji keaslian memastikan cetakan imitasi meskipun tampilannya meyakinkan.
Pita asli dan identitasnya sesuai, tetapi pemeriksa membuktikan pita sebelumnya dipakai pada bungkus lain.|Pita bekas|Riwayat pelekatan sebelumnya membuktikan penggunaan ulang pita asli.
Pita asli baru milik produsen yang sama diperuntukkan bagi sigaret tangan, sedangkan kemasan berisi sigaret mesin.|Salah peruntukan|Perbedaan antara jenis sigaret pada pita dan isi kemasan menunjukkan ketidaksesuaian peruntukan.
Pita asli baru cocok dengan jenis barang, tetapi dipesan pabrik lain yang tidak memproduksi sigaret tersebut.|Salah personalisasi|Ketidaksesuaian terletak pada identitas pemilik pita, walaupun jenis hasil tembakau sesuai.`,
 'Bagaimana kedudukan izin unit kedua untuk kegiatan yang disebutkan?',`
Unit kedua hanya menjual MMEA langsung ke konsumen dengan kadar tertinggi 5%.|Pengecualian bagi pengecer MMEA berlaku|Batas kadar pengecualian bagi pengecer MMEA mencakup tepat 5%.
Unit kedua hanya menjual etil alkohol secara eceran dengan jumlah paling banyak 30 liter sehari.|Pengecualian bagi pengecer etil alkohol berlaku|Volume eceran etil alkohol maksimal 30 liter per hari termasuk yang dikecualikan.
Unit kedua mengoperasikan pabrik ber-NPPBKC dan mengimpor bahan penolong kena cukai untuk prosesnya sendiri.|Izin pabrik mencakup impor bahan tersebut|NPPBKC pengusaha pabrik juga berlaku untuk impor bahan baku atau penolong produksinya.
Unit kedua merupakan importir MMEA berizin yang menyalurkan minuman hasil impornya sendiri ke toko lain.|Izin importir mencakup penyaluran ini|NPPBKC importir MMEA juga mencakup penyaluran atas minuman yang diimpornya sendiri.
Unit kedua merupakan pengecer MMEA 12% langsung ke pemakai akhir tanpa fasilitas atau pengecualian lain.|Diperlukan NPPBKC pengusaha tempat penjualan eceran|Kadar minuman yang dijual melampaui ambang pengecualian eceran 5%.`);
 const pita='https://kanwiljabar.beacukai.go.id/berita/bea-cukai-jabar-sosialisasikan-gempur-rokok-ilegal-kepada-warga-pangandaran';
 questions.slice(-20).filter(q=>q.step===0).forEach(q=>q.ref=pita);

 decisions(4,'Dua pengiriman dari satu eksportir','Meja ekspor menangani dua PEB terdaftar. Barang tidak ditegah. Pengiriman pertama tetap diekspor, sedangkan pengiriman kedua dibatalkan.',
 'Apa batas atau tindakan untuk data pengiriman pertama?',`
Pada pengiriman pertama, nama eksportir salah dan barang belum dimuat.|Batalkan PEB lama dan ajukan PEB baru|Nama eksportir tidak bisa dikoreksi melalui pembetulan biasa. Sebelum pemuatan, pembatalan dan pengajuan baru masih dimungkinkan.
Nomor kontainer pertama salah ketik, tanpa kerusakan. Truk belum memasuki kawasan pabean pelabuhan muat.|Betulkan sebelum masuk kawasan pabean|Kesalahan biasa nomor peti kemas harus diperbaiki sebelum barang masuk kawasan pabean.
Kontainer pertama rusak di dalam kawasan sebelum muat, sehingga nomor penggantinya perlu dilaporkan.|Betulkan sebelum dimuat ke kapal|Kerusakan kontainer memberi batas khusus untuk koreksi nomor sampai sebelum pemuatan.
Kapal pertama berangkat hanya membawa sebagian peti mebel akibat keterbatasan ruang. Jumlah harus disesuaikan.|Betulkan dalam 30 hari sejak keberangkatan|Short shipment barang biasa menggunakan batas 30 hari sejak sarana berangkat untuk koreksi jumlah.
Pengiriman pertama berupa pupuk curah dan pengukuran akhir menunjukkan jumlah yang berbeda dari PEB.|Betulkan dalam 3 hari sejak keberangkatan|Koreksi jumlah ekspor curah memiliki batas khusus tiga hari sejak keberangkatan.`,
 'Untuk pengiriman kedua, kapan hitungan tiga hari kerja pelaporan pembatalan dimulai?',`
Kapal kedua berangkat tanggal 6 sesuai outward manifest tanpa membawa muatan yang batal. Jadwal semula tanggal 4.|Tanggal 6|Outward manifest menunjukkan kapal tetap berlayar tanggal 6. Gunakan keberangkatan aktual itu, meskipun jadwal awalnya tanggal 4.
Kapal kedua batal berangkat. Perkiraan ekspor tanggal 4 dan outward manifest belum pernah diterbitkan.|Tanggal 4|Tanpa outward manifest dan tanpa keberangkatan, gunakan tanggal perkiraan ekspor yaitu tanggal 4.
Kapal kedua batal berangkat. Outward manifest terbit tanggal 4 dan dibatalkan tanggal 8.|Tanggal 8|Jika kapal batal berangkat setelah manifes terbit, gunakan tanggal pembatalan manifes yaitu tanggal 8.
Keberangkatan kapal kedua maju dari tanggal 8 menjadi tanggal 5. Outward manifest membuktikan kapal berlayar tanpa barang tersebut.|Tanggal 5|Kapal berangkat tanggal 5 berdasarkan outward manifest, sehingga perubahan jadwal tidak mengubah acuan aktual.
Kapal kedua dijadwalkan tanggal 6 tetapi pelayaran dibatalkan. Outward manifest terbit tanggal 5 dan dibatalkan tanggal 7.|Tanggal 7|Karena kapal tidak berangkat dan manifes pernah terbit, tanggal pembatalan manifes yaitu tanggal 7 menjadi titik awal.`);

 decisions(6,'Validasi dokumen impor','Seorang importir mengurus dua kiriman umum melalui SKP. Petugas memeriksa bukti transaksi pada berkas A dan respons sistem untuk berkas B.',
 'Dokumen apa yang paling langsung menjawab kebutuhan berkas A?',`
Pada A, potongan harga pada tagihan pemasok perlu dicocokkan dengan jumlah yang dibayar.|Invoice|Rincian harga dan diskon yang ditagih penjual dapat ditelusuri pada faktur komersial.
Pada A, pemeriksa harus menentukan peti mana yang memuat komponen cadangan sebelum membuka kemasan.|Packing list|Daftar kemasan memetakan jenis isi ke nomor peti untuk menentukan kemasan yang perlu diperiksa.
Pada A, kapal membongkar beberapa pengiriman. Petugas memerlukan kontrak angkut laut untuk satu pos manifes.|B/L|Bill of lading menghubungkan satu pengiriman laut dengan data angkutan pada manifes.
Pada A, kargo tiba dengan pesawat. Agen harus menunjukkan dokumen angkut udara individual agar nomor kiriman dapat dilacak.|AWB|Air waybill memuat identitas dan rincian pengiriman melalui angkutan udara.
Pada A, petugas perlu melihat tarif yang diberitahukan resmi oleh importir dan nilai pabean yang dilaporkan untuk impor umum.|PIB|Pemberitahuan impor memuat pernyataan resmi importir berdasarkan dokumen pelengkapnya.`,
 'Respons mana yang dicari untuk berkas B?',`
Pada B, pembayaran belum dilakukan karena bank menunggu identitas tagihan elektronik.|Kode billing|Identitas tagihan digunakan untuk menyetor pungutan melalui kanal pembayaran.
Pada B, kewajiban fiskal boleh diselesaikan seluruhnya dengan penyerahan jaminan. Sistem perlu menerbitkan permintaan tersebut.|NPJ|Permintaan penyerahan jaminan disampaikan dengan Nota Permintaan Jaminan.
Pada B, pejabat menetapkan jalur merah. PPJK harus menentukan surat yang memulai tenggat pengiriman dokumen pelengkap elektronik.|SPJM|Penerbitan pemberitahuan jalur merah menjadi awal tenggat penyampaian dokumen pelengkap.
Pada B, seluruh persyaratan dan pemeriksaan di pelabuhan telah selesai. Pengangkut menunggu persetujuan biasa untuk membawa barang keluar.|SPPB|Persetujuan pengeluaran barang menjadi dasar pengeluaran normal setelah persyaratan dipenuhi.
Pada B, pemeriksaan fisik disetujui berlangsung di lokasi importir. Barang akan dipindahkan khusus untuk diperiksa sebelum persetujuan akhir.|SPPF|Dalam pemeriksaan di lokasi importir, surat pemberitahuan pemeriksaan fisik dapat menjadi dasar pengeluaran untuk tujuan itu.`);

 decisions(7,'Rekonsiliasi angkutan','Pada pergantian giliran, petugas harus memisahkan pos muatan dari catatan tenggat pengangkut lain.',
 'Bagaimana kelompok pos yang sesuai untuk muatan pertama?',`
Barang impor dibongkar dan seluruh kewajiban impornya diselesaikan di kantor kedatangan ini.|Impor diselesaikan setempat|Kantor kedatangan sekaligus menjadi tempat penyelesaian impor. Tidak ada perjalanan lanjutan di bawah mekanisme transit.
Muatan impor menuju kantor tujuan berikutnya tetap di palka ketika kapal singgah di sini.|Impor angkut terus|Barang impor melanjutkan perjalanan tanpa dibongkar pada tempat antara.
Muatan impor diturunkan dari kapal induk di sini lalu dipindahkan ke kapal penghubung menuju kantor tujuan.|Impor angkut lanjut|Pembongkaran sebelum penerusan muatan impor menjadi pembeda angkut lanjut.
Kargo berstatus ekspor dari pelabuhan awal tetap di kapal saat kapal singgah di sini sebelum ke luar negeri.|Ekspor angkut terus|Muatan sudah berstatus ekspor dan tidak mengalami pembongkaran di tempat antara.
Peti ekspor dari pelabuhan awal dibongkar di sini untuk dimuat ke kapal lain menuju luar negeri.|Ekspor angkut lanjut|Barang berstatus ekspor mengalami pembongkaran untuk melanjutkan perjalanan.`,
 'Batas waktu mana yang berlaku untuk pengangkut kedua?',`
Pengangkut kedua menyiapkan inward manifest kapal dengan lama pelayaran tepat 24 jam.|24 jam sebelum kapal tiba|Lama pelayaran tepat 24 jam sudah termasuk kelompok 24 jam atau lebih.
Pengangkut kedua menyiapkan inward manifest kapal dengan lama pelayaran 19 jam.|Sebelum kapal tiba untuk pelayaran singkat|Pelayaran kurang dari 24 jam mensyaratkan penyampaian sebelum kedatangan kapal.
Pengangkut kedua menyiapkan inward manifest kargo udara yang akan mendarat malam ini.|Sebelum pesawat mendarat|Untuk angkutan udara, saat mendarat menandai kedatangan dan manifes masuk harus disampaikan sebelumnya.
Pengangkut kedua menyiapkan inward manifest truk internasional yang datang melalui pos lintas batas darat.|Paling lambat saat kedatangan darat|Manifes masuk angkutan darat paling lambat disampaikan pada saat kedatangan.
Pengangkut kedua menyiapkan outward manifest atas muatan kapal yang sudah selesai dimuat.|Sebelum sarana berangkat|Manifes keluar disampaikan sebelum keberangkatan sarana pengangkut.`);


 const n=x=>x.toLocaleString('id-ID',{maximumFractionDigits:3});
 const usd=x=>'USD '+n(x),rp=x=>'Rp'+n(x);
 function calc(task,unit,key,why,...wrong){
   const show=x=>unit==='USD'?usd(x):unit==='Rp'?rp(x):n(x)+' '+unit;
   const correct=why+' Hasilnya '+show(key)+'.';
   return [task,[[show(key),correct],...wrong.map(([x,reason])=>[show(x),reason+' '+correct])]];
 }
 const goods=['suku cadang pompa','kain pelapis','lampu meja','komponen mesin','papan kendali','motor listrik','sensor suhu','lensa kamera','bantalan roda','kotak perkakas'];
 for(let i=0;i<10;i++){
   const item=goods[i],rate=15000+100*i,price=2400+160*i,ship=210+10*i,ins=30+i*2;
   const ocean=i%2===0,extra=120+i*10,local=90+i*3;
   const net=price+ship+ins+extra;
   const fraction=i%3===0?5:10;
   const first=calc('Berapa nilai pabean setelah meneliti seluruh tagihan?','USD',net,
     `Harga ${ocean?'FOB ditambah angkut '+usd(ship):'CFR sudah termasuk ongkos kapal'}. Tambahkan premi luar negeri ${usd(ins)} dan pengepakan ${usd(extra)}. Angkut domestik terpisah terjadi setelah impor.`,
     [net-extra,'Biaya pengepakan yang ditagih terpisah belum ditambahkan.'],[net+local,'Angkutan lokal setelah impor ikut masuk.'],[net-ins,'Premi pengiriman internasional belum dihitung.']);
   const part=net*rate*fraction/100;
   add(2,i,'Biaya pengiriman '+item,`Importir menyerahkan invoice ${ocean?'FOB '+usd(price):'CFR '+usd(price+ship)}. Tagihan pelayaran menunjukkan angkut ${usd(ship)}${ocean?' di luar harga':' yang sudah termasuk dalam faktur'}. Premi luar negeri ${usd(ins)} dan pengepakan ${usd(extra)} belum masuk invoice. Truk dari pelabuhan Indonesia ke gudang ditagih tersendiri ${usd(local)}. Gunakan kurs ${rp(rate)}/USD dan tarif BM ${fraction}%. Abaikan pembulatan.`,first,
    calc('Berapa bea masuk yang harus dibayar atas pengiriman tersebut?','Rp',part,
     `Dasar CIF setelah penyesuaian ${usd(net)}. Kalikan dengan ${rp(rate)} per dolar dan tarif ${fraction}%.`,
     [part+local*rate*fraction/100,'Angkutan pascaimpor seharusnya dikeluarkan.'],[part-extra*rate*fraction/100,'Pengepakan wajib belum masuk dasar BM.'],[net*rate,'Ini nilai pabean dalam rupiah sebelum tarif diterapkan.']));

   const lots=600+40*i,per=3+i%3,exported=80+4*i,trial=6+i,unitCost=4000+250*i;
   const used=per*exported,remaining=lots-used-trial*per;
   add(3,i,'Penelusuran bahan KITE',`Penerima KITE Pengembalian mencatat impor ${lots} unit ${item} dengan total BM dibayar ${rp(lots*unitCost)}. Setiap produk memakai ${per} unit. Sebanyak ${exported+trial} produk selesai, termasuk ${trial} produk uji dalam negeri. Sisanya telah diekspor. Tidak ada sisa proses atau mutasi lain. Untuk latihan, alokasikan BM merata per unit bahan dan hanya hitung yang terbukti masuk produk ekspor.`,
    calc('Berapa saldo bahan yang masih tersimpan menurut IT Inventory?','unit',remaining,
     `Semua produk termasuk produk uji memakai bahan. Kurangi ${lots} dengan (${exported+trial} × ${per}).`,
     [remaining+trial*per,'Produk uji masih dihitung sebagai bahan yang tersimpan.'],[lots-exported-trial,'Satuan produk dan bahan tercampur.'],[lots-remaining,'Ini jumlah bahan terpakai.']),
    calc('Berapa BM yang terkait dengan bahan dalam produk yang sudah diekspor?','Rp',used*unitCost,
     `Produk ekspor ${exported} × ${per} = ${used} unit bahan. BM tiap unit ${rp(lots*unitCost)} ÷ ${lots} = ${rp(unitCost)}.`,
     [(used+trial*per)*unitCost,'Produk uji untuk dalam negeri ikut diklaim.'],[unitCost*lots,'Stok belum terpakai dan bahan uji masih ikut dihitung.'],[unitCost*exported,'Belum memperhitungkan jumlah bahan per produk.']));

   const [kind,tariff]=[['jam tangan',15],['alas kaki',25],['mainan plastik biasa',7.5],['kosmetik',15],['tas',25],['alat tulis biasa',7.5],['sepeda',25],['produk tekstil',25],['jam tangan',15],['mainan kayu biasa',7.5]][i];
   const fob=140+40*i, freight=24+i*4,premium=8,paid=fob+freight+premium,amount=paid*rate*tariff/100;
   const wrongTariff=tariff===7.5?15:7.5;
   add(5,i,'Pemeriksaan tagihan barang kiriman',`Penerima memesan ${kind} dengan FOB ${usd(fob)}. Bukti transfer ${usd(paid)} sudah mencakup angkut ${usd(freight)} dan asuransi luar negeri ${usd(premium)}. Kiriman lewat penyelenggara pos. Barang biasa berada di luar kelompok khusus, sedangkan komoditas khusus mengikuti tabel DJBC. Gunakan kurs ${rp(rate)} per USD. Hitung BM saja tanpa pembulatan.`,
    calc('Nilai mana yang dipakai untuk menguji batas FOB kelompok barang kiriman?','USD',fob,
     `Kurangi biaya angkut ${usd(freight)} dan premi ${usd(premium)} dari total transfer ${usd(paid)}.`,
     [paid,'Nilai ini sudah termasuk angkut dan premi.'],[paid-premium,'Baru premi yang dikurangi.'],[paid-freight,'Premi masih masuk dalam nilai.']),
    calc('Berdasarkan jenis barang dan komponen pembayaran, berapa bea masuk atas paket?','Rp',amount,
     `Kiriman ${kind} dalam rentang ini memakai tarif ${n(tariff)}%. Dasar CIF adalah ${usd(paid)} × ${rp(rate)}, karena angkut dan asuransi sudah dibayar dalam transfer yang sama.`,
     [paid*rate*wrongTariff/100,`Tarif ${n(wrongTariff)}% tidak sesuai untuk kategori ini.`],[fob*rate*tariff/100,'FOB dipakai langsung sebagai CIF.'],[(paid+freight+premium)*rate*tariff/100,'Angkut dan premi dihitung dua kali.']));

   const boxes=34+2*i,fill=20+2*i,short=2+i%4,bad=3+i,over=1+i%3,expected=boxes*fill;
   const actual=(boxes-short)*fill-bad+over,quarantine=2+i%3;
   add(8,i,'Selisih bongkar '+item,`Packing list memuat ${boxes} peti ${item}, masing-masing ${fill} unit. Hanya ${boxes-short} peti yang dibongkar. Dalam hasil hitung penuh, satu peti kurang ${bad} unit dan peti lain lebih ${over} unit. Peti lain sesuai. Dari peti yang sesuai, ${quarantine} peti dipisahkan untuk pemeriksaan lanjutan dan masih ada di gudang.`,
    calc('Berapa selisih kurang bersih antara dokumen dan seluruh fisik yang dibongkar?','unit',expected-actual,
     `Kurang ${short} peti × ${fill}, ditambah kurang ${bad} unit dan dikurangi kelebihan ${over}. Peti yang dipisah tetap tercatat sebagai hasil bongkar.`,
     [short*fill,'Isi peti yang tidak sesuai luput dari hitungan.'],[short*fill+bad+over,'Kelebihan seharusnya mengurangi selisih.'],[expected-actual+quarantine*fill,'Peti dalam pemeriksaan dihitung sebagai peti yang hilang.']),
    calc('Untuk rekap gudang, berapa unit fisik di luar kelompok yang dipisahkan?','unit',actual-quarantine*fill,
     `Fisik ${boxes-short} × ${fill} − ${bad} + ${over} = ${actual} unit. Kurangi ${quarantine} peti penuh berisi ${quarantine*fill} unit.`,
     [actual,'Semua barang yang dibongkar ikut masuk.'],[actual-quarantine,'Jumlah peti diperlakukan seolah jumlah unit.'],[(boxes-short-quarantine)*fill,'Selisih isi dua peti belum diperhitungkan.']));

   const va=1800+200*i,vb=950+120*i,pct=i%2?15:10,adj=100+20*i,initial=(va+vb)*rate/20,final=((va+adj)*pct+vb*5)*rate/100;
   add(9,i,'Koreksi atas dua pos PIB',`PIB semula mencatat pos A berupa ${item} dengan CIF ${usd(va)} dan pos B berupa aksesori dengan CIF ${usd(vb)}. Keduanya telah dibayar dengan tarif 5%. Setelah penelitian, nilai A naik ${usd(adj)} dan tarif A menjadi ${pct}%. Pos B tetap. Gunakan kurs pabean ${rp(rate)}/USD. Abaikan denda, pajak dan pembulatan.`,
    calc('Berapa total BM yang seharusnya terutang sesudah penetapan?','Rp',final,
     `Pos A memakai (${va} + ${adj}) × ${pct}%, sedangkan B memakai ${vb} × 5%. Jumlah keduanya dikalikan kurs ${rp(rate)}.`,
     [final-adj*pct*rate/100,'Koreksi nilai pada pos A terlewat.'],[(va+adj+vb)*rate*pct/100,'Tarif baru A ikut diterapkan pada B.'],[initial,'Ini total awal sebelum kedua koreksi.']),
    calc('Berapa tambahan pembayaran BM yang perlu disiapkan importir?','Rp',final-initial,
     `Setoran awal (${va} + ${vb}) × ${rp(rate)} × 5% = ${rp(initial)}. Kurangi BM akhir ${rp(final)} dengan setoran awal itu.`,
     [final,'Setoran awal belum dikurangkan.'],[va*rate*(pct-5)/100,'Hanya perubahan tarif yang dihitung.'],[adj*rate*pct/100,'Hanya perubahan nilai yang dihitung.']));
 }
})();
