'use strict';
// Urutan sumber dan baris menentukan ID sesi tersimpan. Tambahkan materi baru di akhir.
(() => {
 const topics = [...new Set(questions.map(q => q.topic))];
 const djbc = slug => 'https://beacukai.go.id/' + slug;
 const keberatan = djbc('keberatan-penetapan-nilai-pabean');
 const cukai = djbc('faq-cukai-nppbkc');
 const uuCukai = 'https://www.jdih.kemenkeu.go.id/api/download/fulltext/2007/39TAHUN2007UU.pdf';
 const nilai = djbc('faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk');
 const kite = djbc('fasilitas-kite');
 const sementara = djbc('impor-sementara');
 const gudang = djbc('faq-impor-gudang-berikat');
 const ekspor = djbc('faq-tatalaksana-ekspor');
 const kiriman = djbc('barangkiriman');
 const impor = djbc('impor-untuk-dipakai');
 const manifes = djbc('faq-impor-pengangkutan-dan-manifest');
 const uuPabean = 'https://www.jdih.kemenkeu.go.id/api/download/fulltext/2006/17TAHUN2006UU.htm';
 function add(t, family, ref, prompt, answers) {
   const choices = answers.map(([label,reason]) => ({label,reason}));
   questions.push({topic:topics[t],family:10+family,ref,prompt,choices,key:0});
 }
 // Setiap baris memuat keputusan, dasar, kasus tunggal, dan fakta baru untuk analisis berpasangan.
 function cases(t,f,ref,task,raw) {
   const rows=raw.trim().split('\n').map(line=>line.split('|'));
   if(rows.length!==5 || rows.some(r=>r.length!==4)) throw Error('Format kasus '+t+'/'+f);
   rows.forEach(([answer,why,stem,first],i)=>{
     const [,b,c,d]=[0,1,2,3].map(offset=>rows[(i+offset)%5]);
     add(t,f,ref,stem+'. '+task+'?',[[answer,why],...[b,c,d].map(([label,rule])=>[label,rule+' Pilihan yang sesuai ialah “'+answer+'”. '+why])]);
     const a=rows[i];
     const pair=(x,y)=>[x[0]+' → '+y[0],[
       x===a ? 'I tepat. '+why : 'I keliru ('+x[0]+'). '+why,
       y===b ? 'II tepat. '+b[1] : 'II keliru ('+y[0]+'). '+b[1]
     ].join(' ')];
     add(t,f,ref,'I. '+first+'. II. '+b[3]+'. '+task+' (urutkan I lalu II)?',
       [pair(a,b),pair(d,c),pair(a,c),pair(d,b)]);
   });
 }

 cases(0,0,keberatan,'Ketentuan waktu mana yang berlaku',`
60 hari sejak penetapan|Batas pengajuan keberatan kepabeanan dihitung dari tanggal penetapan.|SPTNP baru sampai di gudang sepekan setelah diterbitkan. Importir akan menyanggah koreksi tarif|Eksportir hendak menyanggah penetapan bea keluar yang terlambat dikirim
30 hari sejak tagihan diterima|Keberatan cukai memakai tanggal penerimaan surat tagihan.|STCK-1 terbit hari Senin dan sampai Jumat. Pabrik hendak mengajukan keberatan|Produsen rokok mempersoalkan denda dalam surat tagihan cukai
60 hari sejak keberatan diterima|Waktu bagi Direktur Jenderal untuk memutus berjalan sejak pengajuan diterima.|Portal telah merekam penerimaan keberatan. Manajer ingin memperkirakan batas penerbitan keputusan|Berkas keberatan cukai diterima lengkap dan menunggu putusan Direktur Jenderal
Minimal 60 hari sejak berkas lengkap diterima|Masa penjaminan minimal terkait tanda terima berkas lengkap.|Bank menanyakan kapan perlindungan jaminan keberatan harus mulai berlaku dan berapa lama minimalnya|Auditor menilai kecukupan periode pertanggungan pokok jaminan
30 hari sejak masa jaminan berakhir|Masa pengajuan klaim dimulai setelah periode penjaminan berakhir.|Bank akan menambahkan periode khusus untuk menagih jaminan setelah perlindungan pokok selesai|Petugas memeriksa tenggat klaim pada garansi bank untuk keberatan
`);
 cases(0,1,keberatan,'Penetapan apa yang menjadi objek keberatan',`
SPTNP|SPTNP memuat penetapan tarif dan/atau nilai pabean yang menimbulkan kurang bayar.|Surat penetapan tarif dan nilai pabean mengoreksi klasifikasi pompa impor sehingga bea masuk naik|Nilai transaksi mesin ditolak melalui surat penetapan tarif dan nilai pabean
SPBL|SPBL berkaitan dengan barang yang terkena larangan atau pembatasan.|Importir menerima surat penetapan barang larangan atau pembatasan akibat perbedaan spesifikasi izin|Surat menetapkan bahwa barang perlu memenuhi lartas tanpa mengubah nilai pabean
SPSA|SPSA menetapkan sanksi administrasi berupa denda kepabeanan.|Pengangkut mempersoalkan surat penetapan sanksi administrasi atas pelanggaran kewajiban manifes|Satu-satunya hal yang dipersoalkan adalah denda dalam surat penetapan sanksi administrasi kepabeanan
SPPBK|SPPBK merupakan surat penetapan perhitungan bea keluar.|Eksportir menerima koreksi perhitungan bea keluar atas barang curah|Eksportir menyanggah surat penetapan perhitungan pungutan bea keluar karena selisih berat
STCK-1|Tagihan di bidang cukai menggunakan STCK-1.|Pabrik mendapat surat tagihan kekurangan cukai beserta denda atas produksi domestik|Pengusaha mempersoalkan tagihan cukai hasil tembakau yang diterima kemarin
`);
 cases(0,2,keberatan,'Apa yang perlu diperbaiki sebelum pengajuan',`
Bahasa permohonan|Pengajuan tertulis wajib menggunakan bahasa Indonesia.|Direktur yang sah melampirkan semua bukti, tetapi naskah keberatan hanya tersedia dalam bahasa Jepang|Formulir dan alasan keberatan seluruhnya ditulis dalam bahasa Inggris
Kewenangan pemohon|Untuk badan hukum, cek orang yang tercantum dalam dokumen pendirian atau akta yang berlaku.|Staf logistik yang tidak tercantum di akta bertindak atas nama perseroan tanpa kuasa|Pengemudi menandatangani sendiri keberatan badan hukum tanpa dasar perwakilan
Bukti penerimaan jaminan|Jika jaminan wajib, bukti penerimaannya harus dilampirkan.|Jaminan telah diterima kantor, tetapi pemohon hanya mengunggah penawaran bank. Tidak ada pengecualian|Penerimaan jaminan wajib sudah tercatat namun bukti penerimaannya belum diunggah
Salinan penetapan|Surat yang disengketakan harus ikut dilampirkan.|Importir melampirkan PIB dan invoice. Dokumen koreksi dari pejabat hanya disebut nomornya|Lampiran memuat bukti jaminan tetapi dokumen penetapan milik perusahaan lain
Pemisahan pengajuan|Satu surat keberatan hanya untuk satu penetapan.|Dua SPTNP berbeda tanggal digabung karena barangnya identik dan penjualnya sama|Tiga surat penetapan untuk tiga PIB dilawan lewat satu surat bersama
`);
 cases(0,3,keberatan,'Apa faktor penentu dalam evaluasi pencabutan',`
Sudah ada keputusan|Pencabutan hanya tersedia sebelum Direktur Jenderal memberi keputusan.|Direktur Jenderal telah memutus kemarin. Surat belum dibuka di portal ketika pemohon ingin mencabut|Putusan sudah terbit sebelum permintaan penarikan masuk
Pelunasan belum lengkap|Pencabutan memerlukan pelunasan sesuai penetapan beserta bunga yang diwajibkan.|Semua berkas pencabutan sah tetapi perusahaan hanya menyerahkan garansi dan belum membayar tagihan|Pokok sudah dibayar, tetapi bunga terutang yang diwajibkan belum dilunasi
Format permohonan|Pencabutan harus memakai format yang ditentukan dalam lampiran C PMK 136/2022.|Direktur telah membayar penuh namun hanya mengirim pesan bebas berisi permintaan penarikan|Naskah penarikan menggunakan formulir pengajuan awal meski tagihan sudah lunas
Identitas pemohon|Pencabutan harus dilakukan oleh pihak yang berhak.|Berkas dan pembayaran lengkap. Konsultan yang tidak berwenang meminta penarikan atas nama perseroan|Pihak pemasok asing tanpa kewenangan menandatangani penarikan keberatan importir
Pencabutan telah disetujui|Surat persetujuan pencabutan menutup pengajuan kembali atas penetapan itu.|Pemohon ingin membuka kembali perkara setelah menerima persetujuan pencabutan tertulis|Setelah terbit surat persetujuan penarikan, perusahaan mencoba mengajukan ulang sengketa yang sama
`);
 cases(0,4,'https://meulaboh.beacukai.go.id/mandatory/tugas-pokok-dan-fungsi.html','Fungsi apa yang paling langsung terlihat',`
Perumusan kebijakan|Tahap ini menyusun arah kebijakan berdasarkan masalah yang ditemukan.|Pimpinan menilai beberapa alternatif skema fasilitas nasional sebelum memilih arah pengaturan|Tim pusat merancang kebijakan baru untuk menyeimbangkan kelancaran arus barang dan pengawasan
Pelaksanaan kebijakan|Kantor menerapkan kebijakan yang telah ditetapkan pada layanan nyata.|Petugas melayani pemberitahuan ekspor sesuai ketentuan yang sudah berlaku|Kantor memungut bea masuk sesuai pembebanan yang berlaku pada PIB
Penyusunan standar dan prosedur|Produk tahap ini berupa pedoman kerja teknis yang seragam.|Tim menyusun urutan baku verifikasi identitas untuk dipakai semua kantor|Unit pusat merumuskan standar teknis pengukuran waktu layanan
Bimbingan teknis|Pendampingan membekali pelaksana agar mampu menerapkan ketentuan.|Instruktur melatih pemeriksa daerah membaca data pemberitahuan baru|Pejabat membimbing petugas pelabuhan menggunakan pedoman yang sudah terbit
Evaluasi dan pelaporan|Analisis hasil pelaksanaan dan penyampaian temuannya digunakan untuk menilai kinerja.|Unit menilai perubahan waktu tunggu sebelum dan setelah kebijakan lalu menyerahkan laporan|Tim menyimpulkan capaian triwulan dengan membandingkan realisasi dan target pengawasan
`);

 cases(1,0,'https://kanwiljabar.beacukai.go.id/berita/bea-cukai-jabar-sosialisasikan-gempur-rokok-ilegal-kepada-warga-pangandaran','Apa kategori temuan pada sigaret eceran wajib pita ini',`
Polos|Kemasan dijual tanpa pita sama sekali.|Warung menerima bungkus bermerek dengan plastik utuh tetapi tidak ada pita cukai|Sigaret siap jual hanya ditempeli stiker harga toko
Pita palsu|Hasil uji menunjukkan pita merupakan tiruan.|Nomor pabrik sesuai, tetapi laboratorium memastikan cetakannya imitasi|Gambar menyerupai pita resmi namun hasil verifikasi menyatakan pita tidak asli
Pita bekas|Pita asli yang sudah dipakai tidak boleh digunakan kembali.|Pita asli ditemukan pada bungkus baru dan terbukti berasal dari bungkus yang sudah dibuka|Petugas membuktikan pita yang sama pernah melekat pada kemasan lain
Salah peruntukan|Jenis hasil tembakau pada pita tidak sesuai dengan isi kemasan.|Pita asli baru untuk sigaret kretek tangan dipasang pada sigaret kretek mesin buatan pabrik yang sama|Pita khusus sigaret mesin dipakai pada kretek tangan oleh pemiliknya sendiri
Salah personalisasi|Identitas pemesan pita berbeda dari produsen yang menggunakannya.|Jenis dan isi tepat. Pita baru dipesan pabrik A tetapi digunakan pabrik B yang tidak terkait|Pabrik menggunakan pita asli baru atas nama perusahaan lain untuk produk sejenis
`);
 cases(1,1,cukai,'Kedudukan NPPBKC apa yang paling relevan jika tidak ada pengecualian',`
Pengusaha pabrik|Kegiatan utama menghasilkan BKC di fasilitas produksi.|Perusahaan mengolah tembakau menjadi sigaret mesin untuk pasar lokal|Unit usaha memproduksi minuman beralkohol secara industri
Importir|Pemasukan BKC dari luar negeri untuk usaha memerlukan status importir.|Pedagang memasukkan cerutu jadi dari luar negeri untuk dijual tanpa pengolahan|Badan usaha tanpa pabrik mendatangkan minuman beralkohol komersial dari luar negeri
Penyalur|Distribusi MMEA domestik ke pengecer termasuk kegiatan penyaluran.|Distributor membeli minuman berkadar 12% dari pabrik lokal untuk dijual ke toko, tanpa melayani konsumen akhir|Pedagang besar memasok MMEA produksi lokal ke sejumlah hotel
Pengusaha tempat penjualan eceran|Penjualan MMEA berkadar di atas 5% langsung kepada konsumen merupakan kegiatan eceran yang wajib izin.|Toko menjual anggur berkadar 14% dari penyalur lokal hanya ke konsumen akhir|Gerai melayani pembeli akhir untuk minuman berkadar 8%
Pengusaha tempat penyimpanan|Tempat penyimpanan dalam rezim cukai berkaitan dengan penimbunan etil alkohol yang cukainya belum dilunasi.|Unit independen hanya menimbun etil alkohol belum lunas cukai di luar pabrik|Badan usaha mengoperasikan tangki khusus penampungan etil alkohol belum lunas cukai di luar pabrik
`);
 cases(1,2,cukai,'Ketentuan mana yang mendasari tidak perlunya NPPBKC tambahan',`
Pengecualian eceran etil alkohol|Penjualan eceran etil alkohol maksimal 30 liter per hari masuk pengecualian.|Toko hanya menjual etil alkohol kepada pemakai akhir tepat 30 liter per hari|Penjualan etil alkohol eceran selalu di bawah 20 liter sehari
Pengecualian eceran MMEA|Batas kadar untuk pengecualian pengecer MMEA adalah 5% termasuk tepat 5%.|Gerai hanya menjual minuman dengan kadar tertinggi tepat 5% langsung ke konsumen|Toko hanya menjual minuman beralkohol 4% secara eceran
Cakupan izin pabrik|NPPBKC pabrik juga berlaku untuk impor bahan baku atau penolong bagi produksinya.|Pabrik berizin mengimpor etil alkohol sebagai bahan penolong prosesnya sendiri|Produsen berizin mendatangkan bahan baku kena cukai bagi pabriknya
Cakupan izin tempat penyimpanan|NPPBKC tempat penyimpanan juga berlaku untuk mengimpor etil alkohol.|Pemegang izin tempat penyimpanan akan memasukkan etil alkohol dari luar negeri|Pengelola tempat penyimpanan berizin mengimpor etanol untuk tangkinya
Cakupan izin importir MMEA|Izin importir MMEA mencakup penyaluran minuman yang diimpornya.|Importir berizin akan menyalurkan anggur yang diimpornya sendiri ke pengecer|Importir MMEA memasok produk impornya sendiri kepada toko
`);
 cases(1,3,uuCukai,'Peristiwa hukum mana yang sedang dinilai',`
Mulai dikenakan cukai dalam negeri|Untuk produksi lokal, pengenaan dimulai ketika BKC selesai dibuat.|Sigaret baru tuntas diproduksi dan tetap di pabrik. Petugas menentukan kapan pengenaan mulai berlaku|Minuman produksi lokal telah selesai dibuat dan belum keluar pabrik
Mulai dikenakan cukai impor|BKC asal impor mulai dikenai cukai saat masuk daerah pabean.|Cerutu asing baru memasuki daerah pabean. Petugas mencatat awal pengenaan sebelum pengeluaran|Kapal membawa etanol asing melintasi batas masuk daerah pabean untuk pertama kali
Pelunasan atas produksi lokal|Dalam kondisi umum, cukai produksi lokal dilunasi saat dikeluarkan dari pabrik atau tempat penyimpanan.|Tanpa fasilitas khusus, pabrik akan mengeluarkan produk jadi ke pasar domestik. Petugas menilai kewajiban fiskal ketika barang keluar|Sigaret produksi lokal akan keluar dari pabrik untuk dijual di dalam negeri
Pelunasan saat impor untuk dipakai|Pada impor biasa, pelunasan terkait penyelesaian impor untuk dipakai.|Kiriman MMEA sudah masuk sejak pekan lalu. Kini kewajiban impor untuk dipakai akan diselesaikan tanpa fasilitas|Cerutu impor yang telah tiba diurus pengeluarannya untuk dipakai tanpa fasilitas
Tidak dipungut atas bahan BKC|Bahan baku kena cukai untuk membuat BKC lain dapat tidak dipungut sesuai syarat Pasal 8.|Etanol akan diproses menjadi minuman yang juga kena cukai. Semua persyaratan penggunaan sebagai bahan telah dipenuhi|Etil alkohol memenuhi syarat sebagai bahan penolong dalam produksi hasil tembakau kena cukai
`);
 cases(1,4,uuCukai,'Dasar perlakuan cukai mana yang paling spesifik jika semua syaratnya terpenuhi',`
Diangkut terus|Barang melintasi kantor pabean tanpa dibongkar lalu meneruskan perjalanan.|Kapal asing singgah, tetapi cerutu tujuan luar negeri tetap di palka dan ikut berangkat lagi|Kontainer MMEA transit tetap berada di kapal yang sama tanpa dibongkar
Diangkut lanjut|Barang dibongkar untuk meneruskan pengangkutan di bawah pengawasan.|Kiriman etanol transit diturunkan di pelabuhan antara lalu dipindah ke kapal penghubung|Cerutu transit dibongkar untuk dimuat lagi ke pesawat lanjutan
Diekspor|Pengeluaran BKC ke luar daerah pabean sebagai ekspor merupakan dasar tidak dipungut.|Produsen Indonesia mengirim hasil tembakau langsung ke pembeli luar negeri melalui ekspor|Pabrik domestik mengekspor seluruh satu lot minuman ke negara tujuan
Pembebasan untuk penelitian|Kegiatan penelitian dan pengembangan ilmu pengetahuan dapat memperoleh pembebasan cukai.|Universitas memperoleh persetujuan penggunaan etanol untuk eksperimen ilmiah|Lembaga riset mendapat fasilitas untuk uji laboratorium demi pengembangan ilmu
Pembebasan untuk produk non-BKC|Bahan kena cukai untuk menghasilkan barang akhir non-BKC dapat diberi pembebasan.|Pabrik parfum memperoleh keputusan pembebasan untuk etanol yang diproses menjadi parfum non-BKC|Etanol dipakai sesuai izin sebagai bahan baku obat yang hasil akhirnya bukan BKC
`);

 cases(2,0,nilai,'Metode penilaian mana yang dipakai sesuai urutan umum',`
Transaksi barang bersangkutan|Harga jual beli barang itu sendiri didahulukan jika memenuhi semua syarat.|Invoice didukung bukti transfer dan seluruh persyaratan nilai transaksi dipenuhi meskipun harga pembanding lebih tinggi|Mesin dijual untuk ekspor ke Indonesia dengan harga yang dapat diterima dan penyesuaian terukur
Transaksi barang identik|Setelah metode pertama gugur, pembanding identik yang sah didahulukan.|Barang hibah memiliki dua pembanding sah, satu identik dan satu hanya serupa yang lebih murah|Barang konsinyasi tanpa jual beli memiliki pembanding identik yang memenuhi syarat
Transaksi barang serupa|Jika dua metode awal gugur, gunakan barang serupa dengan fungsi sama dan dapat saling menggantikan secara komersial.|Tidak ada transaksi maupun barang identik. Tersedia pembanding sah bermaterial sejenis yang dapat saling menggantikan|Dua metode pertama gagal tetapi produk pembanding serupa memenuhi ketentuan
Deduksi|Harga jual satuan domestik yang memenuhi syarat dikurangi komponen yang diizinkan.|Tiga metode pertama tidak bisa digunakan. Ada data penjualan lokal kepada pembeli independen dan semua pengurang tersedia|Setelah tiga metode awal gagal, tersedia harga jual domestik yang memenuhi syarat beserta rincian margin
Komputasi|Metode komputasi bertumpu pada rincian biaya produsen ditambah laba dan komponen relevan.|Empat metode awal gagal. Produsen membuka data bahan, fabrikasi, biaya umum, laba dan pengiriman yang memenuhi syarat|Tidak tersedia pembanding maupun penjualan lokal setelah metode pertama gagal, tetapi tersedia data biaya produksi lengkap yang sah
`);
 cases(2,1,nilai,'Komponen penambah mana yang belum masuk harga dan dapat diukur',`
Assist|Alat atau bahan yang dipasok pembeli secara cuma-cuma untuk produksi barang impor perlu dialokasikan.|Pembeli mengirim cetakan gratis ke pabrik luar negeri. Nilainya belum dibebankan pada unit impor|Bahan baku diberikan gratis oleh pembeli kepada produsen asing
Royalti|Lisensi terkait barang yang wajib dibayar sebagai syarat jual beli merupakan penambah.|Penjual hanya menyetujui transaksi jika importir membayar lisensi merek barang impor kepada pemilik merek|Kontrak mensyaratkan pembayaran hak penggunaan paten terkait barang sebagai syarat penjualan
Proceeds|Bagian hasil penjualan kembali yang mengalir ke penjual ditambahkan jika dapat diukur.|Penjual berhak atas 3% hasil penjualan kembali di Indonesia di luar harga faktur|Importir harus menyerahkan bagian penerimaan penjualan kembali kepada pemasok asing
Biaya pengepakan|Pembeli menanggung biaya bahan dan pekerjaan pengepakan yang belum masuk harga.|Peti ekspor dan tenaga pembungkus ditagih terpisah kepada pembeli|Pembeli melunasi tagihan pengemasan untuk pengiriman ke Indonesia secara terpisah
Biaya angkut|Transportasi sampai pelabuhan impor diperhitungkan untuk mencapai CIF.|Pembeli membayar ongkos kapal dari pelabuhan muat ke Indonesia di luar faktur FOB. Asuransi sudah dicatat|Tagihan kargo udara internasional sampai bandara impor belum dihitung
`);
 cases(2,2,nilai,'Aspek mana yang perlu dikoreksi dalam pemilihan pembanding identik',`
Jendela waktu|Selisih tanggal B/L atau AWB pembanding maksimal 30 hari sebelum atau sesudah dokumen terkait.|B/L pembanding 31 hari lebih awal, tetapi tanggal invoice sama. Petugas menerima hanya karena tanggal invoice|AWB pembanding 34 hari lebih baru meskipun PIB didaftarkan bersamaan
Dasar nilai pembanding|Pembanding harus berasal dari satuan barang yang nilainya ditetapkan dengan metode nilai transaksi.|Petugas memilih barang identik yang dahulu dinilai memakai metode deduksi|Barang acuan berasal dari penetapan metode pengulangan
Negara produksi|Barang identik harus diproduksi di negara yang sama dengan barang yang dinilai.|Model dan merek sama tetapi dibuat di dua negara berbeda. Negara pengapalan kebetulan sama|Label asal produksi berbeda negara walaupun pengirimnya satu perusahaan
Kesetaraan perdagangan dan jumlah|Perbedaan volume atau tingkat perdagangan memerlukan penyesuaian yang dapat dipertanggungjawabkan.|Harga grosir 10.000 unit dipakai untuk pembelian 12 unit tanpa bukti penyesuaian|Harga khusus distributor utama dipakai untuk pembelian eceran tanpa koreksi atau dasar penyesuaian
Pemilihan nilai terendah|Bila beberapa nilai identik memenuhi semua syarat, ambil nilai paling rendah.|Tiga nilai identik yang sama-sama sah dirata-ratakan untuk mengurangi fluktuasi|Petugas memilih nilai tertinggi dari dua pembanding identik yang sama-sama memenuhi syarat
`);
 cases(2,3,djbc('faq-impor-tarif-kepabeanan-indonesia-btki-2022'),'Acuan apa yang paling spesifik untuk kebutuhan tersebut',`
HS enam digit|HS menyeragamkan penomoran internasional sampai enam digit.|Dua negara berbeda kawasan membandingkan kode produk hingga tingkat subpos internasional sebelum pemecahan regional|Pemasok non-ASEAN hanya meminta bagian kode yang diseragamkan secara global
AHTN delapan digit|Nomenklatur ASEAN merinci HS menjadi delapan digit.|Dua produk satu subpos HS dipisahkan pada dua angka berikutnya dalam nomenklatur bersama ASEAN|Petugas menelusuri rincian regional yang seragam bagi anggota ASEAN setelah digit keenam
KUMHS|Aturan interpretasi memandu cara memilih klasifikasi secara bertahap.|Dua pos tampak sesuai. Analis memerlukan kaidah untuk menentukan urutan pengujian klasifikasi|Analis mencari aturan interpretasi untuk barang dalam keadaan belum dirakit
Catatan Bab|Catatan yang melekat pada bab mengatur batasan atau pengecualian bab tersebut.|Suatu bab memiliki daftar pengecualian hukum khusus di awal bab. Analis akan memeriksa daftar tersebut|Ada definisi khusus yang hanya berlaku untuk satu bab dan dimuat di awal bab itu
Supplementary Explanatory Notes|Catatan penjelasan tambahan memberi rincian teknis pada subpos AHTN tertentu.|Analis memerlukan uraian teknis tambahan ASEAN untuk membedakan dua rincian regional tertentu|Tim meminta referensi tambahan ASEAN yang menjelaskan spesifikasi teknis subpos delapan digit
`);

 cases(3,0,kite,'Aspek fasilitas KITE apa yang sesuai dengan kebutuhan perusahaan',`
KITE Pembebasan|Bahan untuk produksi ekspor dapat memperoleh pembebasan bea masuk dengan jaminan saat impor.|Pabrik besar ingin memasukkan kain tanpa membayar bea masuk di muka dan bersedia menyerahkan jaminan untuk produksi ekspor|Pabrik skala besar akan mengimpor kemasan untuk produk ekspor dengan pembebasan dan jaminan
KITE Pengembalian|Bea masuk yang telah dibayar atas bahan impor dapat dimintakan kembali setelah hasil produksinya diekspor sesuai syarat.|Pabrik membayar bea masuk saat impor dan ingin memperoleh kembali pembayaran atas bahan yang telah menjadi barang ekspor|Eksportir mengejar pengembalian bea masuk yang telah dibayar atas komponen produk ekspor
KITE IKM|Skema khusus industri kecil dan menengah juga dapat mencakup mesin dan barang contoh sesuai ketentuan.|Industri kecil berstatus IKM mencari skema khusus untuk impor mesin produksi kerajinan ekspor|Industri menengah memenuhi kriteria IKM dan mengajukan fasilitas khusus atas barang contoh
IT Inventory|Sistem persediaan harus menghubungkan pergerakan bahan dengan dokumen pabean dan dapat diakses DJBC.|Fasilitas sudah dipilih. Gudang hanya mencatat saldo tanpa nomor dokumen dan akses untuk pengawas. Apa yang harus dibenahi|Perusahaan perlu menautkan catatan mutasi digital ke PIB agar dapat ditelusuri DJBC
Tempat penimbunan|Perusahaan memerlukan ruang penimbunan bagi bahan dan hasil produksi.|Seluruh administrasi dan sistem siap, tetapi perusahaan tidak menyediakan lokasi untuk menyimpan komponen serta produk jadi|Tim menemukan kebutuhan ruang fisik penyimpanan bahan dan hasil proses
`);
 cases(3,1,sementara,'Syarat impor sementara apa yang bermasalah',`
Sifat tidak habis pakai|Barang harus tetap tersedia setelah digunakan.|Bahan bakar untuk demonstrasi akan terbakar seluruhnya selama pameran|Pereaksi uji akan habis selama eksperimen
Bentuk hakiki|Barang tidak boleh mengalami perubahan bentuk secara hakiki.|Pelat logam akan dilebur menjadi patung lalu dikirim kembali dalam bentuk karya seni|Balok kayu akan diolah permanen menjadi furnitur
Kemampuan identifikasi|Pemeriksa harus dapat mengenali barang yang sama ketika diekspor kembali.|Alat akan dicampur dengan alat identik tanpa tanda dan tak ada cara lain memastikan unit yang kembali|Label satu-satunya akan dilepas sehingga unit tidak dapat dibedakan dari persediaan lokal
Tujuan ekspor kembali|Rencana pemakaian permanen tidak sesuai komitmen ekspor kembali.|Peralatan dipinjam untuk konser lalu sejak awal direncanakan dihibahkan permanen di Indonesia|Mesin demo sejak awal akan ditinggalkan untuk operasional tetap cabang lokal
Batas maksimum penggunaan|Batas umum impor sementara paling lama tiga tahun.|Penyewa berniat mengembalikan alat yang sama setelah digunakan terus-menerus selama 42 bulan di Indonesia|Rencana penggunaan empat tahun diajukan dalam satu skema impor sementara
`);
 cases(3,2,sementara,'Apa koreksi utama agar rencana sesuai prosedur impor sementara',`
Ajukan izin sebelum pemasukan|Permohonan perlu diajukan sebelum barang masuk ke Indonesia.|Penyelenggara akan menunggu alat tiba di Indonesia sebelum pertama kali mengajukan izin|Tim berencana mengajukan permohonan awal hanya setelah alat masuk
Lengkapi lokasi penggunaan|Permohonan harus memuat lokasi pemakaian, selain pelabuhan masuk dan rincian kegiatan.|Draft permohonan mencantumkan bandara, durasi dan tujuan tetapi alamat tempat demonstrasi kosong|Lampiran mencantumkan pelabuhan masuk saja pada kolom lokasi kegiatan
Batasi penggunaan sesuai izin|Pemakaian harus mengikuti tujuan yang disetujui.|Kamera berizin untuk penelitian akan disewakan untuk produksi iklan tanpa perubahan izin|Alat pameran hendak dipakai untuk produksi komersial di luar persetujuan
Gunakan tempat simpan yang disetujui|Selama jeda pemakaian, tempat penyimpanan harus disetujui Bea Cukai.|Pada jeda dua pameran, alat akan dititipkan di gudang yang tidak mendapat persetujuan|Usai latihan, instrumen akan disimpan seminggu di lokasi yang belum disetujui
Majukan ekspor kembali|Barang wajib diekspor kembali sebelum izin habis meskipun batas umum tiga tahun belum tercapai.|Izin alat hanya enam bulan. Tanpa perpanjangan, pengiriman kembali dijadwalkan bulan ketujuh|Penerbangan pengembalian direncanakan dua hari setelah akhir izin tanpa perpanjangan
`);
 cases(3,3,gudang,'Bagaimana kegiatan di Gudang Berikat ini dikategorikan',`
Penyortiran|Pemisahan unit berdasarkan kriteria mutu atau spesifikasi termasuk penyortiran.|Petugas memisahkan baut menurut diameter tanpa menggabungkannya atau mengubah kemasannya|Kain dipilah berdasarkan tingkat cacat
Penggabungan (kitting)|Beberapa komponen dikelompokkan menjadi satu paket tanpa proses produksi.|Satu kunci, tiga mata kunci dan kartu petunjuk disatukan sebagai kit servis|Sejumlah suku cadang berbeda disusun sebagai satu set perawatan
Pengemasan kembali|Pergantian wadah untuk barang yang sama merupakan pengemasan kembali.|Sekrup identik dari wadah besar dipindah ke kantong isi 20 tanpa perubahan produk|Kemasan lama diganti wadah ritel untuk produk yang sama
Penyetelan|Penyesuaian setelan alat termasuk penyetelan.|Teknisi menyesuaikan posisi pengatur pada alat ukur tanpa mengganti komponen|Petugas mengatur ketegangan mekanisme bawaan perangkat
Pemotongan|Pengurangan panjang dengan memisahkan bahan menjadi bagian lebih pendek termasuk pemotongan.|Gulungan bahan yang diizinkan dibagi secara fisik menjadi lembar sepanjang dua meter|Kabel yang diizinkan dibagi menjadi segmen satu meter dari gulungan panjang
`);

 cases(4,0,ekspor,'Apa tenggat pembetulan PEB yang berlaku',`
Sebelum masuk kawasan pabean|Pada kondisi biasa, koreksi nomor peti kemas dilakukan sebelum masuk kawasan pabean pelabuhan muat.|Nomor kontainer salah ketik sejak awal. Kontainer utuh dan akan melalui gerbang pelabuhan|Peti kemas sehat diganti karena alasan komersial sebelum masuk kawasan pabean
Sebelum pemuatan ke sarana pengangkut|Kerusakan peti kemas atau kemasan memberi batas khusus sampai sebelum pemuatan.|Kontainer rusak di lapangan penumpukan setelah masuk kawasan sehingga nomor harus diganti|Jumlah barang berubah karena kemasan rusak setelah masuk kawasan dan sebelum dimuat
30 hari sejak keberangkatan|Koreksi jumlah dan jenis untuk short shipment biasa memakai tanggal keberangkatan.|Hanya 18 dari 20 peti mesin terangkut kapal karena ruang tidak cukup. Eksportir mengoreksi jumlah|Sebagian peti barang noncurah tertinggal di dermaga karena kapasitas kapal
3 hari sejak keberangkatan|Koreksi jumlah dan jenis ekspor curah mengikuti tenggat khusus sejak keberangkatan.|Jumlah bijih curah berubah setelah hasil ukur akhir kapal. PEB harus disesuaikan|Data jumlah pupuk curah dikoreksi setelah survei muat
45 hari sejak tanggal PEB|Koreksi FOB atau valuta untuk minyak, gas bumi dan BBM mendapat waktu 45 hari sejak PEB.|Eksportir minyak bumi menerima harga final dan ingin menyesuaikan FOB|Jenis valuta pada ekspor gas bumi harus diperbaiki
`);
 cases(4,1,ekspor,'Tindakan atau acuan pembatalan PEB apa yang tepat',`
Hitung sejak keberangkatan aktual|Jika sarana berangkat, gunakan keberangkatan yang dibuktikan outward manifest sebagai awal tiga hari kerja.|Barang batal dijual dan tetap di gudang, sedangkan kapal berlayar dengan outward manifest. Tentukan titik awal pelaporan|Kapal jadi berangkat sesuai manifes tanpa barang yang ekspornya dibatalkan
Hitung sejak perkiraan ekspor|Jika sarana batal berangkat tanpa outward manifest, tiga hari kerja dihitung dari perkiraan ekspor.|Penerbangan dibatalkan sebelum outward manifest terbit. Eksportir membatalkan ekspor dan perlu titik awal pelaporan|Kapal tidak jadi berlayar dan manifes keluar belum pernah terbit
Hitung sejak pembatalan manifes|Jika manifes sudah ada dan sarana batal berangkat, awal tiga hari kerja mengikuti pembatalan outward manifest.|Kapal batal berlayar setelah outward manifest diterbitkan. Manifes kemudian dibatalkan. Tentukan awal tenggat pelaporan|Penerbangan batal dan outward manifest yang sempat terbit resmi dibatalkan
Pembatalan biasa tidak dapat dilakukan|Barang yang ditegah unit pengawasan dikecualikan dari pembatalan ekspor biasa.|Pembeli mundur ketika barang masih dalam penegahan unit pengawasan. Eksportir meminta pembatalan biasa|Pemberitahuan terdaftar tetapi barang sedang ditegah unit pengawasan
Batalkan lalu ajukan PEB baru|Kesalahan identitas eksportir tidak bisa dibetulkan biasa. Sebelum muat dan tanpa penegahan dapat ditempuh pembatalan dan pengajuan baru.|Eksportir hendak tetap mengekspor tetapi nomor identitas eksportir salah. Barang belum dimuat dan tidak ditegah|Ekspor tetap dilanjutkan dengan mengganti nama eksportir yang keliru sebelum muat tanpa penegahan
`);
 cases(4,2,ekspor,'Apa dasar paling spesifik untuk pemeriksaan fisik ekspor tersebut',`
Akan diimpor kembali|Barang dari Indonesia yang akan kembali perlu dapat dicocokkan ketika masuk lagi.|Alat musik lokal dibawa ke luar negeri untuk konser dan akan dikembalikan ke Indonesia|Mesin domestik dikirim untuk diperbaiki di luar negeri lalu kembali
Realisasi ekspor kembali|Barang asal impor yang sejak awal wajib keluar lagi perlu dicocokkan dengan dokumen pemasukan.|Kamera asing yang telah digunakan dengan izin impor sementara akan dikirim pulang|Peralatan asing selesai dipamerkan di Indonesia dan dikembalikan sesuai izin sementara
Fasilitas KITE|Produk ekspor penerima KITE termasuk kelompok yang dapat diperiksa untuk pengawasan fasilitas.|Pakaian hasil pengolahan bahan KITE Pengembalian diekspor oleh penerima fasilitas|Barang ekspor dibuat menggunakan fasilitas KITE IKM
Pengenaan bea keluar|Pengenaan bea keluar menjadi salah satu dasar pemeriksaan ekspor.|Muatan tanpa fasilitas masuk daftar barang yang secara sah dikenai bea keluar. Jumlahnya harus diuji|Pengujian volume diperlukan untuk barang yang dikenai bea keluar
Analisis unit pengawasan|Indikasi kuat pelanggaran dari analisis pengawasan merupakan dasar pemeriksaan.|Unit pengawasan menemukan indikasi kuat barang tidak sesuai pemberitahuan pada ekspor biasa tanpa fasilitas|Analisis pengawasan memperlihatkan indikasi kuat penyimpangan jenis barang
`);
 cases(4,3,ekspor,'Batas waktu apa yang tepat untuk kewajiban ini',`
7 hari sebelum perkiraan ekspor|Penyampaian PEB biasa paling cepat tujuh hari sebelum perkiraan ekspor.|Barang belum masuk kawasan. Eksportir ingin menentukan hari paling awal untuk menyampaikan PEB umum|Tim menyusun jadwal pengiriman PEB biasa sedini mungkin
Sebelum masuk kawasan pabean|Batas akhir PEB biasa di pelabuhan muat mendahului masuknya barang ke kawasan.|Truk akan menuju gerbang pelabuhan untuk ekspor biasa. Kapan paling lambat PEB harus disampaikan|Eksportir mengecek batas terakhir penyampaian PEB biasa melalui pelabuhan muat
Sebelum PEB berikutnya|Pembetulan ekspor melalui transmisi atau pipa memakai batas sebelum pemberitahuan berikutnya.|Pengukuran ekspor listrik melalui jaringan transmisi perlu dibetulkan|Data ekspor gas melalui pipa memerlukan pembetulan volume
3 hari kalender setelah keberangkatan|Penyampaian data B/L atau AWB mengikuti tiga hari kalender.|Eksportir mengecek waktu penyampaian data AWB setelah pesawat berangkat|PPJK akan menyampaikan data B/L setelah kapal meninggalkan pelabuhan
30 hari sejak tanggal PEB|Pembetulan nilai FOB atau jenis valuta nonmigas biasa menggunakan tiga puluh hari sejak PEB.|Nilai FOB mebel kayu perlu dibetulkan karena kekeliruan penyalinan faktur|Jenis valuta ekspor kerajinan harus dibetulkan
`);

 cases(5,0,kiriman,'Bagaimana perlakuan bea masuk kiriman ini sesuai tabel DJBC, tanpa menghitung pajak',`
Pembebasan berdasarkan nilai|Ambang FOB sampai dengan USD 3 berlaku pada kiriman umum meski ongkos kirim menaikkan CIF.|Alat tulis biasa FOB USD 3 dikirim dengan ongkos USD 12|Mainan biasa FOB USD 2 dengan angkut USD 8
Tarif umum 7,5%|Kiriman umum di atas FOB USD 3 sampai dengan USD 1.500 di luar komoditas khusus memakai tarif 7,5%.|Mainan plastik biasa di luar daftar khusus memiliki FOB tepat USD 1.500 dan angkut USD 45|Alat tulis biasa di luar komoditas khusus FOB USD 4
Tarif khusus 15%|Jam tangan, kosmetik dan kelompok barang besi atau baja tertentu masuk kelompok 15%.|Kiriman hanya berisi jam tangan dalam kategori khusus dengan FOB USD 85|Kosmetik dalam kelompok khusus memiliki FOB USD 60
Tarif khusus 25%|Tas, tekstil, alas kaki dan sepeda dalam kelompok khusus dikenai 25%.|Paket sepatu olahraga termasuk kategori alas kaki khusus, FOB USD 110|Tas yang masuk kelompok khusus bernilai FOB USD 36
Tarif sesuai pos MFN|Di atas FOB USD 1.500, penentuan perlu merujuk tarif pos barang tanpa preferensi.|Alat rumah tangga umum bernilai FOB USD 1.501 tanpa fasilitas preferensi|Paket komersial biasa FOB USD 1.800 tanpa preferensi
`);

 cases(6,0,impor,'Dokumen mana yang paling langsung memenuhi kebutuhan tersebut',`
Invoice|Faktur penjual memuat harga, mata uang dan rincian transaksi.|Harga per unit yang dilaporkan meragukan. Petugas ingin melihat rincian tagihan komersial dari penjual|Petugas mencari diskon yang tertulis pada tagihan penjual
Packing list|Daftar kemasan menguraikan isi tiap kemasan, tanda dan kuantitas.|Jumlah total cocok tetapi petugas perlu menemukan karton yang memuat model X dari daftar rincian pengemasan|Petugas memetakan nomor peti terhadap isinya sebelum membuka kemasan
Bill of lading|B/L menjadi dokumen pengangkutan laut.|Nomor kontrak angkut untuk pengiriman kapal peti kemas perlu dicocokkan dengan pos manifes|Tim mencari dokumen angkut laut untuk memeriksa pelabuhan bongkar
Air waybill|AWB menjadi dokumen angkutan udara.|Penerima menelusuri nomor pengiriman kargo dengan penerbangan reguler berdasarkan dokumen pengangkut|Tim mencocokkan dokumen angkut barang yang tiba melalui pesawat kargo
PIB|PIB berisi pernyataan importir dalam pemenuhan kewajiban pabean impor.|Analis ingin memeriksa kode tarif dan nilai yang secara resmi diberitahukan importir untuk impor umum|Tim mencari pernyataan pabean impor untuk dipakai yang disusun berdasarkan dokumen pelengkap
`);
 cases(6,1,impor,'Dokumen atau respons sistem mana yang sesuai',`
Kode billing|Pembayaran pungutan dilakukan dengan identitas tagihan untuk penyetoran.|Importir menyelesaikan seluruh pungutan dengan pembayaran. Bank meminta identitas tagihan elektronik|Perusahaan akan menyetor bea masuk secara tunai melalui kanal pembayaran
Nota Permintaan Jaminan|NPJ digunakan untuk penyelesaian yang mensyaratkan penyerahan jaminan.|Fasilitas mengizinkan penyelesaian seluruh pungutan dengan jaminan. Sistem perlu meminta penyerahannya|Petugas menunggu respons permintaan jaminan atas PIB berfasilitas
SPJM|Surat Pemberitahuan Jalur Merah menandai penetapan jalur merah.|Sistem menetapkan pemeriksaan fisik dan penelitian dokumen sebelum persetujuan. Respons penetapan jalur apa yang dikirim|PPJK mencari surat penetapan jalur yang memulai tenggat dokumen pelengkap pada jalur merah
SPPB|Surat Persetujuan Pengeluaran Barang menjadi dasar pengeluaran biasa setelah syarat dipenuhi.|Pemeriksaan di pelabuhan selesai dan kewajiban dipenuhi. Importir memerlukan persetujuan keluar biasa|Importir jalur hijau menunggu surat persetujuan keluar dari TPS
SPPF|Surat Pemberitahuan Pemeriksaan Fisik dapat menjadi dasar keluar untuk pemeriksaan di lokasi importir.|Pemeriksaan fisik sudah ditetapkan di lokasi importir. Dokumen apa yang memungkinkan pemindahan untuk diperiksa sebelum SPPB|Barang akan keluar khusus untuk pemeriksaan fisik di lokasi importir yang disetujui
`);
 cases(6,2,impor,'Apa yang belum terpenuhi pada PIB biasa tanpa pengecualian',`
Penyelesaian pungutan|Pungutan terutang perlu dibayar atau dijamin sesuai mekanisme.|Kode billing terbit tanpa pembayaran dan tanpa jaminan. Izin serta data angkut sudah lengkap|Perusahaan hanya memasukkan kode tagihan tanpa menyetor atau menjamin bea masuk terutang
Pemenuhan lartas|Perizinan pembatasan impor yang diperiksa di perbatasan harus sesuai dengan barang.|Izin impor wajib hanya mencakup tipe lama. Kiriman tipe baru sudah dibayar dan tercatat di manifes|Persetujuan impor wajib di perbatasan telah kedaluwarsa
Penimbunan minimum|Untuk pendaftaran biasa, sebagian atau seluruh barang harus sudah ditimbun di TPS atau tempat yang dipersamakan.|Sudah ada nomor manifes dan pembayaran, tetapi seluruh muatan masih di kapal tanpa bagian yang ditimbun|Belum satu kemasan pun masuk TPS atau tempat yang dipersamakan
Identitas pemberitahuan angkut|Nomor dan tanggal inward manifest atau pemberitahuan angkut lain diperlukan dalam kondisi umum.|Barang sudah ditimbun tetapi belum memiliki nomor dan tanggal pemberitahuan angkut yang dipersyaratkan|Data pengangkutan belum mendapat nomor dan tanggal padahal barang sudah berada di tempat penimbunan
Kesesuaian dasar penyusunan PIB|PIB harus disusun dari dokumen pelengkap yang sesuai pengiriman terkait.|Nilai untuk PIB disalin dari prakiraan katalog meskipun faktur final transaksi berbeda tersedia|Staf menyusun PIB dari faktur kontrak pengiriman lain dan mengabaikan dokumen yang benar
`);
 cases(6,3,impor,'Ketentuan pelayanan apa yang paling relevan',`
Jalur merah|Fisik dan dokumen diperiksa sebelum persetujuan pengeluaran dalam alur merah.|Setelah seleksi risiko, kemasan akan dibuka dan dokumen diteliti sebelum SPPB. Tentukan jalurnya|Pemeriksa wajib memeriksa fisik dan meneliti dokumen sebelum persetujuan keluar
Jalur hijau|Dalam alur hijau tidak dilakukan penelitian dokumen dan pemeriksaan fisik sebelum SPPB.|Sistem mengizinkan penerbitan SPPB tanpa pemeriksaan fisik dan penelitian dokumen sebelumnya. Identifikasi jalurnya|Persetujuan keluar terbit melalui penjaluran tanpa penelitian dokumen maupun pemeriksaan fisik sebelumnya
PIB berkala|Aliran barang tertentu melalui pipa atau transmisi dapat diajukan secara berkala.|Importir gas yang dikirim terus melalui pipa ingin menggabungkan pelaporan menurut periode|Importir tenaga listrik melalui transmisi memerlukan pelaporan periodik
Perubahan PIB terdaftar|Kesalahan pada PIB yang telah mendapat nomor dapat dimohonkan perubahannya kepada kepala kantor sesuai syarat.|Salah ketik pada PIB diketahui setelah nomor pendaftaran keluar. Tidak ada sengketa penetapan dan syarat perubahan dipenuhi|Kesalahan pencatatan pada PIB bernomor memerlukan permohonan koreksi yang diperbolehkan
Tata cara khusus di luar impor umum|Barang pindahan dan rush handling memiliki pengaturan tersendiri di luar alur umum PMK 190/2022.|Keluarga yang kembali menetap membawa barang pindahan memenuhi kriteria. Petugas memilih dasar prosedur pengeluarannya|Kiriman telah disetujui menggunakan pelayanan segera atau rush handling
`);
 cases(6,4,impor,'Peristiwa apa yang menjadi acuan untuk keputusan ini',`
Pendaftaran PIB|Tarif dan pembebanan yang berlaku saat nomor pendaftaran diberikan menjadi acuan.|Tarif berubah antara kontrak dan pengeluaran. Importir ingin menentukan saat berlakunya tarif pada impor biasa|Ada perubahan pembebanan PDRI antara pemesanan dan pengeluaran dan harus dipilih tanggal acuan
Penerbitan SPJM|Untuk PIB melalui SKP, tenggat dokumen pelengkap jalur merah bertolak dari penerbitan SPJM.|Kantor beroperasi sepanjang minggu. Petugas menentukan titik awal batas dokumen pelengkap PIB elektronik jalur merah|PPJK menghitung batas penyerahan dokumen jalur merah di kantor non-24/7
Penerbitan SPPB|Pengeluaran biasa dari kawasan memerlukan persetujuan pengeluaran.|Pemeriksaan selesai di pelabuhan. Petugas gerbang memerlukan dasar izin keluar biasa, tanpa pemeriksaan di lokasi importir|Importir ingin membawa barang jalur hijau keluar secara normal dari TPS
Pelunasan atau penjaminan|Terbitnya tagihan saja belum membuktikan syarat fiskal telah diselesaikan.|Sebelum mendaftarkan PIB, petugas menguji apakah syarat fiskal telah dipenuhi setelah kode tagihan dibuat|Petugas memeriksa penyelesaian kewajiban fiskal sebagai syarat formal pendaftaran PIB
Pemenuhan izin pembatasan|Barang yang dibatasi tetap perlu memenuhi ketentuan teknis instansi terkait.|Pembayaran dan pemeriksaan sesuai, tetapi persetujuan impor wajib di perbatasan belum ada. Apa penentu yang masih ditunggu|Barang telah sesuai secara fisik namun dokumen perizinan teknis wajib di perbatasan belum sah
`);

 cases(7,0,manifes,'Termasuk kelompok pos manifes mana',`
Impor diselesaikan setempat|Penyelesaian kewajiban impor berlangsung di kantor kedatangan itu sendiri.|Gulungan kain impor dibongkar dan diurus untuk dipakai di kantor pelabuhan kedatangan|Mesin impor dibongkar untuk diselesaikan di kantor tersebut
Impor angkut terus|Barang impor tetap di sarana tanpa pembongkaran di kantor antara.|Kontainer impor untuk kota berikutnya tetap di atas kapal selama singgah|Suku cadang impor tetap di ruang kargo ketika pesawat transit sebelum tujuan impor
Impor angkut lanjut|Barang impor dibongkar lebih dahulu untuk meneruskan perjalanan.|Muatan impor dibongkar di pelabuhan antara lalu dialihkan ke kapal pengumpan menuju kantor tujuan impor|Barang impor dibongkar sebelum diteruskan dengan penerbangan penghubung
Ekspor angkut terus|Barang ekspor tetap berada di sarana selama singgah.|Barang berstatus ekspor dari pelabuhan awal tidak diturunkan ketika kapal singgah di pelabuhan Indonesia berikutnya|Muatan ekspor tetap di pesawat selama persinggahan domestik
Ekspor angkut lanjut|Barang ekspor dibongkar di tempat antara sebelum diangkut lagi.|Kargo ekspor dari daerah dibongkar di pelabuhan penghubung untuk pindah ke kapal luar negeri|Barang berstatus ekspor pindah pesawat melalui pembongkaran di bandara antara
`);
 cases(7,1,manifes,'Dokumen apa yang paling tepat',`
RKSP|Rencana kedatangan menyajikan pemberitahuan pengangkut mengenai sarana yang akan datang.|Agen hendak memberi tahu kantor tentang rencana kedatangan kapalnya, terpisah dari daftar barang|Pengangkut menyiapkan pemberitahuan rencana kedatangan sarana laut
Inward manifest|Manifes masuk merinci barang yang dibawa ketika sarana datang.|Pejabat mencari pemberitahuan seluruh muatan yang masuk disusun menurut pos sebelum bongkar|Kantor memeriksa daftar pos muatan pada penerbangan yang tiba dari luar negeri
Outward manifest|Manifes keluar memerinci muatan untuk keberangkatan.|Agen menggabungkan data sejumlah eksportir menjadi pemberitahuan muatan kapal yang akan berangkat|Pengangkut harus menyampaikan daftar pos barang yang dibawa saat berangkat ke luar negeri
B/L|Pos pengangkutan laut mengacu pada kontrak angkut laut seperti bill of lading.|Satu pos manifes laut perlu dirunut ke dokumen kontrak angkut yang diterbitkan pelayaran|Petugas mencari dokumen kontrak angkut laut yang mendasari satu pos kapal
AWB|Kontrak angkutan udara dicerminkan oleh air waybill.|Untuk satu pos manifes penerbangan, petugas memeriksa dokumen kontrak angkut udara yang mendasarinya|Pengirim menunjukkan dokumen pengangkutan individual dari maskapai kargo
`);
 cases(7,2,manifes,'Apa batas penyampaian paling lambat dalam prosedur umum',`
24 jam sebelum tiba|Pelayaran 24 jam atau lebih mensyaratkan inward manifest paling lambat 24 jam sebelum tiba.|Kapal menempuh rute persis 24 jam. Petugas menghitung batas inward manifest|Inward manifest kapal dengan waktu tempuh 38 jam
Sebelum tiba untuk pelayaran singkat|Pelayaran kurang dari 24 jam mengikuti batas sebelum kedatangan.|Kapal hanya perlu 14 jam untuk menyeberang. Kapan batas inward manifest|Inward manifest kapal dengan waktu tempuh 23 jam 50 menit
Sebelum pesawat tiba|Inward manifest udara wajib disampaikan sebelum saat kedatangan pesawat.|Penerbangan internasional menempuh 11 jam. Maskapai menyiapkan inward manifest|Inward manifest penerbangan kargo lintas negara
Saat kedatangan darat|Untuk sarana darat, inward manifest paling lambat pada saat kedatangan.|Truk lintas negara mengangkut muatan niaga melalui pos batas. Tentukan batas inward manifest|Inward manifest truk di lintas batas darat
Sebelum keberangkatan|Outward manifest harus diserahkan sebelum sarana berangkat.|Muatan ekspor sudah lengkap dan pengangkut menyiapkan outward manifest|Outward manifest kapal yang akan bertolak ke luar daerah pabean
`);
 cases(7,3,manifes,'Peristiwa mana yang menandai saat yang dicari',`
Lego jangkar di pelabuhan|Kapal yang berlabuh dapat dinyatakan tiba saat lego jangkar di perairan pelabuhan.|Kapal lego jangkar di perairan pelabuhan dan baru bersandar esok hari. Kapan pertama kali dianggap datang|Kedatangan kapal yang berlabuh di perairan pelabuhan tanpa sandar
Mendarat di landasan|Kedatangan udara terjadi ketika pesawat mendarat.|Pesawat sudah memasuki ruang udara lebih awal daripada waktu menyentuh landasan. Kapan pesawat dianggap datang|Kedatangan pesawat yang masih harus meluncur ke apron setelah menyentuh landasan
Lepas landas|Keberangkatan udara terjadi ketika pesawat lepas landas.|Pintu kargo telah ditutup tetapi pesawat masih antre di taxiway. Kapan keberangkatan terjadi|Keberangkatan penerbangan internasional setelah antre di landasan
Lepas sandar|Kapal yang langsung berangkat dari dermaga mengacu saat lepas sandar.|Mesin kapal hidup sejak pagi tetapi kapal baru meninggalkan dermaga siang hari tanpa lego jangkar. Tentukan saat keberangkatan|Keberangkatan kapal dari dermaga langsung ke laut lepas
Melintasi pos lintas batas|Untuk perjalanan darat melalui pos lintas batas, perlintasan menjadi acuan.|Truk dari negara tetangga masuk melalui pos lintas batas tanpa persinggahan lain. Tentukan saat kedatangannya|Kedatangan bus niaga internasional yang melalui pos lintas batas darat
`);
 cases(7,4,uuPabean,'Konsep kepabeanan apa yang dimaksud',`
Daerah pabean|Wilayah berlakunya UU Kepabeanan mencakup wilayah RI serta tempat tertentu yang ditetapkan menurut undang-undang.|Petugas harus menentukan ruang berlakunya UU Kepabeanan secara keseluruhan, termasuk daratan dan perairan|Analis menelaah batas wilayah nasional berlakunya hukum pabean
Kawasan pabean|Kawasan berbatas tertentu di pelabuhan, bandara atau tempat lain ditetapkan untuk lalu lintas barang di bawah pengawasan penuh.|Dermaga memiliki batas yang ditetapkan khusus untuk arus impor dan ekspor di bawah pengawasan penuh Bea Cukai|Zona bandara berbatas resmi digunakan untuk lalu lintas barang dengan pengawasan pabean penuh
Kantor pabean|Kantor pabean merupakan tempat pelayanan untuk memenuhi kewajiban pabean.|Pelaku usaha mencari unit kantor DJBC yang melayani pemenuhan kewajiban pabeannya|Perusahaan mendatangi kantor lingkungan DJBC untuk melaksanakan kewajiban pabean
Pos pengawasan pabean|Pos ini dipakai pejabat untuk melakukan pengawasan lalu lintas barang.|Petugas ditempatkan pada pos khusus untuk memantau lalu lintas barang tanpa layanan pengajuan PIB|Tim bertugas di pos pengawasan arus barang perbatasan
Tempat penimbunan sementara|TPS menampung barang sementara di kawasan pabean sambil menunggu pemuatan atau pengeluaran.|Bangunan di kawasan pabean khusus menampung barang impor sementara sebelum pengeluaran|Lapangan dalam kawasan digunakan untuk penimbunan sementara sebelum pemuatan ekspor
`);

 // Soal hitungan memakai data tetap supaya ID dan pembahasan tidak berubah saat dimuat ulang.
 const n=x=>x.toLocaleString('id-ID',{maximumFractionDigits:3});
 const rp=x=>'Rp'+n(x);
 const penumpang=djbc('faq-barang-penumpang');
 function calc(topic,family,ref,unit,prompt,...answers){
   const detail=answers[0][1];
   add(topic,family,ref,prompt,answers.map(([x,reason],i)=>[
     unit==='Rp'?rp(x):unit==='USD'?'USD '+n(x):n(x)+' '+unit,
     i ? reason+' '+detail : reason
   ]));
 }
 for(let i=0;i<5;i++){
   const v=100+20*i, p=25+i, r=15000+250*i;
   calc(2,4,nilai,'USD',`Barang hibah tidak memiliki nilai transaksi. Empat pembanding identik bernilai USD ${v}, ${v+12}, ${v+18}, dan ${v+30}. Selisih tanggal B/L berturut-turut 31, 30, 8, dan 4 hari. Syarat lain dipenuhi. Berapa nilai yang dipilih?`,
    [v+12,`Acuan 31 hari gugur. Nilai terendah dalam jendela ±30 hari adalah USD ${v+12}.`],
    [v,'Nilai termurah ini di luar jendela waktu.'],[v+18,'Tanggal lebih dekat tidak mengalahkan nilai sah yang lebih rendah.'],[v+30,'Tanggal terdekat bukan kriteria tunggal.']);
   calc(2,5,nilai,'USD',`Metode deduksi memakai penjualan domestik sah pada tingkat pertama. Harga USD ${p} laku 34 dan 27 unit, USD ${p+3} laku 59 unit, USD ${p+5} laku 46 unit. Pengurang sah USD 4 per unit. Berapa nilai satuannya setelah deduksi?`,
    [p-4,`Volume gabungan 34 + 27 = 61 terbesar. Dari harga USD ${p} kurangi 4 sehingga tersisa USD ${p-4}.`],
    [p,'Harga satuan ini masih memuat biaya pengurang.'],[p-1,'Transaksi tunggal terbesar tidak mewakili volume gabungan.'],[p+1,'Harga tertinggi tidak menunjukkan kuantitas terbesar.']);
   const a=180+12*i, b=65+3*i, c=12+i, y=a+b-c;
   calc(3,4,kite,'kg',`Rekonsiliasi bahan KITE. Stok awal ${a} kg, penerimaan ${b} kg, retur sah ${c} kg. Ada 40 produk ekspor yang masing-masing memakai 3 kg. Tanpa mutasi lain, berapa saldo buku?`,
    [y-120,`Saldo = ${a} + ${b} − ${c} − (40 × 3) = ${y-120} kg.`],
    [y,'Bahan yang masuk ke produk ekspor belum dikeluarkan.'],[y+c-120,'Retur ke pemasok belum dikurangkan.'],[y-40,'Unit produk dianggap sama dengan kilogram bahan.']);
   const paid=2400000+600000*i, loss=10+i;
   calc(3,5,kite,'Rp',`Dalam simulasi KITE Pengembalian, bea masuk dibayar ${rp(paid)} untuk 600 komponen seragam. Sebanyak ${400+loss} dipakai, tetapi ${loss} di antaranya untuk sampel lokal. Selebihnya terbukti masuk produk yang diekspor. Dengan alokasi proporsional, berapa bea masuk terkait ekspor?`,
    [paid*400/600,`Hanya 400 komponen terkait ekspor. Alokasinya 400/600 × ${rp(paid)} = ${rp(paid*400/600)}.`],
    [paid,'Seluruh pembayaran termasuk stok tersisa ikut dihitung.'],[paid*(400+loss)/600,'Komponen sampel lokal masih ikut dihitung.'],[paid*200/600,'Ini porsi yang tidak terkait ekspor.']);
   const total=60+8*i, t=15+i;
   calc(4,4,ekspor,'unit',`PEB mencantumkan ${total} peti berisi ${t} unit per peti. Kapal hanya mengangkut ${total-4} peti, dua di antaranya masing-masing kurang 3 unit. Berapa selisih kurang terhadap PEB untuk rekonsiliasi short shipment?`,
    [4*t+6,`Empat peti tertinggal dan enam unit kurang pada peti yang dimuat. Selisih = 4 × ${t} + 6 = ${4*t+6} unit.`],
    [4*t,'Kekurangan dalam peti yang dimuat terlewat.'],[4*t+3,'Hanya satu peti tidak penuh yang diperhitungkan.'],[(total-4)*t-6,'Ini jumlah terangkut, bukan selisihnya.']);
   const k=21+i, d=2+i, declared=1200+20*i, delta=6+3*i;
   calc(4,5,ekspor,'kg',`Ekspor udara diberitahukan neto ${n(declared)} kg. Pengangkut menimbang bruto ${n(declared+k*d+10+delta)} kg termasuk ${k} kotak bertara ${d} kg per kotak dan satu palet 10 kg. Berapa kenaikan neto untuk koreksi jumlah dalam PEB?`,
    [delta,`Selisih bruto terhadap neto awal ${k*d+10+delta} kg dikurangi tara ${k*d} kg dan palet 10 kg, tersisa ${delta} kg.`],
    [delta+10,'Palet ikut dihitung sebagai isi.'],[k*d+10+delta,'Bruto langsung dibandingkan dengan neto.'],[declared+delta,'Ini neto akhir, bukan kenaikannya.']);
   const x=620+40*i,z=230+10*i;
   calc(5,1,penumpang,'Rp',`Seorang penumpang umum membawa barang pribadi biasa USD ${x} dan barang titipan komersial USD ${z}. Semua syarat impor dipenuhi. Kurs ${rp(r)}/USD, tarif BM keduanya 10%, pembebasan pribadi USD 500. Berapa BM total tanpa pajak lain?`,
    [(x-500+z)*r/10,`Dasar pribadi USD ${x-500} ditambah seluruh titipan USD ${z}. BM = ${x-500+z} × ${n(r)} × 10% = ${rp((x-500+z)*r/10)}.`],
    [(x-500)*r/10,'Titipan komersial belum dikenai bea masuk.'],[(x+z)*r/10,'Pembebasan atas barang pribadi terlewat.'],[z*r/10,'Kelebihan barang pribadi diabaikan.']);
   calc(5,2,penumpang,'USD',`Dua penumpang umum masing-masing membawa barang pribadi USD ${x} dan USD ${z}. Pembebasan USD 500 per orang per kedatangan. Berapa total nilai yang masih dikenai BM?`,
    [x-500,`Orang pertama melebihi batas sebesar USD ${x-500}. Orang kedua di bawah batas dan sisa haknya tidak dapat dialihkan.`],
    [Math.max(0,x+z-1000),'Penggabungan kuota mengalihkan hak antarorang.'],[x+z-500,'Hanya satu kuota dipakai untuk dua orang.'],[x,'Seluruh barang orang pertama dikenai BM tanpa pengurangan.']);
   const crew=140+20*i;
   calc(5,3,penumpang,'Rp',`Awak sarana pengangkut membeli dua barang pribadi senilai USD 70 dan USD ${crew-70} untuk dibawa masuk permanen. Tarif BM 10% dan kurs ${rp(r)}/USD. Berapa BM setelah pembebasan umum awak, tanpa pajak lain?`,
    [(crew-50)*r/10,`Jumlah USD ${crew} dikurangi hak awak USD 50 sekali. BM = ${crew-50} × ${n(r)} × 10% = ${rp((crew-50)*r/10)}.`],
    [0,'Batas penumpang umum tidak berlaku bagi awak.'],[crew*r/10,'Hak pembebasan awak tidak dipakai.'],[(crew-100)*r/10,'Pembebasan dihitung dua kali karena ada dua barang.']);
   calc(5,4,penumpang,'USD',`Penumpang membawa barang pribadi senilai USD ${z} dan titipan berbayar untuk dijual kembali senilai USD ${x}. Jika hak pribadi USD 500, berapa dasar BM atas titipan setelah memperhitungkan status barang?`,
    [x,`Titipan komersial dikenai atas seluruh USD ${x}. Hak pribadi yang tidak terpakai tidak mengurangi nilai titipan.`],
    [x-500,'Hak pribadi langsung dikurangkan dari barang dagangan.'],[x+z-500,'Selisih hak pribadi dialihkan ke barang dagangan.'],[x+z,'Barang pribadi di bawah batas ikut dihitung.']);
   const fob=120+40*i, freight=20+i*4, ins=4, cif=fob+freight+ins;
   for(const [family,item,rate,alt] of [[5,'mainan plastik biasa di luar kelompok khusus',7.5,15],[6,'jam tangan kategori khusus',15,7.5],[7,'alas kaki kategori khusus',25,7.5]]){
     const cost=cif*r, bm=cost*rate/100;
     calc(5,family,kiriman,'Rp',`Paket berisi ${item}. FOB USD ${fob}, angkut USD ${freight}, premi luar negeri USD ${ins}, kurs ${rp(r)}/USD. Sesuai tabel barang kiriman DJBC, berapa BM sebelum pembulatan tanpa pajak lain?`,
       [bm,`FOB menentukan kelompok nilai. Dasar CIF USD ${cif} × ${n(r)} × ${n(rate)}% menghasilkan ${rp(bm)}.`],
       [cost*alt/100,`Tarif ${n(alt)}% tidak cocok dengan kategori barang.`],[fob*r*rate/100,'FOB dipakai sebagai dasar tanpa ongkos angkut dan premi.'],[(cif-ins)*r*rate/100,'Premi belum dimasukkan dalam CIF.']);
   }
   const [item,qty,cap,unit]=[['sigaret',78,40,'batang'],['cerutu',14,5,'batang'],['MMEA',620,350,'ml'],['tembakau iris',105,40,'gram'],['rokok elektrik cair sistem terbuka',26,15,'ml']][i];
   calc(5,8,kiriman,unit,`Satu kiriman ke satu alamat hanya berisi ${qty} ${unit} ${item}. Menurut batas pembebasan cukai kiriman DJBC, berapa kuantitas yang melampaui batas jika seluruh hak masih tersedia?`,
    [qty-cap,`Batas untuk ${item} adalah ${cap} ${unit}. Selisih = ${qty} − ${cap} = ${qty-cap} ${unit}.`],
    [cap,'Ini batas yang dapat dibebaskan.'],[qty,'Ini jumlah seluruh isi paket.'],[qty+cap,'Batas malah ditambahkan pada kuantitas kiriman.']);
 }

 for(let i=0;i<5;i++){
   const check=(f,unit,...args)=>calc(8,f,impor,unit,...args);
   const m=12+i, b=24+2*i, x=3+i, a=35+3*i, r=15000+250*i;
   check(0,'unit',`Packing list menyebut ${m} palet × ${b} karton × 10 unit. Satu palet tertinggal dan ${x} karton dari palet lain masing-masing hanya berisi 6 unit. Berapa unit diterima?`,
    [(m-1)*b*10-4*x,`Kurangi satu palet dan kekurangan 4 per karton. (${m} − 1) × ${b} × 10 − ${x} × 4 = ${n((m-1)*b*10-4*x)} unit.`],
    [(m-1)*b*10,'Karton parsial dihitung penuh.'],[(m-1)*b*10-6*x,'Enam adalah isi aktual, bukan selisih.'],[m*b*10-4*x,'Palet tertinggal tetap masuk penerimaan.']);
   const gross=2800+125*i, tare=2*b+m*8, net=gross-tare;
   check(1,'kg',`Timbangan mencatat ${n(gross)} kg untuk muatan berisi ${m} palet bertara 8 kg per palet dan total ${b} peti bertara 2 kg per peti. Neto pada PIB ${n(net+x)} kg. Berapa kekurangan neto fisik?`,
    [x,`Tara total = ${m} × 8 + ${b} × 2 = ${tare} kg. Neto aktual ${n(net)} kg, kurang ${x} kg dari PIB.`],
    [tare,'Ini seluruh tara.'],[tare-x,'Bruto dibandingkan langsung dengan neto PIB.'],[net,'Ini berat bersih aktual, bukan kekurangan.']);
   const book=1200+m*10+b*5-a*10, real=book-x;
   check(2,'unit',`Saldo awal 1.200 unit. Gudang menerima ${m} karton isi 10 dan ${b} kotak isi 5 lalu mengeluarkan ${a} karton isi 10. Fisik ${n(real)} unit. Berapa selisih kurang terhadap buku?`,
    [x,`Buku = 1.200 + ${m*10} + ${b*5} − ${a*10} = ${n(book)}. Kurangi fisik ${n(real)} sehingga kurang ${x}.`],
    [book,'Ini saldo sebelum dicocokkan dengan fisik.'],[x+a*10,'Pengeluaran belum dicatat.'],[x+5*b,'Penerimaan kotak isi lima tercatat dua kali.']);
   const end=180+7*i, count=end-100+1, missing=5+i;
   check(3,'nomor',`Daftar peti wajib memuat nomor K100 sampai K${end} inklusif. Hasil pemindaian berisi ${count-2-i} baris. Tiga nomor berbeda masing-masing muncul dua kali, sisanya unik dan seluruhnya berada dalam rentang. Berapa nomor yang belum tercatat?`,
    [missing,`Rentang berisi ${count} nomor. Ada ${count-2-i} − 3 = ${count-missing} nomor unik sehingga ${missing} belum tercatat.`],
    [missing-3,'Baris ganda dianggap nomor unik.'],[missing-1,'Salah satu ujung rentang terlewat.'],[missing+3,'Kedua kemunculan tiap duplikat ikut dibuang.']);
   const l=200+25*i, u=l*4+10*x;
   check(4,'liter',`Faktur memuat 1.600 liter. Fisik terdiri dari 4 drum isi ${l} liter dan ${x*20} botol masing-masing 500 ml. Berapa volume yang belum ditemukan?`,
    [1600-u,`Botol berisi ${10*x} liter dan drum ${l*4} liter. Kekurangan 1.600 − ${n(u)} = ${1600-u} liter.`],
    [1600-4*l,'Botol belum dihitung.'],[1600-4*l-20*x,'Setiap botol dianggap berisi satu liter.'],[u,'Ini total fisik, bukan kekurangan.']);
   const price=120+5*i, dif=2*x;
   check(5,'USD',`Invoice merinci ${b} unit tipe A seharga USD ${price} dan ${m} tipe B seharga USD 80. Fisik menunjukkan ${dif} unit yang tercatat sebagai B sebenarnya A. Jika harga satuan diterima, berapa kenaikan nilai barang?`,
    [dif*(price-80),`Jumlah tetap. Tambahan hanya selisih harga ${dif} × (${price} − 80) = USD ${dif*(price-80)}.`],
    [dif*price,'Nilai B lama belum dikurangkan.'],[dif*80,'Ini nilai B yang digantikan.'],[0,'Jumlah unit sama, namun komposisi nilai berubah.']);
   const sample=[20,25,40,50,100][i], bad=2+i;
   check(6,'unit',`Dari 200 karton isi ${b} unit, pemeriksa membuka ${sample} karton. Sebanyak ${bad} karton hanya berisi ${b-3} unit dan satu karton lain berisi ${b+1} unit. Lainnya dalam sampel sesuai. Berapa selisih kurang bersih yang benar-benar teramati?`,
    [bad*3-1,`Kurang ${bad} × 3 diimbangi satu unit berlebih. Selisih bersih sampel ${bad*3-1} unit tanpa ekstrapolasi.`],
    [bad*3,'Kelebihan satu unit belum diperhitungkan.'],[bad*3+1,'Selisih absolut dijumlah, bukan dinetokan.'],[(bad*3-1)*200/sample,'Proyeksi ke seluruh lot bukan temuan aktual.']);
   const packets=90+i*8, handled=30+i, double=4+i;
   check(7,'karton',`Dari ${packets} karton, tim A mengecek ${handled} dan tim B mengecek ${handled+6}. Sebanyak ${double} karton diperiksa keduanya. Berapa karton belum diperiksa?`,
    [packets-2*handled-6+double,`Yang diperiksa unik = ${handled} + ${handled+6} − ${double} = ${2*handled+6-double}. Sisa ${packets-2*handled-6+double} karton.`],
    [packets-2*handled-6,'Pemeriksaan ganda dihitung dua kali.'],[packets-2*handled-6-double,'Irisan justru dikurangkan lagi dari sisa.'],[2*handled+6-double,'Ini karton yang sudah diperiksa.']);
   const pair=240+i*24, singles=pair*2-x*2;
   check(8,'pasang',`Dokumen menyebut ${pair} pasang sepatu. Terdapat ${singles} sepatu lepas, terdiri atas ${singles/2+3} kiri dan sisanya kanan. Semua berukuran sama. Berapa kekurangan pasangan lengkap?`,
    [x+3,`Kanan hanya ${singles/2-3} sehingga maksimal terbentuk ${singles/2-3} pasang. Kekurangan ${pair} − ${singles/2-3} = ${x+3} pasang.`],
    [x,'Membagi dua total mengabaikan ketimpangan kiri dan kanan.'],[x-3,'Jumlah sisi yang lebih banyak tidak menentukan pasangan lengkap.'],[singles/2-3,'Ini jumlah pasangan yang bisa dibentuk.']);
   const q=360+i*60, hold=14+i;
   check(9,'unit',`Manifes satu lot mencatat ${q} unit. Catatan bongkar pertama ${q/2}, kedua ${q/3}, dan ketiga ${q/6-x}. Sebanyak ${hold} unit dari bongkar kedua masih dalam pemeriksaan. Berapa kekurangan bongkar, terlepas dari izin keluar?`,
    [x,`Total bongkar ${q/2} + ${q/3} + ${q/6-x} = ${q-x}. Unit dalam pemeriksaan sudah dibongkar. Selisih ${x}.`],
    [x+hold,'Unit dalam pemeriksaan disamakan dengan belum dibongkar.'],[q/6,'Bongkar ketiga belum dihitung.'],[hold,'Status pemeriksaan bukan selisih manifes.']);

   const duty=(f,stem,...answers)=>calc(9,f,nilai,'Rp',stem+' Hitung BM saja tanpa pembulatan.',...answers);
   const fob=2200+200*i, freight=240+20*i, ins=40+i*4, cif=fob+freight+ins, base=cif*r;
   duty(0,`Faktur FOB USD ${n(fob)}, angkut internasional USD ${freight}, dan asuransi luar negeri USD ${ins}. Truk setelah pelabuhan impor ditagih terpisah USD 80. Kurs ${rp(r)}/USD dan tarif 10%.`,
    [base/10,`CIF = ${fob} + ${freight} + ${ins} = USD ${n(cif)}. BM = CIF × ${n(r)} × 10% = ${rp(base/10)}.`],
    [(base+80*r)/10,'Angkut domestik pascaimpor yang terpisah ikut ditambahkan.'],[fob*r/10,'Angkut dan asuransi internasional diabaikan.'],[(cif-ins)*r/10,'Premi luar negeri belum masuk.']);
   const old=fob*r, newValue=(fob+200)*r;
   duty(1,`PIB awal memakai CIF USD ${fob} dan tarif 5%. Koreksi akhir menetapkan CIF USD ${fob+200} dan tarif 10%. Kurs tetap ${rp(r)}/USD. Berapa tambahan BM terhadap yang telah dibayar?`,
    [newValue/10-old/20,`BM akhir ${rp(newValue/10)} dikurangi pembayaran awal ${rp(old/20)} = ${rp(newValue/10-old/20)}.`],
    [newValue/10,'Ini tagihan bruto yang baru.'],[old/20,'Hanya dampak kenaikan tarif atas nilai lama dihitung.'],[200*r/10,'Hanya koreksi CIF yang diperhitungkan.']);
   const mold=6000+1200*i, part=mold/6;
   duty(2,`CIF faktur USD ${fob} belum memuat cetakan senilai USD ${mold} yang dipasok gratis pembeli. Alokasikan merata pada 1.200 unit, kiriman ini 200 unit. Kurs ${rp(r)}/USD dan tarif 5%.`,
    [(fob+part)*r/20,`Assist = ${mold} × 200/1.200 = USD ${n(part)}. BM = (${fob} + ${part}) × ${n(r)} × 5% = ${rp((fob+part)*r/20)}.`],
    [fob*r/20,'Cetakan gratis tetap bernilai bagi proses produksi.'],[(fob+mold)*r/20,'Seluruh cetakan dibebankan ke satu kiriman.'],[part*r/20,'Hanya bagian cetakan yang dikenai tarif.']);
   const lic=fob*0.05;
   duty(3,`Harga barang CIF USD ${fob} belum termasuk royalti wajib terkait barang sebesar 5% dari CIF faktur sebagai syarat penjualan. Kurs ${rp(r)}/USD dan tarif BM 15%. Berapa BM setelah penyesuaian?`,
    [(fob+lic)*r*15/100,`Royalti USD ${lic} ditambahkan ke CIF. BM = ${fob+lic} × ${n(r)} × 15% = ${rp((fob+lic)*r*15/100)}.`],
    [old*15/100,'Royalti yang disyaratkan belum ditambahkan.'],[old*20/100,'Persentase royalti langsung dijumlahkan dengan tarif.'],[lic*r*15/100,'Hanya royalti yang menjadi dasar hitung.']);
   const val=1000000*(24+i*4), partA=val*3/4;
   duty(4,`Nilai pabean total ${rp(val)} terbagi menurut rasio nilai A dan B sebesar 3 banding 1. Tarif A 5% dan B 15%. Berapa total BM dua pos?`,
    [val*3/40,`A = ${rp(partA)} × 5%, B = ${rp(val-partA)} × 15%. Jumlahnya ${rp(val*3/40)}.`],
    [val/10,'Rata-rata tarif sederhana mengasumsikan nilai kedua pos sama.'],[val/8,'Bobot nilai A dan B tertukar.'],[val/20,'Tarif A diterapkan pada seluruh nilai.']);
   const specific=1800+i*200;
   duty(5,`Tarif spesifik simulasi ${rp(specific)} per kg neto. Terdapat ${m} peti dengan bruto masing-masing 85 kg dan tara 5 kg. CIF seluruhnya ${rp(val)}. Berapa pungutannya?`,
    [specific*m*80,`Neto ${m} × (85 − 5) = ${m*80} kg. Kalikan ${rp(specific)} menjadi ${rp(specific*m*80)}.`],
    [specific*m*85,'Berat kemasan ikut dipungut.'],[specific*(m*85-5),'Tara dikurangi hanya sekali.'],[specific*m,'Peti dijadikan satuan, padahal tarif per kilogram.']);
   duty(6,`Total CIF ${rp(val)}. Sebesar 25% nilai memperoleh pembebasan penuh, sisanya dikenai BM 10%. Berapa BM yang masih dibayar?`,
    [val*3/40,`Porsi kena BM = 75% × ${rp(val)}. Pungutan = ${rp(val*3/40)} setelah tarif 10%.`],
    [val/40,'Yang dihitung justru BM yang dibebaskan.'],[val/10,'Fasilitas diabaikan.'],[partA,'Ini dasar yang belum dikenai tarif.']);
   const cfr=fob+freight;
   duty(7,`Harga CFR USD ${cfr} sudah memuat angkut USD ${freight}. Asuransi ditutup di Indonesia dengan bukti objektif yang memenuhi syarat senilai USD ${ins}. Kurs ${rp(r)}/USD, tarif 10%.`,
    [cfr*r/10,`Premi dalam daerah pabean dengan bukti yang sah diperhitungkan nol. BM = ${cfr} × ${n(r)} × 10% = ${rp(cfr*r/10)}.`],
    [base/10,'Premi domestik yang memenuhi ketentuan ikut ditambahkan.'],[(cfr+freight)*r/10,'Angkut dalam CFR dihitung dua kali.'],[old/10,'Angkut dikeluarkan meski diperlukan untuk CIF.']);
   const lower=val/20;
   duty(8,`Satu pos bernilai ${rp(val)} awalnya dihitung 12,5%. Dalam skenario ini seluruh syarat tarif preferensi 5% kemudian dinyatakan terpenuhi. Berapa selisih penghematan BM?`,
    [val/8-lower,`Selisih tarif 7,5 poin persentase. Penghematan = ${rp(val/8)} − ${rp(lower)} = ${rp(val/8-lower)}.`],
    [lower,'Ini kewajiban setelah preferensi.'],[val/8,'Ini kewajiban sebelum preferensi.'],[val*175/1000,'Tarif dijumlahkan, padahal yang dicari selisih.']);
   const extra=120+i*20;
   duty(9,`Harga faktur CIF USD ${fob}. Pembeli juga membayar biaya pengepakan USD ${extra} yang belum masuk faktur dan angkut lokal terpisah setelah impor USD 60. Kurs pabean ${rp(r)}/USD, kurs bank ${rp(r+500)}/USD, tarif 10%.`,
    [(fob+extra)*r/10,`Tambahkan pengepakan, abaikan angkut pascaimpor yang terpisah. BM = ${fob+extra} × kurs pabean ${n(r)} × 10% = ${rp((fob+extra)*r/10)}.`],
    [(fob+extra)*(r+500)/10,'Kurs bank dipakai alih-alih kurs pabean.'],[old/10,'Biaya pengepakan belum dimasukkan.'],[(fob+extra+60)*r/10,'Biaya lokal setelah impor ikut dimasukkan.']);
 }
})();
