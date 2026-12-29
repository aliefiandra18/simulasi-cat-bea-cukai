'use strict';
// Istilah | kepanjangan atau terjemahan | penjelasan | bentuk lain
const kamusSKB=(()=>{
 const rows=`
SKB|Seleksi Kompetensi Bidang|Tahap seleksi untuk menilai kemampuan yang berkaitan dengan bidang jabatan.
CAT|Computer Assisted Test|Ujian berbantuan komputer. Dalam latihan ini, komputer mengacak soal dan menghitung skor objektif.
DJBC|Direktorat Jenderal Bea dan Cukai|Unit Kementerian Keuangan yang melayani dan mengawasi kegiatan kepabeanan dan cukai.|Bea Cukai
DJP|Direktorat Jenderal Pajak|Unit Kementerian Keuangan yang mengelola administrasi perpajakan, termasuk data wajib pajak.
RI|Republik Indonesia|Nama resmi negara Indonesia.
AS|Amerika Serikat|Dalam istilah dolar AS, singkatan ini menyatakan negara penerbit mata uang.
USD|United States dollar|Dolar Amerika Serikat. Untuk mengubah jumlah USD ke rupiah, kalikan dengan kurs rupiah per USD.
UU|Undang-Undang|Peraturan yang menjadi dasar hukum, misalnya UU Kepabeanan.
PMK|Peraturan Menteri Keuangan|Aturan tingkat menteri yang antara lain menjabarkan tata cara pelayanan kepabeanan dan cukai.
FAQ|Frequently Asked Questions|Kumpulan pertanyaan yang sering diajukan beserta jawaban ringkasnya.
Community protector|Pelindung masyarakat|Peran DJBC dalam mencegah masuknya barang yang dapat membahayakan masyarakat.
Trade facilitator|Fasilitator perdagangan|Peran DJBC dalam memperlancar arus barang yang mematuhi ketentuan.|Trade fasilitator
Industrial assistance|Dukungan bagi industri|Pendampingan atau fasilitas agar industri dalam negeri lebih mampu bersaing.
Revenue collector|Pemungut penerimaan negara|Peran menghimpun penerimaan seperti bea masuk, bea keluar dan cukai.
ZEE|Zona Ekonomi Eksklusif|Wilayah laut tempat negara pantai memiliki hak tertentu. Dalam konteks daerah pabean, perhatikan tempat tertentu yang ditetapkan, bukan seluruh ZEE.
Daerah pabean|Wilayah berlakunya UU Kepabeanan|Cakupannya meliputi darat, perairan dan udara Indonesia serta tempat tertentu di ZEE dan landas kontinen.
Kawasan pabean|Area khusus di bawah pengawasan penuh Bea Cukai|Contohnya area berbatas tertentu di pelabuhan atau bandara untuk lalu lintas barang.
TPS|Tempat Penimbunan Sementara|Bangunan atau lapangan untuk menampung barang sementara di kawasan pabean sambil menunggu pemuatan atau pengeluaran.
PPJK|Pengusaha Pengurusan Jasa Kepabeanan|Badan usaha yang menerima kuasa untuk mengurus kewajiban pabean importir atau eksportir.
NIB|Nomor Induk Berusaha|Identitas pelaku usaha dalam sistem perizinan berusaha. Periksa juga fungsi dan akses kepabeanannya.
NPWP|Nomor Pokok Wajib Pajak|Identitas wajib pajak untuk administrasi perpajakan.
TDP|Tanda Daftar Perusahaan|Bukti pendaftaran perusahaan. Dalam konteks soal registrasi, NIB dapat menjalankan fungsi ini.
API|Angka Pengenal Importir|Identitas untuk kegiatan impor. Dalam konteks kepabeanan, API merujuk pada pengenal importir.
OSS|Online Single Submission|Sistem perizinan berusaha terintegrasi secara elektronik untuk mengurus antara lain NIB.
INSW|Indonesia National Single Window|Sistem terintegrasi untuk pengurusan dan pertukaran data ekspor, impor serta logistik.
LNSW|Lembaga National Single Window|Lembaga yang mengelola sistem Indonesia National Single Window.
INTR|Indonesia National Trade Repository|Layanan informasi untuk menelusuri klasifikasi, tarif serta syarat larangan atau pembatasan barang.
Lartas|Larangan dan/atau pembatasan|Ketentuan yang melarang atau mensyaratkan izin untuk barang tertentu. Periksa jenis, spesifikasi dan cakupan izin.
SKP|Sistem Komputer Pelayanan|Sistem elektronik yang memproses pemberitahuan pabean dan memberikan respons kepada pengguna jasa.
PIB|Pemberitahuan Impor Barang|Pernyataan data impor kepada Bea Cukai. Antara lain berisi jenis barang, nilai dan penghitungan pungutan.|BC 2.0
PEB|Pemberitahuan Ekspor Barang|Pernyataan data ekspor, seperti jumlah, jenis barang, dan nilai yang diberitahukan eksportir.|BC 3.0
SPJM|Surat Pemberitahuan Jalur Merah|Pemberitahuan bahwa impor masuk jalur merah. Perhatikan waktu penerbitannya saat menghitung tenggat dokumen pelengkap.
SPPB|Surat Persetujuan Pengeluaran Barang|Persetujuan untuk mengeluarkan barang impor setelah persyaratan dipenuhi. Bukti bayar saja belum sama dengan SPPB.
SPPF|Surat Pemberitahuan Pemeriksaan Fisik|Pemberitahuan pemeriksaan fisik barang. Dalam kondisi khusus, pemeriksaan dapat dilakukan di lokasi importir.
NPJ|Nota Permintaan Jaminan|Permintaan agar pengguna jasa menyerahkan jaminan atas kewajiban tertentu.
Billing|Tagihan pembayaran|Kode billing mengidentifikasi tagihan yang akan dibayar. Penerbitan kode belum membuktikan pembayaran.
Rush handling|Pelayanan segera|Prosedur khusus untuk mempercepat pengeluaran barang tertentu yang memerlukan penanganan segera.
SPTNP|Surat Penetapan Tarif dan/atau Nilai Pabean|Penetapan pejabat atas tarif atau nilai pabean barang impor yang dapat mengubah jumlah pungutan.
SPPBK|Surat Penetapan Perhitungan Bea Keluar|Penetapan mengenai perhitungan bea keluar atas barang ekspor. Perhatikan huruf K terakhir agar tidak tertukar dengan SPPB.
SPBL|Surat Penetapan Barang Larangan dan Pembatasan|Menunjukkan penetapan terkait ketentuan larangan atau pembatasan atas barang.
SPSA|Surat Penetapan Sanksi Administrasi|Surat yang menetapkan sanksi administrasi, misalnya denda di bidang kepabeanan.
STCK-1|Surat Tagihan di Bidang Cukai|Surat untuk menagih kewajiban cukai seperti kekurangan pembayaran, denda atau bunga. Bedakan tanggal diterima dan tanggal diterbitkan.|STCK
BKC|Barang Kena Cukai|Barang dengan karakteristik tertentu yang dikenai cukai menurut undang-undang, antara lain hasil tembakau.
NPPBKC|Nomor Pokok Pengusaha Barang Kena Cukai|Izin untuk menjalankan kegiatan usaha tertentu di bidang cukai. Kewajiban bergantung pada jenis kegiatan dan pengecualian yang berlaku.
MMEA|Minuman yang Mengandung Etil Alkohol|Kelompok minuman yang mengandung etanol. Kadar dan jenis kegiatan usaha relevan saat memeriksa izin.
EA|Etil Alkohol|Etanol, salah satu jenis barang kena cukai. Bedakan etanol sebagai bahan dengan minuman yang mengandung etanol.
BBM|Bahan Bakar Minyak|Contohnya bensin dan solar. Beberapa ketentuan ekspor membedakan BBM dari barang umum.
KITE|Kemudahan Impor Tujuan Ekspor|Fasilitas untuk mendukung produksi berorientasi ekspor. Pada skema pengembalian, bea masuk sudah dibayar saat impor.
IKM|Industri Kecil dan Menengah|Kelompok usaha industri berskala kecil dan menengah yang dapat memperoleh skema KITE khusus bila memenuhi syarat.
IT Inventory|Information Technology (teknologi informasi) · Inventory (persediaan)|Sistem pencatatan persediaan berbasis teknologi informasi untuk menelusuri mutasi bahan dan keterkaitannya dengan dokumen pabean.|IT
Gudang Berikat|Tempat penimbunan berikat untuk penyimpanan|Barang impor dapat ditimbun dan menjalani kegiatan tertentu seperti penyortiran atau pengemasan kembali sesuai izin.
Kawasan Berikat|Tempat penimbunan berikat untuk pengolahan|Barang ditimbun untuk diolah atau digabungkan sebelum hasilnya dikeluarkan sesuai ketentuan fasilitas.
Kitting|Penggabungan menjadi satu set|Beberapa komponen berbeda disatukan menjadi satu paket, misalnya alat dan suku cadang dalam satu kit servis.
Impor sementara|Pemasukan untuk jangka waktu tertentu|Barang masuk untuk tujuan tertentu dan direncanakan diekspor kembali. Identitas barang serta batas izin perlu diperiksa.
RKSP|Rencana Kedatangan Sarana Pengangkut|Pemberitahuan pengangkut tentang rencana kedatangan kapal atau sarana lain kepada kantor pabean.|BC 1.0
BC 1.1|Dokumen manifes sarana pengangkut|Daftar rincian barang yang diangkut saat sarana datang atau berangkat. BC adalah singkatan dari Bea Cukai.
BC 1.2|Pemberitahuan pengangkutan barang impor antarwilayah kantor pabean|Digunakan untuk mengangkut barang impor dari kawasan pabean satu kantor menuju TPS di kawasan pabean kantor lain.
BC|Bea Cukai|Awalan kode dokumen kepabeanan. Angka setelah BC membedakan jenis dokumen.
Inward manifest|Manifes kedatangan|Daftar barang di atas sarana pengangkut yang datang. Data tiap pengiriman muncul dalam pos manifes.|Inward
Outward manifest|Manifes keberangkatan|Daftar barang yang diangkut saat sarana berangkat. Dokumen ini dapat dipakai untuk mencocokkan realisasi ekspor.|Outward
Manifest|Manifes atau daftar muatan|Rincian barang yang diangkut, disusun menurut dokumen pengangkutan. Satu sarana dapat membawa banyak kiriman.|Manifes
B/L|Bill of Lading|Dokumen angkutan laut yang memuat rincian pengiriman. Gunakan untuk mencocokkan pengiriman dengan pos manifes laut.|Bill of lading
AWB|Air Waybill|Dokumen pengangkutan udara. Nomornya membantu menelusuri kiriman kargo pesawat.|Air waybill,Airway bill
CN|Consignment Note|Dokumen pengiriman barang antara pengirim dan penyelenggara pos. Dapat menjadi pemberitahuan pabean kiriman sesuai ketentuan.|Consignment note
Invoice|Faktur komersial|Tagihan dari penjual. Cari harga satuan, jumlah harga, diskon dan mata uang transaksi di sini.|Commercial invoice
Packing list|Daftar kemasan|Merinci isi, jumlah, berat dan penandaan kemasan. Cocokkan nomor peti dengan isi fisik.
Short shipment|Terangkut sebagian|Jumlah barang yang benar-benar dimuat lebih sedikit dari pemberitahuan. Contohnya 18 dari 20 peti berhasil naik kapal.
Voyage|Pelayaran|Nomor voyage membedakan satu perjalanan kapal dari perjalanan lain oleh kapal yang sama.
Flight|Penerbangan|Nomor flight menandai penerbangan tertentu, bukan nomor dokumen barang.
Apron|Pelataran pesawat|Area bandara untuk parkir, pemuatan atau pembongkaran pesawat.
Taxiway|Jalur penghubung pesawat di darat|Jalur pesawat menuju atau meninggalkan landasan. Berada di jalur ini belum berarti sudah lepas landas.
Angkut terus|Perjalanan berlanjut tanpa bongkar|Barang tetap di sarana pengangkut saat singgah di tempat antara.|Diangkut terus
Angkut lanjut|Perjalanan berlanjut setelah bongkar|Barang dibongkar dahulu di tempat antara sebelum diteruskan ke tujuan.|Diangkut lanjut
BM|Bea Masuk|Pungutan negara atas barang impor. Jika tarif berupa persentase, kalikan tarif dengan nilai pabean.|Bea masuk
Bea keluar|Pungutan atas ekspor tertentu|Tidak semua barang ekspor dikenai bea keluar. Periksa komoditas dan ketentuan yang berlaku.
PDRI|Pajak Dalam Rangka Impor|Kelompok pajak terkait impor seperti PPN, PPnBM dan PPh impor sesuai ketentuan. Hitung terpisah dari bea masuk.
PPN|Pajak Pertambahan Nilai|Pajak atas konsumsi barang atau jasa kena pajak yang juga dapat dipungut saat impor.
PPnBM|Pajak Penjualan atas Barang Mewah|Pajak tambahan untuk kelompok barang kena pajak tertentu yang tergolong mewah.
PPh|Pajak Penghasilan|Dalam konteks impor, pemungutan PPh dapat menjadi bagian dari pajak dalam rangka impor.
FOB|Free on Board|Penjual menyerahkan barang di atas kapal di pelabuhan muat. Untuk hitungan soal, ongkos angkut internasional dan asuransi belum termasuk.
CFR|Cost and Freight|Harga barang dan angkutan sampai pelabuhan tujuan sudah termasuk. Periksa biaya asuransi secara terpisah.
CIF|Cost, Insurance and Freight|Nilai yang mencakup harga barang, asuransi dan ongkos angkut hingga pelabuhan tujuan. Jangan tambahkan komponen yang sudah termasuk.
Cost|Biaya atau harga barang|Komponen harga barang dalam istilah CFR dan CIF.
Freight|Ongkos angkut|Biaya pengiriman barang. Bedakan angkutan sampai pelabuhan impor dari angkutan domestik setelahnya.
Insurance|Asuransi|Perlindungan terhadap risiko selama pengiriman. Premi adalah biaya yang dibayarkan untuk perlindungan ini.
Ad valorem|Berdasarkan nilai|Tarif berupa persentase dari nilai barang. Contoh, 5% dari Rp2 juta menghasilkan pungutan Rp100 ribu.
Tarif spesifik|Tarif per satuan fisik|Nominal tetap dikali jumlah satuan. Contoh, Rp2.000 per kilogram dikalikan berat dalam kilogram.
Nilai pabean|Dasar penghitungan bea masuk|Dalam kasus impor dengan tarif persentase, periksa nilai transaksi, penyesuaian yang berlaku dan komponen CIF.
Kurs|Nilai tukar mata uang|Gunakan kurs pabean yang diberikan dalam soal untuk mengubah valuta asing ke rupiah.
Assist|Pasokan dari pembeli untuk produksi|Barang atau jasa tertentu dari pembeli yang diberikan gratis atau dengan harga dikurangi untuk produksi barang impor, misalnya cetakan. Nilainya bisa dialokasikan ke barang yang dihasilkan.
Proceeds|Bagian hasil penjualan untuk penjual|Bagian hasil penjualan kembali atau pemakaian barang impor yang mengalir ke penjual dan dapat memengaruhi nilai pabean.
Royalti|Pembayaran atas penggunaan hak|Periksa apakah lisensi terkait barang impor dan wajib dibayar sebagai syarat jual beli.
Deduksi|Penentuan nilai dari harga jual domestik|Mulai dari harga jual satuan yang memenuhi syarat, lalu kurangi komponen yang diizinkan.
Komputasi|Penentuan nilai dari biaya produksi|Menggunakan data biaya bahan dan pembuatan, laba, biaya umum serta komponen terkait sesuai ketentuan.
Fallback|Metode pengulangan|Jika metode sebelumnya tidak dapat dipakai, prinsip metode penilaian diterapkan kembali secara lebih fleksibel sesuai ketentuan.
ASEAN|Association of Southeast Asian Nations|Perhimpunan Bangsa-Bangsa Asia Tenggara. Anggotanya menggunakan nomenklatur tarif regional AHTN.
HS|Harmonized System|Sistem internasional pengelompokan barang sampai enam digit. Kode empat digit disebut pos.
AHTN|ASEAN Harmonised Tariff Nomenclature|Pengelompokan tarif bersama ASEAN yang merinci kode HS sampai delapan digit.
BTKI|Buku Tarif Kepabeanan Indonesia|Acuan klasifikasi barang dan pembebanan tarif di Indonesia. Mulai dari identifikasi barang yang sebenarnya.
KUMHS|Ketentuan Umum untuk Menginterpretasi Harmonized System|Aturan untuk menentukan klasifikasi barang dengan membaca uraian pos, catatan dan kaidah interpretasi secara berurutan.
Heading|Pos tarif|Kelompok empat digit pada HS. Dua digit pertama menunjukkan babnya.
Supplementary Explanatory Notes|Catatan Penjelasan Tambahan|Referensi teknis untuk menjelaskan cakupan subpos AHTN tertentu.
MFN|Most Favoured Nation|Tarif umum yang berlaku jika tidak menggunakan perlakuan tarif khusus seperti preferensi perjanjian perdagangan.
Bruto|Berat kotor|Berat barang beserta kemasannya.
Tara|Berat kemasan|Selisih antara berat kotor dan berat bersih. Perhatikan apakah tara berlaku per peti atau seluruh kiriman.
Neto|Berat bersih|Berat isi tanpa kemasan. Hitung dengan mengurangi bruto dengan tara.|Netto
Rekonsiliasi|Pencocokan data|Bandingkan dua sumber, misalnya daftar kemasan dan hitungan fisik, lalu jelaskan setiap selisih.
`;
 const entries=rows.trim().split('\n').map(line=>{
   const [name,full,meaning,aliases='']=line.split('|');
   const terms=[name,...aliases.split(',').filter(Boolean)];
   const patterns=terms.map(term=>new RegExp('(?:^|[^A-Za-z0-9])'+term.replaceAll('.','\\.')+'(?=$|[^A-Za-z0-9])',term===term.toUpperCase()?'':'i'));
   return {name,full,meaning,terms,patterns};
 }).sort((a,b)=>a.name.localeCompare(b.name,'id'));
 function relevant(q,done){
   const text=[q.prompt,...q.choices.flatMap(c=>done?[c.label,c.reason]:[c.label])].join(' ');
   return entries.filter(entry=>entry.patterns.some(p=>p.test(text)));
 }
 function search(s){
   const normalize=x=>x.toLowerCase().replace(/[^A-Za-z0-9]/g,'');
   const needle=normalize(s);
   if(!needle)return entries;
   const rank=e=>e.terms.some(t=>normalize(t)===needle)?0:e.terms.some(t=>normalize(t).startsWith(needle))?1:normalize(e.full).includes(needle)?2:3;
   return entries.filter(e=>[...e.terms,e.full,e.meaning].some(x=>normalize(x).includes(needle))).sort((a,b)=>rank(a)-rank(b));
 }
 return {entries,relevant,search};
})();
