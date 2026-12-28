const questions = [
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Importir mempersoalkan penetapan nilai pabean. Surat diterima perusahaan beberapa hari setelah tanggal penetapan. Menurut ketentuan umum keberatan kepabeanan, batas pengajuannya adalah ...",
    "choices": [
      {
        "label": "60 hari sejak tanggal penetapan",
        "reason": "Tanggal penetapan menjadi titik awal keberatan kepabeanan."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Ini acuan keberatan cukai."
      },
      {
        "label": "60 hari sejak surat diterima importir",
        "reason": "Perbedaan tanggal penerimaan tidak menggeser acuan penetapan tersebut."
      },
      {
        "label": "60 hari sejak permohonan keberatan diterima",
        "reason": "Itu jangka penyelesaian oleh Direktur Jenderal."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Sebuah produk dianggap merugikan kesehatan. Untuk menentukan apakah petugas dapat langsung memungut cukai, langkah analisis paling tepat adalah ...",
    "choices": [
      {
        "label": "Pungut hanya jika produk berasal dari luar negeri",
        "reason": "Barang produksi domestik juga dapat dikenai cukai."
      },
      {
        "label": "Tetapkan cukai karena satu karakteristik sudah ada",
        "reason": "Karakteristik kebijakan saja belum menetapkan jenis yang dipungut."
      },
      {
        "label": "Tentukan cukai dari besarnya bea masuk",
        "reason": "Bea masuk tidak menentukan sendiri status barang kena cukai."
      },
      {
        "label": "Periksa ciri dan penetapan jenis barangnya",
        "reason": "Alasan pengendalian perlu dihubungkan dengan dasar penetapan jenis barang."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Peralatan dikirim sebagai hibah murni tanpa transaksi jual beli. Metode apa yang pertama diteliti setelah nilai transaksi barang itu sendiri tidak dapat digunakan?",
    "choices": [
      {
        "label": "Metode pengulangan",
        "reason": "Pengulangan menjadi pilihan terakhir setelah metode sebelumnya tidak dapat diterapkan."
      },
      {
        "label": "Metode deduksi",
        "reason": "Metode ini berada setelah pembanding identik dan serupa dalam urutan normal."
      },
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Serupa dipertimbangkan setelah pembanding identik tidak tersedia atau tidak memenuhi syarat."
      },
      {
        "label": "Nilai transaksi barang identik",
        "reason": "Barang identik menempati urutan berikutnya dalam hierarki metode."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Penyelenggara ingin memasukkan barang untuk pameran sementara. Mana yang paling sesuai dengan syarat identifikasi saat ekspor kembali?",
    "choices": [
      {
        "label": "Kopi sampel yang akan diseduh untuk tamu",
        "reason": "Barang dikonsumsi selama acara."
      },
      {
        "label": "Cat yang akan dihabiskan saat demonstrasi",
        "reason": "Cat habis digunakan sehingga tidak dapat kembali sebagai barang yang sama."
      },
      {
        "label": "Kain yang diolah menjadi pakaian untuk dijual",
        "reason": "Kain berubah bentuk menjadi produk yang berbeda."
      },
      {
        "label": "Mesin demonstrasi bernomor seri yang akan dikirim kembali",
        "reason": "Identitas unit dapat diperiksa sebelum dan sesudah pameran."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor umum melalui laut direncanakan tanggal 20. Barang masuk kawasan pemuatan tanggal 18. Tanpa pengecualian, kapan jendela penyampaian PEB?",
    "choices": [
      {
        "label": "Mulai tanggal 13 sampai sebelum barang masuk kawasan tanggal 18",
        "reason": "Tujuh hari dihitung mundur dari perkiraan ekspor. Batas akhirnya mengikuti pemasukan barang."
      },
      {
        "label": "Mulai tanggal 11 sampai sebelum tanggal 18",
        "reason": "Tanggal 11 memakai pemasukan kawasan sebagai dasar awal."
      },
      {
        "label": "Mulai setelah masuk kawasan sampai tanggal 20",
        "reason": "Urutannya terbalik untuk prosedur umum."
      },
      {
        "label": "Mulai tanggal 13 sampai sesaat sebelum kapal berangkat tanggal 20",
        "reason": "Batas akhir ini melewati pemasukan ke kawasan."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket umum di luar komoditas khusus memiliki FOB tepat USD 1.500 dan CIF USD 1.570. Tarif mana yang sesuai dalam ringkasan DJBC?",
    "choices": [
      {
        "label": "7,5% karena FOB masih termasuk batas atas kelompok umum",
        "reason": "Kelompok tarif umum mencakup FOB sampai dengan 1.500."
      },
      {
        "label": "Bebas bea masuk karena harga tidak melebihi USD 1.500",
        "reason": "Pembebasan nilai rendah memiliki ambang jauh lebih kecil."
      },
      {
        "label": "Tarif pos biasa karena CIF melebihi USD 1.500",
        "reason": "Kriteria kelompok nilainya FOB, bukan CIF."
      },
      {
        "label": "10% atas selisih USD 1.000",
        "reason": "Ini mencampur aturan penumpang dengan barang kiriman."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin impor membatasi tipe pompa P10. Invoice dan PIB menulis P10, tetapi pelat unit menyebut P10-X. Tindakan awal yang paling dapat dipertanggungjawabkan adalah ...",
    "choices": [
      {
        "label": "Nyatakan pelanggaran pidana berdasarkan akhiran X",
        "reason": "Perbedaan penamaan memerlukan verifikasi teknis dan bukti tambahan."
      },
      {
        "label": "Cek varian X terhadap izin dan catat temuan",
        "reason": "Perlu dipastikan apakah varian X tercakup dalam izin."
      },
      {
        "label": "Ganti tipe di faktur mengikuti pelat unit",
        "reason": "Perubahan sepihak merusak jejak pemeriksaan dan tidak memperluas izin."
      },
      {
        "label": "Terima karena dua dokumen konsisten",
        "reason": "Kesesuaian antardokumen belum menjawab perbedaan fisik."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Importir memberi kuasa kepada perusahaan pengurusan jasa kepabeanan (PPJK). Siapa yang mewakili importir dalam penyelesaian pemberitahuan berdasarkan kuasa itu?",
    "choices": [
      {
        "label": "Pengangkut yang menyusun manifes",
        "reason": "Pelaporan muatan tidak otomatis memberi kuasa mewakili importir."
      },
      {
        "label": "Pengelola tempat penimbunan sementara",
        "reason": "Pengelola menangani penimbunan, bukan kuasa dalam kasus ini."
      },
      {
        "label": "Pejabat yang meneliti pemberitahuan",
        "reason": "Pejabat memeriksa pengajuan dari pihak pengguna jasa."
      },
      {
        "label": "PPJK penerima kuasa",
        "reason": "Ruang tugasnya ditentukan oleh kuasa pengurusan kewajiban pabean."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Catatan gudang menunjukkan saldo awal 320 unit, penerimaan 780 dan pengeluaran 650 unit. Fisik tersisa 440 unit. Bagaimana hasil rekonsiliasi?",
    "choices": [
      {
        "label": "Fisik lebih 10 unit",
        "reason": "Arah perbandingan terbalik."
      },
      {
        "label": "Fisik kurang 10 unit",
        "reason": "Saldo buku 320 + 780 − 650 = 450. Fisik hanya 440."
      },
      {
        "label": "Saldo sesuai karena arus bersih positif",
        "reason": "Kenaikan stok tidak menjamin saldo buku sama dengan fisik."
      },
      {
        "label": "Fisik lebih 310 unit",
        "reason": "Saldo awal 320 diabaikan dari perhitungan."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Kapal asing baru memasuki daerah pabean Indonesia dengan muatan yang akan dibongkar di Lampung. Peristiwa mana yang menandai barang mulai diperlakukan sebagai barang impor menurut ketentuan umum?",
    "choices": [
      {
        "label": "Saat barang masuk daerah pabean",
        "reason": "Batas daerah pabean menentukan saat barang diperlakukan sebagai impor."
      },
      {
        "label": "Saat PIB memperoleh nomor",
        "reason": "Pendaftaran adalah peristiwa administrasi tersendiri."
      },
      {
        "label": "Saat peti kemas diturunkan",
        "reason": "Pembongkaran berlangsung setelah kapal masuk."
      },
      {
        "label": "Saat SPPB terbit",
        "reason": "Persetujuan pengeluaran terjadi pada tahap pelayanan berikutnya."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Perusahaan KITE Pembebasan mengimpor bahan pengemas untuk produksi ekspor yang disetujui. Kombinasi fiskal dan kewajiban manakah yang tepat di tahap impor?",
    "choices": [
      {
        "label": "Pungutan hanya ditunda sampai barang masuk gudang biasa",
        "reason": "Gudang biasa tidak menjelaskan fasilitas yang diberikan."
      },
      {
        "label": "Bea masuk bebas, PPN dan PPnBM tidak dipungut, ada jaminan",
        "reason": "Bahan pengemas tercakup dalam skema sesuai persyaratan fasilitas."
      },
      {
        "label": "Bea masuk dibebaskan dan jaminan diganti dengan pesanan pembeli",
        "reason": "Pesanan ekspor tidak menggantikan jaminan yang dipersyaratkan."
      },
      {
        "label": "Bea masuk dibayar dahulu lalu otomatis kembali saat bahan tiba",
        "reason": "Pengembalian terkait realisasi ekspor dan tidak otomatis saat pemasukan."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB USD 1.250, angkut USD 210, premi luar negeri USD 40. Kurs Rp15.600 per USD dan tarif 7,5%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp1.462.500",
        "reason": "Dasar hanya FOB 1.250 sehingga angkut dan premi terlewat."
      },
      {
        "label": "Rp2.340.000",
        "reason": "Ini hasil memakai tarif 10% atas CIF."
      },
      {
        "label": "Rp1.708.200",
        "reason": "Dasar 1.460 belum memasukkan premi USD 40."
      },
      {
        "label": "Rp1.755.000",
        "reason": "CIF 1.500 × 15.600 × 0,075 = 1.755.000."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Pemegang NPPBKC importir minuman mengandung etil alkohol juga menyalurkan minuman yang ia impor. Apa ketentuan spesifik yang dijelaskan DJBC?",
    "choices": [
      {
        "label": "Izin penyalur cukup diganti bukti pembayaran bea masuk",
        "reason": "Bukti pungutan impor berbeda fungsinya dari izin kegiatan cukai."
      },
      {
        "label": "NPPBKC importir itu mencakup penyaluran tadi",
        "reason": "Skema ini mencakup penyaluran MMEA yang diimpor sendiri."
      },
      {
        "label": "Ia wajib mengganti statusnya menjadi pengusaha pabrik",
        "reason": "Kegiatan disebut hanya impor dan distribusi."
      },
      {
        "label": "Statusnya otomatis meliputi produksi segala jenis BKC",
        "reason": "Perluasan yang dijelaskan terbatas pada penyaluran terkait."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli barang FOB USD 2.000. Ia membayar angkut USD 150 dan pengepakan ekspor USD 50 di luar harga. Asuransi ditutup di Indonesia dengan bukti objektif senilai USD 20. Berapa nilai pabean dalam USD?",
    "choices": [
      {
        "label": "2.220",
        "reason": "Premi domestik ikut dijumlahkan padahal syarat nilai nol dipenuhi."
      },
      {
        "label": "2.170",
        "reason": "Premi dimasukkan, tetapi biaya pengepakan terlewat."
      },
      {
        "label": "2.150",
        "reason": "Biaya pengepakan pembeli di luar harga belum ditambahkan."
      },
      {
        "label": "2.200",
        "reason": "Tambahkan angkut dan pengepakan. Asuransi domestik yang memenuhi syarat dianggap nol."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Packing list berisi 16 peti × 8 kotak × 12 unit. Pemeriksaan menunjukkan 15 peti penuh dan satu peti berisi 6 kotak penuh serta satu kotak berisi 9 unit. Selisih fisik terhadap catatan adalah ...",
    "choices": [
      {
        "label": "Kurang 24 unit",
        "reason": "Sembilan unit yang masih ada pada kotak ketujuh diabaikan."
      },
      {
        "label": "Kurang 12 unit",
        "reason": "Satu kotak hilang dihitung, tetapi selisih tiga unit terlewat."
      },
      {
        "label": "Kurang 15 unit",
        "reason": "Peti terakhir seharusnya 96, aktual 72 + 9 = 81. Kekurangan 15."
      },
      {
        "label": "Kurang 3 unit",
        "reason": "Hanya kekurangan dalam kotak terbuka yang dihitung. Satu kotak penuh juga hilang."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Dua eksportir akan membetulkan nilai FOB, satu untuk minyak bumi dan satu untuk kopi. Keduanya dihitung sejak tanggal PEB. Pasangan batasnya adalah ...",
    "choices": [
      {
        "label": "Minyak bumi 30 hari, kopi 45 hari",
        "reason": "Kelompok yang mendapat waktu lebih panjang tertukar."
      },
      {
        "label": "Keduanya 30 hari",
        "reason": "Batas ini melewatkan ketentuan khusus minyak bumi."
      },
      {
        "label": "Keduanya 3 hari",
        "reason": "Batas tiga hari terkait sejumlah perubahan fisik atau pengangkutan."
      },
      {
        "label": "Minyak bumi 45 hari, kopi 30 hari",
        "reason": "Nilai FOB minyak, gas dan BBM mendapat rentang khusus 45 hari."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean naik dari Rp36 juta menjadi Rp40 juta. Tarif turun dari 10% menjadi 7,5%. Bagaimana perubahan bea masuk?",
    "choices": [
      {
        "label": "Turun Rp900.000",
        "reason": "Ini memakai selisih tarif pada dasar lama tanpa mengubah nilai."
      },
      {
        "label": "Turun Rp600.000",
        "reason": "Nilai awal 3,6 juta dan nilai akhir 3 juta."
      },
      {
        "label": "Naik Rp400.000",
        "reason": "Ini memakai tarif lama 10% pada kenaikan nilai saja."
      },
      {
        "label": "Naik Rp600.000",
        "reason": "Besar selisih benar, tetapi arah terbalik."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Jaminan keberatan mengikuti masa minimum dan periode klaim standar. Pasangan periode mana yang tepat?",
    "choices": [
      {
        "label": "60 hari sejak tanda terima, klaim 30 hari setelah jaminan berakhir",
        "reason": "Dua masa itu memiliki titik awal berbeda."
      },
      {
        "label": "Penjaminan 90 hari tanpa masa klaim tersendiri",
        "reason": "Menjumlahkan hari menghilangkan fungsi dua periode yang berbeda."
      },
      {
        "label": "Penjaminan 60 hari dan klaim 30 hari bersamaan sejak tanda terima",
        "reason": "Masa klaim dihitung setelah berakhirnya jaminan."
      },
      {
        "label": "Penjaminan 30 hari sejak penetapan, klaim 60 hari kemudian",
        "reason": "Durasi dan titik awal penjaminan tertukar."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Seorang penumpang umum tiba dengan dua barang pribadi biasa dari luar negeri senilai USD 380 dan USD 270. Keduanya memenuhi syarat pembebasan. Berapa dasar pengenaan bea masuk setelah pembebasan?",
    "choices": [
      {
        "label": "USD 650",
        "reason": "Angka ini masih mencakup bagian yang dibebaskan."
      },
      {
        "label": "USD 0",
        "reason": "Mengurangi jatah penuh dari setiap barang menggandakan fasilitas."
      },
      {
        "label": "USD 15",
        "reason": "Ini setara hasil tarif 10% atas kelebihan, bukan dasarnya."
      },
      {
        "label": "USD 150",
        "reason": "Total 650 dikurangi jatah 500 satu kali untuk kedatangan itu."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sebuah pabrik menyampaikan PIB melalui sistem elektronik. SPJM diterbitkan Jumat di kantor yang tidak beroperasi 24/7. Senin hari kerja pertama berikutnya. Kapan batas penyampaian dokumen pelengkap menurut alur DJBC?",
    "choices": [
      {
        "label": "Selasa pukul 12.00",
        "reason": "Senin sudah menjadi hari kerja pertama setelah Jumat."
      },
      {
        "label": "Senin pada jam yang sama dengan penerbitan SPJM",
        "reason": "Batasnya pukul 12.00, tidak mengikuti jam penerbitan."
      },
      {
        "label": "Sabtu pukul 12.00",
        "reason": "Ini hitungan hari berikutnya untuk kantor 24/7."
      },
      {
        "label": "Senin pukul 12.00",
        "reason": "Kantor selain 24/7 memakai hari kerja berikutnya dengan batas tengah hari."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pemohon hendak mencabut keberatan yang sedang diproses. Kondisi waktu yang harus dipastikan lebih dulu adalah ...",
    "choices": [
      {
        "label": "Berkas baru dapat dicabut setelah 60 hari",
        "reason": "Tidak ada kewajiban menunggu demikian untuk kondisi yang ditanyakan."
      },
      {
        "label": "Keberatan belum diputus Direktur Jenderal",
        "reason": "Pencabutan dapat diajukan selama belum diputus, dengan persyaratan yang berlaku."
      },
      {
        "label": "Penetapan semula harus sudah berusia satu tahun",
        "reason": "Umur penetapan satu tahun bukan syarat pencabutan ini."
      },
      {
        "label": "Keputusan sudah keluar tetapi belum dibaca pemohon",
        "reason": "Waktu membaca tidak mengubah fakta keputusan sudah diberikan."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Perusahaan hendak membatalkan ekspor atas PEB terdaftar. Fakta mana yang menghalangi pembatalan menurut prosedur umum DJBC?",
    "choices": [
      {
        "label": "Barang telah memperoleh nomor pendaftaran PEB",
        "reason": "Nomor pendaftaran justru merupakan kondisi yang dibahas prosedur ini."
      },
      {
        "label": "Barang sedang ditegah unit pengawasan",
        "reason": "Penegahan menjadi pengecualian terhadap jalur pembatalan biasa."
      },
      {
        "label": "Pelayaran dibatalkan tanpa outward manifest",
        "reason": "Ada ketentuan titik awal pelaporan untuk kasus tersebut."
      },
      {
        "label": "Pembeli menarik pesanan sebelum kapal berangkat",
        "reason": "Pembatalan pesanan dapat menjadi alasan komersial, bukan penegahan."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Dalam satu pengiriman, kapal dijadwalkan tiba, membawa berbagai muatan, dan akan membongkar satu peti milik pabrik. Dokumen pengangkut untuk memberitahukan rencana kedatangannya adalah ...",
    "choices": [
      {
        "label": "RKSP",
        "reason": "RKSP memberi tahu kantor pabean tentang rencana tiba sebelum sarana pengangkut datang."
      },
      {
        "label": "PIB",
        "reason": "Importir menggunakannya untuk pemberitahuan impor."
      },
      {
        "label": "Inward manifest",
        "reason": "Manifes kedatangan berfokus pada daftar muatan yang diangkut."
      },
      {
        "label": "Outward manifest",
        "reason": "Dokumen ini mengikuti keberangkatan sarana pengangkut."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Penumpang umum membawa barang pribadi biasa senilai USD 920. Kurs latihan Rp15.000 per USD. Dengan ketentuan umum pembebasan dan tarif penumpang, berapa bea masuk saja?",
    "choices": [
      {
        "label": "Rp1.380.000",
        "reason": "Tarif diterapkan ke seluruh 920 tanpa mengurangi pembebasan."
      },
      {
        "label": "Rp750.000",
        "reason": "Tarif justru dikenakan pada bagian 500 yang dibebaskan."
      },
      {
        "label": "Rp630.000",
        "reason": "Kelebihan 420 × 15.000 × 10% menghasilkan 630.000."
      },
      {
        "label": "Rp6.300.000",
        "reason": "Ini nilai kelebihan dalam rupiah sebelum penerapan tarif."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Perusahaan menerima surat tagihan cukai dan ingin mengajukan keberatan. Acuan waktu yang tepat adalah ...",
    "choices": [
      {
        "label": "60 hari sejak penetapan",
        "reason": "Ini acuan pengajuan keberatan kepabeanan."
      },
      {
        "label": "30 hari sejak tanggal pembuatan surat",
        "reason": "Pembuatan dan penerimaan dapat jatuh pada tanggal berbeda."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Keberatan cukai memakai tanggal penerimaan surat tagihan."
      },
      {
        "label": "60 hari sejak permohonan diterima",
        "reason": "Jangka tersebut mengatur pemberian keputusan oleh otoritas."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Izin impor sementara diberikan untuk delapan bulan. Proyek diperkirakan selesai bulan kesebelas. Apa tindakan tepat selama izin masih berlaku?",
    "choices": [
      {
        "label": "Tunggu sampai akhir tahun pertama karena semua izin otomatis setahun",
        "reason": "Satu tahun merupakan batas awal maksimum, bukan durasi setiap izin."
      },
      {
        "label": "Ajukan perpanjangan sebelum masa izin habis",
        "reason": "Masa izin aktual mengikat walaupun jangka maksimum lebih panjang."
      },
      {
        "label": "Ganti pengguna agar hitungan izin mulai lagi",
        "reason": "Perubahan pengguna tidak memperbarui izin otomatis."
      },
      {
        "label": "Cukup sampaikan rencana setelah bulan kesebelas",
        "reason": "Pemberitahuan setelah kedaluwarsa melewatkan waktu pengajuan."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Untuk menelusuri selisih harga dan isi karton K-19 secara berurutan, pasangan bukti awal paling langsung adalah ...",
    "choices": [
      {
        "label": "Packing list dan invoice",
        "reason": "Urutan ini menukar fungsi utama kedua dokumen."
      },
      {
        "label": "Invoice dan packing list",
        "reason": "Harga tagihan ada di faktur dan rincian kemasan ditelusuri melalui daftar pengepakan."
      },
      {
        "label": "Manifes dan nomor billing",
        "reason": "Daftar muatan dan kode bayar tidak merinci transaksi per karton."
      },
      {
        "label": "Bill of lading dan invoice",
        "reason": "Dokumen angkutan laut tidak menjadi sumber utama harga jual."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Harga CFR USD 2.400 sudah mencakup angkut USD 200. Premi luar negeri terpisah USD 60. Kurs Rp15.000 dan tarif 5%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp1.695.000",
        "reason": "Angkut dikurangi dari CFR sehingga dasar tinggal 2.260 setelah premi."
      },
      {
        "label": "Rp1.845.000",
        "reason": "CIF 2.460 × 15.000 × 5%. Angkut telah masuk CFR."
      },
      {
        "label": "Rp1.995.000",
        "reason": "Angkut 200 ditambahkan lagi ke CFR dan premi."
      },
      {
        "label": "Rp1.800.000",
        "reason": "CFR digunakan tanpa premi 60."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Eksportir menyadari salah nama badan hukum setelah PEB terdaftar. Perlakuan apa yang sesuai dengan daftar pembatasan pembetulan PEB?",
    "choices": [
      {
        "label": "Gunakan 45 hari bila komoditas minyak",
        "reason": "Ketentuan khusus itu menyangkut FOB dan valuta."
      },
      {
        "label": "Gunakan tiga hari sejak keberangkatan",
        "reason": "Tenggat khusus pengangkutan tidak mengizinkan perubahan nama eksportir."
      },
      {
        "label": "Nama eksportir dikecualikan dari pembetulan biasa",
        "reason": "DJBC mencantumkan nama dan identitas eksportir dalam daftar pengecualian."
      },
      {
        "label": "Gunakan tenggat 30 hari untuk mengganti nama",
        "reason": "Batas umum tidak membuka perubahan atas unsur yang dikecualikan."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Empat kandidat pembanding barang identik memiliki syarat lain yang sama. Barang yang dinilai dikirim melalui laut. Mana yang layak menurut syarat tanggal dan moda dalam FAQ DJBC?",
    "choices": [
      {
        "label": "Udara, tanggal AWB tepat pada hari acuan",
        "reason": "Tanggal cocok, tetapi moda berbeda."
      },
      {
        "label": "Laut, tanggal B/L 28 hari sesudah B/L acuan",
        "reason": "Masih dalam rentang 30 hari dan menggunakan moda sama."
      },
      {
        "label": "Laut, tanggal B/L 31 hari sebelumnya",
        "reason": "Melewati batas rentang 30 hari."
      },
      {
        "label": "Udara, tanggal AWB 10 hari sebelumnya",
        "reason": "Kedekatan tanggal tidak mengatasi perbedaan moda."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Barang dimuat di kapal yang akan berangkat ke luar daerah pabean. Pengirim membuktikan bahwa barang itu akan dibongkar di pelabuhan Indonesia lain. Bukti apa yang paling relevan untuk pengecualian dari anggapan telah diekspor?",
    "choices": [
      {
        "label": "NPWP pembeli dalam negeri",
        "reason": "Domisili pembeli belum menunjukkan lokasi pembongkaran."
      },
      {
        "label": "Invoice yang menggunakan mata uang rupiah",
        "reason": "Valuta tidak membuktikan pelabuhan bongkar."
      },
      {
        "label": "Pemberitahuan pabean tujuan bongkar domestik",
        "reason": "Tujuan bongkar di dalam daerah pabean harus dapat dibuktikan melalui pemberitahuan tersebut."
      },
      {
        "label": "Bukti kapal berbendera Indonesia",
        "reason": "Bendera kapal tidak menentukan tujuan akhir barang."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Pabrik ingin membuktikan bahan impor tertentu dipakai untuk produk yang sudah diekspor. Rangkaian data paling kuat adalah ...",
    "choices": [
      {
        "label": "Dokumen impor dan laporan omzet tahunan",
        "reason": "Omzet tidak merinci aliran bahan per produksi."
      },
      {
        "label": "Invoice ekspor dan sertifikat pabrik",
        "reason": "Keduanya belum menunjukkan bahan apa yang dipakai."
      },
      {
        "label": "Katalog produk dan pesanan calon pembeli",
        "reason": "Rencana penjualan belum membuktikan realisasi ekspor."
      },
      {
        "label": "Bukti impor, mutasi stok, konversi dan bukti ekspor",
        "reason": "Rangkaian ini menelusuri hubungan bahan, pemakaian, hasil dan pengeluaran."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar kemasan memuat nomor K001 sampai K120. Pemeriksaan menemukan 120 label, tetapi K047 muncul dua kali dan K048 tidak ada. Apa simpulan paling tepat?",
    "choices": [
      {
        "label": "Total cocok, kode kemasan berbeda",
        "reason": "Ada duplikasi dan nomor hilang yang perlu ditelusuri pada barang terkait."
      },
      {
        "label": "Kiriman pasti lebih satu karton",
        "reason": "Kode ganda bisa disebabkan kesalahan pelabelan."
      },
      {
        "label": "Kiriman pasti kurang satu karton",
        "reason": "Ketiadaan satu kode belum membuktikan kekurangan fisik."
      },
      {
        "label": "Semua sesuai karena total 120 label",
        "reason": "Pemeriksaan jumlah saja melewatkan anomali identitas."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Dua paket memiliki FOB sama USD 60. Paket A buku yang memenuhi kategori khusus dan B sepatu yang termasuk alas kaki dalam tabel DJBC. Urutan tarif bea masuk sesuai tabel tersebut adalah ...",
    "choices": [
      {
        "label": "0% dan 15%",
        "reason": "Buku tepat, tetapi alas kaki masuk kelompok 25%."
      },
      {
        "label": "15% dan 25%",
        "reason": "Alas kaki tepat, tetapi buku dalam kategori ini bertarif nol."
      },
      {
        "label": "7,5% dan 7,5%",
        "reason": "Tarif umum mengabaikan jenis komoditas kedua paket."
      },
      {
        "label": "0% dan 25%",
        "reason": "Buku dan alas kaki berada di dua kelompok pengecualian berbeda."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membayar bea masuk Rp2.700.000 dengan tarif 7,5%. Kurs Rp15.000 per USD. Berapa CIF yang menjadi dasar?",
    "choices": [
      {
        "label": "USD 2.400",
        "reason": "Bagi 2.700.000 dengan 0,075 lalu bagi Rp36 juta dengan 15.000."
      },
      {
        "label": "USD 3.600",
        "reason": "Hasil ini menggunakan tarif 5%."
      },
      {
        "label": "USD 180",
        "reason": "Ini hanya konversi nilai bea masuk ke dolar."
      },
      {
        "label": "USD 1.800",
        "reason": "Hasil ini menggunakan tarif 10%."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto 24 peti tercatat 1.500 kg. Berat tiap peti kosong 4 kg. Di luar peti terdapat empat palet masing-masing 6 kg yang juga tertimbang. Berapa neto barang?",
    "choices": [
      {
        "label": "1.620 kg",
        "reason": "Tara ditambah ke bruto yang sudah mencakup kemasan."
      },
      {
        "label": "1.404 kg",
        "reason": "Hanya berat peti dikurangi."
      },
      {
        "label": "1.476 kg",
        "reason": "Hanya berat palet dikurangi."
      },
      {
        "label": "1.380 kg",
        "reason": "Total tara 24 × 4 + 4 × 6 = 120 kg. Kurangi dari 1.500."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tagihan CIF USD 4.000 belum memuat royalti USD 200 yang berkaitan dengan barang dan wajib dibayar sebagai syarat jual beli. Angkut USD 300 sudah termasuk CIF. Dasar nilai pabean menjadi ...",
    "choices": [
      {
        "label": "USD 4.500",
        "reason": "Angkut USD 300 terhitung dua kali."
      },
      {
        "label": "USD 4.000",
        "reason": "Royalti wajib yang belum termuat terabaikan."
      },
      {
        "label": "USD 4.300",
        "reason": "Angkut ditambahkan lagi sementara royalti terlewat."
      },
      {
        "label": "USD 4.200",
        "reason": "Tambahkan royalti yang memenuhi syarat satu kali ke CIF."
      }
    ],
    "key": 3,
    "family": 0
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dua PIB elektronik mendapat SPJM pada Sabtu pukul 18.00. Kantor X beroperasi 24/7 dan Y hanya Senin–Jumat. Senin hari kerja. Pasangan tenggat dokumen yang tepat adalah ...",
    "choices": [
      {
        "label": "Keduanya Senin pukul 12.00",
        "reason": "Kantor X tetap beroperasi pada Minggu."
      },
      {
        "label": "X Minggu pukul 12.00, Y Senin pukul 12.00",
        "reason": "X memakai hari berikutnya, Y memakai hari kerja berikutnya."
      },
      {
        "label": "Keduanya Minggu pukul 12.00",
        "reason": "Hitungan ini mengabaikan karakter kantor Y."
      },
      {
        "label": "X Minggu pukul 18.00, Y Senin pukul 18.00",
        "reason": "Jam terbit tidak menjadi patokan jam berakhirnya tenggat."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Pabrik menyelesaikan produksi barang kena cukai pada tanggal 5, mengeluarkannya untuk pasar domestik tanggal 9, lalu pengecer menjual tanggal 15. Dalam pola umum tanpa fasilitas, kapan pengenaan mulai berlaku dan kapan pelunasan?",
    "choices": [
      {
        "label": "Tanggal 5 dan 9",
        "reason": "Pengenaan saat selesai dibuat, pelunasan umum ketika keluar dari pabrik."
      },
      {
        "label": "Tanggal 9 dan 9",
        "reason": "Pengeluaran adalah tahap pelunasan, sedangkan barang sudah selesai dibuat lebih dulu."
      },
      {
        "label": "Tanggal 5 dan 15",
        "reason": "Penjualan eceran bukan acuan pelunasan umum pabrik."
      },
      {
        "label": "Tanggal 9 dan 15",
        "reason": "Kedua peristiwa telah digeser ke tahap distribusi."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Pita pada satu bungkus rokok benar-benar asli dan baru. Jenis rokok cocok, tetapi identitas pabrik pemilik pita berbeda dari pabrik pengguna. Indikasi paling spesifik adalah ...",
    "choices": [
      {
        "label": "Pita bekas",
        "reason": "Pita disebut baru dan belum digunakan."
      },
      {
        "label": "Pita palsu",
        "reason": "Keaslian telah dikonfirmasi dalam kasus."
      },
      {
        "label": "Salah personalisasi",
        "reason": "Ketidaksesuaian terletak pada pihak yang menggunakan pita."
      },
      {
        "label": "Salah peruntukan",
        "reason": "Jenis produk telah dinyatakan sesuai."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket kosmetik dalam rentang tarif khusus memiliki FOB USD 100, angkut USD 18 dan asuransi USD 2. Kurs Rp16.000 per USD. Hitung bea masuk dengan tarif khusus kosmetik pada tabel DJBC.",
    "choices": [
      {
        "label": "Rp144.000",
        "reason": "Ini memakai tarif umum 7,5% meski kosmetik dikecualikan."
      },
      {
        "label": "Rp288.000",
        "reason": "CIF 120 × 16.000 × 15% = 288.000."
      },
      {
        "label": "Rp480.000",
        "reason": "Tarif 25% diperuntukkan bagi kelompok lain seperti alas kaki."
      },
      {
        "label": "Rp240.000",
        "reason": "Tarif 15% hanya dikalikan FOB tanpa angkut dan asuransi."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Dari 100 peti yang diberitahukan, 88 terangkut dan 12 tertinggal. Untuk pembetulan jumlah akibat short shipment, batas mana yang relevan?",
    "choices": [
      {
        "label": "3 hari sejak tanggal invoice",
        "reason": "Tanggal invoice tidak menjadi acuan pembetulan ini."
      },
      {
        "label": "30 hari sejak nomor pendaftaran PEB",
        "reason": "Ini titik awal ketentuan umum, bukan kasus terangkut sebagian."
      },
      {
        "label": "30 hari sejak keberangkatan sarana pengangkut",
        "reason": "Muatan terangkut sebagian memiliki titik awal khusus."
      },
      {
        "label": "45 hari sejak PEB",
        "reason": "Batas itu menyangkut data tertentu pada ekspor minyak, gas dan BBM."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Penyelesaian pungutan atas satu PIB dilakukan sebagian dengan pembayaran dan sebagian dengan penyerahan jaminan. Pasangan respons yang sesuai adalah ...",
    "choices": [
      {
        "label": "Kode billing dan SPJM",
        "reason": "SPJM berkaitan dengan pemeriksaan jalur merah."
      },
      {
        "label": "SPPB dan Nota Permintaan Jaminan",
        "reason": "SPPB merupakan persetujuan keluar dan tidak berfungsi sebagai kode bayar."
      },
      {
        "label": "Billing dan Nota Permintaan Jaminan",
        "reason": "Billing untuk bagian yang dibayar, NPJ untuk bagian yang dijamin."
      },
      {
        "label": "SPJM dan SPPB",
        "reason": "Keduanya berkaitan dengan pelayanan, tetapi tidak memuat pasangan instrumen penyelesaian tersebut."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang membawa 24 jam tangan pesanan pelanggan untuk dijual kembali. Nilai total USD 460. Apa langkah pertama yang paling tepat?",
    "choices": [
      {
        "label": "Pakai tarif kiriman karena barang berupa jam tangan",
        "reason": "Barang dibawa penumpang dan tidak dikirim melalui jasa kiriman."
      },
      {
        "label": "Tinjau sebagai barang untuk dijual kembali",
        "reason": "Penjualan kembali membuat batas pribadi tidak dapat langsung diterapkan."
      },
      {
        "label": "Bagi nilai dengan jumlah pelanggan untuk menerapkan pembebasan",
        "reason": "Pelanggan di rumah tidak menjadi penumpang pada kedatangan tersebut."
      },
      {
        "label": "Beri pembebasan karena nilainya di bawah USD 500",
        "reason": "Kategori pribadi harus dipastikan sebelum memakai ambang itu."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Barang kena cukai impor masuk daerah pabean tanggal 2 dan diimpor untuk dipakai tanggal 8. Tanpa fasilitas khusus, urutan peristiwa cukai yang benar adalah ...",
    "choices": [
      {
        "label": "Pengenaan tanggal 2, pelunasan tanggal 8",
        "reason": "Pemasukan dan impor untuk dipakai adalah dua peristiwa yang dibedakan UU."
      },
      {
        "label": "Mulai dikenai tanggal 8, dilunasi saat penjualan",
        "reason": "Penjualan eceran bukan titik pelunasan umum barang impor."
      },
      {
        "label": "Mulai dikenai dan dilunasi tanggal 2",
        "reason": "Masuk daerah pabean saja belum menunjukkan tahap impor untuk dipakai."
      },
      {
        "label": "Mulai dikenai dan dilunasi tanggal 8",
        "reason": "Pengenaan telah dimulai saat masuk tanggal 2."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai transaksi tiga barang identik telah memenuhi semua persyaratan sebesar USD 96, USD 98 dan USD 103 per unit. Iklan daring menunjukkan USD 90. Nilai mana yang dipakai?",
    "choices": [
      {
        "label": "USD 96",
        "reason": "Ambil nilai paling rendah dari pembanding yang memenuhi syarat."
      },
      {
        "label": "USD 90",
        "reason": "Harga iklan belum memenuhi syarat sebagai transaksi pembanding."
      },
      {
        "label": "USD 98",
        "reason": "Nilai tengah tidak didahulukan atas nilai terendah yang sah."
      },
      {
        "label": "USD 103",
        "reason": "Nilai tertinggi tidak dipilih hanya untuk memperbesar pungutan."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Sebuah alat memperoleh izin impor sementara untuk penelitian di lokasi A. Pengguna ingin memindahkan alat ke B untuk proyek lain. Apa yang harus dipastikan sebelum perpindahan?",
    "choices": [
      {
        "label": "Perubahan alamat pada faktur pemasok",
        "reason": "Faktur tidak mengubah keputusan izin impor sementara."
      },
      {
        "label": "Nomor seri masih dapat dibaca sehingga izin lama selalu cukup",
        "reason": "Identifikasi unit tidak menghapus ketentuan lokasi."
      },
      {
        "label": "Persetujuan Bea Cukai atas perubahan yang diperlukan",
        "reason": "Lokasi dan tujuan penggunaan terikat pada izin yang diberikan."
      },
      {
        "label": "Jaminan dinaikkan tanpa permohonan perubahan",
        "reason": "Penyesuaian uang jaminan tidak memberikan izin pindah."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Pada pemeriksaan mesin, nomor seri barang cocok dengan invoice. Model di PIB berbeda satu huruf dari pelat pabrikan dan dapat memengaruhi tarif. Apa prioritas berikutnya?",
    "choices": [
      {
        "label": "Samakan catatan dengan invoice tanpa mencatat perbedaan",
        "reason": "Langkah ini menghilangkan informasi yang perlu diteliti."
      },
      {
        "label": "Teliti klasifikasi berdasarkan data teknis",
        "reason": "Nomor seri membantu identitas, tetapi perbedaan model masih berpotensi material."
      },
      {
        "label": "Langsung terapkan tarif tertinggi dari dua model",
        "reason": "Keputusan tarif membutuhkan dasar klasifikasi yang dapat dibuktikan."
      },
      {
        "label": "Abaikan karena nomor seri lebih unik",
        "reason": "Keunikan nomor seri tidak menyelesaikan klasifikasi teknis."
      }
    ],
    "key": 1,
    "family": 0
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dua barang memiliki CIF masing-masing USD 800 dan USD 1.200. Tarifnya 10% dan 5%. Gunakan kurs Rp16.000. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp2.240.000",
        "reason": "Setara USD 80 + 60 = 140. Kalikan dengan 16.000."
      },
      {
        "label": "Rp3.200.000",
        "reason": "Seluruh barang dikenai tarif tertinggi 10%."
      },
      {
        "label": "Rp2.400.000",
        "reason": "Rata-rata sederhana 7,5% mengabaikan perbedaan nilai."
      },
      {
        "label": "Rp2.560.000",
        "reason": "Hasil ini menukar tarif kedua barang menjadi 5% dan 10%."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Satu kapal memuat barang milik enam importir. Petugas ingin memeriksa daftar muatan yang dilaporkan pengangkut saat tiba. Dokumen mana yang ditelusuri dahulu?",
    "choices": [
      {
        "label": "RKSP",
        "reason": "Rencana tiba tidak menggantikan daftar muatan aktual."
      },
      {
        "label": "Packing list pemasok pertama",
        "reason": "Daftar itu terbatas pada kemasan kiriman pemasok terkait."
      },
      {
        "label": "Inward manifest",
        "reason": "Daftar muatan kedatangan menghubungkan berbagai pengiriman dalam satu perjalanan."
      },
      {
        "label": "PIB importir terbesar",
        "reason": "PIB satu pihak tidak mewakili barang lima importir lain."
      }
    ],
    "key": 2,
    "family": 0
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Seorang pemasok memberi kode HS enam digit untuk suatu alat. Apa yang harus dilakukan untuk menentukan rincian delapan digit yang berlaku di Indonesia?",
    "choices": [
      {
        "label": "Tambahkan dua angka kode negara penjual",
        "reason": "Dua digit lanjutannya merinci barang, bukan negara."
      },
      {
        "label": "Gunakan dua digit kode mata uang invoice",
        "reason": "Valuta berpengaruh pada konversi nilai, bukan klasifikasi."
      },
      {
        "label": "Pilih dua angka tarif persentase yang berlaku",
        "reason": "Nomor klasifikasi dan persentase tarif merupakan data berbeda."
      },
      {
        "label": "Telusuri subpos AHTN dalam BTKI menggunakan spesifikasi alat",
        "reason": "Enam digit internasional dirinci menurut nomenklatur delapan digit ASEAN."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Kapal tujuan luar negeri batal berangkat dan outward manifest belum diterbitkan. Apa acuan pelaporan pembatalan PEB pada kondisi tersebut?",
    "choices": [
      {
        "label": "3 hari kalender sejak invoice",
        "reason": "Satuan waktu dan peristiwa awal keduanya keliru."
      },
      {
        "label": "3 hari kerja sejak kapal tiba di tujuan",
        "reason": "Kapal batal berangkat sehingga peristiwa itu tidak terjadi."
      },
      {
        "label": "30 hari sejak pendaftaran PEB",
        "reason": "Jangka pembetulan umum berbeda dari pelaporan pembatalan."
      },
      {
        "label": "3 hari kerja sejak tanggal perkiraan ekspor",
        "reason": "Tanpa manifes keluar karena batal berangkat, tanggal perkiraan menjadi acuan."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kiriman dari Seoul dipindah dari pesawat ke truk setelah tiba. Petugas perlu menelusuri nomor kontrak angkutan untuk ruas udara internasional. Bukti utama mana yang dipilih?",
    "choices": [
      {
        "label": "Surat jalan truk",
        "reason": "Dokumen ini hanya menjelaskan ruas darat sesudah kedatangan."
      },
      {
        "label": "Packing list",
        "reason": "Isi paket dapat dicatat di sini, tetapi nomor angkutan udara bersumber dari AWB."
      },
      {
        "label": "Air waybill",
        "reason": "AWB mengidentifikasi pengangkutan udara yang ditanyakan."
      },
      {
        "label": "Bill of lading laut",
        "reason": "Ruas internasional pada kasus ini melalui udara."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Pengusaha berencana menimbun barang impor dan melakukan sortir, kitting serta pengemasan kembali tanpa proses manufaktur. Jenis tempat berikat yang paling langsung sesuai uraian itu adalah ...",
    "choices": [
      {
        "label": "Kawasan Berikat untuk pengolahan industri",
        "reason": "Kasus menekankan penimbunan dan penanganan sederhana tanpa proses produksi."
      },
      {
        "label": "Pabrik hasil tembakau",
        "reason": "Tidak ada kegiatan produksi barang kena cukai dalam kasus."
      },
      {
        "label": "Gudang Berikat",
        "reason": "Penimbunan dan kegiatan sederhana yang disebutkan sesuai ruang lingkupnya."
      },
      {
        "label": "Tempat penimbunan sementara biasa",
        "reason": "TPS biasa tidak otomatis memiliki fasilitas pengusahaan Gudang Berikat."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Sebuah terminal berada di wilayah berlakunya UU Kepabeanan. Apa bukti terkuat bahwa bagian terminal itu merupakan kawasan pabean?",
    "choices": [
      {
        "label": "Ada kantor perusahaan pengurusan jasa kepabeanan",
        "reason": "Keberadaan pelaku usaha tidak menetapkan batas kawasan."
      },
      {
        "label": "Termasuk wilayah administrasi kota pelabuhan",
        "reason": "Batas kota dan batas pengawasan memiliki dasar berbeda."
      },
      {
        "label": "Penetapan area berbatas tertentu di bawah pengawasan penuh DJBC",
        "reason": "Penetapan, batas dan pengawasan penuh membedakan kawasan dari wilayah yang lebih luas."
      },
      {
        "label": "Pernah menjadi lokasi bongkar kapal internasional",
        "reason": "Riwayat pemakaian tidak membuktikan status resmi area."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Harga FOB barang A USD 900 dan B USD 600. Angkut plus asuransi total USD 300 dialokasikan menurut proporsi FOB. Berapa CIF barang B?",
    "choices": [
      {
        "label": "USD 720",
        "reason": "Proporsi B = 600 per 1.500 = 40%. B menanggung 120 sehingga CIF 720."
      },
      {
        "label": "USD 900",
        "reason": "Seluruh biaya dibebankan pada B."
      },
      {
        "label": "USD 780",
        "reason": "B mendapat bagian 60% milik A."
      },
      {
        "label": "USD 750",
        "reason": "Biaya dibagi rata meskipun bobot nilai berbeda."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Faktur mencatat 480 pasang sepatu. Pemeriksaan menemukan 38 karton penuh berisi 12 pasang per karton dan 36 sepatu satuan yang dapat dipasangkan. Berapa kekurangannya dalam pasang?",
    "choices": [
      {
        "label": "12 pasang",
        "reason": "Angka 12 adalah selisih dalam sepatu satuan."
      },
      {
        "label": "Lebih 12 pasang",
        "reason": "36 sepatu satuan keliru dianggap 36 pasang."
      },
      {
        "label": "6 pasang",
        "reason": "456 pasang + 18 pasang = 474. Selisih dari 480 adalah 6 pasang."
      },
      {
        "label": "24 pasang",
        "reason": "Isi di luar karton penuh belum ditambahkan."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Ditemukan pita asli baru milik produsen yang benar. Pita diperuntukkan bagi jenis hasil tembakau yang berbeda dari isi kemasan. Indikasi yang sesuai adalah ...",
    "choices": [
      {
        "label": "Polos",
        "reason": "Barang polos tidak dilekati pita yang diwajibkan."
      },
      {
        "label": "Salah peruntukan",
        "reason": "Perbedaan menyangkut kelompok produk yang seharusnya memakai pita."
      },
      {
        "label": "Pita bekas",
        "reason": "Tidak ada penggunaan sebelumnya dalam kasus."
      },
      {
        "label": "Salah personalisasi",
        "reason": "Identitas produsennya sudah cocok."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Permohonan keberatan telah diterima DJBC. Dalam jangka waktu berapa Direktur Jenderal memutuskan keberatan di bidang kepabeanan atau cukai?",
    "choices": [
      {
        "label": "60 hari sejak pengajuan permohonan diterima",
        "reason": "Kedua bidang memakai acuan penyelesaian tersebut."
      },
      {
        "label": "30 hari sejak jaminan berakhir",
        "reason": "Masa klaim jaminan berbeda dari batas keputusan."
      },
      {
        "label": "60 hari sejak penetapan awal",
        "reason": "Ini mencampur tenggat pengajuan kepabeanan dengan tenggat keputusan."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Ini adalah tenggat pemohon keberatan cukai."
      }
    ],
    "key": 0,
    "family": 0
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Dalam pemeriksaan, petugas mencegah obat berbahaya yang tidak memenuhi syarat beredar. Meskipun ada potensi pungutan, fungsi yang paling langsung tercermin adalah ...",
    "choices": [
      {
        "label": "Revenue collector",
        "reason": "Penerimaan bukan hasil utama yang digambarkan."
      },
      {
        "label": "Industrial assistance",
        "reason": "Kasus ini tidak menekankan pendampingan industri."
      },
      {
        "label": "Trade facilitator",
        "reason": "Kelancaran prosedur perdagangan bukan sasaran utama pemeriksaan bahaya ini."
      },
      {
        "label": "Community protector",
        "reason": "Hasil utama tindakan ialah mencegah bahaya bagi warga."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Menurut ringkasan umum DJBC, pasangan batas maksimum izin awal impor sementara dan total masa setelah perpanjangan adalah ...",
    "choices": [
      {
        "label": "1 tahun dan tambahan 3 tahun",
        "reason": "Tiga tahun adalah batas total dalam skema ini."
      },
      {
        "label": "6 bulan dan total 1 tahun",
        "reason": "Durasi kasus tertentu dapat pendek, tetapi ini bukan dua batas maksimum yang ditanyakan."
      },
      {
        "label": "1 tahun dan total 3 tahun",
        "reason": "Perpanjangan dapat membawa total masa hingga tiga tahun dengan persetujuan."
      },
      {
        "label": "3 tahun dan total 3 tahun",
        "reason": "Batas awal dalam ringkasan lebih pendek."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "B/L menyebut 10 palet. Packing list merinci 12 karton per palet dan 20 unit per karton. Invoice berjumlah 2.400 unit. Apa kesimpulan paling akurat sebelum pemeriksaan fisik?",
    "choices": [
      {
        "label": "Invoice harus menyebut hanya 120 unit",
        "reason": "120 adalah banyak karton, bukan isi satuannya."
      },
      {
        "label": "Jumlah konsisten setelah konversi",
        "reason": "10 × 12 × 20 = 2.400. Kebenaran fisik masih perlu bukti tersendiri."
      },
      {
        "label": "B/L kurang melaporkan 110 kemasan",
        "reason": "Selisih 120 karton dan 10 palet muncul karena satuan berbeda."
      },
      {
        "label": "Barang fisik pasti lengkap 2.400 unit",
        "reason": "Kecocokan dokumen belum membuktikan isi aktual."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://www.beacukai.go.id/fasilitas-tpb-kb",
    "prompt": "Sebuah kawasan dirancang untuk menimbun barang impor dan barang dari dalam negeri agar diolah atau digabungkan sebelum hasilnya dikeluarkan. Status yang paling cocok untuk kegiatan industri tersebut adalah ...",
    "choices": [
      {
        "label": "Kawasan pabean pelabuhan secara otomatis",
        "reason": "Status pengawasan pelabuhan tidak otomatis memberi fasilitas produksi berikat."
      },
      {
        "label": "Tempat penimbunan sementara",
        "reason": "Penimbunan sambil menunggu penyelesaian pabean berbeda dari produksi berikat."
      },
      {
        "label": "Gudang Berikat untuk sortir sederhana",
        "reason": "Kegiatan gudang yang disebut belum mencakup proses industri dalam soal."
      },
      {
        "label": "Kawasan Berikat",
        "reason": "Pengolahan atau penggabungan menjadi kegiatan pokok kawasan ini."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Pasangan tindakan mana yang keduanya merupakan cara pelunasan cukai menurut Pasal 7 UU Cukai?",
    "choices": [
      {
        "label": "Pelekatan pita dan pemberitahuan produksi",
        "reason": "Pelaporan hasil produksi berbeda dari tindakan pelunasan."
      },
      {
        "label": "Pembayaran dan pemberian nomor registrasi pabrik",
        "reason": "Registrasi mengatur identitas usaha."
      },
      {
        "label": "Pembayaran dan pelekatan pita cukai",
        "reason": "Keduanya diakui selain pembubuhan tanda pelunasan lainnya."
      },
      {
        "label": "Penyampaian PIB dan pembubuhan tanda pelunasan",
        "reason": "PIB merupakan pemberitahuan impor, bukan cara pelunasan cukai."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Pada impor umum melalui jalur hijau, pernyataan mana yang paling tepat mengenai tahap sebelum SPPB?",
    "choices": [
      {
        "label": "Izin pembatasan boleh dilengkapi setelah barang dijual",
        "reason": "Penjaluran tidak menghapus ketentuan perizinan barang."
      },
      {
        "label": "Tanpa penelitian dokumen dan pemeriksaan fisik",
        "reason": "Ciri itu dibatasi pada tahap sebelum penerbitan SPPB."
      },
      {
        "label": "Hanya penelitian dokumen yang wajib dilakukan",
        "reason": "Uraian jalur hijau tidak mensyaratkan penelitian itu sebelum SPPB."
      },
      {
        "label": "Pemeriksaan fisik wajib bila harga barang tinggi",
        "reason": "Harga tinggi sendiri tidak menetapkan kewajiban tersebut pada jalur hijau."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Pada pemeriksaan, pita terbukti asli, identitas dan jenis tepat, tetapi ada bukti pita pernah dilepas dari bungkus yang sudah beredar lalu dipasang kembali. Temuan yang paling tepat adalah ...",
    "choices": [
      {
        "label": "Kesalahan personalisasi",
        "reason": "Pihak yang tercantum juga sudah sesuai."
      },
      {
        "label": "Kesalahan peruntukan",
        "reason": "Jenis rokok sesuai dengan pita."
      },
      {
        "label": "Pemalsuan pita",
        "reason": "Keaslian pita telah diverifikasi."
      },
      {
        "label": "Penggunaan pita bekas",
        "reason": "Riwayat pemakaian berulang menentukan kategori ini."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Satu penetapan memuat perbedaan klasifikasi dan nilai pabean yang ingin dipersoalkan sekaligus. Cara mengatur permohonan keberatan yang sesuai adalah ...",
    "choices": [
      {
        "label": "Sampaikan salah satu alasan lisan tanpa bukti",
        "reason": "Keberatan memerlukan alasan tertulis dan bukti pendukung."
      },
      {
        "label": "Ajukan dua surat terpisah masing-masing untuk satu alasan",
        "reason": "Jumlah alasan tidak membagi satu penetapan menjadi dua hak pengajuan."
      },
      {
        "label": "Ajukan surat kedua setelah alasan pertama ditolak",
        "reason": "Pengajuan berulang atas penetapan sama bertentangan dengan batas satu kali."
      },
      {
        "label": "Satu surat untuk kedua dasar keberatan",
        "reason": "Satu penetapan dapat diajukan satu kali keberatan melalui satu surat."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode delapan digit sama pada empat angka awal dan berbeda pada angka kelima. Apa tingkat paling rinci yang pasti sama?",
    "choices": [
      {
        "label": "Pos empat digit",
        "reason": "Empat digit yang sama menempatkan keduanya dalam satu pos."
      },
      {
        "label": "Subpos HS enam digit",
        "reason": "Digit kelima yang berbeda memutus kesamaan enam digit."
      },
      {
        "label": "Hanya bab dua digit",
        "reason": "Kesamaan telah diketahui sampai empat digit."
      },
      {
        "label": "Subpos AHTN delapan digit",
        "reason": "Kode lengkapnya sudah berbeda sejak digit kelima."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Penumpang umum membawa barang pribadi USD 300 dalam koper kabin dan USD 430 dalam bagasi tercatat pada kedatangan yang sama. Manakah penjelasan yang tepat?",
    "choices": [
      {
        "label": "Tidak ada kelebihan karena kedua tas masing-masing di bawah USD 500",
        "reason": "Jumlah tas tidak memperbanyak pembebasan."
      },
      {
        "label": "Kelebihan USD 730 karena dua bagasi berarti komersial",
        "reason": "Jumlah tas saja tidak membuktikan tujuan dijual kembali."
      },
      {
        "label": "Kelebihan USD 230 karena batas dihitung per orang per kedatangan",
        "reason": "Kedua tas milik orang yang sama sehingga totalnya 730."
      },
      {
        "label": "Kelebihan USD 430 karena bagasi tercatat selalu dikecualikan dari fasilitas",
        "reason": "Lokasi bagasi tidak otomatis menghilangkan status barang pribadi."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Sebuah kantor membenahi layanan agar perusahaan patuh tidak mengulang input data dan waktu pengeluaran berkurang. Fungsi yang paling menonjol adalah ...",
    "choices": [
      {
        "label": "Industrial assistance",
        "reason": "Tidak ada program khusus untuk meningkatkan kapasitas produksi industri."
      },
      {
        "label": "Community protector",
        "reason": "Tidak ada fokus khusus pada penanggulangan barang berbahaya."
      },
      {
        "label": "Trade facilitator",
        "reason": "Perbaikan menyasar efisiensi arus perdagangan yang sah."
      },
      {
        "label": "Revenue collector",
        "reason": "Indikator yang diberikan adalah waktu layanan, bukan penerimaan."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dua daftar mengukur cairan yang sama. Invoice mencatat 1.200 liter, hasil timbang neto 960 kg. Densitas pada kondisi ukur yang sama 0,8 kg per liter. Apa simpulannya?",
    "choices": [
      {
        "label": "Jumlah keduanya setara",
        "reason": "1.200 liter × 0,8 kg per liter = 960 kg."
      },
      {
        "label": "Lebih 300 kg",
        "reason": "Membagi 1.200 dengan 0,8 tidak menghasilkan massa yang benar."
      },
      {
        "label": "Kurang 240 liter",
        "reason": "Pengurangan langsung angka liter dan kilogram mencampur satuan."
      },
      {
        "label": "Kurang 432 liter",
        "reason": "Mengalikan 960 dengan 0,8 untuk mencari liter membalik operasi."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dua barang produksi negara yang sama mempunyai komponen sejenis, fungsi sama dan dapat saling menggantikan secara komersial, tetapi mutu dan reputasinya berbeda. Kategori paling tepat adalah ...",
    "choices": [
      {
        "label": "Barang identik hanya jika mereknya sama",
        "reason": "Merek sama tidak meniadakan perbedaan mutu yang dinyatakan."
      },
      {
        "label": "Barang identik",
        "reason": "Perbedaan mutu dan reputasi menghalangi kesimpulan identik."
      },
      {
        "label": "Tidak mungkin menjadi pembanding karena mutunya berbeda",
        "reason": "Syarat serupa masih dapat dipenuhi meski tidak identik."
      },
      {
        "label": "Barang serupa",
        "reason": "Fungsi dan kemampuan saling menggantikan mendukung kategori serupa."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF tercatat USD 2.000, tetapi penelitian menemukan bahwa ongkos angkut USD 300 telah dihitung dua kali. Kurs Rp16.000, tarif 12,5%. Berapa bea masuk setelah koreksi?",
    "choices": [
      {
        "label": "Rp3.400.000",
        "reason": "Kurangi satu kali angkut. CIF benar 1.700 × 16.000 × 12,5%."
      },
      {
        "label": "Rp600.000",
        "reason": "Ini besar penurunan tagihan, bukan tagihan akhir."
      },
      {
        "label": "Rp4.000.000",
        "reason": "Ini tagihan sebelum koreksi."
      },
      {
        "label": "Rp2.800.000",
        "reason": "Dua kali angkut dihapus sehingga tak satu pun tersisa."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Importir menunjukkan bukti bayar lengkap dan nomor pendaftaran PIB. Dalam alur biasa tanpa pemeriksaan di lokasi importir, dokumen yang masih perlu dipastikan sebelum barang keluar adalah ...",
    "choices": [
      {
        "label": "Nota Permintaan Jaminan",
        "reason": "Permintaan jaminan tidak menunjukkan izin barang keluar."
      },
      {
        "label": "SPPB",
        "reason": "Persetujuan pengeluaran menjadi dasar pengeluaran dalam alur yang disebutkan."
      },
      {
        "label": "Nomor billing",
        "reason": "Kode pembayaran mendahului penyelesaian dan tidak menyatakan persetujuan keluar."
      },
      {
        "label": "SPJM",
        "reason": "SPJM justru memberi tahu adanya proses pemeriksaan."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu paket untuk satu alamat hanya berisi 50 batang sigaret. Menurut batas jumlah pembebasan cukai barang kiriman, berapa batang yang melampaui batas?",
    "choices": [
      {
        "label": "0 batang",
        "reason": "Jumlah 50 melebihi ketentuan kiriman sigaret."
      },
      {
        "label": "45 batang",
        "reason": "Batas lima berlaku bagi cerutu dan tidak digunakan untuk sigaret."
      },
      {
        "label": "10 batang",
        "reason": "Jumlah 50 dikurangi batas 40 batang untuk kiriman di kasus ini."
      },
      {
        "label": "40 batang",
        "reason": "Angka ini menunjukkan batas fasilitas, bukan selisih."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/registrasi-kepabeanan",
    "prompt": "Data badan usaha sudah berubah, tetapi data pengguna jasa kepabeanan masih lama. Pasangan sumber data yang perlu diperiksa karena integrasi registrasi adalah ...",
    "choices": [
      {
        "label": "NPWP pada DJP dan nomor PEB",
        "reason": "PEB melekat pada kegiatan ekspor tertentu."
      },
      {
        "label": "NIB pada OSS dan nomor B/L",
        "reason": "B/L mengidentifikasi pengangkutan tertentu, bukan profil pajak perusahaan."
      },
      {
        "label": "NIB pada OSS dan NPWP pada DJP",
        "reason": "Registrasi terhubung dengan data perizinan berusaha dan perpajakan tersebut."
      },
      {
        "label": "Nomor invoice dan identitas kapal",
        "reason": "Keduanya menjelaskan transaksi atau perjalanan, bukan data induk registrasi."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Seluruh barang gagal terangkut oleh kapal yang sudah berangkat. Eksportir perlu mengganti nama kapal dan nomor voyage. Tenggat pembetulan terkait adalah ...",
    "choices": [
      {
        "label": "3 hari sejak kapal berangkat",
        "reason": "Ini pengecualian untuk pergantian data angkut akibat seluruh barang tertinggal."
      },
      {
        "label": "7 hari sejak PEB terdaftar",
        "reason": "Tujuh hari terkait awal pengajuan PEB sebelum ekspor."
      },
      {
        "label": "3 hari kerja sejak penerbitan invoice",
        "reason": "Penerbitan tagihan tidak menjadi awal hitungan."
      },
      {
        "label": "30 hari sejak keberangkatan",
        "reason": "Jangka ini berlaku untuk jumlah dan jenis pada muatan yang terangkut sebagian."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Dalam kasus biasa, siapa yang bertanggung jawab melaporkan pembatalan PEB terdaftar dan ke mana laporan disampaikan?",
    "choices": [
      {
        "label": "Importir luar negeri kepada kantor pembongkaran",
        "reason": "Pembeli di tujuan tidak menggantikan kewajiban eksportir Indonesia."
      },
      {
        "label": "Eksportir ke kantor pemuatan atau melalui sistem",
        "reason": "Eksportir bertanggung jawab melaporkan pembatalan melalui kanal yang ditetapkan."
      },
      {
        "label": "Pengelola gudang kepada perusahaan asuransi",
        "reason": "Pemberitahuan penyimpanan tidak menjadi laporan pabean pembatalan."
      },
      {
        "label": "Pengangkut kepada penerbit invoice",
        "reason": "Pemberitahuan komersial tidak menyelesaikan PEB."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dua jenis barang masing-masing memiliki nilai pabean Rp20 juta dan Rp30 juta. Tarif pertama 5%. Total bea masuk Rp4 juta. Berapa tarif barang kedua?",
    "choices": [
      {
        "label": "15%",
        "reason": "Sisa 3 juta dibagi nilai barang pertama."
      },
      {
        "label": "10%",
        "reason": "Barang pertama menghasilkan 1 juta. Sisa 3 juta dibagi 30 juta = 10%."
      },
      {
        "label": "5%",
        "reason": "Jika tarif sama, total hanya 2,5 juta."
      },
      {
        "label": "8%",
        "reason": "Ini tarif efektif gabungan 4 juta dibagi 50 juta."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Barang impor harus diangkut dari kawasan pabean kantor A ke TPS di kawasan pabean kantor B. Dokumen yang khusus ditujukan bagi pengangkutan tersebut adalah ...",
    "choices": [
      {
        "label": "BC 1.0",
        "reason": "Kode ini merujuk pada rencana kedatangan sarana pengangkut."
      },
      {
        "label": "BC 1.1 outward",
        "reason": "Manifes keberangkatan tidak menggantikan dokumen khusus rute dalam soal."
      },
      {
        "label": "BC 1.2",
        "reason": "Rute antarkantor dengan tujuan TPS di kawasan lain sesuai fungsi BC 1.2."
      },
      {
        "label": "BC 1.1 inward",
        "reason": "Manifes kedatangan merekam barang yang dibawa saat tiba."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice menyebut 200 unit tipe A dan 100 tipe B. Fisik berisi 190 A dan 110 B. Tarif A dan B berbeda. Apa tindak lanjut terbaik?",
    "choices": [
      {
        "label": "Pakai tarif rata-rata karena jumlah total sama",
        "reason": "Tarif perlu mengikuti jenis dan dasar nilai masing-masing."
      },
      {
        "label": "Catat hanya kelebihan 10 B",
        "reason": "Kekurangan tipe A perlu didokumentasikan juga."
      },
      {
        "label": "Rekam kedua selisih dan teliti per jenis",
        "reason": "Total tetap 300, tetapi komposisi memengaruhi klasifikasi dan pungutan."
      },
      {
        "label": "Simpulkan sesuai karena jumlah gabungan 300",
        "reason": "Jumlah gabungan menyembunyikan perubahan komposisi."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Manakah yang menurut FAQ DJBC dikecualikan dari kewajiban menyampaikan PEB dalam kapasitas yang disebut?",
    "choices": [
      {
        "label": "Suku cadang dagang yang diangkut kapal reguler",
        "reason": "Jadwal kapal tidak memberikan pengecualian pelaporan."
      },
      {
        "label": "Mesin yang dijual pabrik dengan harga diskon",
        "reason": "Harga diskon tidak mengubah ekspor dagang menjadi barang pribadi."
      },
      {
        "label": "Barang pribadi penumpang yang berangkat",
        "reason": "Kategori pribadi penumpang masuk daftar pengecualian PEB."
      },
      {
        "label": "Kopi komersial satu kontainer dengan pembeli tetap",
        "reason": "Pelanggan berulang tidak memberi pengecualian PEB."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 2.400 meter kain, 1.800 meter dipakai untuk 900 tas yang diekspor. Tidak ada susut. Berapa persentase bahan awal yang benar-benar terpakai dan stok akhirnya?",
    "choices": [
      {
        "label": "75% dan 900 meter",
        "reason": "900 menyatakan jumlah tas, bukan meter kain."
      },
      {
        "label": "37,5% dan 1.500 meter",
        "reason": "Jumlah tas langsung dikurangkan dari panjang kain sehingga satuan bercampur."
      },
      {
        "label": "25% dan 600 meter",
        "reason": "25% adalah persentase stok yang tersisa."
      },
      {
        "label": "75% dan 600 meter",
        "reason": "1.800 dibagi 2.400 = 75%. Sisanya 600 meter."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Barang angkut lanjut mengalami ketidakcocokan data pos antara kantor singgah dan tujuan. Pasangan yang paling relevan untuk dicocokkan adalah ...",
    "choices": [
      {
        "label": "Manifes keluar asal dan masuk tujuan",
        "reason": "Keduanya merekam dua sisi perpindahan yang sama."
      },
      {
        "label": "Manifes masuk asal dan RKSP asal",
        "reason": "Keduanya terkait kedatangan awal dan belum mencakup tujuan."
      },
      {
        "label": "RKSP tujuan dan invoice penjual",
        "reason": "Rencana tiba serta harga tidak cukup untuk mencocokkan pos barang."
      },
      {
        "label": "PEB eksportir dan daftar harga produk",
        "reason": "Dokumen komersial tidak menggantikan pencocokan manifes perjalanan."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/registrasi-kepabeanan",
    "prompt": "Perusahaan memiliki NIB yang berlaku sebagai TDP, API dan akses kepabeanan. Apa implikasi langsung untuk kegiatan impor umumnya?",
    "choices": [
      {
        "label": "Dapat memasukkan komoditas terbatas tanpa izin teknis",
        "reason": "Izin komoditas tetap diperiksa tersendiri."
      },
      {
        "label": "Mendapat jalur hijau untuk pengiriman pertama",
        "reason": "Penjaluran bergantung pada penilaian risiko."
      },
      {
        "label": "Mendapat pembebasan bea masuk atas mesin produksi",
        "reason": "Pembebasan memerlukan dasar fasilitas tersendiri."
      },
      {
        "label": "Dipandang telah memenuhi registrasi kepabeanan sebagai importir",
        "reason": "Fungsi akses kepabeanan pada NIB menjadi unsur penting di sini."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Tagihan kepabeanan yang disengketakan Rp84 juta. Perusahaan memperkirakan akan menang atas Rp54 juta. Jika wajib menyerahkan jaminan penuh tanpa pengecualian, berapa besarnya?",
    "choices": [
      {
        "label": "Rp42 juta",
        "reason": "Tidak ada pengurangan setengah dalam asumsi yang diberikan."
      },
      {
        "label": "Rp54 juta",
        "reason": "Nilai yang diperkirakan berhasil disengketakan bukan dasar jaminan penuh."
      },
      {
        "label": "Rp30 juta",
        "reason": "Selisih perkiraan hasil tidak menurunkan kewajiban pada kasus ini."
      },
      {
        "label": "Rp84 juta",
        "reason": "Jaminan mengikuti jumlah tagihan yang harus dibayar."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Timbangan pengangkut udara menunjukkan berat berbeda sehingga jumlah barang dalam PEB harus dibetulkan. Acuan khusus apa yang dipakai?",
    "choices": [
      {
        "label": "30 hari sejak penimbangan",
        "reason": "Tanggal penimbangan bukan awal jangka waktu khususnya."
      },
      {
        "label": "3 hari sejak pesawat tiba di negara tujuan",
        "reason": "Ketentuannya memakai keberangkatan, bukan kedatangan."
      },
      {
        "label": "45 hari sejak pendaftaran",
        "reason": "Batas tersebut menyangkut nilai FOB dan valuta komoditas tertentu."
      },
      {
        "label": "3 hari sejak keberangkatan sarana pengangkut",
        "reason": "Selisih hasil timbang pengangkut udara memiliki batas khusus ini."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Tim A mendampingi produsen lokal memanfaatkan fasilitas pengolahan bahan ekspor. Tim B menagih kekurangan bea masuk yang sudah ditetapkan. Urutan fungsi paling spesifik adalah ...",
    "choices": [
      {
        "label": "Industrial assistance lalu revenue collector",
        "reason": "Tugas A mendukung industri dan B mengamankan penerimaan."
      },
      {
        "label": "Community protector lalu trade facilitator",
        "reason": "Tidak disebut ancaman keselamatan ataupun percepatan layanan sebagai tujuan utama."
      },
      {
        "label": "Trade facilitator lalu community protector",
        "reason": "Penagihan kekurangan paling langsung berhubungan dengan penerimaan."
      },
      {
        "label": "Revenue collector lalu industrial assistance",
        "reason": "Urutan ini membalik sasaran kedua tim."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Barang dagangan sudah dibayar penuh. Sistem menunjukkan izin teknis wajib hanya mencakup 90 unit dari 100 unit yang diberitahukan. Apa simpulan awal paling tepat?",
    "choices": [
      {
        "label": "Semua unit pasti dilarang secara permanen",
        "reason": "Selisih izin belum membuktikan seluruh barang termasuk kategori larangan."
      },
      {
        "label": "Ada 10 unit yang cakupan izinnya perlu diselesaikan",
        "reason": "Bandingkan kuantitas yang diberitahukan dengan kuota yang dapat dibuktikan."
      },
      {
        "label": "Sepuluh unit otomatis bebas karena di bawah 15%",
        "reason": "Tidak ada toleransi demikian dalam kasus ini."
      },
      {
        "label": "Seluruh 100 unit otomatis tercakup karena satu PIB",
        "reason": "Satu pemberitahuan tidak memperbesar jumlah yang diizinkan."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tarif semula 5% dan berubah menjadi 12,5% setelah koreksi. Nilai pabean tetap Rp48 juta. Berapa tambahan bea masuk?",
    "choices": [
      {
        "label": "Rp2.400.000",
        "reason": "Ini bea masuk lama."
      },
      {
        "label": "Rp6.000.000",
        "reason": "Ini keseluruhan bea masuk baru."
      },
      {
        "label": "Rp8.400.000",
        "reason": "Hasil ini menjumlahkan kedua tagihan, bukan mencari selisih."
      },
      {
        "label": "Rp3.600.000",
        "reason": "Selisih tarif 7,5 poin persentase × Rp48 juta."
      }
    ],
    "key": 3,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Pabrik yang telah memiliki NPPBKC mengimpor bahan baku untuk pabriknya sendiri. Menurut FAQ DJBC, bagaimana kedudukan NPPBKC tersebut?",
    "choices": [
      {
        "label": "Hanya berlaku jika pabrik menjadi pengecer",
        "reason": "Status pengecer tidak menjadi syarat dalam skenario ini."
      },
      {
        "label": "Berlaku pula untuk impor bahan baku tadi",
        "reason": "FAQ mengakui fungsi rangkap untuk impor bahan baku atau penolong oleh pabrik."
      },
      {
        "label": "Digantikan sepenuhnya dengan invoice pemasok",
        "reason": "Faktur transaksi tidak menggantikan izin usaha cukai."
      },
      {
        "label": "Harus diterbitkan NPPBKC penyalur terlebih dahulu",
        "reason": "Peran penyalur tidak menjawab impor bahan sendiri."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sampel 5 dari 50 karton diperiksa. Satu karton kekurangan dua unit. Apa catatan temuan paling tepat pada tahap ini?",
    "choices": [
      {
        "label": "Sampel kurang dua unit, total belum pasti",
        "reason": "Pisahkan fakta yang diperiksa dari perkiraan populasi."
      },
      {
        "label": "Total kiriman pasti hanya kurang dua unit",
        "reason": "Empat puluh lima karton lainnya belum diketahui."
      },
      {
        "label": "Seluruh kiriman pasti kurang 20 unit",
        "reason": "Ekstrapolasi sepuluh kali tidak membuktikan jumlah aktual."
      },
      {
        "label": "Hasil sampel dianggap sesuai karena empat karton lengkap",
        "reason": "Kesesuaian mayoritas tidak menghapus selisih yang ditemukan."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Produsen sudah membayar bea masuk atas bahan impor, mengolahnya, lalu mengekspor produknya. Fasilitas apa yang secara khusus memungkinkan pengembalian bea masuk itu jika syarat dipenuhi?",
    "choices": [
      {
        "label": "KITE Pengembalian",
        "reason": "Pembayaran awal diikuti ekspor produk menjadi ciri skema ini."
      },
      {
        "label": "Gudang Berikat",
        "reason": "Penimbunan tidak dengan sendirinya memberi hak pengembalian bea masuk bahan produksi."
      },
      {
        "label": "Impor sementara",
        "reason": "Dalam impor sementara, barang harus dapat diidentifikasi sebagai unit yang sama."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Skema ini memberi pembebasan pada tahap impor bahan yang memenuhi syarat."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Dua produk masuk gudang, etanol dan minuman yang mengandung etil alkohol. Bagaimana keduanya dipetakan menurut kelompok dalam Pasal 4 ayat (1) UU Cukai?",
    "choices": [
      {
        "label": "Keduanya MMEA karena sama-sama beralkohol",
        "reason": "Etanol sebagai bahan belum tentu minuman."
      },
      {
        "label": "Keduanya etil alkohol karena zat aktifnya sama",
        "reason": "Minuman memiliki kelompok tersendiri."
      },
      {
        "label": "Dua kelompok berbeda, yaitu etil alkohol dan MMEA",
        "reason": "Pasal tersebut membedakan zat etanol dari minuman yang mengandungnya."
      },
      {
        "label": "Hanya minuman yang masuk daftar kelompok",
        "reason": "Etil alkohol juga disebut secara tersendiri."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Kiriman biasa melalui jasa kiriman memiliki FOB tepat USD 3 dan angkut USD 8. Jika hanya menilai batas pembebasan bea masuk, apa hasilnya?",
    "choices": [
      {
        "label": "Bebas bea masuk karena FOB maksimal USD 3",
        "reason": "Ambang kelompok menggunakan FOB dan mencakup nilai tepat 3."
      },
      {
        "label": "Dikenai tarif umum karena batas harus kurang dari USD 3",
        "reason": "Nilai tepat di batas masih termasuk pembebasan."
      },
      {
        "label": "Dikenai tarif umum karena biaya sampai tujuan USD 11",
        "reason": "Penambahan angkut tidak digunakan untuk memilih kelompok FOB."
      },
      {
        "label": "Bebas seluruh pajak karena bea masuknya bebas",
        "reason": "Status pajak perlu diperiksa terpisah."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam metode deduksi, semua penjualan berikut memenuhi syarat. Harga Rp90 ribu terjual 40 unit dan 35 unit dalam dua transaksi, Rp95 ribu 70 unit, Rp100 ribu 50 unit. Pilih harga dasar sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp95 ribu",
        "reason": "Ini transaksi tunggal terbesar, tetapi agregatnya kalah dari 75 unit."
      },
      {
        "label": "Rp90 ribu",
        "reason": "Gabungkan volume pada harga sama. Total 75 unit adalah yang terbesar."
      },
      {
        "label": "Rp100 ribu",
        "reason": "Harga tertinggi hanya mencakup 50 unit."
      },
      {
        "label": "Rp92,5 ribu",
        "reason": "Rata-rata dua harga terendah tidak mewakili harga dengan volume terbanyak."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Hasil penelitian jalur merah menunjukkan kurang bayar. Barang tidak terkena lartas. Langkah yang paling relevan sebelum persetujuan pengeluaran dalam alur umum adalah ...",
    "choices": [
      {
        "label": "Mengajukan PIB baru untuk barang yang sama",
        "reason": "Pengajuan ganda tidak menyelesaikan penetapan sebelumnya."
      },
      {
        "label": "Bayar selisih atau sesuaikan jaminan sesuai ketentuan",
        "reason": "Selisih penetapan perlu diselesaikan dengan mekanisme yang berlaku."
      },
      {
        "label": "Meminta penerbitan SPJM pengganti",
        "reason": "Pemberitahuan pemeriksaan ulang tidak menyelesaikan tagihan."
      },
      {
        "label": "Menunggu pengangkut mengubah manifes",
        "reason": "Perubahan manifes tidak melunasi kekurangan pungutan."
      }
    ],
    "key": 1,
    "family": 1
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Kontrak menyebut 80 unit seharga USD 25 per unit, di luar angkut USD 350 dan premi USD 50. Kurs Rp15.500 per USD, tarif 5%. Berapa bea masuk rata-rata per unit?",
    "choices": [
      {
        "label": "Rp1.860.000",
        "reason": "Ini bea masuk seluruh 80 unit."
      },
      {
        "label": "Rp19.375",
        "reason": "Hanya harga barang per unit yang dikenai tarif tanpa biaya tambahan."
      },
      {
        "label": "Rp23.250",
        "reason": "CIF 2.400 × 15.500 × 5% = 1.860.000. Bagi dengan 80 unit."
      },
      {
        "label": "Rp465.000",
        "reason": "Ini nilai pabean per unit sebelum tarif."
      }
    ],
    "key": 2,
    "family": 1
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket berisi hanya 500 ml minuman mengandung etil alkohol ke satu alamat. Berapa volume yang melampaui batas jumlah pembebasan cukai barang kiriman?",
    "choices": [
      {
        "label": "150 ml",
        "reason": "Batas kiriman 350 ml sehingga selisihnya 150 ml."
      },
      {
        "label": "350 ml",
        "reason": "Ini jumlah batas fasilitas, bukan kelebihannya."
      },
      {
        "label": "485 ml",
        "reason": "Angka ini memakai ambang 15 ml produk rokok elektrik cair sistem terbuka."
      },
      {
        "label": "0 ml",
        "reason": "Batas paket lebih rendah daripada isi 500 ml."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Invoice hanya mencantumkan “filter industri”. Dua kode tampak mungkin. Bukti tambahan mana yang paling membantu menentukan pos barang?",
    "choices": [
      {
        "label": "Spesifikasi bahan, media yang disaring dan fungsi unit",
        "reason": "Ciri objektif dibandingkan dengan uraian pos dan catatan klasifikasi."
      },
      {
        "label": "Nama pemasok, harga dan bank penerima",
        "reason": "Data komersial ini tidak menjelaskan cara kerja filter."
      },
      {
        "label": "Tarif terendah dan kode barang terlaris",
        "reason": "Besarnya pungutan tidak menentukan identitas teknis barang."
      },
      {
        "label": "Kode milik pesaing dengan harga jual sama",
        "reason": "Kesamaan harga tidak membuktikan kesamaan sifat barang."
      }
    ],
    "key": 0,
    "family": 1
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Jaringan wilayah yang mencakup daratan, perairan, ruang udara, serta tempat tertentu di ZEE dan landas kontinen tempat hukum kepabeanan RI berlaku sedang dipetakan. Istilah mana yang paling tepat untuk lokasi tersebut?",
    "choices": [
      {
        "label": "Kantor pabean",
        "reason": "Kantor ini menjadi tempat resmi pemenuhan kewajiban pabean."
      },
      {
        "label": "Tempat penimbunan sementara",
        "reason": "TPS menampung barang sementara selama proses pemuatan atau pengeluaran."
      },
      {
        "label": "Kawasan pabean",
        "reason": "Ada batas dan penetapan khusus untuk pengawasan penuh atas lalu lintas barang."
      },
      {
        "label": "Daerah pabean",
        "reason": "Cakupannya ditentukan oleh wilayah berlakunya hukum kepabeanan Indonesia."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Bagian bandara ditetapkan dengan batas khusus untuk lalu lintas barang dan seluruh areanya diawasi DJBC. Istilah mana yang paling tepat untuk lokasi tersebut?",
    "choices": [
      {
        "label": "Daerah pabean",
        "reason": "Cakupannya ditentukan oleh wilayah berlakunya hukum kepabeanan Indonesia."
      },
      {
        "label": "Pos pengawasan pabean",
        "reason": "Pos dipakai untuk menjalankan pengawasan terhadap arus barang."
      },
      {
        "label": "Kantor pabean",
        "reason": "Kantor ini menjadi tempat resmi pemenuhan kewajiban pabean."
      },
      {
        "label": "Kawasan pabean",
        "reason": "Ada batas dan penetapan khusus untuk pengawasan penuh atas lalu lintas barang."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Pelaku usaha datang ke unit resmi DJBC untuk memenuhi kewajiban pabean. Yang ditanya adalah unit layanan tersebut. Istilah mana yang paling tepat untuk lokasi tersebut?",
    "choices": [
      {
        "label": "Daerah pabean",
        "reason": "Cakupannya ditentukan oleh wilayah berlakunya hukum kepabeanan Indonesia."
      },
      {
        "label": "Kawasan pabean",
        "reason": "Ada batas dan penetapan khusus untuk pengawasan penuh atas lalu lintas barang."
      },
      {
        "label": "Pos pengawasan pabean",
        "reason": "Pos dipakai untuk menjalankan pengawasan terhadap arus barang."
      },
      {
        "label": "Kantor pabean",
        "reason": "Kantor ini menjadi tempat resmi pemenuhan kewajiban pabean."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Di jalur perbatasan terdapat unit yang digunakan pejabat khusus untuk mengawasi lalu lintas barang. Fokusnya pengawasan lapangan. Istilah mana yang paling tepat untuk lokasi tersebut?",
    "choices": [
      {
        "label": "Tempat penimbunan sementara",
        "reason": "TPS menampung barang sementara selama proses pemuatan atau pengeluaran."
      },
      {
        "label": "Daerah pabean",
        "reason": "Cakupannya ditentukan oleh wilayah berlakunya hukum kepabeanan Indonesia."
      },
      {
        "label": "Kawasan pabean",
        "reason": "Ada batas dan penetapan khusus untuk pengawasan penuh atas lalu lintas barang."
      },
      {
        "label": "Pos pengawasan pabean",
        "reason": "Pos dipakai untuk menjalankan pengawasan terhadap arus barang."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Di dalam pelabuhan tersedia lapangan penumpukan sementara untuk muatan yang menunggu pemuatan atau pengeluaran. Yang dicari fungsi spesifik lapangannya. Istilah mana yang paling tepat untuk lokasi tersebut?",
    "choices": [
      {
        "label": "Kawasan pabean",
        "reason": "Ada batas dan penetapan khusus untuk pengawasan penuh atas lalu lintas barang."
      },
      {
        "label": "Pos pengawasan pabean",
        "reason": "Pos dipakai untuk menjalankan pengawasan terhadap arus barang."
      },
      {
        "label": "Daerah pabean",
        "reason": "Cakupannya ditentukan oleh wilayah berlakunya hukum kepabeanan Indonesia."
      },
      {
        "label": "Tempat penimbunan sementara",
        "reason": "TPS menampung barang sementara selama proses pemuatan atau pengeluaran."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Mesin buatan Korea masuk Indonesia untuk dimiliki secara permanen oleh pabrik di Metro. Bagaimana klasifikasi pergerakan barang yang dicetak dalam laporan?",
    "choices": [
      {
        "label": "Ekspor definitif",
        "reason": "Barang domestik dikirim keluar daerah pabean secara permanen."
      },
      {
        "label": "Ekspor kembali",
        "reason": "Peristiwa yang dinilai adalah pengeluaran kembali barang yang dahulu diimpor."
      },
      {
        "label": "Impor sementara",
        "reason": "Pemasukan dibatasi waktu dan diikuti kewajiban ekspor kembali."
      },
      {
        "label": "Impor untuk dipakai",
        "reason": "Barang masuk untuk dipakai atau dimiliki pihak yang berdomisili di Indonesia."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Alat ukur dipinjam dari luar negeri untuk penelitian enam bulan di Indonesia dengan izin untuk mengembalikan unit yang sama. Bagaimana klasifikasi pergerakan barang yang dicetak dalam laporan?",
    "choices": [
      {
        "label": "Ekspor definitif",
        "reason": "Barang domestik dikirim keluar daerah pabean secara permanen."
      },
      {
        "label": "Impor untuk dipakai",
        "reason": "Barang masuk untuk dipakai atau dimiliki pihak yang berdomisili di Indonesia."
      },
      {
        "label": "Pengiriman domestik",
        "reason": "Arus fisik tetap berada di dalam daerah pabean meskipun mata uang pembayaran asing."
      },
      {
        "label": "Impor sementara",
        "reason": "Pemasukan dibatasi waktu dan diikuti kewajiban ekspor kembali."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Pabrik kopi melepas stok lokal untuk pembeli di Jerman dan mengirimnya dari Lampung ke Hamburg. Tidak ada rencana pengembalian. Bagaimana klasifikasi pergerakan barang yang dicetak dalam laporan?",
    "choices": [
      {
        "label": "Ekspor definitif",
        "reason": "Barang domestik dikirim keluar daerah pabean secara permanen."
      },
      {
        "label": "Ekspor kembali",
        "reason": "Peristiwa yang dinilai adalah pengeluaran kembali barang yang dahulu diimpor."
      },
      {
        "label": "Impor untuk dipakai",
        "reason": "Barang masuk untuk dipakai atau dimiliki pihak yang berdomisili di Indonesia."
      },
      {
        "label": "Pengiriman domestik",
        "reason": "Arus fisik tetap berada di dalam daerah pabean meskipun mata uang pembayaran asing."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Kamera yang sebelumnya masuk dengan izin sementara kini diberangkatkan dari Indonesia kembali ke pemasok semula. Pilih istilah paling spesifik. Bagaimana klasifikasi pergerakan barang yang dicetak dalam laporan?",
    "choices": [
      {
        "label": "Ekspor kembali",
        "reason": "Peristiwa yang dinilai adalah pengeluaran kembali barang yang dahulu diimpor."
      },
      {
        "label": "Pengiriman domestik",
        "reason": "Arus fisik tetap berada di dalam daerah pabean meskipun mata uang pembayaran asing."
      },
      {
        "label": "Ekspor definitif",
        "reason": "Barang domestik dikirim keluar daerah pabean secara permanen."
      },
      {
        "label": "Impor untuk dipakai",
        "reason": "Barang masuk untuk dipakai atau dimiliki pihak yang berdomisili di Indonesia."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://onewebfile.beacukai.go.id/cdn/download/file/68635d70846e515ab1562f90",
    "prompt": "Kapal memindahkan beras antarpelabuhan biasa di Jawa dan Sumatra tanpa melalui luar daerah pabean. Pembayaran menggunakan dolar. Bagaimana klasifikasi pergerakan barang yang dicetak dalam laporan?",
    "choices": [
      {
        "label": "Impor sementara",
        "reason": "Pemasukan dibatasi waktu dan diikuti kewajiban ekspor kembali."
      },
      {
        "label": "Pengiriman domestik",
        "reason": "Arus fisik tetap berada di dalam daerah pabean meskipun mata uang pembayaran asing."
      },
      {
        "label": "Ekspor kembali",
        "reason": "Peristiwa yang dinilai adalah pengeluaran kembali barang yang dahulu diimpor."
      },
      {
        "label": "Impor untuk dipakai",
        "reason": "Barang masuk untuk dipakai atau dimiliki pihak yang berdomisili di Indonesia."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Satu pihak mengoperasikan kapal dan melaporkan daftar muatan yang dibawa kapal kepada kantor pabean. Siapa yang menjalankan peran yang dimaksud?",
    "choices": [
      {
        "label": "Importir",
        "reason": "Pihak ini memasukkan barang dan bertanggung jawab atas ketentuan impornya."
      },
      {
        "label": "Pejabat Bea dan Cukai",
        "reason": "Pemeriksaan resmi dilakukan dalam kewenangan jabatan di DJBC."
      },
      {
        "label": "Pengangkut",
        "reason": "Kewajiban manifes terkait langsung dengan pihak yang mengangkut muatan."
      },
      {
        "label": "PPJK",
        "reason": "Pengusaha pengurusan jasa kepabeanan bertindak atas kuasa pengguna jasa."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah perusahaan memasukkan obat dari negara lain atas namanya sendiri dan bertanggung jawab atas izin pemasukannya. Siapa yang menjalankan peran yang dimaksud?",
    "choices": [
      {
        "label": "PPJK",
        "reason": "Pengusaha pengurusan jasa kepabeanan bertindak atas kuasa pengguna jasa."
      },
      {
        "label": "Pejabat Bea dan Cukai",
        "reason": "Pemeriksaan resmi dilakukan dalam kewenangan jabatan di DJBC."
      },
      {
        "label": "Pengangkut",
        "reason": "Kewajiban manifes terkait langsung dengan pihak yang mengangkut muatan."
      },
      {
        "label": "Importir",
        "reason": "Pihak ini memasukkan barang dan bertanggung jawab atas ketentuan impornya."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Produsen kopi bertindak sebagai pihak yang mengeluarkan barang miliknya ke luar daerah pabean. Siapa yang menjalankan peran yang dimaksud?",
    "choices": [
      {
        "label": "PPJK",
        "reason": "Pengusaha pengurusan jasa kepabeanan bertindak atas kuasa pengguna jasa."
      },
      {
        "label": "Pengangkut",
        "reason": "Kewajiban manifes terkait langsung dengan pihak yang mengangkut muatan."
      },
      {
        "label": "Importir",
        "reason": "Pihak ini memasukkan barang dan bertanggung jawab atas ketentuan impornya."
      },
      {
        "label": "Eksportir",
        "reason": "Perannya ditentukan oleh pengeluaran barang ke luar daerah pabean."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Badan usaha menerima kuasa untuk menyelesaikan kewajiban pabean pemilik barang sebagai penyedia jasa. Siapa yang menjalankan peran yang dimaksud?",
    "choices": [
      {
        "label": "Importir",
        "reason": "Pihak ini memasukkan barang dan bertanggung jawab atas ketentuan impornya."
      },
      {
        "label": "Eksportir",
        "reason": "Perannya ditentukan oleh pengeluaran barang ke luar daerah pabean."
      },
      {
        "label": "Pengangkut",
        "reason": "Kewajiban manifes terkait langsung dengan pihak yang mengangkut muatan."
      },
      {
        "label": "PPJK",
        "reason": "Pengusaha pengurusan jasa kepabeanan bertindak atas kuasa pengguna jasa."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Petugas berwenang atas nama DJBC meneliti kebenaran data pemberitahuan pengguna jasa. Siapa yang menjalankan peran yang dimaksud?",
    "choices": [
      {
        "label": "PPJK",
        "reason": "Pengusaha pengurusan jasa kepabeanan bertindak atas kuasa pengguna jasa."
      },
      {
        "label": "Importir",
        "reason": "Pihak ini memasukkan barang dan bertanggung jawab atas ketentuan impornya."
      },
      {
        "label": "Pejabat Bea dan Cukai",
        "reason": "Pemeriksaan resmi dilakukan dalam kewenangan jabatan di DJBC."
      },
      {
        "label": "Pengangkut",
        "reason": "Kewajiban manifes terkait langsung dengan pihak yang mengangkut muatan."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Pesawat menyentuh landasan pukul 06.10, parkir 06.20, pintu dibuka 06.25. Tentukan saat kedatangan menurut ketentuan pengangkutan. Peristiwa mana yang menjadi acuan waktunya?",
    "choices": [
      {
        "label": "Lego jangkar di perairan pelabuhan",
        "reason": "Kapal yang sudah berlabuh di perairan pelabuhan dapat tercatat tiba sebelum sandar."
      },
      {
        "label": "Lepas sandar dari dermaga",
        "reason": "Untuk kapal yang bertolak langsung dari dermaga, lepas sandar menandai keberangkatan."
      },
      {
        "label": "Melintasi Pos Lintas Batas saat masuk",
        "reason": "Pada jalur darat melalui pos, perlintasan masuk menjadi acuan kedatangan."
      },
      {
        "label": "Mendarat di landasan",
        "reason": "Untuk kedatangan udara, mendarat menjadi acuan meski bongkar belum dimulai."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Jadwal berangkat pesawat berubah. Pesawat bergerak ke landasan sebelum benar-benar terbang. Tentukan saat keberangkatannya. Peristiwa mana yang menjadi acuan waktunya?",
    "choices": [
      {
        "label": "Lepas landas",
        "reason": "Keberangkatan udara ditandai lepas landas, terpisah dari proses menuju landasan."
      },
      {
        "label": "Lego jangkar di perairan pelabuhan",
        "reason": "Kapal yang sudah berlabuh di perairan pelabuhan dapat tercatat tiba sebelum sandar."
      },
      {
        "label": "Mendarat di landasan",
        "reason": "Untuk kedatangan udara, mendarat menjadi acuan meski bongkar belum dimulai."
      },
      {
        "label": "Melintasi Pos Lintas Batas saat masuk",
        "reason": "Pada jalur darat melalui pos, perlintasan masuk menjadi acuan kedatangan."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal tiba di perairan pelabuhan, menurunkan jangkar dan baru sandar esok hari. Tentukan peristiwa kedatangan paling awal. Peristiwa mana yang menjadi acuan waktunya?",
    "choices": [
      {
        "label": "Lepas sandar dari dermaga",
        "reason": "Untuk kapal yang bertolak langsung dari dermaga, lepas sandar menandai keberangkatan."
      },
      {
        "label": "Lego jangkar di perairan pelabuhan",
        "reason": "Kapal yang sudah berlabuh di perairan pelabuhan dapat tercatat tiba sebelum sandar."
      },
      {
        "label": "Lepas landas",
        "reason": "Keberangkatan udara ditandai lepas landas, terpisah dari proses menuju landasan."
      },
      {
        "label": "Melintasi Pos Lintas Batas saat masuk",
        "reason": "Pada jalur darat melalui pos, perlintasan masuk menjadi acuan kedatangan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Setelah bongkar, kapal berangkat langsung dari dermaga tanpa berlabuh lagi. Tentukan saat keberangkatan. Peristiwa mana yang menjadi acuan waktunya?",
    "choices": [
      {
        "label": "Melintasi Pos Lintas Batas saat masuk",
        "reason": "Pada jalur darat melalui pos, perlintasan masuk menjadi acuan kedatangan."
      },
      {
        "label": "Lepas sandar dari dermaga",
        "reason": "Untuk kapal yang bertolak langsung dari dermaga, lepas sandar menandai keberangkatan."
      },
      {
        "label": "Mendarat di landasan",
        "reason": "Untuk kedatangan udara, mendarat menjadi acuan meski bongkar belum dimulai."
      },
      {
        "label": "Lepas landas",
        "reason": "Keberangkatan udara ditandai lepas landas, terpisah dari proses menuju landasan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Truk datang melalui jalur darat dengan pemeriksaan di Pos Lintas Batas. Kapan kedatangan di pos itu dicatat? Peristiwa mana yang menjadi acuan waktunya?",
    "choices": [
      {
        "label": "Lepas sandar dari dermaga",
        "reason": "Untuk kapal yang bertolak langsung dari dermaga, lepas sandar menandai keberangkatan."
      },
      {
        "label": "Melintasi Pos Lintas Batas saat masuk",
        "reason": "Pada jalur darat melalui pos, perlintasan masuk menjadi acuan kedatangan."
      },
      {
        "label": "Lepas landas",
        "reason": "Keberangkatan udara ditandai lepas landas, terpisah dari proses menuju landasan."
      },
      {
        "label": "Mendarat di landasan",
        "reason": "Untuk kedatangan udara, mendarat menjadi acuan meski bongkar belum dimulai."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Pihak pelayaran melaporkan rencana waktu tibanya, sebelum melaporkan rincian muatan. Yang diminta adalah kode dan nama dokumen rencana. Pilih instrumen pelaporan yang paling sesuai.",
    "choices": [
      {
        "label": "BC 1.0 terkait RKSP",
        "reason": "RKSP memuat rencana kedatangan sarana pengangkut."
      },
      {
        "label": "PIB",
        "reason": "PIB digunakan importir untuk memberitahukan impor dalam prosedur umum ini."
      },
      {
        "label": "BC 1.1 inward",
        "reason": "Manifes masuk menyajikan muatan pada sisi kedatangan."
      },
      {
        "label": "BC 1.2",
        "reason": "BC 1.2 khusus untuk pengangkutan impor antarkawasan kantor berbeda menuju TPS."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Petugas membandingkan daftar muatan kapal yang baru tiba dengan barang bongkar di kantor tujuan. Pilih instrumen pelaporan yang paling sesuai.",
    "choices": [
      {
        "label": "BC 1.1 outward",
        "reason": "Manifes keluar melaporkan muatan pada sisi keberangkatan."
      },
      {
        "label": "BC 1.1 inward",
        "reason": "Manifes masuk menyajikan muatan pada sisi kedatangan."
      },
      {
        "label": "BC 1.2",
        "reason": "BC 1.2 khusus untuk pengangkutan impor antarkawasan kantor berbeda menuju TPS."
      },
      {
        "label": "PIB",
        "reason": "PIB digunakan importir untuk memberitahukan impor dalam prosedur umum ini."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Kapal akan meninggalkan kantor singgah dan pengangkut harus menyampaikan daftar barang yang berangkat. Pilih instrumen pelaporan yang paling sesuai.",
    "choices": [
      {
        "label": "BC 1.1 outward",
        "reason": "Manifes keluar melaporkan muatan pada sisi keberangkatan."
      },
      {
        "label": "BC 1.1 inward",
        "reason": "Manifes masuk menyajikan muatan pada sisi kedatangan."
      },
      {
        "label": "PIB",
        "reason": "PIB digunakan importir untuk memberitahukan impor dalam prosedur umum ini."
      },
      {
        "label": "BC 1.2",
        "reason": "BC 1.2 khusus untuk pengangkutan impor antarkawasan kantor berbeda menuju TPS."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Kontainer impor belum dikeluarkan untuk dipakai. Kontainer diangkut dari kawasan kantor pabean pertama ke TPS dalam kawasan kantor lain. Pilih instrumen pelaporan yang paling sesuai.",
    "choices": [
      {
        "label": "BC 1.2",
        "reason": "BC 1.2 khusus untuk pengangkutan impor antarkawasan kantor berbeda menuju TPS."
      },
      {
        "label": "BC 1.0 terkait RKSP",
        "reason": "RKSP memuat rencana kedatangan sarana pengangkut."
      },
      {
        "label": "BC 1.1 outward",
        "reason": "Manifes keluar melaporkan muatan pada sisi keberangkatan."
      },
      {
        "label": "BC 1.1 inward",
        "reason": "Manifes masuk menyajikan muatan pada sisi kedatangan."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Pihak pabrik akan mengajukan pemberitahuan impor umum untuk dipakai berdasarkan dokumen pengangkutan dan transaksi. Pilih instrumen pelaporan yang paling sesuai.",
    "choices": [
      {
        "label": "BC 1.1 outward",
        "reason": "Manifes keluar melaporkan muatan pada sisi keberangkatan."
      },
      {
        "label": "BC 1.0 terkait RKSP",
        "reason": "RKSP memuat rencana kedatangan sarana pengangkut."
      },
      {
        "label": "PIB",
        "reason": "PIB digunakan importir untuk memberitahukan impor dalam prosedur umum ini."
      },
      {
        "label": "BC 1.2",
        "reason": "BC 1.2 khusus untuk pengangkutan impor antarkawasan kantor berbeda menuju TPS."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal dijadwalkan tiba Selasa pukul 08.00 setelah berlayar 24 jam. Sesuai aturan perjalanan laut minimal 24 jam, kapan batas akhir RKSP?",
    "choices": [
      {
        "label": "Senin pukul 10.00",
        "reason": "Selisihnya hanya 22 jam, kurang dari waktu yang diwajibkan."
      },
      {
        "label": "Senin pukul 08.00",
        "reason": "Kurangi tepat 24 jam dari rencana kedatangan kapal."
      },
      {
        "label": "Selasa pukul 08.00",
        "reason": "Pelaporan tepat saat tiba melewati tenggat laut untuk perjalanan ini."
      },
      {
        "label": "Minggu pukul 08.00",
        "reason": "Pelaporan 48 jam sebelumnya lebih awal daripada batas akhir."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah kapal akan lepas sandar tepat pukul 09.00. Di antara catatan berikut, waktu penyampaian outward manifest mana yang paling akhir dan masih tepat waktu?",
    "choices": [
      {
        "label": "08.30",
        "reason": "Masih tepat waktu tetapi ada pilihan yang lebih dekat sebelum batas."
      },
      {
        "label": "09.00",
        "reason": "Tepat bersamaan tidak memenuhi syarat sebelum peristiwa acuan."
      },
      {
        "label": "09.01",
        "reason": "Penyampaian terlambat satu menit."
      },
      {
        "label": "08.59",
        "reason": "Jam ini mendahului peristiwa acuan satu menit. Ketentuannya sebelum kapal bertolak."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Manifes keluar mencatat 28 kontainer untuk tujuan X dan 17 untuk Y. Di X hanya 24 tercatat masuk, dan Y menerima lengkap. Berapa kontainer yang perlu ditelusuri untuk X?",
    "choices": [
      {
        "label": "21 kontainer",
        "reason": "Muatan Y keliru ditambahkan ke selisih X."
      },
      {
        "label": "4 kontainer",
        "reason": "Bandingkan pos X saja. Selisih 28 − 24 = 4."
      },
      {
        "label": "24 kontainer",
        "reason": "Ini jumlah tercatat di tujuan X, bukan selisih."
      },
      {
        "label": "45 kontainer",
        "reason": "Ini total seluruh muatan untuk X dan Y."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal dijadwalkan tiba Rabu pukul 10.00 setelah berlayar 32 jam. Sesuai aturan perjalanan laut minimal 24 jam, kapan batas akhir inward manifest?",
    "choices": [
      {
        "label": "Rabu pukul 10.00",
        "reason": "Pelaporan tepat saat tiba melewati tenggat laut untuk perjalanan ini."
      },
      {
        "label": "Selasa pukul 10.00",
        "reason": "Kurangi tepat 24 jam dari rencana kedatangan kapal."
      },
      {
        "label": "Senin pukul 10.00",
        "reason": "Pelaporan 48 jam sebelumnya lebih awal daripada batas akhir."
      },
      {
        "label": "Selasa pukul 12.00",
        "reason": "Selisihnya hanya 22 jam, kurang dari waktu yang diwajibkan."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah pesawat dijadwalkan mendarat tepat pukul 10.00. Di antara catatan berikut, waktu penyampaian inward manifest mana yang paling akhir dan masih tepat waktu?",
    "choices": [
      {
        "label": "09.30",
        "reason": "Masih tepat waktu tetapi ada pilihan yang lebih dekat sebelum batas."
      },
      {
        "label": "10.01",
        "reason": "Penyampaian terlambat satu menit."
      },
      {
        "label": "09.59",
        "reason": "Jam ini mendahului peristiwa acuan satu menit. Ketentuannya sebelum pendaratan."
      },
      {
        "label": "10.00",
        "reason": "Tepat bersamaan tidak memenuhi syarat sebelum peristiwa acuan."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Manifes keluar mencatat 26 kontainer untuk tujuan X dan 13 untuk Y. Di X hanya 19 tercatat masuk, dan Y menerima lengkap. Berapa kontainer yang perlu ditelusuri untuk X?",
    "choices": [
      {
        "label": "39 kontainer",
        "reason": "Ini total seluruh muatan untuk X dan Y."
      },
      {
        "label": "20 kontainer",
        "reason": "Muatan Y keliru ditambahkan ke selisih X."
      },
      {
        "label": "7 kontainer",
        "reason": "Bandingkan pos X saja. Selisih 26 − 19 = 7."
      },
      {
        "label": "19 kontainer",
        "reason": "Ini jumlah tercatat di tujuan X, bukan selisih."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal dijadwalkan tiba Kamis pukul 12.00 setelah berlayar 36 jam. Sesuai aturan perjalanan laut minimal 24 jam, kapan batas akhir RKSP?",
    "choices": [
      {
        "label": "Selasa pukul 12.00",
        "reason": "Pelaporan 48 jam sebelumnya lebih awal daripada batas akhir."
      },
      {
        "label": "Kamis pukul 12.00",
        "reason": "Pelaporan tepat saat tiba melewati tenggat laut untuk perjalanan ini."
      },
      {
        "label": "Rabu pukul 12.00",
        "reason": "Kurangi tepat 24 jam dari rencana kedatangan kapal."
      },
      {
        "label": "Rabu pukul 14.00",
        "reason": "Selisihnya hanya 22 jam, kurang dari waktu yang diwajibkan."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah kapal dengan waktu tempuh 14 jam akan tiba tepat pukul 11.00. Di antara catatan berikut, waktu penyampaian inward manifest mana yang paling akhir dan masih tepat waktu?",
    "choices": [
      {
        "label": "11.01",
        "reason": "Penyampaian terlambat satu menit."
      },
      {
        "label": "11.00",
        "reason": "Tepat bersamaan tidak memenuhi syarat sebelum peristiwa acuan."
      },
      {
        "label": "10.30",
        "reason": "Masih tepat waktu tetapi ada pilihan yang lebih dekat sebelum batas."
      },
      {
        "label": "10.59",
        "reason": "Jam ini mendahului peristiwa acuan satu menit. Ketentuannya sebelum tiba untuk pelayaran kurang dari 24 jam."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Manifes keluar mencatat 61 kontainer untuk tujuan X dan 21 untuk Y. Di X hanya 58 tercatat masuk, dan Y menerima lengkap. Berapa kontainer yang perlu ditelusuri untuk X?",
    "choices": [
      {
        "label": "82 kontainer",
        "reason": "Ini total seluruh muatan untuk X dan Y."
      },
      {
        "label": "3 kontainer",
        "reason": "Bandingkan pos X saja. Selisih 61 − 58 = 3."
      },
      {
        "label": "58 kontainer",
        "reason": "Ini jumlah tercatat di tujuan X, bukan selisih."
      },
      {
        "label": "24 kontainer",
        "reason": "Muatan Y keliru ditambahkan ke selisih X."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal dijadwalkan tiba Jumat pukul 14.00 setelah berlayar 48 jam. Sesuai aturan perjalanan laut minimal 24 jam, kapan batas akhir inward manifest?",
    "choices": [
      {
        "label": "Kamis pukul 16.00",
        "reason": "Selisihnya hanya 22 jam, kurang dari waktu yang diwajibkan."
      },
      {
        "label": "Rabu pukul 14.00",
        "reason": "Pelaporan 48 jam sebelumnya lebih awal daripada batas akhir."
      },
      {
        "label": "Jumat pukul 14.00",
        "reason": "Pelaporan tepat saat tiba melewati tenggat laut untuk perjalanan ini."
      },
      {
        "label": "Kamis pukul 14.00",
        "reason": "Kurangi tepat 24 jam dari rencana kedatangan kapal."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah pesawat akan lepas landas tepat pukul 12.00. Di antara catatan berikut, waktu penyampaian outward manifest mana yang paling akhir dan masih tepat waktu?",
    "choices": [
      {
        "label": "12.01",
        "reason": "Penyampaian terlambat satu menit."
      },
      {
        "label": "12.00",
        "reason": "Tepat bersamaan tidak memenuhi syarat sebelum peristiwa acuan."
      },
      {
        "label": "11.30",
        "reason": "Masih tepat waktu tetapi ada pilihan yang lebih dekat sebelum batas."
      },
      {
        "label": "11.59",
        "reason": "Jam ini mendahului peristiwa acuan satu menit. Ketentuannya sebelum keberangkatan."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Manifes keluar mencatat 36 kontainer untuk tujuan X dan 16 untuk Y. Di X hanya 27 tercatat masuk, dan Y menerima lengkap. Berapa kontainer yang perlu ditelusuri untuk X?",
    "choices": [
      {
        "label": "27 kontainer",
        "reason": "Ini jumlah tercatat di tujuan X, bukan selisih."
      },
      {
        "label": "52 kontainer",
        "reason": "Ini total seluruh muatan untuk X dan Y."
      },
      {
        "label": "25 kontainer",
        "reason": "Muatan Y keliru ditambahkan ke selisih X."
      },
      {
        "label": "9 kontainer",
        "reason": "Bandingkan pos X saja. Selisih 36 − 27 = 9."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Kapal dijadwalkan tiba Sabtu pukul 16.00 setelah berlayar 72 jam. Sesuai aturan perjalanan laut minimal 24 jam, kapan batas akhir inward manifest?",
    "choices": [
      {
        "label": "Jumat pukul 18.00",
        "reason": "Selisihnya hanya 22 jam, kurang dari waktu yang diwajibkan."
      },
      {
        "label": "Sabtu pukul 16.00",
        "reason": "Pelaporan tepat saat tiba melewati tenggat laut untuk perjalanan ini."
      },
      {
        "label": "Kamis pukul 16.00",
        "reason": "Pelaporan 48 jam sebelumnya lebih awal daripada batas akhir."
      },
      {
        "label": "Jumat pukul 16.00",
        "reason": "Kurangi tepat 24 jam dari rencana kedatangan kapal."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-impor-pengangkutan-dan-manifest",
    "prompt": "Sebuah kapal dengan waktu tempuh 23 jam akan tiba tepat pukul 13.00. Di antara catatan berikut, waktu penyampaian RKSP mana yang paling akhir dan masih tepat waktu?",
    "choices": [
      {
        "label": "12.30",
        "reason": "Masih tepat waktu tetapi ada pilihan yang lebih dekat sebelum batas."
      },
      {
        "label": "13.01",
        "reason": "Penyampaian terlambat satu menit."
      },
      {
        "label": "12.59",
        "reason": "Jam ini mendahului peristiwa acuan satu menit. Ketentuannya sebelum tiba untuk pelayaran pendek."
      },
      {
        "label": "13.00",
        "reason": "Tepat bersamaan tidak memenuhi syarat sebelum peristiwa acuan."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Arus barang dan pelaku",
    "ref": "https://beacukai.go.id/faq-angkut-terus-lanjut",
    "prompt": "Manifes keluar mencatat 42 kontainer untuk tujuan X dan 18 untuk Y. Di X hanya 40 tercatat masuk, dan Y menerima lengkap. Berapa kontainer yang perlu ditelusuri untuk X?",
    "choices": [
      {
        "label": "60 kontainer",
        "reason": "Ini total seluruh muatan untuk X dan Y."
      },
      {
        "label": "40 kontainer",
        "reason": "Ini jumlah tercatat di tujuan X, bukan selisih."
      },
      {
        "label": "20 kontainer",
        "reason": "Muatan Y keliru ditambahkan ke selisih X."
      },
      {
        "label": "2 kontainer",
        "reason": "Bandingkan pos X saja. Selisih 42 − 40 = 2."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Petugas hendak meneliti harga satuan sesudah potongan yang ditagihkan oleh penjual kepada pembeli. Dokumen mana yang menjadi bukti paling langsung?",
    "choices": [
      {
        "label": "Invoice komersial",
        "reason": "Faktur penjual mencantumkan rincian harga, potongan dan nilai tagihan."
      },
      {
        "label": "Bill of lading",
        "reason": "B/L mengidentifikasi pengangkutan melalui laut dan pelabuhan terkait."
      },
      {
        "label": "Izin instansi teknis terkait",
        "reason": "Pembatasan mensyaratkan izin yang sesuai dengan jenis dan cakupan barang."
      },
      {
        "label": "Air waybill",
        "reason": "AWB merekam pengangkutan kargo udara."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Ada dua puluh peti dan hanya satu berisi aksesoris. Petugas mencari rincian pengepakan menurut tanda peti. Dokumen mana yang menjadi bukti paling langsung?",
    "choices": [
      {
        "label": "Bill of lading",
        "reason": "B/L mengidentifikasi pengangkutan melalui laut dan pelabuhan terkait."
      },
      {
        "label": "Packing list",
        "reason": "Daftar kemasan menghubungkan nomor atau tanda kemasan dengan isinya."
      },
      {
        "label": "Air waybill",
        "reason": "AWB merekam pengangkutan kargo udara."
      },
      {
        "label": "Invoice komersial",
        "reason": "Faktur penjual mencantumkan rincian harga, potongan dan nilai tagihan."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Perusahaan perlu mencocokkan pelabuhan muat dan bongkar pada dokumen kontrak angkutan kapal laut. Dokumen mana yang menjadi bukti paling langsung?",
    "choices": [
      {
        "label": "Packing list",
        "reason": "Daftar kemasan menghubungkan nomor atau tanda kemasan dengan isinya."
      },
      {
        "label": "Izin instansi teknis terkait",
        "reason": "Pembatasan mensyaratkan izin yang sesuai dengan jenis dan cakupan barang."
      },
      {
        "label": "Invoice komersial",
        "reason": "Faktur penjual mencantumkan rincian harga, potongan dan nilai tagihan."
      },
      {
        "label": "Bill of lading",
        "reason": "B/L mengidentifikasi pengangkutan melalui laut dan pelabuhan terkait."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kiriman mengalami transit pesawat. Pengguna jasa memerlukan dokumen pengangkutan udara dari maskapai. Dokumen mana yang menjadi bukti paling langsung?",
    "choices": [
      {
        "label": "Invoice komersial",
        "reason": "Faktur penjual mencantumkan rincian harga, potongan dan nilai tagihan."
      },
      {
        "label": "Packing list",
        "reason": "Daftar kemasan menghubungkan nomor atau tanda kemasan dengan isinya."
      },
      {
        "label": "Air waybill",
        "reason": "AWB merekam pengangkutan kargo udara."
      },
      {
        "label": "Bill of lading",
        "reason": "B/L mengidentifikasi pengangkutan melalui laut dan pelabuhan terkait."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Barang dibatasi dan regulator mewajibkan persetujuan impor. Yang diperiksa adalah bukti pemenuhan kewajiban teknisnya. Dokumen mana yang menjadi bukti paling langsung?",
    "choices": [
      {
        "label": "Izin instansi teknis terkait",
        "reason": "Pembatasan mensyaratkan izin yang sesuai dengan jenis dan cakupan barang."
      },
      {
        "label": "Invoice komersial",
        "reason": "Faktur penjual mencantumkan rincian harga, potongan dan nilai tagihan."
      },
      {
        "label": "Air waybill",
        "reason": "AWB merekam pengangkutan kargo udara."
      },
      {
        "label": "Bill of lading",
        "reason": "B/L mengidentifikasi pengangkutan melalui laut dan pelabuhan terkait."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "PIB telah disampaikan. Importir akan melunasi pungutan dengan pembayaran melalui bank dan memerlukan identitas tagihan elektronik. Apa respons atau dokumen yang dicari?",
    "choices": [
      {
        "label": "SPPB",
        "reason": "Surat Persetujuan Pengeluaran Barang digunakan sebagai persetujuan keluar pada alur biasa."
      },
      {
        "label": "PIB",
        "reason": "PIB adalah pemberitahuan dari importir dengan data yang bersumber dari dokumen pelengkap."
      },
      {
        "label": "Kode billing",
        "reason": "Kode pembayaran digunakan untuk menyelesaikan pungutan melalui kanal bayar."
      },
      {
        "label": "SPJM",
        "reason": "Surat Pemberitahuan Jalur Merah memberi tahu importir mengenai penjaluran itu."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Pungutan tertentu boleh diselesaikan dengan penyerahan jaminan. Sistem meminta importir menyediakan jaminan tersebut. Apa respons atau dokumen yang dicari?",
    "choices": [
      {
        "label": "PIB",
        "reason": "PIB adalah pemberitahuan dari importir dengan data yang bersumber dari dokumen pelengkap."
      },
      {
        "label": "SPJM",
        "reason": "Surat Pemberitahuan Jalur Merah memberi tahu importir mengenai penjaluran itu."
      },
      {
        "label": "Nota Permintaan Jaminan",
        "reason": "NPJ memuat permintaan penyerahan jaminan atas kewajiban yang dijamin."
      },
      {
        "label": "SPPB",
        "reason": "Surat Persetujuan Pengeluaran Barang digunakan sebagai persetujuan keluar pada alur biasa."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sistem memutuskan penelitian dokumen serta pemeriksaan fisik sebelum pengeluaran. Importir menerima pemberitahuan jalur. Apa respons atau dokumen yang dicari?",
    "choices": [
      {
        "label": "Nota Permintaan Jaminan",
        "reason": "NPJ memuat permintaan penyerahan jaminan atas kewajiban yang dijamin."
      },
      {
        "label": "SPPB",
        "reason": "Surat Persetujuan Pengeluaran Barang digunakan sebagai persetujuan keluar pada alur biasa."
      },
      {
        "label": "SPJM",
        "reason": "Surat Pemberitahuan Jalur Merah memberi tahu importir mengenai penjaluran itu."
      },
      {
        "label": "PIB",
        "reason": "PIB adalah pemberitahuan dari importir dengan data yang bersumber dari dokumen pelengkap."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Persyaratan sudah dipenuhi dan barang akan keluar dalam prosedur biasa. Petugas gerbang mencari persetujuan pengeluaran. Apa respons atau dokumen yang dicari?",
    "choices": [
      {
        "label": "Nota Permintaan Jaminan",
        "reason": "NPJ memuat permintaan penyerahan jaminan atas kewajiban yang dijamin."
      },
      {
        "label": "PIB",
        "reason": "PIB adalah pemberitahuan dari importir dengan data yang bersumber dari dokumen pelengkap."
      },
      {
        "label": "SPPB",
        "reason": "Surat Persetujuan Pengeluaran Barang digunakan sebagai persetujuan keluar pada alur biasa."
      },
      {
        "label": "SPJM",
        "reason": "Surat Pemberitahuan Jalur Merah memberi tahu importir mengenai penjaluran itu."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Importir menyusun pernyataan pabean untuk pemasukan umum dengan menghitung sendiri pungutan yang terutang. Apa respons atau dokumen yang dicari?",
    "choices": [
      {
        "label": "SPJM",
        "reason": "Surat Pemberitahuan Jalur Merah memberi tahu importir mengenai penjaluran itu."
      },
      {
        "label": "PIB",
        "reason": "PIB adalah pemberitahuan dari importir dengan data yang bersumber dari dokumen pelengkap."
      },
      {
        "label": "Kode billing",
        "reason": "Kode pembayaran digunakan untuk menyelesaikan pungutan melalui kanal bayar."
      },
      {
        "label": "Nota Permintaan Jaminan",
        "reason": "NPJ memuat permintaan penyerahan jaminan atas kewajiban yang dijamin."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Perusahaan mendeklarasikan motor listrik sebagai komponen mekanis biasa. Perbedaan fungsi mengarah ke pos tarif lain. Bagian data apa yang paling perlu diperiksa ulang?",
    "choices": [
      {
        "label": "Konversi satuan kuantitas",
        "reason": "Samakan satuan sebelum menyimpulkan selisih jumlah barang."
      },
      {
        "label": "Pembebanan tarif yang berlaku",
        "reason": "Periksa tarif yang berlaku saat PIB memperoleh nomor pendaftaran."
      },
      {
        "label": "Klasifikasi barang",
        "reason": "Uraian dan fungsi teknis menentukan penggolongan pos barang."
      },
      {
        "label": "Nilai pabean",
        "reason": "CIF memperhitungkan angkut sampai tempat impor sepanjang belum tercakup."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Harga barang sudah benar, namun biaya angkut internasional belum ikut dalam dasar penghitungan bea masuk. Bagian data apa yang paling perlu diperiksa ulang?",
    "choices": [
      {
        "label": "Klasifikasi barang",
        "reason": "Uraian dan fungsi teknis menentukan penggolongan pos barang."
      },
      {
        "label": "Nilai pabean",
        "reason": "CIF memperhitungkan angkut sampai tempat impor sepanjang belum tercakup."
      },
      {
        "label": "Pembebanan tarif yang berlaku",
        "reason": "Periksa tarif yang berlaku saat PIB memperoleh nomor pendaftaran."
      },
      {
        "label": "Cakupan izin pembatasan",
        "reason": "Izin perlu mencakup tipe fisik produk yang memerlukan persetujuan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bukti persetujuan regulator hanya mencakup dua dari tiga tipe produk yang diberitahukan. Bagian data apa yang paling perlu diperiksa ulang?",
    "choices": [
      {
        "label": "Nilai pabean",
        "reason": "CIF memperhitungkan angkut sampai tempat impor sepanjang belum tercakup."
      },
      {
        "label": "Konversi satuan kuantitas",
        "reason": "Samakan satuan sebelum menyimpulkan selisih jumlah barang."
      },
      {
        "label": "Klasifikasi barang",
        "reason": "Uraian dan fungsi teknis menentukan penggolongan pos barang."
      },
      {
        "label": "Cakupan izin pembatasan",
        "reason": "Izin perlu mencakup tipe fisik produk yang memerlukan persetujuan."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Harga dan model cocok, namun jumlah dalam dokumen pembelian memakai lusin sedangkan data pemeriksaan memakai buah. Bagian data apa yang paling perlu diperiksa ulang?",
    "choices": [
      {
        "label": "Konversi satuan kuantitas",
        "reason": "Samakan satuan sebelum menyimpulkan selisih jumlah barang."
      },
      {
        "label": "Cakupan izin pembatasan",
        "reason": "Izin perlu mencakup tipe fisik produk yang memerlukan persetujuan."
      },
      {
        "label": "Pembebanan tarif yang berlaku",
        "reason": "Periksa tarif yang berlaku saat PIB memperoleh nomor pendaftaran."
      },
      {
        "label": "Nilai pabean",
        "reason": "CIF memperhitungkan angkut sampai tempat impor sepanjang belum tercakup."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kode barang sudah benar. Persentase yang digunakan diambil dari tabel lama, padahal tarif berubah sebelum nomor pendaftaran PIB diperoleh. Bagian data apa yang paling perlu diperiksa ulang?",
    "choices": [
      {
        "label": "Pembebanan tarif yang berlaku",
        "reason": "Periksa tarif yang berlaku saat PIB memperoleh nomor pendaftaran."
      },
      {
        "label": "Cakupan izin pembatasan",
        "reason": "Izin perlu mencakup tipe fisik produk yang memerlukan persetujuan."
      },
      {
        "label": "Konversi satuan kuantitas",
        "reason": "Samakan satuan sebelum menyimpulkan selisih jumlah barang."
      },
      {
        "label": "Klasifikasi barang",
        "reason": "Uraian dan fungsi teknis menentukan penggolongan pos barang."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Seorang wisatawan membawa barang pribadinya sendiri dalam bagasi saat pulang dari luar negeri. Prosedur apa yang paling tepat diperiksa untuk kasus tersebut?",
    "choices": [
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Pemasukan biasa untuk pemakaian di dalam negeri mengikuti jalur umum PIB."
      },
      {
        "label": "Ketentuan barang kiriman",
        "reason": "Pengiriman pos dengan pemberitahuan selain PIB memiliki tata cara tersendiri."
      },
      {
        "label": "Ketentuan barang penumpang",
        "reason": "Barang pribadi yang dibawa sendiri termasuk kategori penumpang."
      },
      {
        "label": "Tata cara khusus bantuan bencana",
        "reason": "Penetapan dan kondisi tanggap darurat mengarahkan penanganan ke tata cara khusus."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Paket belanja lintas negara masuk melalui penyelenggara pos dan diselesaikan dengan consignment note. Prosedur apa yang paling tepat diperiksa untuk kasus tersebut?",
    "choices": [
      {
        "label": "Ketentuan barang kiriman",
        "reason": "Pengiriman pos dengan pemberitahuan selain PIB memiliki tata cara tersendiri."
      },
      {
        "label": "Tata cara khusus bantuan bencana",
        "reason": "Penetapan dan kondisi tanggap darurat mengarahkan penanganan ke tata cara khusus."
      },
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Pemasukan biasa untuk pemakaian di dalam negeri mengikuti jalur umum PIB."
      },
      {
        "label": "Rush handling",
        "reason": "Pelayanan segera mengatur pengeluaran tertentu dengan prioritas waktu."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Muatan memperoleh persetujuan pelayanan segera karena sifatnya memerlukan pengeluaran cepat. Prosedur apa yang paling tepat diperiksa untuk kasus tersebut?",
    "choices": [
      {
        "label": "Ketentuan barang kiriman",
        "reason": "Pengiriman pos dengan pemberitahuan selain PIB memiliki tata cara tersendiri."
      },
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Pemasukan biasa untuk pemakaian di dalam negeri mengikuti jalur umum PIB."
      },
      {
        "label": "Rush handling",
        "reason": "Pelayanan segera mengatur pengeluaran tertentu dengan prioritas waktu."
      },
      {
        "label": "Tata cara khusus bantuan bencana",
        "reason": "Penetapan dan kondisi tanggap darurat mengarahkan penanganan ke tata cara khusus."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Barang bantuan dalam masa tanggap darurat telah ditetapkan untuk prosedur bantuan bencana oleh otoritas. Prosedur apa yang paling tepat diperiksa untuk kasus tersebut?",
    "choices": [
      {
        "label": "Tata cara khusus bantuan bencana",
        "reason": "Penetapan dan kondisi tanggap darurat mengarahkan penanganan ke tata cara khusus."
      },
      {
        "label": "Ketentuan barang penumpang",
        "reason": "Barang pribadi yang dibawa sendiri termasuk kategori penumpang."
      },
      {
        "label": "Rush handling",
        "reason": "Pelayanan segera mengatur pengeluaran tertentu dengan prioritas waktu."
      },
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Pemasukan biasa untuk pemakaian di dalam negeri mengikuti jalur umum PIB."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Mesin untuk pabrik lokal datang melalui pelabuhan umum dari luar negeri. Tidak ada fasilitas atau pelayanan khusus, dan pengeluaran menggunakan PIB. Prosedur apa yang paling tepat diperiksa untuk kasus tersebut?",
    "choices": [
      {
        "label": "Ketentuan barang kiriman",
        "reason": "Pengiriman pos dengan pemberitahuan selain PIB memiliki tata cara tersendiri."
      },
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Pemasukan biasa untuk pemakaian di dalam negeri mengikuti jalur umum PIB."
      },
      {
        "label": "Ketentuan barang penumpang",
        "reason": "Barang pribadi yang dibawa sendiri termasuk kategori penumpang."
      },
      {
        "label": "Tata cara khusus bantuan bencana",
        "reason": "Penetapan dan kondisi tanggap darurat mengarahkan penanganan ke tata cara khusus."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sebelum memesan barang, pembeli ingin melihat daftar pembatasan terkini berdasarkan komoditas dari sumber resmi terintegrasi. Kewajiban mana yang paling langsung menjawab persoalan ini?",
    "choices": [
      {
        "label": "Hitung sendiri pungutan yang terutang",
        "reason": "Importir melakukan penghitungan awal bea masuk, cukai dan pajak terkait sesuai kewajiban."
      },
      {
        "label": "Periksa referensi INTR pada portal INSW",
        "reason": "Portal LNSW menjadi rujukan untuk memeriksa ketentuan larangan dan pembatasan."
      },
      {
        "label": "Bayar kekurangan sesuai penetapan",
        "reason": "Selisih tagihan yang disetujui diselesaikan lewat pembayaran dalam kasus ini."
      },
      {
        "label": "Sampaikan dokumen pelengkap yang tertunda",
        "reason": "Keterlambatan berkas dapat menghambat PIB lanjutan sampai dokumen diserahkan atau penelitian terkait selesai."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Importir sudah memiliki izin tetapi belum mencantumkan informasi lartas pada pemberitahuan impornya. Kewajiban mana yang paling langsung menjawab persoalan ini?",
    "choices": [
      {
        "label": "Beritahukan ketentuan lartas dalam PIB",
        "reason": "Kepemilikan izin disertai kewajiban pemberitahuan barang dan lartas terkait."
      },
      {
        "label": "Periksa referensi INTR pada portal INSW",
        "reason": "Portal LNSW menjadi rujukan untuk memeriksa ketentuan larangan dan pembatasan."
      },
      {
        "label": "Sampaikan dokumen pelengkap yang tertunda",
        "reason": "Keterlambatan berkas dapat menghambat PIB lanjutan sampai dokumen diserahkan atau penelitian terkait selesai."
      },
      {
        "label": "Bayar kekurangan sesuai penetapan",
        "reason": "Selisih tagihan yang disetujui diselesaikan lewat pembayaran dalam kasus ini."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sesudah SPJM, kekurangan dokumen pendukung membuat layanan PIB berikutnya tertahan. Tindakan aktif apa yang memperbaiki kekurangan tersebut? Kewajiban mana yang paling langsung menjawab persoalan ini?",
    "choices": [
      {
        "label": "Periksa referensi INTR pada portal INSW",
        "reason": "Portal LNSW menjadi rujukan untuk memeriksa ketentuan larangan dan pembatasan."
      },
      {
        "label": "Hitung sendiri pungutan yang terutang",
        "reason": "Importir melakukan penghitungan awal bea masuk, cukai dan pajak terkait sesuai kewajiban."
      },
      {
        "label": "Beritahukan ketentuan lartas dalam PIB",
        "reason": "Kepemilikan izin disertai kewajiban pemberitahuan barang dan lartas terkait."
      },
      {
        "label": "Sampaikan dokumen pelengkap yang tertunda",
        "reason": "Keterlambatan berkas dapat menghambat PIB lanjutan sampai dokumen diserahkan atau penelitian terkait selesai."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Penelitian tarif telah menghasilkan selisih pungutan yang diakui importir dan akan dilunasi langsung. Kewajiban mana yang paling langsung menjawab persoalan ini?",
    "choices": [
      {
        "label": "Periksa referensi INTR pada portal INSW",
        "reason": "Portal LNSW menjadi rujukan untuk memeriksa ketentuan larangan dan pembatasan."
      },
      {
        "label": "Sampaikan dokumen pelengkap yang tertunda",
        "reason": "Keterlambatan berkas dapat menghambat PIB lanjutan sampai dokumen diserahkan atau penelitian terkait selesai."
      },
      {
        "label": "Bayar kekurangan sesuai penetapan",
        "reason": "Selisih tagihan yang disetujui diselesaikan lewat pembayaran dalam kasus ini."
      },
      {
        "label": "Beritahukan ketentuan lartas dalam PIB",
        "reason": "Kepemilikan izin disertai kewajiban pemberitahuan barang dan lartas terkait."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Sebelum memasukkan PIB, bagian impor harus menetapkan jumlah awal kewajiban dari dokumen transaksi. Kewajiban mana yang paling langsung menjawab persoalan ini?",
    "choices": [
      {
        "label": "Sampaikan dokumen pelengkap yang tertunda",
        "reason": "Keterlambatan berkas dapat menghambat PIB lanjutan sampai dokumen diserahkan atau penelitian terkait selesai."
      },
      {
        "label": "Bayar kekurangan sesuai penetapan",
        "reason": "Selisih tagihan yang disetujui diselesaikan lewat pembayaran dalam kasus ini."
      },
      {
        "label": "Hitung sendiri pungutan yang terutang",
        "reason": "Importir melakukan penghitungan awal bea masuk, cukai dan pajak terkait sesuai kewajiban."
      },
      {
        "label": "Beritahukan ketentuan lartas dalam PIB",
        "reason": "Kepemilikan izin disertai kewajiban pemberitahuan barang dan lartas terkait."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kantor beroperasi 24 jam setiap hari. SPJM atas PIB elektronik terbit Selasa pukul 13.00. Tidak ada libur nasional. Kapan batas dokumen pelengkap?",
    "choices": [
      {
        "label": "Kamis pukul 12.00",
        "reason": "Batas ini mundur satu hari terlalu jauh."
      },
      {
        "label": "Selasa pukul 23.59",
        "reason": "Tenggat tidak berakhir pada tengah malam hari penerbitan."
      },
      {
        "label": "Rabu pukul 12.00",
        "reason": "Kantor ini memakai hari berikutnya, dengan batas tengah hari."
      },
      {
        "label": "Rabu pukul 13.00",
        "reason": "Jam penerbitan SPJM tidak menjadi batas pada hari berikutnya."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin kumulatif mencakup 120 unit. Sebelumnya sudah direalisasikan 9 unit. Kiriman baru memuat 114 unit. Berapa unit baru yang belum tercakup sisa izin?",
    "choices": [
      {
        "label": "6 unit",
        "reason": "Angka ini mengabaikan pemakaian izin sebelumnya."
      },
      {
        "label": "3 unit",
        "reason": "Sisa kuota 111. Selisih terhadap 114 adalah 3."
      },
      {
        "label": "9 unit",
        "reason": "Ini realisasi lama, hanya sebagian yang menjadi selisih baru."
      },
      {
        "label": "111 unit",
        "reason": "Ini kuota tersisa sebelum kiriman baru."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dalam satu bulan terjadi perubahan tarif untuk pos yang sama. kontrak tanggal 6 saat tarif 15%, pengapalan tanggal 7 saat tarif 20%, nomor pendaftaran PIB tanggal 8 saat tarif 5%, SPPB tanggal 9 saat tarif 10%. Tanpa aturan peralihan, berapa tarif impor untuk dipakai?",
    "choices": [
      {
        "label": "10%",
        "reason": "SPPB terbit sesudah tarif pada pendaftaran ditentukan."
      },
      {
        "label": "5%",
        "reason": "Acuan pembebanan adalah ketika PIB mendapat nomor pendaftaran."
      },
      {
        "label": "15%",
        "reason": "Tanggal kontrak mengikat transaksi komersial, bukan acuan tarif PIB."
      },
      {
        "label": "20%",
        "reason": "Tanggal kirim mendahului pendaftaran PIB."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kantor beroperasi Senin sampai Jumat. SPJM atas PIB elektronik terbit Sabtu pukul 14.00. Tidak ada libur nasional. Kapan batas dokumen pelengkap?",
    "choices": [
      {
        "label": "Senin pukul 12.00",
        "reason": "Kantor ini memakai hari kerja berikutnya, dengan batas tengah hari."
      },
      {
        "label": "Senin pukul 14.00",
        "reason": "Jam penerbitan SPJM tidak menjadi batas pada hari berikutnya."
      },
      {
        "label": "Sabtu pukul 23.59",
        "reason": "Tenggat tidak berakhir pada tengah malam hari penerbitan."
      },
      {
        "label": "Selasa pukul 12.00",
        "reason": "Batas ini mundur satu hari terlalu jauh."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin kumulatif mencakup 150 unit. Sebelumnya sudah direalisasikan 12 unit. Kiriman baru memuat 142 unit. Berapa unit baru yang belum tercakup sisa izin?",
    "choices": [
      {
        "label": "138 unit",
        "reason": "Ini kuota tersisa sebelum kiriman baru."
      },
      {
        "label": "8 unit",
        "reason": "Angka ini mengabaikan pemakaian izin sebelumnya."
      },
      {
        "label": "4 unit",
        "reason": "Sisa kuota 138. Selisih terhadap 142 adalah 4."
      },
      {
        "label": "12 unit",
        "reason": "Ini realisasi lama, hanya sebagian yang menjadi selisih baru."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dalam satu bulan terjadi perubahan tarif untuk pos yang sama. kontrak tanggal 9 saat tarif 5%, pengapalan tanggal 10 saat tarif 10%, nomor pendaftaran PIB tanggal 11 saat tarif 15%, SPPB tanggal 12 saat tarif 20%. Tanpa aturan peralihan, berapa tarif impor untuk dipakai?",
    "choices": [
      {
        "label": "10%",
        "reason": "Tanggal kirim mendahului pendaftaran PIB."
      },
      {
        "label": "20%",
        "reason": "SPPB terbit sesudah tarif pada pendaftaran ditentukan."
      },
      {
        "label": "15%",
        "reason": "Acuan pembebanan adalah ketika PIB mendapat nomor pendaftaran."
      },
      {
        "label": "5%",
        "reason": "Tanggal kontrak mengikat transaksi komersial, bukan acuan tarif PIB."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kantor beroperasi 24 jam setiap hari. SPJM atas PIB elektronik terbit Minggu pukul 15.00. Tidak ada libur nasional. Kapan batas dokumen pelengkap?",
    "choices": [
      {
        "label": "Minggu pukul 23.59",
        "reason": "Tenggat tidak berakhir pada tengah malam hari penerbitan."
      },
      {
        "label": "Selasa pukul 12.00",
        "reason": "Batas ini mundur satu hari terlalu jauh."
      },
      {
        "label": "Senin pukul 15.00",
        "reason": "Jam penerbitan SPJM tidak menjadi batas pada hari berikutnya."
      },
      {
        "label": "Senin pukul 12.00",
        "reason": "Kantor ini memakai hari berikutnya, dengan batas tengah hari."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin kumulatif mencakup 240 unit. Sebelumnya sudah direalisasikan 15 unit. Kiriman baru memuat 230 unit. Berapa unit baru yang belum tercakup sisa izin?",
    "choices": [
      {
        "label": "225 unit",
        "reason": "Ini kuota tersisa sebelum kiriman baru."
      },
      {
        "label": "10 unit",
        "reason": "Angka ini mengabaikan pemakaian izin sebelumnya."
      },
      {
        "label": "15 unit",
        "reason": "Ini realisasi lama, hanya sebagian yang menjadi selisih baru."
      },
      {
        "label": "5 unit",
        "reason": "Sisa kuota 225. Selisih terhadap 230 adalah 5."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dalam satu bulan terjadi perubahan tarif untuk pos yang sama. kontrak tanggal 12 saat tarif 20%, pengapalan tanggal 13 saat tarif 5%, nomor pendaftaran PIB tanggal 14 saat tarif 10%, SPPB tanggal 15 saat tarif 15%. Tanpa aturan peralihan, berapa tarif impor untuk dipakai?",
    "choices": [
      {
        "label": "20%",
        "reason": "Tanggal kontrak mengikat transaksi komersial, bukan acuan tarif PIB."
      },
      {
        "label": "15%",
        "reason": "SPPB terbit sesudah tarif pada pendaftaran ditentukan."
      },
      {
        "label": "10%",
        "reason": "Acuan pembebanan adalah ketika PIB mendapat nomor pendaftaran."
      },
      {
        "label": "5%",
        "reason": "Tanggal kirim mendahului pendaftaran PIB."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kantor beroperasi Senin sampai Jumat. SPJM atas PIB elektronik terbit Kamis pukul 16.00. Tidak ada libur nasional. Kapan batas dokumen pelengkap?",
    "choices": [
      {
        "label": "Sabtu pukul 12.00",
        "reason": "Batas ini mundur satu hari terlalu jauh."
      },
      {
        "label": "Jumat pukul 16.00",
        "reason": "Jam penerbitan SPJM tidak menjadi batas pada hari berikutnya."
      },
      {
        "label": "Kamis pukul 23.59",
        "reason": "Tenggat tidak berakhir pada tengah malam hari penerbitan."
      },
      {
        "label": "Jumat pukul 12.00",
        "reason": "Kantor ini memakai hari kerja berikutnya, dengan batas tengah hari."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin kumulatif mencakup 270 unit. Sebelumnya sudah direalisasikan 18 unit. Kiriman baru memuat 258 unit. Berapa unit baru yang belum tercakup sisa izin?",
    "choices": [
      {
        "label": "12 unit",
        "reason": "Angka ini mengabaikan pemakaian izin sebelumnya."
      },
      {
        "label": "6 unit",
        "reason": "Sisa kuota 252. Selisih terhadap 258 adalah 6."
      },
      {
        "label": "252 unit",
        "reason": "Ini kuota tersisa sebelum kiriman baru."
      },
      {
        "label": "18 unit",
        "reason": "Ini realisasi lama, hanya sebagian yang menjadi selisih baru."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dalam satu bulan terjadi perubahan tarif untuk pos yang sama. kontrak tanggal 15 saat tarif 10%, pengapalan tanggal 16 saat tarif 15%, nomor pendaftaran PIB tanggal 17 saat tarif 20%, SPPB tanggal 18 saat tarif 5%. Tanpa aturan peralihan, berapa tarif impor untuk dipakai?",
    "choices": [
      {
        "label": "5%",
        "reason": "SPPB terbit sesudah tarif pada pendaftaran ditentukan."
      },
      {
        "label": "15%",
        "reason": "Tanggal kirim mendahului pendaftaran PIB."
      },
      {
        "label": "20%",
        "reason": "Acuan pembebanan adalah ketika PIB mendapat nomor pendaftaran."
      },
      {
        "label": "10%",
        "reason": "Tanggal kontrak mengikat transaksi komersial, bukan acuan tarif PIB."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Kantor beroperasi 24 jam setiap hari. SPJM atas PIB elektronik terbit Jumat pukul 17.00. Tidak ada libur nasional. Kapan batas dokumen pelengkap?",
    "choices": [
      {
        "label": "Jumat pukul 23.59",
        "reason": "Tenggat tidak berakhir pada tengah malam hari penerbitan."
      },
      {
        "label": "Sabtu pukul 12.00",
        "reason": "Kantor ini memakai hari berikutnya, dengan batas tengah hari."
      },
      {
        "label": "Minggu pukul 12.00",
        "reason": "Batas ini mundur satu hari terlalu jauh."
      },
      {
        "label": "Sabtu pukul 17.00",
        "reason": "Jam penerbitan SPJM tidak menjadi batas pada hari berikutnya."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Izin kumulatif mencakup 340 unit. Sebelumnya sudah direalisasikan 21 unit. Kiriman baru memuat 326 unit. Berapa unit baru yang belum tercakup sisa izin?",
    "choices": [
      {
        "label": "319 unit",
        "reason": "Ini kuota tersisa sebelum kiriman baru."
      },
      {
        "label": "14 unit",
        "reason": "Angka ini mengabaikan pemakaian izin sebelumnya."
      },
      {
        "label": "7 unit",
        "reason": "Sisa kuota 319. Selisih terhadap 326 adalah 7."
      },
      {
        "label": "21 unit",
        "reason": "Ini realisasi lama, hanya sebagian yang menjadi selisih baru."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Pelayanan impor",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dalam satu bulan terjadi perubahan tarif untuk pos yang sama. kontrak tanggal 18 saat tarif 15%, pengapalan tanggal 19 saat tarif 20%, nomor pendaftaran PIB tanggal 20 saat tarif 5%, SPPB tanggal 21 saat tarif 10%. Tanpa aturan peralihan, berapa tarif impor untuk dipakai?",
    "choices": [
      {
        "label": "10%",
        "reason": "SPPB terbit sesudah tarif pada pendaftaran ditentukan."
      },
      {
        "label": "15%",
        "reason": "Tanggal kontrak mengikat transaksi komersial, bukan acuan tarif PIB."
      },
      {
        "label": "5%",
        "reason": "Acuan pembebanan adalah ketika PIB mendapat nomor pendaftaran."
      },
      {
        "label": "20%",
        "reason": "Tanggal kirim mendahului pendaftaran PIB."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Kontainer semula penyok dan diganti dengan unit lain. Isi, nilai dan kapal tetap. Nomor identifikasi pada pintu berubah. Data mana yang menjadi objek perubahan?",
    "choices": [
      {
        "label": "Nilai FOB",
        "reason": "Perubahan angka harga pada dasar FOB memengaruhi nilai yang dilaporkan."
      },
      {
        "label": "Jumlah barang",
        "reason": "Perbedaan menyangkut banyaknya unit yang akan diekspor."
      },
      {
        "label": "Nomor peti kemas",
        "reason": "Identitas fisik kontainer berubah meski isinya tetap sama."
      },
      {
        "label": "Jenis valuta",
        "reason": "Mata uang transaksi ditunjukkan melalui kode valuta."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Kapal tetap sama, tetapi barang dipindahkan dari perjalanan ke-21 ke perjalanan ke-22 dengan kapal itu. Fokus pada penanda perjalanan. Data mana yang menjadi objek perubahan?",
    "choices": [
      {
        "label": "Nomor peti kemas",
        "reason": "Identitas fisik kontainer berubah meski isinya tetap sama."
      },
      {
        "label": "Jenis valuta",
        "reason": "Mata uang transaksi ditunjukkan melalui kode valuta."
      },
      {
        "label": "Nilai FOB",
        "reason": "Perubahan angka harga pada dasar FOB memengaruhi nilai yang dilaporkan."
      },
      {
        "label": "Nomor voyage",
        "reason": "Nomor voyage mengidentifikasi perjalanan kapal tertentu."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Transaksi sebenarnya dalam yen, namun kode mata uang yang dimasukkan adalah dolar AS. Data mana yang menjadi objek perubahan?",
    "choices": [
      {
        "label": "Jenis valuta",
        "reason": "Mata uang transaksi ditunjukkan melalui kode valuta."
      },
      {
        "label": "Nomor voyage",
        "reason": "Nomor voyage mengidentifikasi perjalanan kapal tertentu."
      },
      {
        "label": "Nomor peti kemas",
        "reason": "Identitas fisik kontainer berubah meski isinya tetap sama."
      },
      {
        "label": "Jumlah barang",
        "reason": "Perbedaan menyangkut banyaknya unit yang akan diekspor."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Kontrak tetap memakai dolar AS. Eksportir menemukan nominal harga barang di atas kapal belum dikurangi komponen yang tidak termasuk harga FOB. Data mana yang menjadi objek perubahan?",
    "choices": [
      {
        "label": "Jumlah barang",
        "reason": "Perbedaan menyangkut banyaknya unit yang akan diekspor."
      },
      {
        "label": "Nomor peti kemas",
        "reason": "Identitas fisik kontainer berubah meski isinya tetap sama."
      },
      {
        "label": "Jenis valuta",
        "reason": "Mata uang transaksi ditunjukkan melalui kode valuta."
      },
      {
        "label": "Nilai FOB",
        "reason": "Perubahan angka harga pada dasar FOB memengaruhi nilai yang dilaporkan."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Inspeksi menemukan 12 mesin, sedangkan dokumen menulis 21 mesin dengan tipe sama. Data mana yang menjadi objek perubahan?",
    "choices": [
      {
        "label": "Nilai FOB",
        "reason": "Perubahan angka harga pada dasar FOB memengaruhi nilai yang dilaporkan."
      },
      {
        "label": "Nomor voyage",
        "reason": "Nomor voyage mengidentifikasi perjalanan kapal tertentu."
      },
      {
        "label": "Jumlah barang",
        "reason": "Perbedaan menyangkut banyaknya unit yang akan diekspor."
      },
      {
        "label": "Jenis valuta",
        "reason": "Mata uang transaksi ditunjukkan melalui kode valuta."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Nomor kontainer keliru diketik. Tidak ada kerusakan dan barang akan masuk kawasan pabean pelabuhan muat secara biasa. Kapan batas khusus pembetulan data tersebut?",
    "choices": [
      {
        "label": "Tiga puluh hari sejak keberangkatan",
        "reason": "Penjualan barang atau makanan di pesawat memakai jangka tiga puluh hari sejak pesawat berangkat."
      },
      {
        "label": "Sebelum masuk kawasan pabean pemuatan",
        "reason": "Kesalahan biasa nomor peti kemas dibatasi oleh waktu pemasukan ke kawasan."
      },
      {
        "label": "Sebelum barang dimuat ke sarana pengangkut",
        "reason": "Kerusakan kemasan memberi acuan khusus pada saat pemuatan."
      },
      {
        "label": "Sebelum penyampaian PEB berikutnya",
        "reason": "Ekspor lewat transmisi atau pipa memakai penyampaian berikutnya sebagai batas."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Setelah masuk kawasan, kemasan rusak sehingga nomor peti kemas dan jumlah muatan perlu diubah sebelum barang naik kapal. Kapan batas khusus pembetulan data tersebut?",
    "choices": [
      {
        "label": "Tiga hari sejak keberangkatan",
        "reason": "Jumlah dan jenis ekspor curah memiliki batas tiga hari dari keberangkatan pengangkut."
      },
      {
        "label": "Sebelum masuk kawasan pabean pemuatan",
        "reason": "Kesalahan biasa nomor peti kemas dibatasi oleh waktu pemasukan ke kawasan."
      },
      {
        "label": "Tiga puluh hari sejak keberangkatan",
        "reason": "Penjualan barang atau makanan di pesawat memakai jangka tiga puluh hari sejak pesawat berangkat."
      },
      {
        "label": "Sebelum barang dimuat ke sarana pengangkut",
        "reason": "Kerusakan kemasan memberi acuan khusus pada saat pemuatan."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ada koreksi volume ekspor gas yang disalurkan langsung melalui pipa lintas batas. Kapan batas khusus pembetulan data tersebut?",
    "choices": [
      {
        "label": "Sebelum barang dimuat ke sarana pengangkut",
        "reason": "Kerusakan kemasan memberi acuan khusus pada saat pemuatan."
      },
      {
        "label": "Tiga hari sejak keberangkatan",
        "reason": "Jumlah dan jenis ekspor curah memiliki batas tiga hari dari keberangkatan pengangkut."
      },
      {
        "label": "Sebelum penyampaian PEB berikutnya",
        "reason": "Ekspor lewat transmisi atau pipa memakai penyampaian berikutnya sebagai batas."
      },
      {
        "label": "Tiga puluh hari sejak keberangkatan",
        "reason": "Penjualan barang atau makanan di pesawat memakai jangka tiga puluh hari sejak pesawat berangkat."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Jumlah final jagung curah yang diekspor melalui kapal berbeda setelah pemuatan. Fokus pada aturan khusus barang curah. Kapan batas khusus pembetulan data tersebut?",
    "choices": [
      {
        "label": "Sebelum barang dimuat ke sarana pengangkut",
        "reason": "Kerusakan kemasan memberi acuan khusus pada saat pemuatan."
      },
      {
        "label": "Tiga hari sejak keberangkatan",
        "reason": "Jumlah dan jenis ekspor curah memiliki batas tiga hari dari keberangkatan pengangkut."
      },
      {
        "label": "Tiga puluh hari sejak keberangkatan",
        "reason": "Penjualan barang atau makanan di pesawat memakai jangka tiga puluh hari sejak pesawat berangkat."
      },
      {
        "label": "Sebelum penyampaian PEB berikutnya",
        "reason": "Ekspor lewat transmisi atau pipa memakai penyampaian berikutnya sebagai batas."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Maskapai membetulkan jumlah makanan yang dijual di atas pesawat udara. Kapan batas khusus pembetulan data tersebut?",
    "choices": [
      {
        "label": "Tiga hari sejak keberangkatan",
        "reason": "Jumlah dan jenis ekspor curah memiliki batas tiga hari dari keberangkatan pengangkut."
      },
      {
        "label": "Sebelum masuk kawasan pabean pemuatan",
        "reason": "Kesalahan biasa nomor peti kemas dibatasi oleh waktu pemasukan ke kawasan."
      },
      {
        "label": "Sebelum barang dimuat ke sarana pengangkut",
        "reason": "Kerusakan kemasan memberi acuan khusus pada saat pemuatan."
      },
      {
        "label": "Tiga puluh hari sejak keberangkatan",
        "reason": "Penjualan barang atau makanan di pesawat memakai jangka tiga puluh hari sejak pesawat berangkat."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor dibatalkan. Kapal sudah bertolak dan keberangkatannya dibuktikan dengan manifes keluar. Dari kapan laporan pembatalan dihitung? Pilih peristiwa acuan untuk menghitung tenggat yang ditanyakan.",
    "choices": [
      {
        "label": "Tanggal diperolehnya nomor pendaftaran PEB",
        "reason": "Pembetulan umum memakai tanggal pendaftaran sebagai awal hitungan."
      },
      {
        "label": "Keberangkatan sarana pengangkut",
        "reason": "Keberangkatan yang tercatat dalam outward manifest menjadi acuan pembatalan ini."
      },
      {
        "label": "Tanggal pembatalan outward manifest",
        "reason": "Pembatalan manifes yang sudah terbit memiliki acuan tersendiri."
      },
      {
        "label": "Tanggal perkiraan ekspor",
        "reason": "Jika kapal batal dan belum ada outward manifest, dipakai tanggal perkiraan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pelayaran dibatalkan sebelum penerbitan manifes keluar. Tentukan awal hitungan laporan pembatalan PEB. Pilih peristiwa acuan untuk menghitung tenggat yang ditanyakan.",
    "choices": [
      {
        "label": "Keberangkatan sarana pengangkut",
        "reason": "Keberangkatan yang tercatat dalam outward manifest menjadi acuan pembatalan ini."
      },
      {
        "label": "Tanggal perkiraan ekspor",
        "reason": "Jika kapal batal dan belum ada outward manifest, dipakai tanggal perkiraan."
      },
      {
        "label": "Tanggal diperolehnya nomor pendaftaran PEB",
        "reason": "Pembetulan umum memakai tanggal pendaftaran sebagai awal hitungan."
      },
      {
        "label": "Tanggal pembatalan outward manifest",
        "reason": "Pembatalan manifes yang sudah terbit memiliki acuan tersendiri."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Manifes keluar sudah terbit, lalu sarana pengangkut batal berangkat dan manifes tersebut dibatalkan. Kapan mulai menghitung pelaporan pembatalan? Pilih peristiwa acuan untuk menghitung tenggat yang ditanyakan.",
    "choices": [
      {
        "label": "Tanggal pembatalan outward manifest",
        "reason": "Pembatalan manifes yang sudah terbit memiliki acuan tersendiri."
      },
      {
        "label": "Pemuatan ke sarana pengangkut",
        "reason": "Untuk muatan biasa di luar kawasan, koreksi jumlah harus dilakukan sebelum barang dimuat."
      },
      {
        "label": "Tanggal diperolehnya nomor pendaftaran PEB",
        "reason": "Pembetulan umum memakai tanggal pendaftaran sebagai awal hitungan."
      },
      {
        "label": "Keberangkatan sarana pengangkut",
        "reason": "Keberangkatan yang tercatat dalam outward manifest menjadi acuan pembatalan ini."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Eksportir melakukan pembetulan biasa atas data PEB yang boleh diubah dan tidak termasuk pengecualian. Dari kapan jangka 30 hari umum dihitung? Pilih peristiwa acuan untuk menghitung tenggat yang ditanyakan.",
    "choices": [
      {
        "label": "Keberangkatan sarana pengangkut",
        "reason": "Keberangkatan yang tercatat dalam outward manifest menjadi acuan pembatalan ini."
      },
      {
        "label": "Tanggal diperolehnya nomor pendaftaran PEB",
        "reason": "Pembetulan umum memakai tanggal pendaftaran sebagai awal hitungan."
      },
      {
        "label": "Pemuatan ke sarana pengangkut",
        "reason": "Untuk muatan biasa di luar kawasan, koreksi jumlah harus dilakukan sebelum barang dimuat."
      },
      {
        "label": "Tanggal perkiraan ekspor",
        "reason": "Jika kapal batal dan belum ada outward manifest, dipakai tanggal perkiraan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Petugas ingin mengetahui batas pembetulan jumlah barang biasa yang dimuat di luar kawasan sesuai izin, sebelum pemuatan berlangsung. Tentukan peristiwa batasnya. Pilih peristiwa acuan untuk menghitung tenggat yang ditanyakan.",
    "choices": [
      {
        "label": "Pemuatan ke sarana pengangkut",
        "reason": "Untuk muatan biasa di luar kawasan, koreksi jumlah harus dilakukan sebelum barang dimuat."
      },
      {
        "label": "Tanggal pembatalan outward manifest",
        "reason": "Pembatalan manifes yang sudah terbit memiliki acuan tersendiri."
      },
      {
        "label": "Tanggal diperolehnya nomor pendaftaran PEB",
        "reason": "Pembetulan umum memakai tanggal pendaftaran sebagai awal hitungan."
      },
      {
        "label": "Keberangkatan sarana pengangkut",
        "reason": "Keberangkatan yang tercatat dalam outward manifest menjadi acuan pembatalan ini."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Kapal berangkat membawa 58 dari 60 peti yang diberitahukan dan dua peti tertinggal di gudang. Istilah mana yang menggambarkan kondisi pengiriman ini?",
    "choices": [
      {
        "label": "Ekspor barang curah",
        "reason": "Karakter muatan lepas membedakan barang curah dari barang yang dikemas per peti."
      },
      {
        "label": "Short shipment",
        "reason": "Sebagian barang yang diberitahukan sudah terangkut, sebagian belum."
      },
      {
        "label": "Pembatalan ekspor",
        "reason": "Rencana mengeluarkan barang dihentikan sehingga perlu pelaporan pembatalan."
      },
      {
        "label": "Ekspor melalui saluran pipa",
        "reason": "Pengukuran berkala terkait ekspor barang cair atau gas melalui saluran tetap."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Semua peti tertinggal karena kapal penuh. Eksportir tetap akan mengirim dengan kapal pengganti. Istilah mana yang menggambarkan kondisi pengiriman ini?",
    "choices": [
      {
        "label": "Seluruh barang tidak terangkut",
        "reason": "Tidak satu unit pun naik kapal semula, sementara rencana ekspor berlanjut."
      },
      {
        "label": "Short shipment",
        "reason": "Sebagian barang yang diberitahukan sudah terangkut, sebagian belum."
      },
      {
        "label": "Pembatalan ekspor",
        "reason": "Rencana mengeluarkan barang dihentikan sehingga perlu pelaporan pembatalan."
      },
      {
        "label": "Ekspor melalui saluran pipa",
        "reason": "Pengukuran berkala terkait ekspor barang cair atau gas melalui saluran tetap."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembeli membatalkan pesanan. PEB sudah terdaftar, barang belum ditegah, dan transaksi tidak akan dilanjutkan. Istilah mana yang menggambarkan kondisi pengiriman ini?",
    "choices": [
      {
        "label": "Short shipment",
        "reason": "Sebagian barang yang diberitahukan sudah terangkut, sebagian belum."
      },
      {
        "label": "Ekspor melalui saluran pipa",
        "reason": "Pengukuran berkala terkait ekspor barang cair atau gas melalui saluran tetap."
      },
      {
        "label": "Pembatalan ekspor",
        "reason": "Rencana mengeluarkan barang dihentikan sehingga perlu pelaporan pembatalan."
      },
      {
        "label": "Seluruh barang tidak terangkut",
        "reason": "Tidak satu unit pun naik kapal semula, sementara rencana ekspor berlanjut."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Muatan melewati jalur transmisi tetap dan pembacaan meter menentukan volume pada akhir periode. Istilah mana yang menggambarkan kondisi pengiriman ini?",
    "choices": [
      {
        "label": "Ekspor barang curah",
        "reason": "Karakter muatan lepas membedakan barang curah dari barang yang dikemas per peti."
      },
      {
        "label": "Ekspor melalui saluran pipa",
        "reason": "Pengukuran berkala terkait ekspor barang cair atau gas melalui saluran tetap."
      },
      {
        "label": "Pembatalan ekspor",
        "reason": "Rencana mengeluarkan barang dihentikan sehingga perlu pelaporan pembatalan."
      },
      {
        "label": "Seluruh barang tidak terangkut",
        "reason": "Tidak satu unit pun naik kapal semula, sementara rencana ekspor berlanjut."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Perusahaan mengirim biji-bijian lepas langsung ke ruang muat kapal tanpa unit kemasan satuan. Seluruh barang terangkut sesuai rencana. Istilah mana yang menggambarkan kondisi pengiriman ini?",
    "choices": [
      {
        "label": "Ekspor barang curah",
        "reason": "Karakter muatan lepas membedakan barang curah dari barang yang dikemas per peti."
      },
      {
        "label": "Pembatalan ekspor",
        "reason": "Rencana mengeluarkan barang dihentikan sehingga perlu pelaporan pembatalan."
      },
      {
        "label": "Seluruh barang tidak terangkut",
        "reason": "Tidak satu unit pun naik kapal semula, sementara rencana ekspor berlanjut."
      },
      {
        "label": "Short shipment",
        "reason": "Sebagian barang yang diberitahukan sudah terangkut, sebagian belum."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Wisatawan berangkat membawa kamera miliknya untuk digunakan sendiri selama perjalanan. Kategori manakah yang menjelaskan perlakuan PEB dalam contoh ini?",
    "choices": [
      {
        "label": "Barang pelintas batas",
        "reason": "Status pelintas dan jalur perbatasan menjadi dasar pengecualian kategori ini."
      },
      {
        "label": "Barang kiriman sampai 30 kg",
        "reason": "Kiriman dengan berat tidak melebihi 30 kg tercantum dalam pengecualian yang dirujuk."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Kepemilikan dan penggunaan pribadi oleh penumpang masuk pengecualian penyampaian PEB."
      },
      {
        "label": "Ekspor komersial dengan PEB",
        "reason": "Ekspor dagang biasa disampaikan melalui pemberitahuan ekspor barang."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pilot yang bertugas membawa perlengkapan pribadinya dalam penerbangan internasional. Kategori manakah yang menjelaskan perlakuan PEB dalam contoh ini?",
    "choices": [
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas membedakannya dari penumpang biasa."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Kepemilikan dan penggunaan pribadi oleh penumpang masuk pengecualian penyampaian PEB."
      },
      {
        "label": "Ekspor komersial dengan PEB",
        "reason": "Ekspor dagang biasa disampaikan melalui pemberitahuan ekspor barang."
      },
      {
        "label": "Barang pelintas batas",
        "reason": "Status pelintas dan jalur perbatasan menjadi dasar pengecualian kategori ini."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Penduduk perbatasan yang memenuhi ketentuan melintas melalui pos resmi membawa barang sesuai skema lintas batas. Kategori manakah yang menjelaskan perlakuan PEB dalam contoh ini?",
    "choices": [
      {
        "label": "Barang pelintas batas",
        "reason": "Status pelintas dan jalur perbatasan menjadi dasar pengecualian kategori ini."
      },
      {
        "label": "Ekspor komersial dengan PEB",
        "reason": "Ekspor dagang biasa disampaikan melalui pemberitahuan ekspor barang."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Kepemilikan dan penggunaan pribadi oleh penumpang masuk pengecualian penyampaian PEB."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas membedakannya dari penumpang biasa."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Paket dikirim penyelenggara pos dengan berat 27 kg. Pilih kategori pengecualian PEB berdasarkan batas berat dalam FAQ ekspor DJBC. Kategori manakah yang menjelaskan perlakuan PEB dalam contoh ini?",
    "choices": [
      {
        "label": "Ekspor komersial dengan PEB",
        "reason": "Ekspor dagang biasa disampaikan melalui pemberitahuan ekspor barang."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas membedakannya dari penumpang biasa."
      },
      {
        "label": "Barang kiriman sampai 30 kg",
        "reason": "Kiriman dengan berat tidak melebihi 30 kg tercantum dalam pengecualian yang dirujuk."
      },
      {
        "label": "Barang pelintas batas",
        "reason": "Status pelintas dan jalur perbatasan menjadi dasar pengecualian kategori ini."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pabrik mengekspor dua kontainer furnitur dalam perdagangan umum lewat kapal. Tidak ada fasilitas pengecualian. Kategori manakah yang menjelaskan perlakuan PEB dalam contoh ini?",
    "choices": [
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas membedakannya dari penumpang biasa."
      },
      {
        "label": "Ekspor komersial dengan PEB",
        "reason": "Ekspor dagang biasa disampaikan melalui pemberitahuan ekspor barang."
      },
      {
        "label": "Barang pelintas batas",
        "reason": "Status pelintas dan jalur perbatasan menjadi dasar pengecualian kategori ini."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Kepemilikan dan penggunaan pribadi oleh penumpang masuk pengecualian penyampaian PEB."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor biasa diperkirakan tanggal 15, sedangkan barang masuk kawasan muat tanggal 14. Semua dalam bulan yang sama. Tanggal berapa PEB paling awal dapat disampaikan?",
    "choices": [
      {
        "label": "14",
        "reason": "Ini hari masuk kawasan, bukan hari pembukaan jendela."
      },
      {
        "label": "8",
        "reason": "Kurangi tujuh hari dari tanggal perkiraan ekspor, yaitu 15 − 7."
      },
      {
        "label": "9",
        "reason": "Tanggal ini sudah satu hari setelah awal jendela."
      },
      {
        "label": "7",
        "reason": "Perhitungan dimulai dari pemasukan kawasan, padahal acuannya perkiraan ekspor."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "PEB mencatat 70 peti. Kapal hanya membawa 61. Dari sisa peti, 2 rusak setelah kapal berangkat. Berapa peti yang tidak terangkut pada keberangkatan awal?",
    "choices": [
      {
        "label": "61 peti",
        "reason": "Ini realisasi keberangkatan."
      },
      {
        "label": "9 peti",
        "reason": "Jumlah awal dikurangi muatan aktual adalah 70 − 61 = 9. Kerusakan sesudahnya tidak mengubah catatan awal."
      },
      {
        "label": "7 peti",
        "reason": "Ini hanya sisa yang tidak rusak."
      },
      {
        "label": "11 peti",
        "reason": "Peti rusak sudah termasuk muatan yang tertinggal."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembetulan jumlah barang curah di kapal dihitung dari keberangkatan. Sebanyak 2 hari dari jangka waktu yang berlaku sudah terpakai. Berapa hari jatah pembetulan yang tersisa?",
    "choices": [
      {
        "label": "5 hari",
        "reason": "Hari yang terpakai harus dikurangkan."
      },
      {
        "label": "58 hari",
        "reason": "Jangka awal 60 hari tidak berlaku untuk pembetulan ini."
      },
      {
        "label": "1 hari",
        "reason": "Batas untuk kasus ini 3 hari. Kurangi 2 hari terpakai."
      },
      {
        "label": "3 hari",
        "reason": "Ini seluruh jangka waktu sebelum dikurangi pemakaian."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor biasa diperkirakan tanggal 18, sedangkan barang masuk kawasan muat tanggal 15. Semua dalam bulan yang sama. Tanggal berapa PEB paling awal dapat disampaikan?",
    "choices": [
      {
        "label": "15",
        "reason": "Ini hari masuk kawasan, bukan hari pembukaan jendela."
      },
      {
        "label": "12",
        "reason": "Tanggal ini sudah satu hari setelah awal jendela."
      },
      {
        "label": "11",
        "reason": "Kurangi tujuh hari dari tanggal perkiraan ekspor, yaitu 18 − 7."
      },
      {
        "label": "8",
        "reason": "Perhitungan dimulai dari pemasukan kawasan, padahal acuannya perkiraan ekspor."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "PEB mencatat 82 peti. Kapal hanya membawa 70. Dari sisa peti, 3 rusak setelah kapal berangkat. Berapa peti yang tidak terangkut pada keberangkatan awal?",
    "choices": [
      {
        "label": "70 peti",
        "reason": "Ini realisasi keberangkatan."
      },
      {
        "label": "9 peti",
        "reason": "Ini hanya sisa yang tidak rusak."
      },
      {
        "label": "12 peti",
        "reason": "Jumlah awal dikurangi muatan aktual adalah 82 − 70 = 12. Kerusakan sesudahnya tidak mengubah catatan awal."
      },
      {
        "label": "15 peti",
        "reason": "Peti rusak sudah termasuk muatan yang tertinggal."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembetulan jenis barang yang terangkut sebagian dihitung dari keberangkatan. Sebanyak 19 hari dari jangka waktu yang berlaku sudah terpakai. Berapa hari jatah pembetulan yang tersisa?",
    "choices": [
      {
        "label": "41 hari",
        "reason": "Jangka awal 60 hari tidak berlaku untuk pembetulan ini."
      },
      {
        "label": "11 hari",
        "reason": "Batas untuk kasus ini 30 hari. Kurangi 19 hari terpakai."
      },
      {
        "label": "49 hari",
        "reason": "Hari yang terpakai harus dikurangkan."
      },
      {
        "label": "30 hari",
        "reason": "Ini seluruh jangka waktu sebelum dikurangi pemakaian."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor biasa diperkirakan tanggal 22, sedangkan barang masuk kawasan muat tanggal 20. Semua dalam bulan yang sama. Tanggal berapa PEB paling awal dapat disampaikan?",
    "choices": [
      {
        "label": "15",
        "reason": "Kurangi tujuh hari dari tanggal perkiraan ekspor, yaitu 22 − 7."
      },
      {
        "label": "13",
        "reason": "Perhitungan dimulai dari pemasukan kawasan, padahal acuannya perkiraan ekspor."
      },
      {
        "label": "20",
        "reason": "Ini hari masuk kawasan, bukan hari pembukaan jendela."
      },
      {
        "label": "16",
        "reason": "Tanggal ini sudah satu hari setelah awal jendela."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "PEB mencatat 94 peti. Kapal hanya membawa 86. Dari sisa peti, 4 rusak setelah kapal berangkat. Berapa peti yang tidak terangkut pada keberangkatan awal?",
    "choices": [
      {
        "label": "8 peti",
        "reason": "Jumlah awal dikurangi muatan aktual adalah 94 − 86 = 8. Kerusakan sesudahnya tidak mengubah catatan awal."
      },
      {
        "label": "12 peti",
        "reason": "Peti rusak sudah termasuk muatan yang tertinggal."
      },
      {
        "label": "4 peti",
        "reason": "Ini hanya sisa yang tidak rusak."
      },
      {
        "label": "86 peti",
        "reason": "Ini realisasi keberangkatan."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembetulan nilai FOB ekspor gas bumi dihitung dari tanggal PEB. Sebanyak 29 hari dari jangka waktu yang berlaku sudah terpakai. Berapa hari jatah pembetulan yang tersisa?",
    "choices": [
      {
        "label": "16 hari",
        "reason": "Batas untuk kasus ini 45 hari. Kurangi 29 hari terpakai."
      },
      {
        "label": "74 hari",
        "reason": "Hari yang terpakai harus dikurangkan."
      },
      {
        "label": "45 hari",
        "reason": "Ini seluruh jangka waktu sebelum dikurangi pemakaian."
      },
      {
        "label": "31 hari",
        "reason": "Jangka awal 60 hari tidak berlaku untuk pembetulan ini."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor biasa diperkirakan tanggal 25, sedangkan barang masuk kawasan muat tanggal 21. Semua dalam bulan yang sama. Tanggal berapa PEB paling awal dapat disampaikan?",
    "choices": [
      {
        "label": "19",
        "reason": "Tanggal ini sudah satu hari setelah awal jendela."
      },
      {
        "label": "14",
        "reason": "Perhitungan dimulai dari pemasukan kawasan, padahal acuannya perkiraan ekspor."
      },
      {
        "label": "21",
        "reason": "Ini hari masuk kawasan, bukan hari pembukaan jendela."
      },
      {
        "label": "18",
        "reason": "Kurangi tujuh hari dari tanggal perkiraan ekspor, yaitu 25 − 7."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "PEB mencatat 106 peti. Kapal hanya membawa 90. Dari sisa peti, 5 rusak setelah kapal berangkat. Berapa peti yang tidak terangkut pada keberangkatan awal?",
    "choices": [
      {
        "label": "90 peti",
        "reason": "Ini realisasi keberangkatan."
      },
      {
        "label": "21 peti",
        "reason": "Peti rusak sudah termasuk muatan yang tertinggal."
      },
      {
        "label": "11 peti",
        "reason": "Ini hanya sisa yang tidak rusak."
      },
      {
        "label": "16 peti",
        "reason": "Jumlah awal dikurangi muatan aktual adalah 106 − 90 = 16. Kerusakan sesudahnya tidak mengubah catatan awal."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembetulan valuta ekspor kopi dihitung dari tanggal PEB. Sebanyak 16 hari dari jangka waktu yang berlaku sudah terpakai. Berapa hari jatah pembetulan yang tersisa?",
    "choices": [
      {
        "label": "14 hari",
        "reason": "Batas untuk kasus ini 30 hari. Kurangi 16 hari terpakai."
      },
      {
        "label": "44 hari",
        "reason": "Jangka awal 60 hari tidak berlaku untuk pembetulan ini."
      },
      {
        "label": "30 hari",
        "reason": "Ini seluruh jangka waktu sebelum dikurangi pemakaian."
      },
      {
        "label": "46 hari",
        "reason": "Hari yang terpakai harus dikurangkan."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Ekspor biasa diperkirakan tanggal 29, sedangkan barang masuk kawasan muat tanggal 24. Semua dalam bulan yang sama. Tanggal berapa PEB paling awal dapat disampaikan?",
    "choices": [
      {
        "label": "22",
        "reason": "Kurangi tujuh hari dari tanggal perkiraan ekspor, yaitu 29 − 7."
      },
      {
        "label": "23",
        "reason": "Tanggal ini sudah satu hari setelah awal jendela."
      },
      {
        "label": "17",
        "reason": "Perhitungan dimulai dari pemasukan kawasan, padahal acuannya perkiraan ekspor."
      },
      {
        "label": "24",
        "reason": "Ini hari masuk kawasan, bukan hari pembukaan jendela."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "PEB mencatat 118 peti. Kapal hanya membawa 111. Dari sisa peti, 6 rusak setelah kapal berangkat. Berapa peti yang tidak terangkut pada keberangkatan awal?",
    "choices": [
      {
        "label": "1 peti",
        "reason": "Ini hanya sisa yang tidak rusak."
      },
      {
        "label": "7 peti",
        "reason": "Jumlah awal dikurangi muatan aktual adalah 118 − 111 = 7. Kerusakan sesudahnya tidak mengubah catatan awal."
      },
      {
        "label": "13 peti",
        "reason": "Peti rusak sudah termasuk muatan yang tertinggal."
      },
      {
        "label": "111 peti",
        "reason": "Ini realisasi keberangkatan."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Tata laksana ekspor",
    "ref": "https://beacukai.go.id/faq-tatalaksana-ekspor",
    "prompt": "Pembetulan jumlah ekspor udara akibat selisih timbang pengangkut dihitung dari keberangkatan. Sebanyak 1 hari dari jangka waktu yang berlaku sudah terpakai. Berapa hari jatah pembetulan yang tersisa?",
    "choices": [
      {
        "label": "59 hari",
        "reason": "Jangka awal 60 hari tidak berlaku untuk pembetulan ini."
      },
      {
        "label": "2 hari",
        "reason": "Batas untuk kasus ini 3 hari. Kurangi 1 hari terpakai."
      },
      {
        "label": "3 hari",
        "reason": "Ini seluruh jangka waktu sebelum dikurangi pemakaian."
      },
      {
        "label": "4 hari",
        "reason": "Hari yang terpakai harus dikurangkan."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Penjual dan importir bertransaksi secara wajar. Harga yang sebenarnya dibayar dapat dibuktikan dan seluruh penyesuaian diketahui. Metode penentuan nilai pabean apa yang digambarkan?",
    "choices": [
      {
        "label": "Nilai transaksi barang bersangkutan",
        "reason": "Dasar pertama ialah harga aktual transaksi impor itu sendiri setelah penyesuaian yang disyaratkan."
      },
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Kemampuan saling menggantikan secara komersial menjadi petunjuk barang serupa."
      },
      {
        "label": "Nilai transaksi barang identik",
        "reason": "Kesamaan menyeluruh membuat pembanding identik didahulukan dari yang hanya serupa."
      },
      {
        "label": "Komputasi",
        "reason": "Biaya pembentuk produk dan komponen lain ditambahkan untuk membangun nilai pabean."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Transaksi sendiri ditolak. Ada pembanding sah dengan karakter fisik, mutu, reputasi dan negara produksi sama persis. Pilih metode terdekat dalam urutan normal. Metode penentuan nilai pabean apa yang digambarkan?",
    "choices": [
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Kemampuan saling menggantikan secara komersial menjadi petunjuk barang serupa."
      },
      {
        "label": "Deduksi",
        "reason": "Titik tolaknya harga penjualan dalam negeri yang disesuaikan dengan pengurangan."
      },
      {
        "label": "Komputasi",
        "reason": "Biaya pembentuk produk dan komponen lain ditambahkan untuk membangun nilai pabean."
      },
      {
        "label": "Nilai transaksi barang identik",
        "reason": "Kesamaan menyeluruh membuat pembanding identik didahulukan dari yang hanya serupa."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tidak ada pembanding identik. Produk lain dari negara produksi sama dapat dipertukarkan secara komersial dan mempunyai bahan serta fungsi sebanding. Metode penentuan nilai pabean apa yang digambarkan?",
    "choices": [
      {
        "label": "Deduksi",
        "reason": "Titik tolaknya harga penjualan dalam negeri yang disesuaikan dengan pengurangan."
      },
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Kemampuan saling menggantikan secara komersial menjadi petunjuk barang serupa."
      },
      {
        "label": "Komputasi",
        "reason": "Biaya pembentuk produk dan komponen lain ditambahkan untuk membangun nilai pabean."
      },
      {
        "label": "Nilai transaksi barang identik",
        "reason": "Kesamaan menyeluruh membuat pembanding identik didahulukan dari yang hanya serupa."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Petugas memakai harga jual satuan dengan jumlah penjualan agregat terbesar di pasar domestik lalu mengurangi komponen yang ditentukan. Metode penentuan nilai pabean apa yang digambarkan?",
    "choices": [
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Kemampuan saling menggantikan secara komersial menjadi petunjuk barang serupa."
      },
      {
        "label": "Deduksi",
        "reason": "Titik tolaknya harga penjualan dalam negeri yang disesuaikan dengan pengurangan."
      },
      {
        "label": "Komputasi",
        "reason": "Biaya pembentuk produk dan komponen lain ditambahkan untuk membangun nilai pabean."
      },
      {
        "label": "Nilai transaksi barang identik",
        "reason": "Kesamaan menyeluruh membuat pembanding identik didahulukan dari yang hanya serupa."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Produsen membuka catatan biaya bahan, pembuatan, laba dan biaya umum. Komponen pembentuk nilai itu dijumlahkan. Metode penentuan nilai pabean apa yang digambarkan?",
    "choices": [
      {
        "label": "Nilai transaksi barang bersangkutan",
        "reason": "Dasar pertama ialah harga aktual transaksi impor itu sendiri setelah penyesuaian yang disyaratkan."
      },
      {
        "label": "Komputasi",
        "reason": "Biaya pembentuk produk dan komponen lain ditambahkan untuk membangun nilai pabean."
      },
      {
        "label": "Nilai transaksi barang serupa",
        "reason": "Kemampuan saling menggantikan secara komersial menjadi petunjuk barang serupa."
      },
      {
        "label": "Deduksi",
        "reason": "Titik tolaknya harga penjualan dalam negeri yang disesuaikan dengan pengurangan."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pabrik pembeli memasok cetakan secara cuma-cuma untuk memproduksi barang impor. Nilainya belum masuk harga. Unsur penambah nilai transaksi mana yang sedang diteliti?",
    "choices": [
      {
        "label": "Assist",
        "reason": "Kontribusi barang atau jasa dari pembeli untuk produksi perlu ditelaah dan dialokasikan sesuai syarat."
      },
      {
        "label": "Proceeds",
        "reason": "Sebagian hasil penjualan berikutnya mengalir kembali kepada penjual."
      },
      {
        "label": "Royalti atau biaya lisensi",
        "reason": "Pembayaran atas hak terkait produk yang menjadi syarat jual beli dapat menambah nilai."
      },
      {
        "label": "Biaya pengepakan",
        "reason": "Peti dan pekerjaan mengemas yang dibayar pembeli perlu dihitung bila belum termasuk harga."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pembeli wajib membayar lisensi penggunaan merek yang terkait langsung dengan produk sebagai syarat penjualan. Unsur penambah nilai transaksi mana yang sedang diteliti?",
    "choices": [
      {
        "label": "Freight",
        "reason": "Komponen ini menanggung jasa transportasi barang sampai tempat impor."
      },
      {
        "label": "Biaya pengepakan",
        "reason": "Peti dan pekerjaan mengemas yang dibayar pembeli perlu dihitung bila belum termasuk harga."
      },
      {
        "label": "Royalti atau biaya lisensi",
        "reason": "Pembayaran atas hak terkait produk yang menjadi syarat jual beli dapat menambah nilai."
      },
      {
        "label": "Proceeds",
        "reason": "Sebagian hasil penjualan berikutnya mengalir kembali kepada penjual."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pemasok berhak atas bagian tertentu dari hasil penjualan kembali di Indonesia yang dapat dihitung secara objektif. Unsur penambah nilai transaksi mana yang sedang diteliti?",
    "choices": [
      {
        "label": "Freight",
        "reason": "Komponen ini menanggung jasa transportasi barang sampai tempat impor."
      },
      {
        "label": "Royalti atau biaya lisensi",
        "reason": "Pembayaran atas hak terkait produk yang menjadi syarat jual beli dapat menambah nilai."
      },
      {
        "label": "Assist",
        "reason": "Kontribusi barang atau jasa dari pembeli untuk produksi perlu ditelaah dan dialokasikan sesuai syarat."
      },
      {
        "label": "Proceeds",
        "reason": "Sebagian hasil penjualan berikutnya mengalir kembali kepada penjual."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Peti khusus ekspor ditagih terpisah kepada pembeli dan belum muncul dalam harga barang. Unsur penambah nilai transaksi mana yang sedang diteliti?",
    "choices": [
      {
        "label": "Royalti atau biaya lisensi",
        "reason": "Pembayaran atas hak terkait produk yang menjadi syarat jual beli dapat menambah nilai."
      },
      {
        "label": "Biaya pengepakan",
        "reason": "Peti dan pekerjaan mengemas yang dibayar pembeli perlu dihitung bila belum termasuk harga."
      },
      {
        "label": "Assist",
        "reason": "Kontribusi barang atau jasa dari pembeli untuk produksi perlu ditelaah dan dialokasikan sesuai syarat."
      },
      {
        "label": "Freight",
        "reason": "Komponen ini menanggung jasa transportasi barang sampai tempat impor."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Perusahaan pelayaran menagih ongkos membawa muatan dari pelabuhan asal ke pelabuhan impor Indonesia. Unsur penambah nilai transaksi mana yang sedang diteliti?",
    "choices": [
      {
        "label": "Royalti atau biaya lisensi",
        "reason": "Pembayaran atas hak terkait produk yang menjadi syarat jual beli dapat menambah nilai."
      },
      {
        "label": "Freight",
        "reason": "Komponen ini menanggung jasa transportasi barang sampai tempat impor."
      },
      {
        "label": "Proceeds",
        "reason": "Sebagian hasil penjualan berikutnya mengalir kembali kepada penjual."
      },
      {
        "label": "Assist",
        "reason": "Kontribusi barang atau jasa dari pembeli untuk produksi perlu ditelaah dan dialokasikan sesuai syarat."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Petugas baru melihat dua angka pertama, misalnya 09, sebelum menelusuri rincian barang. Tingkat atau perangkat klasifikasi mana yang dimaksud?",
    "choices": [
      {
        "label": "Bab",
        "reason": "Dua angka pertama menunjukkan kelompok bab dalam HS."
      },
      {
        "label": "KUMHS",
        "reason": "Ketentuan Umum untuk Menginterpretasi Harmonized System memandu cara penggolongan."
      },
      {
        "label": "Subpos HS enam digit",
        "reason": "Enam digit adalah tingkat internasional sebelum perincian lebih lanjut."
      },
      {
        "label": "Subpos AHTN",
        "reason": "Nomenklatur ASEAN merinci penggolongan hingga delapan digit."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Tim membandingkan uraian pada kode empat angka untuk memilih kelompok sebelum masuk subpos. Tingkat atau perangkat klasifikasi mana yang dimaksud?",
    "choices": [
      {
        "label": "Pos",
        "reason": "Empat digit merupakan tingkat heading atau pos."
      },
      {
        "label": "KUMHS",
        "reason": "Ketentuan Umum untuk Menginterpretasi Harmonized System memandu cara penggolongan."
      },
      {
        "label": "Subpos AHTN",
        "reason": "Nomenklatur ASEAN merinci penggolongan hingga delapan digit."
      },
      {
        "label": "Bab",
        "reason": "Dua angka pertama menunjukkan kelompok bab dalam HS."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Pemasok menunjukkan tingkat enam angka yang dipakai bersama lintas negara dalam sistem internasional. Tingkat atau perangkat klasifikasi mana yang dimaksud?",
    "choices": [
      {
        "label": "Subpos HS enam digit",
        "reason": "Enam digit adalah tingkat internasional sebelum perincian lebih lanjut."
      },
      {
        "label": "Subpos AHTN",
        "reason": "Nomenklatur ASEAN merinci penggolongan hingga delapan digit."
      },
      {
        "label": "Pos",
        "reason": "Empat digit merupakan tingkat heading atau pos."
      },
      {
        "label": "Bab",
        "reason": "Dua angka pertama menunjukkan kelompok bab dalam HS."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Petugas menelusuri dua angka tambahan ASEAN setelah enam angka internasional. Tingkat atau perangkat klasifikasi mana yang dimaksud?",
    "choices": [
      {
        "label": "Pos",
        "reason": "Empat digit merupakan tingkat heading atau pos."
      },
      {
        "label": "Subpos AHTN",
        "reason": "Nomenklatur ASEAN merinci penggolongan hingga delapan digit."
      },
      {
        "label": "Bab",
        "reason": "Dua angka pertama menunjukkan kelompok bab dalam HS."
      },
      {
        "label": "Subpos HS enam digit",
        "reason": "Enam digit adalah tingkat internasional sebelum perincian lebih lanjut."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Analis mencari seperangkat kaidah umum untuk menafsirkan nomenklatur, bukan kode numerik produknya. Tingkat atau perangkat klasifikasi mana yang dimaksud?",
    "choices": [
      {
        "label": "Subpos AHTN",
        "reason": "Nomenklatur ASEAN merinci penggolongan hingga delapan digit."
      },
      {
        "label": "Pos",
        "reason": "Empat digit merupakan tingkat heading atau pos."
      },
      {
        "label": "KUMHS",
        "reason": "Ketentuan Umum untuk Menginterpretasi Harmonized System memandu cara penggolongan."
      },
      {
        "label": "Bab",
        "reason": "Dua angka pertama menunjukkan kelompok bab dalam HS."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pengiriman acuan memakai kapal laut tetapi kandidat pembanding tiba dengan pesawat. Faktor pembanding apa yang belum sesuai jika unsur lain setara?",
    "choices": [
      {
        "label": "Rentang waktu dokumen angkut",
        "reason": "Uji tanggal membandingkan B/L atau AWB dengan tanggal dokumen acuan."
      },
      {
        "label": "Kuantitas transaksi",
        "reason": "Jumlah unit dapat memengaruhi kesebandingan harga dan syarat pembelian."
      },
      {
        "label": "Moda transportasi",
        "reason": "Pengangkutan udara dan laut merupakan moda berbeda."
      },
      {
        "label": "Negara produksi",
        "reason": "Lokasi pembuatan barang menjadi syarat pembanding identik atau serupa."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pembanding mempunyai tanggal B/L 42 hari lebih awal dari B/L acuan dalam uji rentang normal 30 hari. Faktor pembanding apa yang belum sesuai jika unsur lain setara?",
    "choices": [
      {
        "label": "Rentang waktu dokumen angkut",
        "reason": "Uji tanggal membandingkan B/L atau AWB dengan tanggal dokumen acuan."
      },
      {
        "label": "Moda transportasi",
        "reason": "Pengangkutan udara dan laut merupakan moda berbeda."
      },
      {
        "label": "Tingkat perdagangan",
        "reason": "Grosir dan eceran berada pada tingkat penjualan yang berlainan."
      },
      {
        "label": "Negara produksi",
        "reason": "Lokasi pembuatan barang menjadi syarat pembanding identik atau serupa."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Satu transaksi untuk pedagang grosir dan kandidat lain untuk pembeli eceran langsung. Faktor pembanding apa yang belum sesuai jika unsur lain setara?",
    "choices": [
      {
        "label": "Kuantitas transaksi",
        "reason": "Jumlah unit dapat memengaruhi kesebandingan harga dan syarat pembelian."
      },
      {
        "label": "Tingkat perdagangan",
        "reason": "Grosir dan eceran berada pada tingkat penjualan yang berlainan."
      },
      {
        "label": "Negara produksi",
        "reason": "Lokasi pembuatan barang menjadi syarat pembanding identik atau serupa."
      },
      {
        "label": "Rentang waktu dokumen angkut",
        "reason": "Uji tanggal membandingkan B/L atau AWB dengan tanggal dokumen acuan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Acuan berisi 500 unit sedangkan kandidat hanya 8 unit dengan kondisi lainnya sama. Faktor pembanding apa yang belum sesuai jika unsur lain setara?",
    "choices": [
      {
        "label": "Moda transportasi",
        "reason": "Pengangkutan udara dan laut merupakan moda berbeda."
      },
      {
        "label": "Tingkat perdagangan",
        "reason": "Grosir dan eceran berada pada tingkat penjualan yang berlainan."
      },
      {
        "label": "Rentang waktu dokumen angkut",
        "reason": "Uji tanggal membandingkan B/L atau AWB dengan tanggal dokumen acuan."
      },
      {
        "label": "Kuantitas transaksi",
        "reason": "Jumlah unit dapat memengaruhi kesebandingan harga dan syarat pembelian."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Meski satu merek, unit acuan dibuat di Jepang dan kandidat dibuat di Thailand. Faktor pembanding apa yang belum sesuai jika unsur lain setara?",
    "choices": [
      {
        "label": "Kuantitas transaksi",
        "reason": "Jumlah unit dapat memengaruhi kesebandingan harga dan syarat pembelian."
      },
      {
        "label": "Negara produksi",
        "reason": "Lokasi pembuatan barang menjadi syarat pembanding identik atau serupa."
      },
      {
        "label": "Tingkat perdagangan",
        "reason": "Grosir dan eceran berada pada tingkat penjualan yang berlainan."
      },
      {
        "label": "Rentang waktu dokumen angkut",
        "reason": "Uji tanggal membandingkan B/L atau AWB dengan tanggal dokumen acuan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Invoice sudah CIF, tetapi petugas kembali menambahkan ongkos kapal yang tercantum sebagai rincian total tersebut. Apa kekeliruan utama dalam penghitungan ini?",
    "choices": [
      {
        "label": "Arah konversi kurs terbalik",
        "reason": "Dari USD ke rupiah, kalikan jumlah USD dengan kurs rupiah per USD."
      },
      {
        "label": "Bobot nilai diabaikan",
        "reason": "Jika dasar berbeda, hitung pungutan per jenis atau gunakan tarif rata-rata tertimbang."
      },
      {
        "label": "Penghitungan ganda angkut",
        "reason": "Komponen yang sudah termasuk harga CIF cukup diperhitungkan sekali."
      },
      {
        "label": "Premi asuransi terlewat",
        "reason": "CFR belum memasukkan premi terpisah untuk memperoleh CIF."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dasar harga hanya mencakup barang dan pengangkutan. Premi asing terpisah yang wajib ditambahkan tidak diperhitungkan. Apa kekeliruan utama dalam penghitungan ini?",
    "choices": [
      {
        "label": "Bobot nilai diabaikan",
        "reason": "Jika dasar berbeda, hitung pungutan per jenis atau gunakan tarif rata-rata tertimbang."
      },
      {
        "label": "Penghitungan ganda angkut",
        "reason": "Komponen yang sudah termasuk harga CIF cukup diperhitungkan sekali."
      },
      {
        "label": "Arah konversi kurs terbalik",
        "reason": "Dari USD ke rupiah, kalikan jumlah USD dengan kurs rupiah per USD."
      },
      {
        "label": "Premi asuransi terlewat",
        "reason": "CFR belum memasukkan premi terpisah untuk memperoleh CIF."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Total rupiah dihitung dengan cara membagi nilai USD dengan angka rupiah per USD. Apa kekeliruan utama dalam penghitungan ini?",
    "choices": [
      {
        "label": "Arah konversi kurs terbalik",
        "reason": "Dari USD ke rupiah, kalikan jumlah USD dengan kurs rupiah per USD."
      },
      {
        "label": "Kesalahan skala persentase",
        "reason": "7,5% menjadi 0,075 setelah dibagi seratus."
      },
      {
        "label": "Premi asuransi terlewat",
        "reason": "CFR belum memasukkan premi terpisah untuk memperoleh CIF."
      },
      {
        "label": "Bobot nilai diabaikan",
        "reason": "Jika dasar berbeda, hitung pungutan per jenis atau gunakan tarif rata-rata tertimbang."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Petugas mengalikan nilai pabean dengan 0,75 untuk tarif tujuh setengah persen. Apa kekeliruan utama dalam penghitungan ini?",
    "choices": [
      {
        "label": "Premi asuransi terlewat",
        "reason": "CFR belum memasukkan premi terpisah untuk memperoleh CIF."
      },
      {
        "label": "Arah konversi kurs terbalik",
        "reason": "Dari USD ke rupiah, kalikan jumlah USD dengan kurs rupiah per USD."
      },
      {
        "label": "Kesalahan skala persentase",
        "reason": "7,5% menjadi 0,075 setelah dibagi seratus."
      },
      {
        "label": "Bobot nilai diabaikan",
        "reason": "Jika dasar berbeda, hitung pungutan per jenis atau gunakan tarif rata-rata tertimbang."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dua jenis barang berbeda tarif memiliki nilai 20 juta dan 80 juta. Petugas menerapkan rata-rata sederhana kedua tarif pada nilai gabungan. Apa kekeliruan utama dalam penghitungan ini?",
    "choices": [
      {
        "label": "Penghitungan ganda angkut",
        "reason": "Komponen yang sudah termasuk harga CIF cukup diperhitungkan sekali."
      },
      {
        "label": "Kesalahan skala persentase",
        "reason": "7,5% menjadi 0,075 setelah dibagi seratus."
      },
      {
        "label": "Bobot nilai diabaikan",
        "reason": "Jika dasar berbeda, hitung pungutan per jenis atau gunakan tarif rata-rata tertimbang."
      },
      {
        "label": "Premi asuransi terlewat",
        "reason": "CFR belum memasukkan premi terpisah untuk memperoleh CIF."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tiga nilai transaksi barang identik yang lolos syarat pembanding adalah USD 128, 120 dan 124 per unit. Ada penawaran tanpa transaksi USD 118. Berapa yang dipakai per unit?",
    "choices": [
      {
        "label": "USD 118",
        "reason": "Penawaran saja tidak membuktikan transaksi yang memenuhi syarat."
      },
      {
        "label": "USD 120",
        "reason": "Pilih yang terendah di antara nilai transaksi yang sah."
      },
      {
        "label": "USD 128",
        "reason": "Ini pembanding tertinggi yang sah."
      },
      {
        "label": "USD 124",
        "reason": "Nilai tengah tidak didahulukan."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pada metode deduksi, penjualan yang memenuhi syarat pada harga Rp65 ribu berjumlah 20 dan 24 unit. Harga Rp71 ribu terjual 40 unit, Rp77 ribu 28 unit, Rp83 ribu 15 unit. Pilih dasar harga satuan sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp77.000",
        "reason": "Jumlah 28 unit lebih rendah dari 44 unit."
      },
      {
        "label": "Rp83.000",
        "reason": "Hanya 15 unit yang terjual pada harga ini."
      },
      {
        "label": "Rp65.000",
        "reason": "Penjualan pada harga ini digabung menjadi 44 unit, paling banyak."
      },
      {
        "label": "Rp71.000",
        "reason": "Volume 40 unit adalah transaksi tunggal terbesar, tetapi kalah dari jumlah gabungan."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode latihan fiktif adalah 12345678 dan 12445678. Apa simpulan paling rinci berdasarkan struktur kode BTKI saja?",
    "choices": [
      {
        "label": "Berbeda bab",
        "reason": "Kedua angka pembentuk bab justru sama."
      },
      {
        "label": "Pos yang sama",
        "reason": "Tingkat ini memerlukan 4 digit awal sama, sedangkan kesamaan berhenti pada 2 digit."
      },
      {
        "label": "Subpos HS yang sama",
        "reason": "Tingkat ini memerlukan 6 digit awal sama, sedangkan kesamaan berhenti pada 2 digit."
      },
      {
        "label": "Bab yang sama",
        "reason": "Kedua kode memiliki 2 digit awal yang sama. Perbedaan dimulai di digit 3."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tiga nilai transaksi barang identik yang lolos syarat pembanding adalah USD 133, 125 dan 129 per unit. Ada penawaran tanpa transaksi USD 123. Berapa yang dipakai per unit?",
    "choices": [
      {
        "label": "USD 125",
        "reason": "Pilih yang terendah di antara nilai transaksi yang sah."
      },
      {
        "label": "USD 133",
        "reason": "Ini pembanding tertinggi yang sah."
      },
      {
        "label": "USD 129",
        "reason": "Nilai tengah tidak didahulukan."
      },
      {
        "label": "USD 123",
        "reason": "Penawaran saja tidak membuktikan transaksi yang memenuhi syarat."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pada metode deduksi, penjualan yang memenuhi syarat pada harga Rp76 ribu berjumlah 22 dan 26 unit. Harga Rp82 ribu terjual 44 unit, Rp70 ribu 30 unit, Rp88 ribu 17 unit. Pilih dasar harga satuan sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp70.000",
        "reason": "Jumlah 30 unit lebih rendah dari 48 unit."
      },
      {
        "label": "Rp88.000",
        "reason": "Hanya 17 unit yang terjual pada harga ini."
      },
      {
        "label": "Rp82.000",
        "reason": "Volume 44 unit adalah transaksi tunggal terbesar, tetapi kalah dari jumlah gabungan."
      },
      {
        "label": "Rp76.000",
        "reason": "Penjualan pada harga ini digabung menjadi 48 unit, paling banyak."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode latihan fiktif adalah 48123674 dan 48124674. Apa simpulan paling rinci berdasarkan struktur kode BTKI saja?",
    "choices": [
      {
        "label": "Subpos HS yang sama",
        "reason": "Tingkat ini memerlukan 6 digit awal sama, sedangkan kesamaan berhenti pada 4 digit."
      },
      {
        "label": "Berbeda bab",
        "reason": "Kedua angka pembentuk bab justru sama."
      },
      {
        "label": "Bab yang sama",
        "reason": "Pernyataan ini mengabaikan kesamaan sampai tingkat yang lebih rinci."
      },
      {
        "label": "Pos yang sama",
        "reason": "Kedua kode memiliki 4 digit awal yang sama. Perbedaan dimulai di digit 5."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tiga nilai transaksi barang identik yang lolos syarat pembanding adalah USD 138, 130 dan 134 per unit. Ada penawaran tanpa transaksi USD 128. Berapa yang dipakai per unit?",
    "choices": [
      {
        "label": "USD 134",
        "reason": "Nilai tengah tidak didahulukan."
      },
      {
        "label": "USD 128",
        "reason": "Penawaran saja tidak membuktikan transaksi yang memenuhi syarat."
      },
      {
        "label": "USD 130",
        "reason": "Pilih yang terendah di antara nilai transaksi yang sah."
      },
      {
        "label": "USD 138",
        "reason": "Ini pembanding tertinggi yang sah."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pada metode deduksi, penjualan yang memenuhi syarat pada harga Rp81 ribu berjumlah 24 dan 28 unit. Harga Rp75 ribu terjual 48 unit, Rp87 ribu 32 unit, Rp93 ribu 19 unit. Pilih dasar harga satuan sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp75.000",
        "reason": "Volume 48 unit adalah transaksi tunggal terbesar, tetapi kalah dari jumlah gabungan."
      },
      {
        "label": "Rp93.000",
        "reason": "Hanya 19 unit yang terjual pada harga ini."
      },
      {
        "label": "Rp81.000",
        "reason": "Penjualan pada harga ini digabung menjadi 52 unit, paling banyak."
      },
      {
        "label": "Rp87.000",
        "reason": "Jumlah 32 unit lebih rendah dari 52 unit."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode latihan fiktif adalah 52093211 dan 52093221. Apa simpulan paling rinci berdasarkan struktur kode BTKI saja?",
    "choices": [
      {
        "label": "Bab yang sama",
        "reason": "Pernyataan ini mengabaikan kesamaan sampai tingkat yang lebih rinci."
      },
      {
        "label": "Subpos HS yang sama",
        "reason": "Kedua kode memiliki 6 digit awal yang sama. Perbedaan dimulai di digit 7."
      },
      {
        "label": "Pos yang sama",
        "reason": "Pernyataan ini mengabaikan kesamaan sampai tingkat yang lebih rinci."
      },
      {
        "label": "Berbeda bab",
        "reason": "Kedua angka pembentuk bab justru sama."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tiga nilai transaksi barang identik yang lolos syarat pembanding adalah USD 143, 135 dan 139 per unit. Ada penawaran tanpa transaksi USD 133. Berapa yang dipakai per unit?",
    "choices": [
      {
        "label": "USD 135",
        "reason": "Pilih yang terendah di antara nilai transaksi yang sah."
      },
      {
        "label": "USD 139",
        "reason": "Nilai tengah tidak didahulukan."
      },
      {
        "label": "USD 143",
        "reason": "Ini pembanding tertinggi yang sah."
      },
      {
        "label": "USD 133",
        "reason": "Penawaran saja tidak membuktikan transaksi yang memenuhi syarat."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pada metode deduksi, penjualan yang memenuhi syarat pada harga Rp92 ribu berjumlah 26 dan 30 unit. Harga Rp98 ribu terjual 52 unit, Rp86 ribu 34 unit, Rp80 ribu 21 unit. Pilih dasar harga satuan sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp98.000",
        "reason": "Volume 52 unit adalah transaksi tunggal terbesar, tetapi kalah dari jumlah gabungan."
      },
      {
        "label": "Rp80.000",
        "reason": "Hanya 21 unit yang terjual pada harga ini."
      },
      {
        "label": "Rp86.000",
        "reason": "Jumlah 34 unit lebih rendah dari 56 unit."
      },
      {
        "label": "Rp92.000",
        "reason": "Penjualan pada harga ini digabung menjadi 56 unit, paling banyak."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode latihan fiktif adalah 90871243 dan 00871243. Apa simpulan paling rinci berdasarkan struktur kode BTKI saja?",
    "choices": [
      {
        "label": "Berbeda bab",
        "reason": "Kedua kode memiliki 0 digit awal yang sama. Perbedaan dimulai di digit 1."
      },
      {
        "label": "Subpos HS yang sama",
        "reason": "Tingkat ini memerlukan 6 digit awal sama, sedangkan kesamaan berhenti pada 0 digit."
      },
      {
        "label": "Bab yang sama",
        "reason": "Tingkat ini memerlukan 2 digit awal sama, sedangkan kesamaan berhenti pada 0 digit."
      },
      {
        "label": "Pos yang sama",
        "reason": "Tingkat ini memerlukan 4 digit awal sama, sedangkan kesamaan berhenti pada 0 digit."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Tiga nilai transaksi barang identik yang lolos syarat pembanding adalah USD 148, 140 dan 144 per unit. Ada penawaran tanpa transaksi USD 138. Berapa yang dipakai per unit?",
    "choices": [
      {
        "label": "USD 148",
        "reason": "Ini pembanding tertinggi yang sah."
      },
      {
        "label": "USD 140",
        "reason": "Pilih yang terendah di antara nilai transaksi yang sah."
      },
      {
        "label": "USD 144",
        "reason": "Nilai tengah tidak didahulukan."
      },
      {
        "label": "USD 138",
        "reason": "Penawaran saja tidak membuktikan transaksi yang memenuhi syarat."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Pada metode deduksi, penjualan yang memenuhi syarat pada harga Rp103 ribu berjumlah 28 dan 32 unit. Harga Rp91 ribu terjual 56 unit, Rp85 ribu 36 unit, Rp97 ribu 23 unit. Pilih dasar harga satuan sebelum pengurangan.",
    "choices": [
      {
        "label": "Rp103.000",
        "reason": "Penjualan pada harga ini digabung menjadi 60 unit, paling banyak."
      },
      {
        "label": "Rp91.000",
        "reason": "Volume 56 unit adalah transaksi tunggal terbesar, tetapi kalah dari jumlah gabungan."
      },
      {
        "label": "Rp85.000",
        "reason": "Jumlah 36 unit lebih rendah dari 60 unit."
      },
      {
        "label": "Rp97.000",
        "reason": "Hanya 23 unit yang terjual pada harga ini."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Nilai pabean dan tarif",
    "ref": "https://www.beacukai.go.id/faq-impor-tarif-kepabeanan-indonesia-btki-2022",
    "prompt": "Dua kode latihan fiktif adalah 77114455 dan 77115455. Apa simpulan paling rinci berdasarkan struktur kode BTKI saja?",
    "choices": [
      {
        "label": "Subpos HS yang sama",
        "reason": "Tingkat ini memerlukan 6 digit awal sama, sedangkan kesamaan berhenti pada 4 digit."
      },
      {
        "label": "Berbeda bab",
        "reason": "Kedua angka pembentuk bab justru sama."
      },
      {
        "label": "Pos yang sama",
        "reason": "Kedua kode memiliki 4 digit awal yang sama. Perbedaan dimulai di digit 5."
      },
      {
        "label": "Bab yang sama",
        "reason": "Pernyataan ini mengabaikan kesamaan sampai tingkat yang lebih rinci."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Rokok eceran wajib pita dijual dalam kemasan tanpa tanda pelunasan sama sekali. Kategori indikasi rokok ilegal mana yang paling spesifik?",
    "choices": [
      {
        "label": "Salah peruntukan",
        "reason": "Peruntukan menyangkut kesesuaian jenis barang dengan pita yang digunakan."
      },
      {
        "label": "Pita palsu",
        "reason": "Masalah utama terletak pada keaslian tanda pelunasan."
      },
      {
        "label": "Pita bekas",
        "reason": "Riwayat pelekatan sebelumnya menunjukkan pemakaian ulang."
      },
      {
        "label": "Rokok polos",
        "reason": "Kemasan yang wajib berpita tidak memiliki pita."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Hasil verifikasi memastikan lembar yang tampak seperti pita ternyata tiruan dan tidak diterbitkan secara sah. Kategori indikasi rokok ilegal mana yang paling spesifik?",
    "choices": [
      {
        "label": "Pita palsu",
        "reason": "Masalah utama terletak pada keaslian tanda pelunasan."
      },
      {
        "label": "Salah personalisasi",
        "reason": "Identitas pengguna berbeda dari pihak yang berhak menggunakan pita itu."
      },
      {
        "label": "Rokok polos",
        "reason": "Kemasan yang wajib berpita tidak memiliki pita."
      },
      {
        "label": "Pita bekas",
        "reason": "Riwayat pelekatan sebelumnya menunjukkan pemakaian ulang."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Pita asli memperlihatkan bukti sudah dipakai di bungkus lama kemudian dipindahkan ke bungkus baru. Kategori indikasi rokok ilegal mana yang paling spesifik?",
    "choices": [
      {
        "label": "Pita palsu",
        "reason": "Masalah utama terletak pada keaslian tanda pelunasan."
      },
      {
        "label": "Rokok polos",
        "reason": "Kemasan yang wajib berpita tidak memiliki pita."
      },
      {
        "label": "Pita bekas",
        "reason": "Riwayat pelekatan sebelumnya menunjukkan pemakaian ulang."
      },
      {
        "label": "Salah peruntukan",
        "reason": "Peruntukan menyangkut kesesuaian jenis barang dengan pita yang digunakan."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Pita baru yang asli cocok dengan identitas pabrik, namun jenis rokok pada bungkus berbeda dari jenis pada pita. Kategori indikasi rokok ilegal mana yang paling spesifik?",
    "choices": [
      {
        "label": "Salah peruntukan",
        "reason": "Peruntukan menyangkut kesesuaian jenis barang dengan pita yang digunakan."
      },
      {
        "label": "Pita bekas",
        "reason": "Riwayat pelekatan sebelumnya menunjukkan pemakaian ulang."
      },
      {
        "label": "Salah personalisasi",
        "reason": "Identitas pengguna berbeda dari pihak yang berhak menggunakan pita itu."
      },
      {
        "label": "Rokok polos",
        "reason": "Kemasan yang wajib berpita tidak memiliki pita."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Produsen memakai pita baru milik pabrik tetangga untuk jenis rokok yang tepat. Kategori indikasi rokok ilegal mana yang paling spesifik?",
    "choices": [
      {
        "label": "Rokok polos",
        "reason": "Kemasan yang wajib berpita tidak memiliki pita."
      },
      {
        "label": "Pita palsu",
        "reason": "Masalah utama terletak pada keaslian tanda pelunasan."
      },
      {
        "label": "Salah personalisasi",
        "reason": "Identitas pengguna berbeda dari pihak yang berhak menggunakan pita itu."
      },
      {
        "label": "Salah peruntukan",
        "reason": "Peruntukan menyangkut kesesuaian jenis barang dengan pita yang digunakan."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Mahasiswa mencari daftar alasan suatu barang layak dikendalikan konsumsi atau peredarannya. Bagian UU Cukai mana yang paling langsung perlu dibaca?",
    "choices": [
      {
        "label": "Pasal 14",
        "reason": "Ketentuan ini berhubungan dengan izin usaha bidang cukai seperti NPPBKC."
      },
      {
        "label": "Pasal 3",
        "reason": "Pasal ini mengaitkan pengenaan dengan selesai dibuat atau masuk daerah pabean."
      },
      {
        "label": "Pasal 4",
        "reason": "Penggolongan barang kena cukai disebut dalam ketentuan jenis barang."
      },
      {
        "label": "Pasal 2",
        "reason": "Bagian ini membahas sifat dan karakteristik barang tertentu."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Analis ingin memastikan kapan pengenaan cukai mulai timbul untuk barang buatan lokal dan impor. Bagian UU Cukai mana yang paling langsung perlu dibaca?",
    "choices": [
      {
        "label": "Pasal 2",
        "reason": "Bagian ini membahas sifat dan karakteristik barang tertentu."
      },
      {
        "label": "Pasal 4",
        "reason": "Penggolongan barang kena cukai disebut dalam ketentuan jenis barang."
      },
      {
        "label": "Pasal 3",
        "reason": "Pasal ini mengaitkan pengenaan dengan selesai dibuat atau masuk daerah pabean."
      },
      {
        "label": "Pasal 7",
        "reason": "Bagian ini mengatur saat dan cara pelunasan cukai."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Pemohon mencari daftar kelompok barang seperti etanol, minuman beralkohol dan hasil tembakau. Bagian UU Cukai mana yang paling langsung perlu dibaca?",
    "choices": [
      {
        "label": "Pasal 2",
        "reason": "Bagian ini membahas sifat dan karakteristik barang tertentu."
      },
      {
        "label": "Pasal 4",
        "reason": "Penggolongan barang kena cukai disebut dalam ketentuan jenis barang."
      },
      {
        "label": "Pasal 3",
        "reason": "Pasal ini mengaitkan pengenaan dengan selesai dibuat atau masuk daerah pabean."
      },
      {
        "label": "Pasal 14",
        "reason": "Ketentuan ini berhubungan dengan izin usaha bidang cukai seperti NPPBKC."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Petugas ingin menjelaskan pembayaran, pelekatan pita dan pembubuhan tanda pelunasan lainnya. Bagian UU Cukai mana yang paling langsung perlu dibaca?",
    "choices": [
      {
        "label": "Pasal 7",
        "reason": "Bagian ini mengatur saat dan cara pelunasan cukai."
      },
      {
        "label": "Pasal 3",
        "reason": "Pasal ini mengaitkan pengenaan dengan selesai dibuat atau masuk daerah pabean."
      },
      {
        "label": "Pasal 2",
        "reason": "Bagian ini membahas sifat dan karakteristik barang tertentu."
      },
      {
        "label": "Pasal 14",
        "reason": "Ketentuan ini berhubungan dengan izin usaha bidang cukai seperti NPPBKC."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Pengusaha bertanya mengenai kewajiban memiliki perizinan untuk menjalankan kegiatan usaha di bidang cukai. Bagian UU Cukai mana yang paling langsung perlu dibaca?",
    "choices": [
      {
        "label": "Pasal 4",
        "reason": "Penggolongan barang kena cukai disebut dalam ketentuan jenis barang."
      },
      {
        "label": "Pasal 14",
        "reason": "Ketentuan ini berhubungan dengan izin usaha bidang cukai seperti NPPBKC."
      },
      {
        "label": "Pasal 7",
        "reason": "Bagian ini mengatur saat dan cara pelunasan cukai."
      },
      {
        "label": "Pasal 2",
        "reason": "Bagian ini membahas sifat dan karakteristik barang tertentu."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Perusahaan mengolah tembakau menjadi sigaret di fasilitas produksinya sendiri. Apa peran usaha utama yang dinilai dalam kasus ini?",
    "choices": [
      {
        "label": "Pengusaha tempat penyimpanan",
        "reason": "Istilah ini merujuk kegiatan penyimpanan etil alkohol dalam pengawasan cukai."
      },
      {
        "label": "Pengusaha pabrik",
        "reason": "Titik kegiatannya adalah menghasilkan barang kena cukai."
      },
      {
        "label": "Pengusaha tempat penjualan eceran",
        "reason": "Tahap ini melayani pembeli akhir secara eceran."
      },
      {
        "label": "Importir barang kena cukai",
        "reason": "Fokusnya kegiatan pemasukan produk kena cukai dari luar daerah pabean."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Badan usaha menyediakan tempat khusus untuk menyimpan etil alkohol yang masih terutang cukai sesuai izin penyimpanan. Apa peran usaha utama yang dinilai dalam kasus ini?",
    "choices": [
      {
        "label": "Importir barang kena cukai",
        "reason": "Fokusnya kegiatan pemasukan produk kena cukai dari luar daerah pabean."
      },
      {
        "label": "Pengusaha tempat penyimpanan",
        "reason": "Istilah ini merujuk kegiatan penyimpanan etil alkohol dalam pengawasan cukai."
      },
      {
        "label": "Penyalur",
        "reason": "Distribusi ke pelaku usaha berikutnya menunjukkan peran penyaluran."
      },
      {
        "label": "Pengusaha tempat penjualan eceran",
        "reason": "Tahap ini melayani pembeli akhir secara eceran."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Perusahaan membeli minuman beralkohol dari pemasok luar negeri dan memasukkannya ke Indonesia atas nama sendiri. Apa peran usaha utama yang dinilai dalam kasus ini?",
    "choices": [
      {
        "label": "Pengusaha tempat penjualan eceran",
        "reason": "Tahap ini melayani pembeli akhir secara eceran."
      },
      {
        "label": "Importir barang kena cukai",
        "reason": "Fokusnya kegiatan pemasukan produk kena cukai dari luar daerah pabean."
      },
      {
        "label": "Penyalur",
        "reason": "Distribusi ke pelaku usaha berikutnya menunjukkan peran penyaluran."
      },
      {
        "label": "Pengusaha pabrik",
        "reason": "Titik kegiatannya adalah menghasilkan barang kena cukai."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Pedagang besar dalam negeri membeli MMEA dari produsen dan menjualnya ke sejumlah toko untuk dijual kembali. Apa peran usaha utama yang dinilai dalam kasus ini?",
    "choices": [
      {
        "label": "Pengusaha pabrik",
        "reason": "Titik kegiatannya adalah menghasilkan barang kena cukai."
      },
      {
        "label": "Pengusaha tempat penyimpanan",
        "reason": "Istilah ini merujuk kegiatan penyimpanan etil alkohol dalam pengawasan cukai."
      },
      {
        "label": "Importir barang kena cukai",
        "reason": "Fokusnya kegiatan pemasukan produk kena cukai dari luar daerah pabean."
      },
      {
        "label": "Penyalur",
        "reason": "Distribusi ke pelaku usaha berikutnya menunjukkan peran penyaluran."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Toko menyerahkan MMEA langsung kepada pembeli akhir untuk konsumsi pribadi dalam penjualan eceran. Apa peran usaha utama yang dinilai dalam kasus ini?",
    "choices": [
      {
        "label": "Penyalur",
        "reason": "Distribusi ke pelaku usaha berikutnya menunjukkan peran penyaluran."
      },
      {
        "label": "Importir barang kena cukai",
        "reason": "Fokusnya kegiatan pemasukan produk kena cukai dari luar daerah pabean."
      },
      {
        "label": "Pengusaha pabrik",
        "reason": "Titik kegiatannya adalah menghasilkan barang kena cukai."
      },
      {
        "label": "Pengusaha tempat penjualan eceran",
        "reason": "Tahap ini melayani pembeli akhir secara eceran."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Rokok produksi dalam negeri baru selesai dibuat, masih di pabrik dan belum keluar untuk pasar lokal. Apa yang mulai terjadi? Peristiwa hukum apa yang paling langsung dicontohkan?",
    "choices": [
      {
        "label": "Pelunasan cukai impor",
        "reason": "Tahap impor untuk dipakai menjadi saat pelunasan barang impor dalam skema umum."
      },
      {
        "label": "Awal pengenaan cukai impor",
        "reason": "Pengenaan atas barang dari luar negeri dimulai ketika masuk daerah pabean."
      },
      {
        "label": "Pengurusan NPPBKC",
        "reason": "Perizinan kegiatan usaha berbeda dari pengenaan atau pelunasan atas satu produk."
      },
      {
        "label": "Awal pengenaan cukai domestik",
        "reason": "Untuk produksi domestik, selesainya pembuatan menjadi acuan awal pengenaan."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Produk kena cukai lokal dikeluarkan dari pabrik untuk konsumsi dalam negeri tanpa fasilitas khusus. Kewajiban apa yang jatuh pada tahap ini? Peristiwa hukum apa yang paling langsung dicontohkan?",
    "choices": [
      {
        "label": "Pelunasan cukai domestik",
        "reason": "Pada pola umum kewajiban dilunasi ketika produk keluar dari pabrik atau tempat penyimpanan."
      },
      {
        "label": "Pengurusan NPPBKC",
        "reason": "Perizinan kegiatan usaha berbeda dari pengenaan atau pelunasan atas satu produk."
      },
      {
        "label": "Pelunasan cukai impor",
        "reason": "Tahap impor untuk dipakai menjadi saat pelunasan barang impor dalam skema umum."
      },
      {
        "label": "Awal pengenaan cukai impor",
        "reason": "Pengenaan atas barang dari luar negeri dimulai ketika masuk daerah pabean."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Kiriman minuman kena cukai baru memasuki daerah pabean dan belum diselesaikan sebagai impor untuk dipakai. Peristiwa hukum apa yang paling langsung dicontohkan?",
    "choices": [
      {
        "label": "Awal pengenaan cukai impor",
        "reason": "Pengenaan atas barang dari luar negeri dimulai ketika masuk daerah pabean."
      },
      {
        "label": "Pengurusan NPPBKC",
        "reason": "Perizinan kegiatan usaha berbeda dari pengenaan atau pelunasan atas satu produk."
      },
      {
        "label": "Pelunasan cukai impor",
        "reason": "Tahap impor untuk dipakai menjadi saat pelunasan barang impor dalam skema umum."
      },
      {
        "label": "Awal pengenaan cukai domestik",
        "reason": "Untuk produksi domestik, selesainya pembuatan menjadi acuan awal pengenaan."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Barang kena cukai yang sebelumnya datang kini diselesaikan sebagai impor untuk dipakai tanpa fasilitas penundaan. Peristiwa hukum apa yang paling langsung dicontohkan?",
    "choices": [
      {
        "label": "Pelunasan cukai impor",
        "reason": "Tahap impor untuk dipakai menjadi saat pelunasan barang impor dalam skema umum."
      },
      {
        "label": "Pelunasan cukai domestik",
        "reason": "Pada pola umum kewajiban dilunasi ketika produk keluar dari pabrik atau tempat penyimpanan."
      },
      {
        "label": "Awal pengenaan cukai impor",
        "reason": "Pengenaan atas barang dari luar negeri dimulai ketika masuk daerah pabean."
      },
      {
        "label": "Pengurusan NPPBKC",
        "reason": "Perizinan kegiatan usaha berbeda dari pengenaan atau pelunasan atas satu produk."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Perusahaan akan membuka pabrik dan mengurus identitas izin di bidang cukai sebelum kegiatan usaha berjalan. Peristiwa hukum apa yang paling langsung dicontohkan?",
    "choices": [
      {
        "label": "Awal pengenaan cukai impor",
        "reason": "Pengenaan atas barang dari luar negeri dimulai ketika masuk daerah pabean."
      },
      {
        "label": "Pengurusan NPPBKC",
        "reason": "Perizinan kegiatan usaha berbeda dari pengenaan atau pelunasan atas satu produk."
      },
      {
        "label": "Pelunasan cukai impor",
        "reason": "Tahap impor untuk dipakai menjadi saat pelunasan barang impor dalam skema umum."
      },
      {
        "label": "Pelunasan cukai domestik",
        "reason": "Pada pola umum kewajiban dilunasi ketika produk keluar dari pabrik atau tempat penyimpanan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Pemasok memasukkan etanol murni sebagai bahan industri. Pertanyaannya hanya tentang jenis barang sebelum mempertimbangkan fasilitas. Pilih kategori yang paling tepat berdasarkan uraian produknya.",
    "choices": [
      {
        "label": "Etil alkohol",
        "reason": "Etanol termasuk kelompok etil alkohol terlepas dari rencana penggunaan sebagai bahan."
      },
      {
        "label": "Cerutu",
        "reason": "Cerutu menggunakan daun tembakau sebagai pembungkus khas."
      },
      {
        "label": "Tembakau iris",
        "reason": "Tembakau dalam bentuk irisan lepas berbeda dari produk yang sudah digulung menjadi batang."
      },
      {
        "label": "Minuman mengandung etil alkohol",
        "reason": "Minuman beralkohol merupakan kelompok tersendiri, meski zat yang dikandungnya etanol."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Produk berupa anggur minum hasil fermentasi yang mengandung etanol. Pilih kelompok berdasarkan bentuk produk akhirnya. Pilih kategori yang paling tepat berdasarkan uraian produknya.",
    "choices": [
      {
        "label": "Minuman mengandung etil alkohol",
        "reason": "Minuman beralkohol merupakan kelompok tersendiri, meski zat yang dikandungnya etanol."
      },
      {
        "label": "Sigaret",
        "reason": "Kertas sebagai pembungkus tembakau membedakan sigaret dari cerutu."
      },
      {
        "label": "Cerutu",
        "reason": "Cerutu menggunakan daun tembakau sebagai pembungkus khas."
      },
      {
        "label": "Tembakau iris",
        "reason": "Tembakau dalam bentuk irisan lepas berbeda dari produk yang sudah digulung menjadi batang."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Batang rokok dibuat dengan membungkus rajangan tembakau memakai kertas sebagai pembungkus, tanpa daun tembakau luar. Pilih kategori yang paling tepat berdasarkan uraian produknya.",
    "choices": [
      {
        "label": "Tembakau iris",
        "reason": "Tembakau dalam bentuk irisan lepas berbeda dari produk yang sudah digulung menjadi batang."
      },
      {
        "label": "Minuman mengandung etil alkohol",
        "reason": "Minuman beralkohol merupakan kelompok tersendiri, meski zat yang dikandungnya etanol."
      },
      {
        "label": "Sigaret",
        "reason": "Kertas sebagai pembungkus tembakau membedakan sigaret dari cerutu."
      },
      {
        "label": "Etil alkohol",
        "reason": "Etanol termasuk kelompok etil alkohol terlepas dari rencana penggunaan sebagai bahan."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Produk berbentuk gulungan tembakau dengan lapisan pembungkus luar berupa daun tembakau. Pilih kategori yang paling tepat berdasarkan uraian produknya.",
    "choices": [
      {
        "label": "Minuman mengandung etil alkohol",
        "reason": "Minuman beralkohol merupakan kelompok tersendiri, meski zat yang dikandungnya etanol."
      },
      {
        "label": "Etil alkohol",
        "reason": "Etanol termasuk kelompok etil alkohol terlepas dari rencana penggunaan sebagai bahan."
      },
      {
        "label": "Cerutu",
        "reason": "Cerutu menggunakan daun tembakau sebagai pembungkus khas."
      },
      {
        "label": "Tembakau iris",
        "reason": "Tembakau dalam bentuk irisan lepas berbeda dari produk yang sudah digulung menjadi batang."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Tembakau rajangan disiapkan untuk dipakai sendiri oleh konsumen dan dijual dalam kemasan sebagai rajangan lepas. Tentukan jenis fisiknya. Pilih kategori yang paling tepat berdasarkan uraian produknya.",
    "choices": [
      {
        "label": "Etil alkohol",
        "reason": "Etanol termasuk kelompok etil alkohol terlepas dari rencana penggunaan sebagai bahan."
      },
      {
        "label": "Cerutu",
        "reason": "Cerutu menggunakan daun tembakau sebagai pembungkus khas."
      },
      {
        "label": "Minuman mengandung etil alkohol",
        "reason": "Minuman beralkohol merupakan kelompok tersendiri, meski zat yang dikandungnya etanol."
      },
      {
        "label": "Tembakau iris",
        "reason": "Tembakau dalam bentuk irisan lepas berbeda dari produk yang sudah digulung menjadi batang."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Berkas NPPBKC lengkap dan pemaparan bisnis sudah dilakukan. berapa batas keputusan kantor setelah syarat tersebut terpenuhi?",
    "choices": [
      {
        "label": "3 hari kerja",
        "reason": "Keputusan pemberian atau penolakan mengikuti kelengkapan dokumen dan pemaparan."
      },
      {
        "label": "3 hari kalender",
        "reason": "Ketentuan keputusan memakai hari kerja dan masa lampiran dihitung dalam bulan."
      },
      {
        "label": "5 hari kerja",
        "reason": "Ini batas pemeriksaan lokasi, pembuatan berita acara dan penyerahan salinan sejak pernyataan kesiapan."
      },
      {
        "label": "3 bulan",
        "reason": "Ini masa penggunaan lampiran sejak tanggal berita acara."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Petugas memeriksa 25 slop berisi 10 bungkus per slop. Ada 2 slop penuh tanpa pita serta 5 bungkus tanpa pita di slop lain. Sisanya berpita. Berapa bungkus polos?",
    "choices": [
      {
        "label": "7 bungkus",
        "reason": "Slop keliru dianggap satu bungkus."
      },
      {
        "label": "25 bungkus",
        "reason": "Hitung 2 × 10 + 5 = 25 bungkus."
      },
      {
        "label": "225 bungkus",
        "reason": "Ini jumlah bungkus yang berpita."
      },
      {
        "label": "20 bungkus",
        "reason": "Hanya slop penuh yang dihitung."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Simulasi tarif spesifik hasil tembakau sebesar Rp80 per batang. Ada 7 karton berisi 8 bungkus per karton, masing-masing 20 batang. Berapa cukai seluruhnya jika semuanya terutang?",
    "choices": [
      {
        "label": "Rp89.600",
        "reason": "Total 1120 batang dikalikan Rp80 per batang."
      },
      {
        "label": "Rp12.800",
        "reason": "Ini hanya satu karton."
      },
      {
        "label": "Rp4.480",
        "reason": "Tarif diterapkan per bungkus tanpa mengalikan isi 20 batang."
      },
      {
        "label": "Rp11.200",
        "reason": "Jumlah bungkus per karton belum diperhitungkan."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Pernyataan kesiapan lokasi sudah masuk. berapa batas pemeriksaan lokasi hingga penyerahan berita acara setelah pernyataan itu?",
    "choices": [
      {
        "label": "3 hari kalender",
        "reason": "Ketentuan keputusan memakai hari kerja dan masa lampiran dihitung dalam bulan."
      },
      {
        "label": "3 bulan",
        "reason": "Ini masa penggunaan lampiran sejak tanggal berita acara."
      },
      {
        "label": "3 hari kerja",
        "reason": "Keputusan pemberian atau penolakan mengikuti kelengkapan dokumen dan pemaparan."
      },
      {
        "label": "5 hari kerja",
        "reason": "Ini batas pemeriksaan lokasi, pembuatan berita acara dan penyerahan salinan sejak pernyataan kesiapan."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Petugas memeriksa 30 slop berisi 10 bungkus per slop. Ada 3 slop penuh tanpa pita serta 6 bungkus tanpa pita di slop lain. Sisanya berpita. Berapa bungkus polos?",
    "choices": [
      {
        "label": "9 bungkus",
        "reason": "Slop keliru dianggap satu bungkus."
      },
      {
        "label": "264 bungkus",
        "reason": "Ini jumlah bungkus yang berpita."
      },
      {
        "label": "36 bungkus",
        "reason": "Hitung 3 × 10 + 6 = 36 bungkus."
      },
      {
        "label": "30 bungkus",
        "reason": "Hanya slop penuh yang dihitung."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Simulasi tarif spesifik hasil tembakau sebesar Rp100 per batang. Ada 8 karton berisi 9 bungkus per karton, masing-masing 20 batang. Berapa cukai seluruhnya jika semuanya terutang?",
    "choices": [
      {
        "label": "Rp144.000",
        "reason": "Total 1440 batang dikalikan Rp100 per batang."
      },
      {
        "label": "Rp7.200",
        "reason": "Tarif diterapkan per bungkus tanpa mengalikan isi 20 batang."
      },
      {
        "label": "Rp16.000",
        "reason": "Jumlah bungkus per karton belum diperhitungkan."
      },
      {
        "label": "Rp18.000",
        "reason": "Ini hanya satu karton."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Berita acara pemeriksaan lokasi sudah dibuat. berapa lama berita acara dapat digunakan sebagai lampiran permohonan sejak tanggalnya?",
    "choices": [
      {
        "label": "3 bulan",
        "reason": "Ini masa penggunaan lampiran sejak tanggal berita acara."
      },
      {
        "label": "3 hari kerja",
        "reason": "Keputusan pemberian atau penolakan mengikuti kelengkapan dokumen dan pemaparan."
      },
      {
        "label": "5 hari kerja",
        "reason": "Ini batas pemeriksaan lokasi, pembuatan berita acara dan penyerahan salinan sejak pernyataan kesiapan."
      },
      {
        "label": "3 hari kalender",
        "reason": "Ketentuan keputusan memakai hari kerja dan masa lampiran dihitung dalam bulan."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Petugas memeriksa 35 slop berisi 10 bungkus per slop. Ada 4 slop penuh tanpa pita serta 7 bungkus tanpa pita di slop lain. Sisanya berpita. Berapa bungkus polos?",
    "choices": [
      {
        "label": "303 bungkus",
        "reason": "Ini jumlah bungkus yang berpita."
      },
      {
        "label": "47 bungkus",
        "reason": "Hitung 4 × 10 + 7 = 47 bungkus."
      },
      {
        "label": "40 bungkus",
        "reason": "Hanya slop penuh yang dihitung."
      },
      {
        "label": "11 bungkus",
        "reason": "Slop keliru dianggap satu bungkus."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Simulasi tarif spesifik hasil tembakau sebesar Rp120 per batang. Ada 9 karton berisi 10 bungkus per karton, masing-masing 20 batang. Berapa cukai seluruhnya jika semuanya terutang?",
    "choices": [
      {
        "label": "Rp21.600",
        "reason": "Jumlah bungkus per karton belum diperhitungkan."
      },
      {
        "label": "Rp10.800",
        "reason": "Tarif diterapkan per bungkus tanpa mengalikan isi 20 batang."
      },
      {
        "label": "Rp216.000",
        "reason": "Total 1800 batang dikalikan Rp120 per batang."
      },
      {
        "label": "Rp24.000",
        "reason": "Ini hanya satu karton."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Petugas menyusun berita acara pemeriksaan lokasi. berapa rangkap yang dibuat secara keseluruhan?",
    "choices": [
      {
        "label": "3 rangkap",
        "reason": "Tiga berkaitan dengan jangka keputusan dalam hari kerja, bukan jumlah dokumen."
      },
      {
        "label": "5 rangkap",
        "reason": "Lima merujuk pada hari kerja pemeriksaan, bukan jumlah berkas."
      },
      {
        "label": "2 rangkap",
        "reason": "Satu untuk pemohon dan satu untuk administrasi kantor."
      },
      {
        "label": "1 rangkap",
        "reason": "Pemohon menerima satu dari dua rangkap berita acara."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Petugas memeriksa 40 slop berisi 10 bungkus per slop. Ada 5 slop penuh tanpa pita serta 8 bungkus tanpa pita di slop lain. Sisanya berpita. Berapa bungkus polos?",
    "choices": [
      {
        "label": "50 bungkus",
        "reason": "Hanya slop penuh yang dihitung."
      },
      {
        "label": "342 bungkus",
        "reason": "Ini jumlah bungkus yang berpita."
      },
      {
        "label": "58 bungkus",
        "reason": "Hitung 5 × 10 + 8 = 58 bungkus."
      },
      {
        "label": "13 bungkus",
        "reason": "Slop keliru dianggap satu bungkus."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Simulasi tarif spesifik hasil tembakau sebesar Rp140 per batang. Ada 10 karton berisi 11 bungkus per karton, masing-masing 20 batang. Berapa cukai seluruhnya jika semuanya terutang?",
    "choices": [
      {
        "label": "Rp30.800",
        "reason": "Ini hanya satu karton."
      },
      {
        "label": "Rp15.400",
        "reason": "Tarif diterapkan per bungkus tanpa mengalikan isi 20 batang."
      },
      {
        "label": "Rp308.000",
        "reason": "Total 2200 batang dikalikan Rp140 per batang."
      },
      {
        "label": "Rp28.000",
        "reason": "Jumlah bungkus per karton belum diperhitungkan."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://www.beacukai.go.id/faq-cukai-nppbkc",
    "prompt": "Berita acara pemeriksaan lokasi telah dibuat dalam jumlah yang diwajibkan. berapa rangkap diserahkan kepada pemohon?",
    "choices": [
      {
        "label": "3 rangkap",
        "reason": "Tiga berkaitan dengan jangka keputusan dalam hari kerja, bukan jumlah dokumen."
      },
      {
        "label": "1 rangkap",
        "reason": "Pemohon menerima satu dari dua rangkap berita acara."
      },
      {
        "label": "5 rangkap",
        "reason": "Lima merujuk pada hari kerja pemeriksaan, bukan jumlah berkas."
      },
      {
        "label": "2 rangkap",
        "reason": "Satu untuk pemohon dan satu untuk administrasi kantor."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://tanjungpinang.beacukai.go.id/berita/perlindungan-masyarakat-kepulauan-riau-dari-peredaran-rokok-ilegal",
    "prompt": "Petugas memeriksa 45 slop berisi 10 bungkus per slop. Ada 6 slop penuh tanpa pita serta 9 bungkus tanpa pita di slop lain. Sisanya berpita. Berapa bungkus polos?",
    "choices": [
      {
        "label": "381 bungkus",
        "reason": "Ini jumlah bungkus yang berpita."
      },
      {
        "label": "69 bungkus",
        "reason": "Hitung 6 × 10 + 9 = 69 bungkus."
      },
      {
        "label": "15 bungkus",
        "reason": "Slop keliru dianggap satu bungkus."
      },
      {
        "label": "60 bungkus",
        "reason": "Hanya slop penuh yang dihitung."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Cukai dan pengawasan",
    "ref": "https://oneweb-file.beacukai.go.id/cdn/download/file/68635d87846e515ab156379e",
    "prompt": "Simulasi tarif spesifik hasil tembakau sebesar Rp160 per batang. Ada 11 karton berisi 12 bungkus per karton, masing-masing 20 batang. Berapa cukai seluruhnya jika semuanya terutang?",
    "choices": [
      {
        "label": "Rp422.400",
        "reason": "Total 2640 batang dikalikan Rp160 per batang."
      },
      {
        "label": "Rp35.200",
        "reason": "Jumlah bungkus per karton belum diperhitungkan."
      },
      {
        "label": "Rp38.400",
        "reason": "Ini hanya satu karton."
      },
      {
        "label": "Rp21.120",
        "reason": "Tarif diterapkan per bungkus tanpa mengalikan isi 20 batang."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket hanya memuat minuman mengandung etil alkohol. Tentukan batas volumenya. Pilih batas jumlah pembebasan cukai per alamat penerima pada barang kiriman sesuai jenis tunggal dalam soal.",
    "choices": [
      {
        "label": "40 batang",
        "reason": "Untuk sigaret kiriman, satuan batasnya batang dengan jumlah empat puluh."
      },
      {
        "label": "350 ml",
        "reason": "Ketentuan kiriman MMEA memakai batas volume 350 mililiter."
      },
      {
        "label": "15 ml",
        "reason": "Untuk cairan sistem terbuka pada kiriman, batasnya lima belas mililiter."
      },
      {
        "label": "5 batang",
        "reason": "Batas cerutu kiriman adalah lima batang."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket hanya memuat rokok berbentuk sigaret konvensional. Berapa batas jumlahnya? Pilih batas jumlah pembebasan cukai per alamat penerima pada barang kiriman sesuai jenis tunggal dalam soal.",
    "choices": [
      {
        "label": "350 ml",
        "reason": "Ketentuan kiriman MMEA memakai batas volume 350 mililiter."
      },
      {
        "label": "40 batang",
        "reason": "Untuk sigaret kiriman, satuan batasnya batang dengan jumlah empat puluh."
      },
      {
        "label": "15 ml",
        "reason": "Untuk cairan sistem terbuka pada kiriman, batasnya lima belas mililiter."
      },
      {
        "label": "40 gram",
        "reason": "Tembakau iris dihitung memakai massa, yaitu empat puluh gram."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Kiriman terdiri atas cerutu saja. Tentukan batas jumlahnya. Pilih batas jumlah pembebasan cukai per alamat penerima pada barang kiriman sesuai jenis tunggal dalam soal.",
    "choices": [
      {
        "label": "40 gram",
        "reason": "Tembakau iris dihitung memakai massa, yaitu empat puluh gram."
      },
      {
        "label": "15 ml",
        "reason": "Untuk cairan sistem terbuka pada kiriman, batasnya lima belas mililiter."
      },
      {
        "label": "5 batang",
        "reason": "Batas cerutu kiriman adalah lima batang."
      },
      {
        "label": "40 batang",
        "reason": "Untuk sigaret kiriman, satuan batasnya batang dengan jumlah empat puluh."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Bungkusan berisi tembakau iris saja. Berapa batas beratnya? Pilih batas jumlah pembebasan cukai per alamat penerima pada barang kiriman sesuai jenis tunggal dalam soal.",
    "choices": [
      {
        "label": "350 ml",
        "reason": "Ketentuan kiriman MMEA memakai batas volume 350 mililiter."
      },
      {
        "label": "40 batang",
        "reason": "Untuk sigaret kiriman, satuan batasnya batang dengan jumlah empat puluh."
      },
      {
        "label": "5 batang",
        "reason": "Batas cerutu kiriman adalah lima batang."
      },
      {
        "label": "40 gram",
        "reason": "Tembakau iris dihitung memakai massa, yaitu empat puluh gram."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Produk yang dikirim hanya cairan rokok elektrik sistem terbuka. Tentukan batas volumenya. Pilih batas jumlah pembebasan cukai per alamat penerima pada barang kiriman sesuai jenis tunggal dalam soal.",
    "choices": [
      {
        "label": "350 ml",
        "reason": "Ketentuan kiriman MMEA memakai batas volume 350 mililiter."
      },
      {
        "label": "40 gram",
        "reason": "Tembakau iris dihitung memakai massa, yaitu empat puluh gram."
      },
      {
        "label": "40 batang",
        "reason": "Untuk sigaret kiriman, satuan batasnya batang dengan jumlah empat puluh."
      },
      {
        "label": "15 ml",
        "reason": "Untuk cairan sistem terbuka pada kiriman, batasnya lima belas mililiter."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Kiriman nonkhusus memiliki FOB USD 2,80. Pilih dasar perlakuan yang dipakai karena nilai rendah. Kategori tarif bea masuk mana yang sesuai dengan tabel ringkas DJBC? Anggap barang biasa tanpa fasilitas lain.",
    "choices": [
      {
        "label": "Tarif umum 7,5%",
        "reason": "Tarif ini berlaku untuk rentang di atas USD 3 sampai USD 1.500 selain pengecualian."
      },
      {
        "label": "Tarif khusus 0%",
        "reason": "Buku yang dirujuk tabel memiliki tarif nol karena jenis komoditas, meski nilai lebih dari USD 3."
      },
      {
        "label": "Pembebasan berdasarkan ambang FOB",
        "reason": "Batas FOB sampai USD 3 memberi pembebasan bea masuk pada kiriman umum."
      },
      {
        "label": "Tarif khusus 25%",
        "reason": "Tabel memasukkan sepeda bersama beberapa kelompok seperti tas dan alas kaki pada 25%."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Paket berisi buku senilai FOB USD 48 yang masuk kategori buku bertarif khusus. Kategori tarif bea masuk mana yang sesuai dengan tabel ringkas DJBC? Anggap barang biasa tanpa fasilitas lain.",
    "choices": [
      {
        "label": "Tarif umum 7,5%",
        "reason": "Tarif ini berlaku untuk rentang di atas USD 3 sampai USD 1.500 selain pengecualian."
      },
      {
        "label": "Pembebasan berdasarkan ambang FOB",
        "reason": "Batas FOB sampai USD 3 memberi pembebasan bea masuk pada kiriman umum."
      },
      {
        "label": "Tarif khusus 25%",
        "reason": "Tabel memasukkan sepeda bersama beberapa kelompok seperti tas dan alas kaki pada 25%."
      },
      {
        "label": "Tarif khusus 0%",
        "reason": "Buku yang dirujuk tabel memiliki tarif nol karena jenis komoditas, meski nilai lebih dari USD 3."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Sebuah paket FOB USD 55 tidak termasuk salah satu komoditas pengecualian dan berada di kelompok tarif umum. Kategori tarif bea masuk mana yang sesuai dengan tabel ringkas DJBC? Anggap barang biasa tanpa fasilitas lain.",
    "choices": [
      {
        "label": "Tarif umum 7,5%",
        "reason": "Tarif ini berlaku untuk rentang di atas USD 3 sampai USD 1.500 selain pengecualian."
      },
      {
        "label": "Tarif khusus 0%",
        "reason": "Buku yang dirujuk tabel memiliki tarif nol karena jenis komoditas, meski nilai lebih dari USD 3."
      },
      {
        "label": "Tarif khusus 25%",
        "reason": "Tabel memasukkan sepeda bersama beberapa kelompok seperti tas dan alas kaki pada 25%."
      },
      {
        "label": "Pembebasan berdasarkan ambang FOB",
        "reason": "Batas FOB sampai USD 3 memberi pembebasan bea masuk pada kiriman umum."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Jam tangan FOB USD 230 termasuk dalam kelompok khusus tabel barang kiriman. Kategori tarif bea masuk mana yang sesuai dengan tabel ringkas DJBC? Anggap barang biasa tanpa fasilitas lain.",
    "choices": [
      {
        "label": "Tarif khusus 0%",
        "reason": "Buku yang dirujuk tabel memiliki tarif nol karena jenis komoditas, meski nilai lebih dari USD 3."
      },
      {
        "label": "Pembebasan berdasarkan ambang FOB",
        "reason": "Batas FOB sampai USD 3 memberi pembebasan bea masuk pada kiriman umum."
      },
      {
        "label": "Tarif umum 7,5%",
        "reason": "Tarif ini berlaku untuk rentang di atas USD 3 sampai USD 1.500 selain pengecualian."
      },
      {
        "label": "Tarif khusus 15%",
        "reason": "Kelompok jam tangan, kosmetik serta barang besi atau baja yang dimaksud memakai 15%."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Sepeda FOB USD 400 masuk melalui skema kiriman dengan tarif menurut tabel jenis khusus. Kategori tarif bea masuk mana yang sesuai dengan tabel ringkas DJBC? Anggap barang biasa tanpa fasilitas lain.",
    "choices": [
      {
        "label": "Tarif umum 7,5%",
        "reason": "Tarif ini berlaku untuk rentang di atas USD 3 sampai USD 1.500 selain pengecualian."
      },
      {
        "label": "Pembebasan berdasarkan ambang FOB",
        "reason": "Batas FOB sampai USD 3 memberi pembebasan bea masuk pada kiriman umum."
      },
      {
        "label": "Tarif khusus 25%",
        "reason": "Tabel memasukkan sepeda bersama beberapa kelompok seperti tas dan alas kaki pada 25%."
      },
      {
        "label": "Tarif khusus 15%",
        "reason": "Kelompok jam tangan, kosmetik serta barang besi atau baja yang dimaksud memakai 15%."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Seorang penumpang umum membawa satu jaket baru yang dibeli di luar negeri untuk ia pakai sendiri di Indonesia. Bagaimana mengelompokkan barang berdasarkan cara masuk dan tujuannya?",
    "choices": [
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Muatan kargo dengan PIB untuk penggunaan tetap perusahaan mengikuti prosedur impor umum."
      },
      {
        "label": "Barang kiriman",
        "reason": "Penyerahan melalui jaringan pos memakai prosedur kiriman."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas perlu diperiksa tersendiri dari penumpang umum."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Penggunaan wajar oleh penumpang sendiri mengarah pada kategori pribadi."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Seorang penumpang membawa stok sepatu yang telah dipesan pelanggan dengan pembayaran di muka untuk dijual kembali. Bagaimana mengelompokkan barang berdasarkan cara masuk dan tujuannya?",
    "choices": [
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Muatan kargo dengan PIB untuk penggunaan tetap perusahaan mengikuti prosedur impor umum."
      },
      {
        "label": "Barang kiriman",
        "reason": "Penyerahan melalui jaringan pos memakai prosedur kiriman."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas perlu diperiksa tersendiri dari penumpang umum."
      },
      {
        "label": "Barang nonpribadi penumpang",
        "reason": "Tujuan penjualan kembali merupakan petunjuk penggunaan komersial."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Seorang pramugari yang sedang bertugas membawa barang keperluannya pada penerbangan internasional. Bagaimana mengelompokkan barang berdasarkan cara masuk dan tujuannya?",
    "choices": [
      {
        "label": "Barang pribadi penumpang",
        "reason": "Penggunaan wajar oleh penumpang sendiri mengarah pada kategori pribadi."
      },
      {
        "label": "Barang nonpribadi penumpang",
        "reason": "Tujuan penjualan kembali merupakan petunjuk penggunaan komersial."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas perlu diperiksa tersendiri dari penumpang umum."
      },
      {
        "label": "Barang kiriman",
        "reason": "Penyerahan melalui jaringan pos memakai prosedur kiriman."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Pembeli di rumah memesan barang dari toko asing. Barang dikirim melalui operator pos tanpa dibawa penumpang. Bagaimana mengelompokkan barang berdasarkan cara masuk dan tujuannya?",
    "choices": [
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Muatan kargo dengan PIB untuk penggunaan tetap perusahaan mengikuti prosedur impor umum."
      },
      {
        "label": "Barang kiriman",
        "reason": "Penyerahan melalui jaringan pos memakai prosedur kiriman."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Penggunaan wajar oleh penumpang sendiri mengarah pada kategori pribadi."
      },
      {
        "label": "Barang nonpribadi penumpang",
        "reason": "Tujuan penjualan kembali merupakan petunjuk penggunaan komersial."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Mesin produksi dibawa kapal kargo untuk diimpor secara umum dengan PIB atas nama perusahaan pengguna di Indonesia. Bagaimana mengelompokkan barang berdasarkan cara masuk dan tujuannya?",
    "choices": [
      {
        "label": "Barang nonpribadi penumpang",
        "reason": "Tujuan penjualan kembali merupakan petunjuk penggunaan komersial."
      },
      {
        "label": "Impor umum untuk dipakai",
        "reason": "Muatan kargo dengan PIB untuk penggunaan tetap perusahaan mengikuti prosedur impor umum."
      },
      {
        "label": "Barang awak sarana pengangkut",
        "reason": "Status sebagai awak yang bertugas perlu diperiksa tersendiri dari penumpang umum."
      },
      {
        "label": "Barang pribadi penumpang",
        "reason": "Penggunaan wajar oleh penumpang sendiri mengarah pada kategori pribadi."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Petugas menentukan kelompok ambang USD 3 atau USD 1.500 sebelum menambahkan angkut internasional dan asuransi. Nilai atau komponen mana yang sedang dicari dalam penghitungan paket?",
    "choices": [
      {
        "label": "FOB",
        "reason": "Kelompok nilai barang kiriman dalam tabel ditentukan dari FOB."
      },
      {
        "label": "Bea masuk ad valorem",
        "reason": "Pungutan ad valorem merupakan persentase dari nilai pabean."
      },
      {
        "label": "CIF",
        "reason": "CIF menggabungkan cost, insurance dan freight."
      },
      {
        "label": "Freight",
        "reason": "Freight adalah komponen ongkos pengangkutan."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Perusahaan kurir menagih jasa membawa barang lintas negara sampai tempat impor. Identifikasi komponen jasanya. Nilai atau komponen mana yang sedang dicari dalam penghitungan paket?",
    "choices": [
      {
        "label": "Bea masuk ad valorem",
        "reason": "Pungutan ad valorem merupakan persentase dari nilai pabean."
      },
      {
        "label": "Freight",
        "reason": "Freight adalah komponen ongkos pengangkutan."
      },
      {
        "label": "FOB",
        "reason": "Kelompok nilai barang kiriman dalam tabel ditentukan dari FOB."
      },
      {
        "label": "Insurance",
        "reason": "Premi perlindungan risiko merupakan unsur asuransi."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Ada biaya perlindungan risiko kehilangan selama pengangkutan yang dibayarkan kepada penanggung luar negeri. Nilai atau komponen mana yang sedang dicari dalam penghitungan paket?",
    "choices": [
      {
        "label": "FOB",
        "reason": "Kelompok nilai barang kiriman dalam tabel ditentukan dari FOB."
      },
      {
        "label": "CIF",
        "reason": "CIF menggabungkan cost, insurance dan freight."
      },
      {
        "label": "Bea masuk ad valorem",
        "reason": "Pungutan ad valorem merupakan persentase dari nilai pabean."
      },
      {
        "label": "Insurance",
        "reason": "Premi perlindungan risiko merupakan unsur asuransi."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Setelah harga barang, ongkos pengangkutan dan premi terkait dijumlahkan, importir memperoleh nilai lengkap dalam USD. Nilai atau komponen mana yang sedang dicari dalam penghitungan paket?",
    "choices": [
      {
        "label": "CIF",
        "reason": "CIF menggabungkan cost, insurance dan freight."
      },
      {
        "label": "Bea masuk ad valorem",
        "reason": "Pungutan ad valorem merupakan persentase dari nilai pabean."
      },
      {
        "label": "Freight",
        "reason": "Freight adalah komponen ongkos pengangkutan."
      },
      {
        "label": "Insurance",
        "reason": "Premi perlindungan risiko merupakan unsur asuransi."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Petugas mengalikan nilai pabean rupiah dengan tarif persentase yang sesuai. Apa hasil perkalian itu? Nilai atau komponen mana yang sedang dicari dalam penghitungan paket?",
    "choices": [
      {
        "label": "Freight",
        "reason": "Freight adalah komponen ongkos pengangkutan."
      },
      {
        "label": "Bea masuk ad valorem",
        "reason": "Pungutan ad valorem merupakan persentase dari nilai pabean."
      },
      {
        "label": "FOB",
        "reason": "Kelompok nilai barang kiriman dalam tabel ditentukan dari FOB."
      },
      {
        "label": "CIF",
        "reason": "CIF menggabungkan cost, insurance dan freight."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu orang memakai fasilitas pribadi USD 500 dua kali untuk dua koper pada kedatangan yang sama. Kesalahan analisis apa yang paling langsung terlihat?",
    "choices": [
      {
        "label": "Tidak mengurangi bagian yang dibebaskan",
        "reason": "Hanya kelebihan nilai pribadi yang memenuhi ketentuan yang menjadi dasar pungutan."
      },
      {
        "label": "Mengabaikan tujuan penggunaan",
        "reason": "Tujuan dagang menentukan kategori nonpribadi sebelum membandingkan nilai."
      },
      {
        "label": "Menggandakan jatah berdasarkan koper",
        "reason": "Batas pribadi penumpang umum melekat pada orang per kedatangan."
      },
      {
        "label": "Menyamakan bea masuk dengan pajak",
        "reason": "Pembebasan bea masuk sendiri belum menentukan status pajak dalam rangka impor."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Pedagang menyatakan barang pesanan untuk dijual otomatis memperoleh pembebasan penumpang karena nilainya kecil. Kesalahan analisis apa yang paling langsung terlihat?",
    "choices": [
      {
        "label": "Menggandakan jatah berdasarkan koper",
        "reason": "Batas pribadi penumpang umum melekat pada orang per kedatangan."
      },
      {
        "label": "Tidak mengurangi bagian yang dibebaskan",
        "reason": "Hanya kelebihan nilai pribadi yang memenuhi ketentuan yang menjadi dasar pungutan."
      },
      {
        "label": "Mengabaikan tujuan penggunaan",
        "reason": "Tujuan dagang menentukan kategori nonpribadi sebelum membandingkan nilai."
      },
      {
        "label": "Mencampur jalur pemasukan",
        "reason": "Pengiriman pos dan barang yang dibawa penumpang memiliki ketentuan masing-masing."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Seseorang menerapkan batas barang bawaan penumpang pada paket yang dikirim lewat kantor pos. Kesalahan analisis apa yang paling langsung terlihat?",
    "choices": [
      {
        "label": "Mencampur jalur pemasukan",
        "reason": "Pengiriman pos dan barang yang dibawa penumpang memiliki ketentuan masing-masing."
      },
      {
        "label": "Menyamakan bea masuk dengan pajak",
        "reason": "Pembebasan bea masuk sendiri belum menentukan status pajak dalam rangka impor."
      },
      {
        "label": "Menggandakan jatah berdasarkan koper",
        "reason": "Batas pribadi penumpang umum melekat pada orang per kedatangan."
      },
      {
        "label": "Mengabaikan tujuan penggunaan",
        "reason": "Tujuan dagang menentukan kategori nonpribadi sebelum membandingkan nilai."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Penumpang umum membawa barang pribadi biasa bernilai lebih dari batas. Ia mengenakan bea masuk 10% pada nilai seluruh barang. Kesalahan analisis apa yang paling langsung terlihat?",
    "choices": [
      {
        "label": "Mencampur jalur pemasukan",
        "reason": "Pengiriman pos dan barang yang dibawa penumpang memiliki ketentuan masing-masing."
      },
      {
        "label": "Mengabaikan tujuan penggunaan",
        "reason": "Tujuan dagang menentukan kategori nonpribadi sebelum membandingkan nilai."
      },
      {
        "label": "Menyamakan bea masuk dengan pajak",
        "reason": "Pembebasan bea masuk sendiri belum menentukan status pajak dalam rangka impor."
      },
      {
        "label": "Tidak mengurangi bagian yang dibebaskan",
        "reason": "Hanya kelebihan nilai pribadi yang memenuhi ketentuan yang menjadi dasar pungutan."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Petugas latihan menghitung bea masuk nol untuk suatu paket lalu langsung menyimpulkan masalah seluruh jenis pajak selesai. Kesalahan analisis apa yang paling langsung terlihat?",
    "choices": [
      {
        "label": "Menyamakan bea masuk dengan pajak",
        "reason": "Pembebasan bea masuk sendiri belum menentukan status pajak dalam rangka impor."
      },
      {
        "label": "Mencampur jalur pemasukan",
        "reason": "Pengiriman pos dan barang yang dibawa penumpang memiliki ketentuan masing-masing."
      },
      {
        "label": "Menggandakan jatah berdasarkan koper",
        "reason": "Batas pribadi penumpang umum melekat pada orang per kedatangan."
      },
      {
        "label": "Tidak mengurangi bagian yang dibebaskan",
        "reason": "Hanya kelebihan nilai pribadi yang memenuhi ketentuan yang menjadi dasar pungutan."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang umum tiba membawa dua barang pribadi biasa senilai USD 260 dan USD 340. Kurs Rp15.000 per USD. Dengan fasilitas umum dan tanpa pajak lain, hitung bea masuk.",
    "choices": [
      {
        "label": "Rp750.000",
        "reason": "Pungutan dikenakan atas bagian yang justru dibebaskan."
      },
      {
        "label": "Rp150.000",
        "reason": "Total USD 600 dikurangi 500. Kenakan 10% atas USD 100 × Rp15.000."
      },
      {
        "label": "Rp0",
        "reason": "Kedua barang digabung untuk satu orang dalam satu kedatangan."
      },
      {
        "label": "Rp900.000",
        "reason": "Bagian USD 500 belum dikurangi."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Barang kiriman berupa tas masuk kelompok khusus tabel DJBC. FOB USD 100, ongkos dan premi terpisah USD 15, kurs Rp16.000 per USD. Hitung bea masuk.",
    "choices": [
      {
        "label": "Rp460.000",
        "reason": "CIF USD 115 × 16.000 × tarif khusus 25%."
      },
      {
        "label": "Rp276.000",
        "reason": "Tarif kelompok khusus lainnya dipakai pada jenis yang salah."
      },
      {
        "label": "Rp400.000",
        "reason": "Hanya FOB yang dipakai sehingga angkut dan premi hilang."
      },
      {
        "label": "Rp138.000",
        "reason": "Ini hasil tarif umum 7,5%, padahal jenis ini dikecualikan."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu alamat menerima barang kiriman berisi hanya 55 batang sigaret. Berapa jumlah di atas batas pembebasan cukai yang diringkas DJBC?",
    "choices": [
      {
        "label": "15 batang",
        "reason": "Batas sigaret pada kiriman adalah 40 batang. Selisihnya 55 − 40 = 15."
      },
      {
        "label": "55 batang",
        "reason": "Ini seluruh isi kiriman sebelum dibandingkan."
      },
      {
        "label": "0 batang",
        "reason": "Volume atau jumlah paket melampaui batas untuk jenis ini."
      },
      {
        "label": "40 batang",
        "reason": "Ini batas fasilitas, bukan selisih di atasnya."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang umum tiba membawa dua barang pribadi biasa senilai USD 290 dan USD 350. Kurs Rp15.500 per USD. Dengan fasilitas umum dan tanpa pajak lain, hitung bea masuk.",
    "choices": [
      {
        "label": "Rp775.000",
        "reason": "Pungutan dikenakan atas bagian yang justru dibebaskan."
      },
      {
        "label": "Rp217.000",
        "reason": "Total USD 640 dikurangi 500. Kenakan 10% atas USD 140 × Rp15.500."
      },
      {
        "label": "Rp992.000",
        "reason": "Bagian USD 500 belum dikurangi."
      },
      {
        "label": "Rp0",
        "reason": "Kedua barang digabung untuk satu orang dalam satu kedatangan."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Barang kiriman berupa jam tangan masuk kelompok khusus tabel DJBC. FOB USD 130, ongkos dan premi terpisah USD 20, kurs Rp16.000 per USD. Hitung bea masuk.",
    "choices": [
      {
        "label": "Rp360.000",
        "reason": "CIF USD 150 × 16.000 × tarif khusus 15%."
      },
      {
        "label": "Rp600.000",
        "reason": "Tarif kelompok khusus lainnya dipakai pada jenis yang salah."
      },
      {
        "label": "Rp180.000",
        "reason": "Ini hasil tarif umum 7,5%, padahal jenis ini dikecualikan."
      },
      {
        "label": "Rp312.000",
        "reason": "Hanya FOB yang dipakai sehingga angkut dan premi hilang."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu alamat menerima barang kiriman berisi hanya 8 batang cerutu. Berapa jumlah di atas batas pembebasan cukai yang diringkas DJBC?",
    "choices": [
      {
        "label": "0 batang",
        "reason": "Volume atau jumlah paket melampaui batas untuk jenis ini."
      },
      {
        "label": "3 batang",
        "reason": "Batas cerutu pada kiriman adalah 5 batang. Selisihnya 8 − 5 = 3."
      },
      {
        "label": "5 batang",
        "reason": "Ini batas fasilitas, bukan selisih di atasnya."
      },
      {
        "label": "8 batang",
        "reason": "Ini seluruh isi kiriman sebelum dibandingkan."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang umum tiba membawa dua barang pribadi biasa senilai USD 320 dan USD 360. Kurs Rp16.000 per USD. Dengan fasilitas umum dan tanpa pajak lain, hitung bea masuk.",
    "choices": [
      {
        "label": "Rp1.088.000",
        "reason": "Bagian USD 500 belum dikurangi."
      },
      {
        "label": "Rp0",
        "reason": "Kedua barang digabung untuk satu orang dalam satu kedatangan."
      },
      {
        "label": "Rp800.000",
        "reason": "Pungutan dikenakan atas bagian yang justru dibebaskan."
      },
      {
        "label": "Rp288.000",
        "reason": "Total USD 680 dikurangi 500. Kenakan 10% atas USD 180 × Rp16.000."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Barang kiriman berupa alas kaki masuk kelompok khusus tabel DJBC. FOB USD 160, ongkos dan premi terpisah USD 25, kurs Rp16.000 per USD. Hitung bea masuk.",
    "choices": [
      {
        "label": "Rp222.000",
        "reason": "Ini hasil tarif umum 7,5%, padahal jenis ini dikecualikan."
      },
      {
        "label": "Rp444.000",
        "reason": "Tarif kelompok khusus lainnya dipakai pada jenis yang salah."
      },
      {
        "label": "Rp640.000",
        "reason": "Hanya FOB yang dipakai sehingga angkut dan premi hilang."
      },
      {
        "label": "Rp740.000",
        "reason": "CIF USD 185 × 16.000 × tarif khusus 25%."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu alamat menerima barang kiriman berisi hanya 68 gram tembakau iris. Berapa jumlah di atas batas pembebasan cukai yang diringkas DJBC?",
    "choices": [
      {
        "label": "40 gram",
        "reason": "Ini batas fasilitas, bukan selisih di atasnya."
      },
      {
        "label": "28 gram",
        "reason": "Batas tembakau iris pada kiriman adalah 40 gram. Selisihnya 68 − 40 = 28."
      },
      {
        "label": "0 gram",
        "reason": "Volume atau jumlah paket melampaui batas untuk jenis ini."
      },
      {
        "label": "68 gram",
        "reason": "Ini seluruh isi kiriman sebelum dibandingkan."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang umum tiba membawa dua barang pribadi biasa senilai USD 350 dan USD 370. Kurs Rp16.500 per USD. Dengan fasilitas umum dan tanpa pajak lain, hitung bea masuk.",
    "choices": [
      {
        "label": "Rp1.188.000",
        "reason": "Bagian USD 500 belum dikurangi."
      },
      {
        "label": "Rp0",
        "reason": "Kedua barang digabung untuk satu orang dalam satu kedatangan."
      },
      {
        "label": "Rp825.000",
        "reason": "Pungutan dikenakan atas bagian yang justru dibebaskan."
      },
      {
        "label": "Rp363.000",
        "reason": "Total USD 720 dikurangi 500. Kenakan 10% atas USD 220 × Rp16.500."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Barang kiriman berupa kosmetik masuk kelompok khusus tabel DJBC. FOB USD 190, ongkos dan premi terpisah USD 30, kurs Rp16.000 per USD. Hitung bea masuk.",
    "choices": [
      {
        "label": "Rp528.000",
        "reason": "CIF USD 220 × 16.000 × tarif khusus 15%."
      },
      {
        "label": "Rp880.000",
        "reason": "Tarif kelompok khusus lainnya dipakai pada jenis yang salah."
      },
      {
        "label": "Rp456.000",
        "reason": "Hanya FOB yang dipakai sehingga angkut dan premi hilang."
      },
      {
        "label": "Rp264.000",
        "reason": "Ini hasil tarif umum 7,5%, padahal jenis ini dikecualikan."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu alamat menerima barang kiriman berisi hanya 420 ml MMEA. Berapa jumlah di atas batas pembebasan cukai yang diringkas DJBC?",
    "choices": [
      {
        "label": "70 ml",
        "reason": "Batas MMEA pada kiriman adalah 350 ml. Selisihnya 420 − 350 = 70."
      },
      {
        "label": "0 ml",
        "reason": "Volume atau jumlah paket melampaui batas untuk jenis ini."
      },
      {
        "label": "350 ml",
        "reason": "Ini batas fasilitas, bukan selisih di atasnya."
      },
      {
        "label": "420 ml",
        "reason": "Ini seluruh isi kiriman sebelum dibandingkan."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://jdih.kemenkeu.go.id/dok/pmk-34-tahun-2025",
    "prompt": "Satu penumpang umum tiba membawa dua barang pribadi biasa senilai USD 380 dan USD 380. Kurs Rp17.000 per USD. Dengan fasilitas umum dan tanpa pajak lain, hitung bea masuk.",
    "choices": [
      {
        "label": "Rp850.000",
        "reason": "Pungutan dikenakan atas bagian yang justru dibebaskan."
      },
      {
        "label": "Rp0",
        "reason": "Kedua barang digabung untuk satu orang dalam satu kedatangan."
      },
      {
        "label": "Rp1.292.000",
        "reason": "Bagian USD 500 belum dikurangi."
      },
      {
        "label": "Rp442.000",
        "reason": "Total USD 760 dikurangi 500. Kenakan 10% atas USD 260 × Rp17.000."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Barang kiriman berupa sepeda masuk kelompok khusus tabel DJBC. FOB USD 220, ongkos dan premi terpisah USD 35, kurs Rp16.000 per USD. Hitung bea masuk.",
    "choices": [
      {
        "label": "Rp880.000",
        "reason": "Hanya FOB yang dipakai sehingga angkut dan premi hilang."
      },
      {
        "label": "Rp612.000",
        "reason": "Tarif kelompok khusus lainnya dipakai pada jenis yang salah."
      },
      {
        "label": "Rp1.020.000",
        "reason": "CIF USD 255 × 16.000 × tarif khusus 25%."
      },
      {
        "label": "Rp306.000",
        "reason": "Ini hasil tarif umum 7,5%, padahal jenis ini dikecualikan."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Penumpang dan barang kiriman",
    "ref": "https://beacukai.go.id/barangkiriman",
    "prompt": "Satu alamat menerima barang kiriman berisi hanya 10 ml cairan rokok elektrik sistem tertutup. Berapa jumlah di atas batas pembebasan cukai yang diringkas DJBC?",
    "choices": [
      {
        "label": "0 ml",
        "reason": "Volume atau jumlah paket melampaui batas untuk jenis ini."
      },
      {
        "label": "10 ml",
        "reason": "Ini seluruh isi kiriman sebelum dibandingkan."
      },
      {
        "label": "4 ml",
        "reason": "Batas cairan rokok elektrik sistem tertutup pada kiriman adalah 6 ml. Selisihnya 10 − 6 = 4."
      },
      {
        "label": "6 ml",
        "reason": "Ini batas fasilitas, bukan selisih di atasnya."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Suku cadang impor ditimbun untuk menunjang kegiatan manufaktur pada perusahaan industri yang menjadi tujuan distribusinya. Fasilitas atau tempat apa yang sesuai dengan kegiatan utamanya?",
    "choices": [
      {
        "label": "Kawasan Berikat",
        "reason": "Kegiatan pengolahan atau penggabungan menjadi pembeda dari gudang penyimpanan sederhana."
      },
      {
        "label": "Gudang Berikat transit",
        "reason": "Distribusi ke luar daerah pabean merupakan ciri gudang transit."
      },
      {
        "label": "Gudang Berikat pendukung industri",
        "reason": "Fungsinya menyediakan barang impor bagi industri yang memenuhi ketentuan."
      },
      {
        "label": "Gudang Berikat pusat distribusi khusus toko bebas bea",
        "reason": "Tujuan distribusi khusus toko bebas bea menentukan jenis gudang ini."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Seluruh barang impor yang ditimbun akan disalurkan khusus ke gerai bebas bea. Fasilitas atau tempat apa yang sesuai dengan kegiatan utamanya?",
    "choices": [
      {
        "label": "Gudang Berikat transit",
        "reason": "Distribusi ke luar daerah pabean merupakan ciri gudang transit."
      },
      {
        "label": "Gudang Berikat pusat distribusi khusus toko bebas bea",
        "reason": "Tujuan distribusi khusus toko bebas bea menentukan jenis gudang ini."
      },
      {
        "label": "Gudang Berikat pendukung industri",
        "reason": "Fungsinya menyediakan barang impor bagi industri yang memenuhi ketentuan."
      },
      {
        "label": "TPS biasa",
        "reason": "Penimbunan singkat sambil menunggu pengeluaran adalah fungsi TPS."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Barang dari luar negeri masuk untuk ditimbun dan kemudian didistribusikan kembali ke luar daerah pabean tanpa proses industri. Fasilitas atau tempat apa yang sesuai dengan kegiatan utamanya?",
    "choices": [
      {
        "label": "Gudang Berikat pusat distribusi khusus toko bebas bea",
        "reason": "Tujuan distribusi khusus toko bebas bea menentukan jenis gudang ini."
      },
      {
        "label": "Gudang Berikat transit",
        "reason": "Distribusi ke luar daerah pabean merupakan ciri gudang transit."
      },
      {
        "label": "Gudang Berikat pendukung industri",
        "reason": "Fungsinya menyediakan barang impor bagi industri yang memenuhi ketentuan."
      },
      {
        "label": "Kawasan Berikat",
        "reason": "Kegiatan pengolahan atau penggabungan menjadi pembeda dari gudang penyimpanan sederhana."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Di lokasi berikat, bahan impor dan bahan lokal diolah dalam produksi industri sebelum hasilnya dikeluarkan. Fasilitas atau tempat apa yang sesuai dengan kegiatan utamanya?",
    "choices": [
      {
        "label": "Gudang Berikat pendukung industri",
        "reason": "Fungsinya menyediakan barang impor bagi industri yang memenuhi ketentuan."
      },
      {
        "label": "TPS biasa",
        "reason": "Penimbunan singkat sambil menunggu pengeluaran adalah fungsi TPS."
      },
      {
        "label": "Gudang Berikat transit",
        "reason": "Distribusi ke luar daerah pabean merupakan ciri gudang transit."
      },
      {
        "label": "Kawasan Berikat",
        "reason": "Kegiatan pengolahan atau penggabungan menjadi pembeda dari gudang penyimpanan sederhana."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Barang baru dibongkar di pelabuhan dan hanya menunggu penyelesaian kewajiban untuk keluar tanpa fasilitas berikat. Fasilitas atau tempat apa yang sesuai dengan kegiatan utamanya?",
    "choices": [
      {
        "label": "TPS biasa",
        "reason": "Penimbunan singkat sambil menunggu pengeluaran adalah fungsi TPS."
      },
      {
        "label": "Kawasan Berikat",
        "reason": "Kegiatan pengolahan atau penggabungan menjadi pembeda dari gudang penyimpanan sederhana."
      },
      {
        "label": "Gudang Berikat pusat distribusi khusus toko bebas bea",
        "reason": "Tujuan distribusi khusus toko bebas bea menentukan jenis gudang ini."
      },
      {
        "label": "Gudang Berikat pendukung industri",
        "reason": "Fungsinya menyediakan barang impor bagi industri yang memenuhi ketentuan."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Perusahaan besar ingin mengolah bahan impor untuk diekspor dan memperoleh pembebasan bea masuk di awal dengan menyerahkan jaminan. Skema mana yang paling relevan untuk dipelajari lebih lanjut?",
    "choices": [
      {
        "label": "KITE IKM",
        "reason": "KITE IKM menyasar industri kecil dan menengah serta mencakup mesin dan barang contoh sesuai ketentuan."
      },
      {
        "label": "Impor untuk dipakai tanpa fasilitas",
        "reason": "Barang digunakan tetap di dalam negeri tanpa kewajiban ekspor terkait fasilitas."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Fasilitas diberikan saat pemasukan bahan yang akan diproses untuk ekspor dengan kewajiban jaminan."
      },
      {
        "label": "KITE Pengembalian",
        "reason": "Pungutan sudah dibayar sebelum ada permohonan pengembalian terkait ekspor."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Produsen membayar bea masuk saat impor bahan dan akan meminta pengembaliannya atas realisasi ekspor produk jadi. Skema mana yang paling relevan untuk dipelajari lebih lanjut?",
    "choices": [
      {
        "label": "KITE IKM",
        "reason": "KITE IKM menyasar industri kecil dan menengah serta mencakup mesin dan barang contoh sesuai ketentuan."
      },
      {
        "label": "Impor untuk dipakai tanpa fasilitas",
        "reason": "Barang digunakan tetap di dalam negeri tanpa kewajiban ekspor terkait fasilitas."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Fasilitas diberikan saat pemasukan bahan yang akan diproses untuk ekspor dengan kewajiban jaminan."
      },
      {
        "label": "KITE Pengembalian",
        "reason": "Pungutan sudah dibayar sebelum ada permohonan pengembalian terkait ekspor."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Industri kecil memenuhi kriteria program untuk memasukkan mesin dan barang contoh bagi proses perakitan berorientasi ekspor. Cari skema KITE yang paling spesifik. Skema mana yang paling relevan untuk dipelajari lebih lanjut?",
    "choices": [
      {
        "label": "KITE IKM",
        "reason": "KITE IKM menyasar industri kecil dan menengah serta mencakup mesin dan barang contoh sesuai ketentuan."
      },
      {
        "label": "Impor untuk dipakai tanpa fasilitas",
        "reason": "Barang digunakan tetap di dalam negeri tanpa kewajiban ekspor terkait fasilitas."
      },
      {
        "label": "Impor sementara",
        "reason": "Identitas barang dipertahankan dan penggunaannya dibatasi waktu."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Fasilitas diberikan saat pemasukan bahan yang akan diproses untuk ekspor dengan kewajiban jaminan."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Tim olahraga membawa peralatan lomba ke Indonesia selama 10 hari dan berkomitmen membawa pulang unit yang sama. Skema mana yang paling relevan untuk dipelajari lebih lanjut?",
    "choices": [
      {
        "label": "Impor sementara",
        "reason": "Identitas barang dipertahankan dan penggunaannya dibatasi waktu."
      },
      {
        "label": "KITE Pengembalian",
        "reason": "Pungutan sudah dibayar sebelum ada permohonan pengembalian terkait ekspor."
      },
      {
        "label": "KITE IKM",
        "reason": "KITE IKM menyasar industri kecil dan menengah serta mencakup mesin dan barang contoh sesuai ketentuan."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Fasilitas diberikan saat pemasukan bahan yang akan diproses untuk ekspor dengan kewajiban jaminan."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Perusahaan membeli mesin untuk dipakai permanen hanya bagi pasar lokal melalui PIB tanpa fasilitas. Skema mana yang paling relevan untuk dipelajari lebih lanjut?",
    "choices": [
      {
        "label": "KITE Pengembalian",
        "reason": "Pungutan sudah dibayar sebelum ada permohonan pengembalian terkait ekspor."
      },
      {
        "label": "KITE Pembebasan",
        "reason": "Fasilitas diberikan saat pemasukan bahan yang akan diproses untuk ekspor dengan kewajiban jaminan."
      },
      {
        "label": "KITE IKM",
        "reason": "KITE IKM menyasar industri kecil dan menengah serta mencakup mesin dan barang contoh sesuai ketentuan."
      },
      {
        "label": "Impor untuk dipakai tanpa fasilitas",
        "reason": "Barang digunakan tetap di dalam negeri tanpa kewajiban ekspor terkait fasilitas."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Perusahaan akan memasukkan perangkat untuk pameran dan belum memiliki persetujuan apa pun. Barang masih di negara asal. Persyaratan atau tahap mana yang harus menjadi fokus utama?",
    "choices": [
      {
        "label": "Permohonan izin awal",
        "reason": "Pengajuan izin dilakukan sebelum barang masuk dalam prosedur yang dijelaskan DJBC."
      },
      {
        "label": "Pengajuan perpanjangan",
        "reason": "Permintaan waktu tambahan harus diajukan sebelum masa izin berakhir."
      },
      {
        "label": "Realisasi ekspor kembali",
        "reason": "Pengiriman kembali sesuai tenggat menutup kewajiban utama impor sementara dalam kasus normal."
      },
      {
        "label": "Persetujuan perubahan lokasi",
        "reason": "Lokasi merupakan syarat izin yang harus disesuaikan sebelum pemindahan."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Pada saat alat akan keluar lagi, petugas mencocokkan nomor seri dan foto dengan data saat dimasukkan. Persyaratan atau tahap mana yang harus menjadi fokus utama?",
    "choices": [
      {
        "label": "Pengajuan perpanjangan",
        "reason": "Permintaan waktu tambahan harus diajukan sebelum masa izin berakhir."
      },
      {
        "label": "Persetujuan perubahan lokasi",
        "reason": "Lokasi merupakan syarat izin yang harus disesuaikan sebelum pemindahan."
      },
      {
        "label": "Identifikasi barang yang sama",
        "reason": "Nomor seri membantu memastikan barang yang kembali adalah unit yang masuk."
      },
      {
        "label": "Permohonan izin awal",
        "reason": "Pengajuan izin dilakukan sebelum barang masuk dalam prosedur yang dijelaskan DJBC."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Izin alat akan berakhir lebih cepat dari jadwal proyek dan pemegang ingin menambah lama pemakaian. Persyaratan atau tahap mana yang harus menjadi fokus utama?",
    "choices": [
      {
        "label": "Pengajuan perpanjangan",
        "reason": "Permintaan waktu tambahan harus diajukan sebelum masa izin berakhir."
      },
      {
        "label": "Persetujuan perubahan lokasi",
        "reason": "Lokasi merupakan syarat izin yang harus disesuaikan sebelum pemindahan."
      },
      {
        "label": "Realisasi ekspor kembali",
        "reason": "Pengiriman kembali sesuai tenggat menutup kewajiban utama impor sementara dalam kasus normal."
      },
      {
        "label": "Permohonan izin awal",
        "reason": "Pengajuan izin dilakukan sebelum barang masuk dalam prosedur yang dijelaskan DJBC."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Pemegang izin ingin memakai alat di kota lain. Masa izin memadai, tetapi kota itu belum tercakup. Persyaratan atau tahap mana yang harus menjadi fokus utama?",
    "choices": [
      {
        "label": "Pengajuan perpanjangan",
        "reason": "Permintaan waktu tambahan harus diajukan sebelum masa izin berakhir."
      },
      {
        "label": "Identifikasi barang yang sama",
        "reason": "Nomor seri membantu memastikan barang yang kembali adalah unit yang masuk."
      },
      {
        "label": "Realisasi ekspor kembali",
        "reason": "Pengiriman kembali sesuai tenggat menutup kewajiban utama impor sementara dalam kasus normal."
      },
      {
        "label": "Persetujuan perubahan lokasi",
        "reason": "Lokasi merupakan syarat izin yang harus disesuaikan sebelum pemindahan."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Pekerjaan sudah berakhir dan alat yang sama siap dikirim ke luar negeri untuk menuntaskan kewajiban izin. Persyaratan atau tahap mana yang harus menjadi fokus utama?",
    "choices": [
      {
        "label": "Realisasi ekspor kembali",
        "reason": "Pengiriman kembali sesuai tenggat menutup kewajiban utama impor sementara dalam kasus normal."
      },
      {
        "label": "Persetujuan perubahan lokasi",
        "reason": "Lokasi merupakan syarat izin yang harus disesuaikan sebelum pemindahan."
      },
      {
        "label": "Pengajuan perpanjangan",
        "reason": "Permintaan waktu tambahan harus diajukan sebelum masa izin berakhir."
      },
      {
        "label": "Identifikasi barang yang sama",
        "reason": "Nomor seri membantu memastikan barang yang kembali adalah unit yang masuk."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Auditor ingin menelusuri lot bahan ketika pertama kali masuk melalui kepabeanan. Bukti mana yang paling tepat untuk menjawab pertanyaan auditor?",
    "choices": [
      {
        "label": "Laporan hasil produksi per giliran",
        "reason": "Realisasi keluaran pabrik diperoleh dari catatan produksi aktual."
      },
      {
        "label": "Pemberitahuan impor dan data penerimaan",
        "reason": "Pasangan ini menghubungkan deklarasi awal dengan penerimaan fisik bahan."
      },
      {
        "label": "Tabel konversi pemakaian bahan",
        "reason": "Konversi menunjukkan rasio bahan terhadap hasil produksi dalam satuan yang sesuai."
      },
      {
        "label": "PEB dan rekonsiliasi manifes keluar",
        "reason": "PEB dikaitkan dengan data pengangkut untuk memeriksa realisasi keberangkatan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Pemeriksa perlu melihat saldo bahan sebelum dan sesudah setiap transaksi gudang. Bukti mana yang paling tepat untuk menjawab pertanyaan auditor?",
    "choices": [
      {
        "label": "Kartu stok atau mutasi IT Inventory",
        "reason": "Perubahan stok per transaksi memperlihatkan arus masuk, keluar dan saldo berjalan."
      },
      {
        "label": "Laporan hasil produksi per giliran",
        "reason": "Realisasi keluaran pabrik diperoleh dari catatan produksi aktual."
      },
      {
        "label": "Tabel konversi pemakaian bahan",
        "reason": "Konversi menunjukkan rasio bahan terhadap hasil produksi dalam satuan yang sesuai."
      },
      {
        "label": "Pemberitahuan impor dan data penerimaan",
        "reason": "Pasangan ini menghubungkan deklarasi awal dengan penerimaan fisik bahan."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Tim perlu mengetahui kebutuhan bahan baku standar per satu unit produk jadi. Bukti mana yang paling tepat untuk menjawab pertanyaan auditor?",
    "choices": [
      {
        "label": "Pemberitahuan impor dan data penerimaan",
        "reason": "Pasangan ini menghubungkan deklarasi awal dengan penerimaan fisik bahan."
      },
      {
        "label": "Tabel konversi pemakaian bahan",
        "reason": "Konversi menunjukkan rasio bahan terhadap hasil produksi dalam satuan yang sesuai."
      },
      {
        "label": "PEB dan rekonsiliasi manifes keluar",
        "reason": "PEB dikaitkan dengan data pengangkut untuk memeriksa realisasi keberangkatan."
      },
      {
        "label": "Kartu stok atau mutasi IT Inventory",
        "reason": "Perubahan stok per transaksi memperlihatkan arus masuk, keluar dan saldo berjalan."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Auditor menelusuri berapa produk aktual yang selesai dibuat pada suatu giliran kerja. Bukti mana yang paling tepat untuk menjawab pertanyaan auditor?",
    "choices": [
      {
        "label": "Laporan hasil produksi per giliran",
        "reason": "Realisasi keluaran pabrik diperoleh dari catatan produksi aktual."
      },
      {
        "label": "Tabel konversi pemakaian bahan",
        "reason": "Konversi menunjukkan rasio bahan terhadap hasil produksi dalam satuan yang sesuai."
      },
      {
        "label": "PEB dan rekonsiliasi manifes keluar",
        "reason": "PEB dikaitkan dengan data pengangkut untuk memeriksa realisasi keberangkatan."
      },
      {
        "label": "Pemberitahuan impor dan data penerimaan",
        "reason": "Pasangan ini menghubungkan deklarasi awal dengan penerimaan fisik bahan."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Perusahaan mengklaim produk sudah berangkat ke luar negeri. Bukti mana yang paling langsung mengaitkan pemberitahuan ekspor dengan keberangkatan? Bukti mana yang paling tepat untuk menjawab pertanyaan auditor?",
    "choices": [
      {
        "label": "Kartu stok atau mutasi IT Inventory",
        "reason": "Perubahan stok per transaksi memperlihatkan arus masuk, keluar dan saldo berjalan."
      },
      {
        "label": "Pemberitahuan impor dan data penerimaan",
        "reason": "Pasangan ini menghubungkan deklarasi awal dengan penerimaan fisik bahan."
      },
      {
        "label": "PEB dan rekonsiliasi manifes keluar",
        "reason": "PEB dikaitkan dengan data pengangkut untuk memeriksa realisasi keberangkatan."
      },
      {
        "label": "Tabel konversi pemakaian bahan",
        "reason": "Konversi menunjukkan rasio bahan terhadap hasil produksi dalam satuan yang sesuai."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Pekerja memisahkan komponen menurut ukuran tanpa mengubah bentuknya. Apa nama kegiatan sederhana di Gudang Berikat yang digambarkan?",
    "choices": [
      {
        "label": "Pengemasan kembali",
        "reason": "Ada pergantian pembungkus atas barang yang sebelumnya sudah dikemas."
      },
      {
        "label": "Kitting",
        "reason": "Penggabungan beberapa barang ke dalam set merupakan ciri kitting."
      },
      {
        "label": "Penyetelan",
        "reason": "Kegiatan ini berfokus pada penyesuaian pengaturan barang."
      },
      {
        "label": "Penyortiran",
        "reason": "Barang dipisahkan ke kelompok berdasarkan kriteria fisik."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Beberapa suku cadang berbeda disatukan menjadi satu set servis tanpa proses pembuatan komponen baru. Apa nama kegiatan sederhana di Gudang Berikat yang digambarkan?",
    "choices": [
      {
        "label": "Kitting",
        "reason": "Penggabungan beberapa barang ke dalam set merupakan ciri kitting."
      },
      {
        "label": "Penyortiran",
        "reason": "Barang dipisahkan ke kelompok berdasarkan kriteria fisik."
      },
      {
        "label": "Pemotongan",
        "reason": "Material dibagi menurut dimensi yang dibutuhkan."
      },
      {
        "label": "Penyetelan",
        "reason": "Kegiatan ini berfokus pada penyesuaian pengaturan barang."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Barang dilepas dari kemasan lama dan dimasukkan ke wadah pengganti tanpa diolah. Apa nama kegiatan sederhana di Gudang Berikat yang digambarkan?",
    "choices": [
      {
        "label": "Penyetelan",
        "reason": "Kegiatan ini berfokus pada penyesuaian pengaturan barang."
      },
      {
        "label": "Penyortiran",
        "reason": "Barang dipisahkan ke kelompok berdasarkan kriteria fisik."
      },
      {
        "label": "Pemotongan",
        "reason": "Material dibagi menurut dimensi yang dibutuhkan."
      },
      {
        "label": "Pengemasan kembali",
        "reason": "Ada pergantian pembungkus atas barang yang sebelumnya sudah dikemas."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Gulungan material dipisah menjadi bagian dengan panjang tertentu menggunakan alat potong. Apa nama kegiatan sederhana di Gudang Berikat yang digambarkan?",
    "choices": [
      {
        "label": "Kitting",
        "reason": "Penggabungan beberapa barang ke dalam set merupakan ciri kitting."
      },
      {
        "label": "Pemotongan",
        "reason": "Material dibagi menurut dimensi yang dibutuhkan."
      },
      {
        "label": "Pengemasan kembali",
        "reason": "Ada pergantian pembungkus atas barang yang sebelumnya sudah dikemas."
      },
      {
        "label": "Penyetelan",
        "reason": "Kegiatan ini berfokus pada penyesuaian pengaturan barang."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/faq-impor-gudang-berikat",
    "prompt": "Komponen alat disesuaikan pengaturannya secara sederhana tanpa membuat produk baru. Apa nama kegiatan sederhana di Gudang Berikat yang digambarkan?",
    "choices": [
      {
        "label": "Pengemasan kembali",
        "reason": "Ada pergantian pembungkus atas barang yang sebelumnya sudah dikemas."
      },
      {
        "label": "Pemotongan",
        "reason": "Material dibagi menurut dimensi yang dibutuhkan."
      },
      {
        "label": "Kitting",
        "reason": "Penggabungan beberapa barang ke dalam set merupakan ciri kitting."
      },
      {
        "label": "Penyetelan",
        "reason": "Kegiatan ini berfokus pada penyesuaian pengaturan barang."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Catatan KITE memuat 202 meter kain. Produksi 77 tas memakai 2 meter per produk. Susut tambahan terdokumentasi 3 meter. Tidak ada mutasi lain. Berapa saldo akhir?",
    "choices": [
      {
        "label": "122 meter",
        "reason": "Jumlah produk langsung dikurangkan dari stok bahan tanpa konversi."
      },
      {
        "label": "154 meter",
        "reason": "Ini bahan yang masuk produksi."
      },
      {
        "label": "45 meter",
        "reason": "Kurangi pemakaian 154 dan susut 3 dari 202."
      },
      {
        "label": "48 meter",
        "reason": "Susut tambahan belum dikurangkan."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Peralatan pameran telah memakai izin impor sementara selama total 13 bulan termasuk perpanjangan. Dengan maksimum umum 3 tahun, berapa ruang waktu tersisa jika perpanjangan disetujui penuh?",
    "choices": [
      {
        "label": "13 bulan",
        "reason": "Ini lama izin yang telah dipakai."
      },
      {
        "label": "36 bulan",
        "reason": "Ini maksimum kumulatif, bukan sisa."
      },
      {
        "label": "23 bulan",
        "reason": "Tiga tahun setara 36 bulan, dikurangi 13 bulan terpakai. Persetujuan tetap diperlukan."
      },
      {
        "label": "35 bulan",
        "reason": "Izin tahun pertama sudah termasuk dalam tiga tahun."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 300 unit hasil produksi, 4 unit rusak, 11 dialokasikan ke pesanan lain, 25 masih di gudang. Semua kelompok terpisah. Sisanya sudah diekspor. Berapa unit yang perlu dicocokkan dengan bukti ekspor?",
    "choices": [
      {
        "label": "275 unit",
        "reason": "Barang rusak dan alokasi lain belum dikeluarkan dari hitungan."
      },
      {
        "label": "296 unit",
        "reason": "Barang yang baik belum tentu sudah diekspor."
      },
      {
        "label": "260 unit",
        "reason": "Kurangi ketiga kelompok di luar ekspor dari 300. Ini rekonsiliasi jumlah, bukan penentuan hak fasilitas."
      },
      {
        "label": "264 unit",
        "reason": "Produk rusak masih terhitung sebagai ekspor."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Catatan KITE memuat 348 lembar kulit. Produksi 97 ikat pinggang memakai 3 lembar per produk. Susut tambahan terdokumentasi 4 lembar. Tidak ada mutasi lain. Berapa saldo akhir?",
    "choices": [
      {
        "label": "57 lembar",
        "reason": "Susut tambahan belum dikurangkan."
      },
      {
        "label": "291 lembar",
        "reason": "Ini bahan yang masuk produksi."
      },
      {
        "label": "247 lembar",
        "reason": "Jumlah produk langsung dikurangkan dari stok bahan tanpa konversi."
      },
      {
        "label": "53 lembar",
        "reason": "Kurangi pemakaian 291 dan susut 4 dari 348."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Peralatan pameran telah memakai izin impor sementara selama total 16 bulan termasuk perpanjangan. Dengan maksimum umum 3 tahun, berapa ruang waktu tersisa jika perpanjangan disetujui penuh?",
    "choices": [
      {
        "label": "16 bulan",
        "reason": "Ini lama izin yang telah dipakai."
      },
      {
        "label": "32 bulan",
        "reason": "Izin tahun pertama sudah termasuk dalam tiga tahun."
      },
      {
        "label": "20 bulan",
        "reason": "Tiga tahun setara 36 bulan, dikurangi 16 bulan terpakai. Persetujuan tetap diperlukan."
      },
      {
        "label": "36 bulan",
        "reason": "Ini maksimum kumulatif, bukan sisa."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 410 unit hasil produksi, 5 unit rusak, 12 dialokasikan ke pesanan lain, 26 masih di gudang. Semua kelompok terpisah. Sisanya sudah diekspor. Berapa unit yang perlu dicocokkan dengan bukti ekspor?",
    "choices": [
      {
        "label": "372 unit",
        "reason": "Produk rusak masih terhitung sebagai ekspor."
      },
      {
        "label": "384 unit",
        "reason": "Barang rusak dan alokasi lain belum dikeluarkan dari hitungan."
      },
      {
        "label": "367 unit",
        "reason": "Kurangi ketiga kelompok di luar ekspor dari 410. Ini rekonsiliasi jumlah, bukan penentuan hak fasilitas."
      },
      {
        "label": "405 unit",
        "reason": "Barang yang baik belum tentu sudah diekspor."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Catatan KITE memuat 534 meter kabel. Produksi 117 perangkat memakai 4 meter per produk. Susut tambahan terdokumentasi 5 meter. Tidak ada mutasi lain. Berapa saldo akhir?",
    "choices": [
      {
        "label": "468 meter",
        "reason": "Ini bahan yang masuk produksi."
      },
      {
        "label": "61 meter",
        "reason": "Kurangi pemakaian 468 dan susut 5 dari 534."
      },
      {
        "label": "66 meter",
        "reason": "Susut tambahan belum dikurangkan."
      },
      {
        "label": "412 meter",
        "reason": "Jumlah produk langsung dikurangkan dari stok bahan tanpa konversi."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Peralatan pameran telah memakai izin impor sementara selama total 19 bulan termasuk perpanjangan. Dengan maksimum umum 3 tahun, berapa ruang waktu tersisa jika perpanjangan disetujui penuh?",
    "choices": [
      {
        "label": "19 bulan",
        "reason": "Ini lama izin yang telah dipakai."
      },
      {
        "label": "17 bulan",
        "reason": "Tiga tahun setara 36 bulan, dikurangi 19 bulan terpakai. Persetujuan tetap diperlukan."
      },
      {
        "label": "36 bulan",
        "reason": "Ini maksimum kumulatif, bukan sisa."
      },
      {
        "label": "29 bulan",
        "reason": "Izin tahun pertama sudah termasuk dalam tiga tahun."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 520 unit hasil produksi, 6 unit rusak, 13 dialokasikan ke pesanan lain, 27 masih di gudang. Semua kelompok terpisah. Sisanya sudah diekspor. Berapa unit yang perlu dicocokkan dengan bukti ekspor?",
    "choices": [
      {
        "label": "514 unit",
        "reason": "Barang yang baik belum tentu sudah diekspor."
      },
      {
        "label": "493 unit",
        "reason": "Barang rusak dan alokasi lain belum dikeluarkan dari hitungan."
      },
      {
        "label": "480 unit",
        "reason": "Produk rusak masih terhitung sebagai ekspor."
      },
      {
        "label": "474 unit",
        "reason": "Kurangi ketiga kelompok di luar ekspor dari 520. Ini rekonsiliasi jumlah, bukan penentuan hak fasilitas."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Catatan KITE memuat 760 gulungan benang. Produksi 137 set pakaian memakai 5 gulungan per produk. Susut tambahan terdokumentasi 6 gulungan. Tidak ada mutasi lain. Berapa saldo akhir?",
    "choices": [
      {
        "label": "75 gulungan",
        "reason": "Susut tambahan belum dikurangkan."
      },
      {
        "label": "685 gulungan",
        "reason": "Ini bahan yang masuk produksi."
      },
      {
        "label": "617 gulungan",
        "reason": "Jumlah produk langsung dikurangkan dari stok bahan tanpa konversi."
      },
      {
        "label": "69 gulungan",
        "reason": "Kurangi pemakaian 685 dan susut 6 dari 760."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Peralatan pameran telah memakai izin impor sementara selama total 22 bulan termasuk perpanjangan. Dengan maksimum umum 3 tahun, berapa ruang waktu tersisa jika perpanjangan disetujui penuh?",
    "choices": [
      {
        "label": "22 bulan",
        "reason": "Ini lama izin yang telah dipakai."
      },
      {
        "label": "26 bulan",
        "reason": "Izin tahun pertama sudah termasuk dalam tiga tahun."
      },
      {
        "label": "36 bulan",
        "reason": "Ini maksimum kumulatif, bukan sisa."
      },
      {
        "label": "14 bulan",
        "reason": "Tiga tahun setara 36 bulan, dikurangi 22 bulan terpakai. Persetujuan tetap diperlukan."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 630 unit hasil produksi, 7 unit rusak, 14 dialokasikan ke pesanan lain, 28 masih di gudang. Semua kelompok terpisah. Sisanya sudah diekspor. Berapa unit yang perlu dicocokkan dengan bukti ekspor?",
    "choices": [
      {
        "label": "581 unit",
        "reason": "Kurangi ketiga kelompok di luar ekspor dari 630. Ini rekonsiliasi jumlah, bukan penentuan hak fasilitas."
      },
      {
        "label": "588 unit",
        "reason": "Produk rusak masih terhitung sebagai ekspor."
      },
      {
        "label": "623 unit",
        "reason": "Barang yang baik belum tentu sudah diekspor."
      },
      {
        "label": "602 unit",
        "reason": "Barang rusak dan alokasi lain belum dikeluarkan dari hitungan."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Catatan KITE memuat 1026 kg plastik. Produksi 157 komponen memakai 6 kg per produk. Susut tambahan terdokumentasi 7 kg. Tidak ada mutasi lain. Berapa saldo akhir?",
    "choices": [
      {
        "label": "77 kg",
        "reason": "Kurangi pemakaian 942 dan susut 7 dari 1026."
      },
      {
        "label": "84 kg",
        "reason": "Susut tambahan belum dikurangkan."
      },
      {
        "label": "942 kg",
        "reason": "Ini bahan yang masuk produksi."
      },
      {
        "label": "862 kg",
        "reason": "Jumlah produk langsung dikurangkan dari stok bahan tanpa konversi."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/impor-sementara",
    "prompt": "Peralatan pameran telah memakai izin impor sementara selama total 25 bulan termasuk perpanjangan. Dengan maksimum umum 3 tahun, berapa ruang waktu tersisa jika perpanjangan disetujui penuh?",
    "choices": [
      {
        "label": "11 bulan",
        "reason": "Tiga tahun setara 36 bulan, dikurangi 25 bulan terpakai. Persetujuan tetap diperlukan."
      },
      {
        "label": "36 bulan",
        "reason": "Ini maksimum kumulatif, bukan sisa."
      },
      {
        "label": "23 bulan",
        "reason": "Izin tahun pertama sudah termasuk dalam tiga tahun."
      },
      {
        "label": "25 bulan",
        "reason": "Ini lama izin yang telah dipakai."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Fasilitas kepabeanan",
    "ref": "https://beacukai.go.id/fasilitas-kite",
    "prompt": "Dari 740 unit hasil produksi, 8 unit rusak, 15 dialokasikan ke pesanan lain, 29 masih di gudang. Semua kelompok terpisah. Sisanya sudah diekspor. Berapa unit yang perlu dicocokkan dengan bukti ekspor?",
    "choices": [
      {
        "label": "711 unit",
        "reason": "Barang rusak dan alokasi lain belum dikeluarkan dari hitungan."
      },
      {
        "label": "732 unit",
        "reason": "Barang yang baik belum tentu sudah diekspor."
      },
      {
        "label": "688 unit",
        "reason": "Kurangi ketiga kelompok di luar ekspor dari 740. Ini rekonsiliasi jumlah, bukan penentuan hak fasilitas."
      },
      {
        "label": "696 unit",
        "reason": "Produk rusak masih terhitung sebagai ekspor."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Objek keberatan berupa surat tagihan yang diterbitkan khusus di bidang cukai. Identifikasi dokumen yang dimaksud.",
    "choices": [
      {
        "label": "SPSA",
        "reason": "SPSA menandai penetapan sanksi administrasi."
      },
      {
        "label": "SPPBK",
        "reason": "SPPBK berkaitan dengan penetapan perhitungan bea keluar."
      },
      {
        "label": "SPTNP",
        "reason": "SPTNP memuat penetapan tarif atau nilai pabean yang memengaruhi perhitungan pungutan."
      },
      {
        "label": "STCK-1",
        "reason": "STCK-1 adalah surat tagihan cukai dalam daftar objek keberatan."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Perusahaan menerima surat penetapan khusus pengenaan bea keluar. Identifikasi dokumen yang dimaksud.",
    "choices": [
      {
        "label": "SPPBK",
        "reason": "SPPBK berkaitan dengan penetapan perhitungan bea keluar."
      },
      {
        "label": "SPBL",
        "reason": "SPBL menyangkut penetapan status larangan atau pembatasan."
      },
      {
        "label": "STCK-1",
        "reason": "STCK-1 adalah surat tagihan cukai dalam daftar objek keberatan."
      },
      {
        "label": "SPSA",
        "reason": "SPSA menandai penetapan sanksi administrasi."
      }
    ],
    "key": 0,
    "family": 2
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pelanggan ingin mempersoalkan surat pengenaan sanksi administrasi berupa denda di bidang kepabeanan. Identifikasi dokumen yang dimaksud.",
    "choices": [
      {
        "label": "SPTNP",
        "reason": "SPTNP memuat penetapan tarif atau nilai pabean yang memengaruhi perhitungan pungutan."
      },
      {
        "label": "STCK-1",
        "reason": "STCK-1 adalah surat tagihan cukai dalam daftar objek keberatan."
      },
      {
        "label": "SPBL",
        "reason": "SPBL menyangkut penetapan status larangan atau pembatasan."
      },
      {
        "label": "SPSA",
        "reason": "SPSA menandai penetapan sanksi administrasi."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Importir menerima Surat Penetapan Tarif dan/atau Nilai Pabean yang menimbulkan kurang bayar. Apa singkatannya? Identifikasi dokumen yang dimaksud.",
    "choices": [
      {
        "label": "SPBL",
        "reason": "SPBL menyangkut penetapan status larangan atau pembatasan."
      },
      {
        "label": "SPPBK",
        "reason": "SPPBK berkaitan dengan penetapan perhitungan bea keluar."
      },
      {
        "label": "SPTNP",
        "reason": "SPTNP memuat penetapan tarif atau nilai pabean yang memengaruhi perhitungan pungutan."
      },
      {
        "label": "STCK-1",
        "reason": "STCK-1 adalah surat tagihan cukai dalam daftar objek keberatan."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Importir menerima Surat Penetapan Barang Larangan dan/atau Pembatasan dan hendak mempersoalkannya. Identifikasi dokumen yang dimaksud.",
    "choices": [
      {
        "label": "SPTNP",
        "reason": "SPTNP memuat penetapan tarif atau nilai pabean yang memengaruhi perhitungan pungutan."
      },
      {
        "label": "SPBL",
        "reason": "SPBL menyangkut penetapan status larangan atau pembatasan."
      },
      {
        "label": "STCK-1",
        "reason": "STCK-1 adalah surat tagihan cukai dalam daftar objek keberatan."
      },
      {
        "label": "SPSA",
        "reason": "SPSA menandai penetapan sanksi administrasi."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Surat perusahaan ditandatangani pegawai yang tidak berhak mewakili badan hukum dan tidak tercantum pada dokumen pendirian terkait. Bagian pengajuan keberatan mana yang perlu diperbaiki terlebih dahulu?",
    "choices": [
      {
        "label": "Lampiran objek keberatan",
        "reason": "Salinan penetapan memperjelas objek resmi yang dipersoalkan."
      },
      {
        "label": "Kewenangan pemohon",
        "reason": "Pengajuan oleh badan hukum harus dilakukan pihak yang berhak sesuai dokumen perusahaan."
      },
      {
        "label": "Bukti penerimaan jaminan",
        "reason": "Untuk kasus wajib jaminan, bukti penerimaannya menjadi bagian kelengkapan berkas."
      },
      {
        "label": "Bahasa permohonan",
        "reason": "Surat keberatan perlu disusun secara tertulis dalam bahasa Indonesia."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Surat sudah memakai formulir yang tepat tetapi seluruh permohonan ditulis hanya dalam bahasa asing. Bagian pengajuan keberatan mana yang perlu diperbaiki terlebih dahulu?",
    "choices": [
      {
        "label": "Bukti penerimaan jaminan",
        "reason": "Untuk kasus wajib jaminan, bukti penerimaannya menjadi bagian kelengkapan berkas."
      },
      {
        "label": "Bahasa permohonan",
        "reason": "Surat keberatan perlu disusun secara tertulis dalam bahasa Indonesia."
      },
      {
        "label": "Alasan dan bukti substantif",
        "reason": "Alasan harus dapat diteliti melalui fakta dan data yang mendukungnya."
      },
      {
        "label": "Lampiran objek keberatan",
        "reason": "Salinan penetapan memperjelas objek resmi yang dipersoalkan."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Permohonan menyebut nomor keputusan yang disengketakan tetapi tidak menyertakan salinan surat penetapannya. Bagian pengajuan keberatan mana yang perlu diperbaiki terlebih dahulu?",
    "choices": [
      {
        "label": "Alasan dan bukti substantif",
        "reason": "Alasan harus dapat diteliti melalui fakta dan data yang mendukungnya."
      },
      {
        "label": "Lampiran objek keberatan",
        "reason": "Salinan penetapan memperjelas objek resmi yang dipersoalkan."
      },
      {
        "label": "Bukti penerimaan jaminan",
        "reason": "Untuk kasus wajib jaminan, bukti penerimaannya menjadi bagian kelengkapan berkas."
      },
      {
        "label": "Bahasa permohonan",
        "reason": "Surat keberatan perlu disusun secara tertulis dalam bahasa Indonesia."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Perusahaan wajib menyerahkan jaminan. Berkas lain lengkap, tetapi bukti penerimaan jaminan tidak disertakan. Bagian pengajuan keberatan mana yang perlu diperbaiki terlebih dahulu?",
    "choices": [
      {
        "label": "Bukti penerimaan jaminan",
        "reason": "Untuk kasus wajib jaminan, bukti penerimaannya menjadi bagian kelengkapan berkas."
      },
      {
        "label": "Lampiran objek keberatan",
        "reason": "Salinan penetapan memperjelas objek resmi yang dipersoalkan."
      },
      {
        "label": "Bahasa permohonan",
        "reason": "Surat keberatan perlu disusun secara tertulis dalam bahasa Indonesia."
      },
      {
        "label": "Alasan dan bukti substantif",
        "reason": "Alasan harus dapat diteliti melalui fakta dan data yang mendukungnya."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Surat sudah memenuhi bentuk administratif tetapi hanya berisi kalimat tidak setuju tanpa rincian atau data pendukung. Bagian pengajuan keberatan mana yang perlu diperbaiki terlebih dahulu?",
    "choices": [
      {
        "label": "Kewenangan pemohon",
        "reason": "Pengajuan oleh badan hukum harus dilakukan pihak yang berhak sesuai dokumen perusahaan."
      },
      {
        "label": "Alasan dan bukti substantif",
        "reason": "Alasan harus dapat diteliti melalui fakta dan data yang mendukungnya."
      },
      {
        "label": "Bahasa permohonan",
        "reason": "Surat keberatan perlu disusun secara tertulis dalam bahasa Indonesia."
      },
      {
        "label": "Lampiran objek keberatan",
        "reason": "Salinan penetapan memperjelas objek resmi yang dipersoalkan."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pejabat menilai apakah importir masih sempat mengajukan keberatan atas surat penetapan tarif kepabeanan. Pilih ketentuan waktu atau tahap yang relevan.",
    "choices": [
      {
        "label": "Sebelum keputusan keberatan diberikan",
        "reason": "Permohonan pencabutan dapat diajukan selama perkara belum diputus."
      },
      {
        "label": "60 hari sejak penetapan",
        "reason": "Jangka pengajuan keberatan kepabeanan memakai tanggal penetapan."
      },
      {
        "label": "60 hari sejak permohonan diterima",
        "reason": "Penyelesaian oleh Direktur Jenderal memiliki acuan penerimaan pengajuan."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Keberatan di bidang cukai dihitung dari penerimaan tagihan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Kuasa perusahaan meneliti batas pengajuan keberatan terhadap STCK-1 yang baru diterima. Pilih ketentuan waktu atau tahap yang relevan.",
    "choices": [
      {
        "label": "30 hari setelah masa jaminan berakhir",
        "reason": "Masa klaim merupakan periode setelah berakhirnya jaminan."
      },
      {
        "label": "Sebelum keputusan keberatan diberikan",
        "reason": "Permohonan pencabutan dapat diajukan selama perkara belum diputus."
      },
      {
        "label": "60 hari sejak penetapan",
        "reason": "Jangka pengajuan keberatan kepabeanan memakai tanggal penetapan."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Keberatan di bidang cukai dihitung dari penerimaan tagihan."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Berkas keberatan diterima dan tim memantau jangka waktu pemberian keputusan Direktur Jenderal. Pilih ketentuan waktu atau tahap yang relevan.",
    "choices": [
      {
        "label": "60 hari sejak permohonan diterima",
        "reason": "Penyelesaian oleh Direktur Jenderal memiliki acuan penerimaan pengajuan."
      },
      {
        "label": "60 hari sejak penetapan",
        "reason": "Jangka pengajuan keberatan kepabeanan memakai tanggal penetapan."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Keberatan di bidang cukai dihitung dari penerimaan tagihan."
      },
      {
        "label": "Sebelum keputusan keberatan diberikan",
        "reason": "Permohonan pencabutan dapat diajukan selama perkara belum diputus."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Penjamin menanyakan periode standar pengajuan klaim setelah habisnya jangka penjaminan. Pilih ketentuan waktu atau tahap yang relevan.",
    "choices": [
      {
        "label": "60 hari sejak permohonan diterima",
        "reason": "Penyelesaian oleh Direktur Jenderal memiliki acuan penerimaan pengajuan."
      },
      {
        "label": "30 hari setelah masa jaminan berakhir",
        "reason": "Masa klaim merupakan periode setelah berakhirnya jaminan."
      },
      {
        "label": "Sebelum keputusan keberatan diberikan",
        "reason": "Permohonan pencabutan dapat diajukan selama perkara belum diputus."
      },
      {
        "label": "30 hari sejak surat tagihan diterima",
        "reason": "Keberatan di bidang cukai dihitung dari penerimaan tagihan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Perusahaan ingin menarik keberatan yang masih diperiksa. Pilih batas tahap permohonan pencabutannya. Pilih ketentuan waktu atau tahap yang relevan.",
    "choices": [
      {
        "label": "60 hari sejak permohonan diterima",
        "reason": "Penyelesaian oleh Direktur Jenderal memiliki acuan penerimaan pengajuan."
      },
      {
        "label": "Sebelum keputusan keberatan diberikan",
        "reason": "Permohonan pencabutan dapat diajukan selama perkara belum diputus."
      },
      {
        "label": "30 hari setelah masa jaminan berakhir",
        "reason": "Masa klaim merupakan periode setelah berakhirnya jaminan."
      },
      {
        "label": "60 hari sejak penetapan",
        "reason": "Jangka pengajuan keberatan kepabeanan memakai tanggal penetapan."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Kantor mempercepat layanan ekspor melalui penyederhanaan alur data pengguna jasa patuh. Pilih fungsi atau proses paling spesifik sesuai sasaran utama kegiatan.",
    "choices": [
      {
        "label": "Penyelesaian keberatan",
        "reason": "Proses ini menguji penetapan yang dipersoalkan secara administratif."
      },
      {
        "label": "Industrial assistance",
        "reason": "Pendampingan proses industri memperkuat kemampuan produsen dalam negeri."
      },
      {
        "label": "Community protector",
        "reason": "Manfaat utamanya adalah perlindungan masyarakat dari barang berisiko."
      },
      {
        "label": "Trade facilitator",
        "reason": "Memangkas hambatan dan waktu layanan memperlancar perdagangan yang sah."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Tim melakukan pembinaan pabrik lokal agar dapat mengolah bahan impor untuk pasar ekspor melalui fasilitas produksi. Pilih fungsi atau proses paling spesifik sesuai sasaran utama kegiatan.",
    "choices": [
      {
        "label": "Trade facilitator",
        "reason": "Memangkas hambatan dan waktu layanan memperlancar perdagangan yang sah."
      },
      {
        "label": "Penyelesaian keberatan",
        "reason": "Proses ini menguji penetapan yang dipersoalkan secara administratif."
      },
      {
        "label": "Industrial assistance",
        "reason": "Pendampingan proses industri memperkuat kemampuan produsen dalam negeri."
      },
      {
        "label": "Revenue collector",
        "reason": "Pengamanan pungutan dan penerimaan merupakan sasaran fiskal."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Pengawasan di perbatasan mencegah barang berbahaya masuk ke pasar dan merugikan konsumen. Pilih fungsi atau proses paling spesifik sesuai sasaran utama kegiatan.",
    "choices": [
      {
        "label": "Trade facilitator",
        "reason": "Memangkas hambatan dan waktu layanan memperlancar perdagangan yang sah."
      },
      {
        "label": "Penyelesaian keberatan",
        "reason": "Proses ini menguji penetapan yang dipersoalkan secara administratif."
      },
      {
        "label": "Industrial assistance",
        "reason": "Pendampingan proses industri memperkuat kemampuan produsen dalam negeri."
      },
      {
        "label": "Community protector",
        "reason": "Manfaat utamanya adalah perlindungan masyarakat dari barang berisiko."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Unit penagihan memantau penyelesaian piutang bea masuk untuk memastikan penerimaan negara masuk kas. Pilih fungsi atau proses paling spesifik sesuai sasaran utama kegiatan.",
    "choices": [
      {
        "label": "Community protector",
        "reason": "Manfaat utamanya adalah perlindungan masyarakat dari barang berisiko."
      },
      {
        "label": "Trade facilitator",
        "reason": "Memangkas hambatan dan waktu layanan memperlancar perdagangan yang sah."
      },
      {
        "label": "Revenue collector",
        "reason": "Pengamanan pungutan dan penerimaan merupakan sasaran fiskal."
      },
      {
        "label": "Penyelesaian keberatan",
        "reason": "Proses ini menguji penetapan yang dipersoalkan secara administratif."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://lampung.beacukai.go.id/mandatory/tugas-dan-fungsi.html",
    "prompt": "Tim menelaah bukti yang disampaikan pemohon untuk memutus sengketa administratif atas penetapan. Pilih nama prosedurnya. Pilih fungsi atau proses paling spesifik sesuai sasaran utama kegiatan.",
    "choices": [
      {
        "label": "Industrial assistance",
        "reason": "Pendampingan proses industri memperkuat kemampuan produsen dalam negeri."
      },
      {
        "label": "Penyelesaian keberatan",
        "reason": "Proses ini menguji penetapan yang dipersoalkan secara administratif."
      },
      {
        "label": "Trade facilitator",
        "reason": "Memangkas hambatan dan waktu layanan memperlancar perdagangan yang sah."
      },
      {
        "label": "Revenue collector",
        "reason": "Pengamanan pungutan dan penerimaan merupakan sasaran fiskal."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pemohon sudah menyiapkan dua surat terpisah untuk dua alasan yang menyerang penetapan yang sama. Keduanya belum diajukan. Tindakan mana yang paling sesuai dengan keadaan pemohon?",
    "choices": [
      {
        "label": "Sesuaikan jaminan dengan besarnya tagihan",
        "reason": "Jaminan penuh harus mencakup nilai yang ditagihkan sesuai ketentuan."
      },
      {
        "label": "Ajukan melalui Portal DJBC",
        "reason": "Layanan elektronik keberatan dijalankan melalui portal resmi."
      },
      {
        "label": "Lunasi kewajiban penetapan dan bunga sesuai ketentuan",
        "reason": "Pelunasan yang dipersyaratkan termasuk bunga terkait merupakan syarat pencabutan."
      },
      {
        "label": "Gabungkan alasan dalam satu pengajuan",
        "reason": "Satu penetapan hanya dapat diajukan satu kali melalui satu surat keberatan."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Berkas lengkap hendak dikirim hanya lewat pesan pribadi kepada petugas. Tentukan kanal resmi elektronik untuk prosedur umum ini. Tindakan mana yang paling sesuai dengan keadaan pemohon?",
    "choices": [
      {
        "label": "Gabungkan alasan dalam satu pengajuan",
        "reason": "Satu penetapan hanya dapat diajukan satu kali melalui satu surat keberatan."
      },
      {
        "label": "Lunasi kewajiban penetapan dan bunga sesuai ketentuan",
        "reason": "Pelunasan yang dipersyaratkan termasuk bunga terkait merupakan syarat pencabutan."
      },
      {
        "label": "Hindari pengajuan ulang atas objek yang sudah dicabut",
        "reason": "Setelah persetujuan pencabutan terbit, keberatan tersebut tidak dapat diajukan kembali."
      },
      {
        "label": "Ajukan melalui Portal DJBC",
        "reason": "Layanan elektronik keberatan dijalankan melalui portal resmi."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Perusahaan ingin mencabut keberatan yang belum diputus. Kewajiban pembayaran terkait pencabutan belum diselesaikan. Apa tindakan fiskalnya? Tindakan mana yang paling sesuai dengan keadaan pemohon?",
    "choices": [
      {
        "label": "Lunasi kewajiban penetapan dan bunga sesuai ketentuan",
        "reason": "Pelunasan yang dipersyaratkan termasuk bunga terkait merupakan syarat pencabutan."
      },
      {
        "label": "Ajukan melalui Portal DJBC",
        "reason": "Layanan elektronik keberatan dijalankan melalui portal resmi."
      },
      {
        "label": "Sesuaikan jaminan dengan besarnya tagihan",
        "reason": "Jaminan penuh harus mencakup nilai yang ditagihkan sesuai ketentuan."
      },
      {
        "label": "Gabungkan alasan dalam satu pengajuan",
        "reason": "Satu penetapan hanya dapat diajukan satu kali melalui satu surat keberatan."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Surat persetujuan pencabutan sudah terbit. Perusahaan ingin mengajukan ulang keberatan atas penetapan yang sama. Tindakan mana yang paling sesuai dengan keadaan pemohon?",
    "choices": [
      {
        "label": "Ajukan melalui Portal DJBC",
        "reason": "Layanan elektronik keberatan dijalankan melalui portal resmi."
      },
      {
        "label": "Hindari pengajuan ulang atas objek yang sudah dicabut",
        "reason": "Setelah persetujuan pencabutan terbit, keberatan tersebut tidak dapat diajukan kembali."
      },
      {
        "label": "Lunasi kewajiban penetapan dan bunga sesuai ketentuan",
        "reason": "Pelunasan yang dipersyaratkan termasuk bunga terkait merupakan syarat pencabutan."
      },
      {
        "label": "Sesuaikan jaminan dengan besarnya tagihan",
        "reason": "Jaminan penuh harus mencakup nilai yang ditagihkan sesuai ketentuan."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pemohon wajib memberi jaminan penuh, tetapi nominal yang disiapkan hanya setengah tagihan. Langkah perbaikan mana yang relevan? Tindakan mana yang paling sesuai dengan keadaan pemohon?",
    "choices": [
      {
        "label": "Ajukan melalui Portal DJBC",
        "reason": "Layanan elektronik keberatan dijalankan melalui portal resmi."
      },
      {
        "label": "Gabungkan alasan dalam satu pengajuan",
        "reason": "Satu penetapan hanya dapat diajukan satu kali melalui satu surat keberatan."
      },
      {
        "label": "Hindari pengajuan ulang atas objek yang sudah dicabut",
        "reason": "Setelah persetujuan pencabutan terbit, keberatan tersebut tidak dapat diajukan kembali."
      },
      {
        "label": "Sesuaikan jaminan dengan besarnya tagihan",
        "reason": "Jaminan penuh harus mencakup nilai yang ditagihkan sesuai ketentuan."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pengajuan keberatan kepabeanan mensyaratkan jaminan penuh atas tagihan Rp60.000.000. Nilai jaminan yang sudah disiapkan Rp18.000.000. Berapa tambahan jaminan yang dibutuhkan?",
    "choices": [
      {
        "label": "Rp18.000.000",
        "reason": "Ini yang telah disiapkan."
      },
      {
        "label": "Rp42.000.000",
        "reason": "Kekurangan adalah Rp60.000.000 dikurangi Rp18.000.000."
      },
      {
        "label": "Rp60.000.000",
        "reason": "Tagihan penuh sudah sebagian ditutup oleh jaminan yang disiapkan."
      },
      {
        "label": "Rp78.000.000",
        "reason": "Menjumlahkan keduanya memperbesar kebutuhan secara keliru."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam keberatan cukai tanpa pengecualian, surat menetapkan kekurangan cukai Rp15.000.000 dan denda Rp3.000.000. Berapa nilai jaminan untuk kedua komponen itu?",
    "choices": [
      {
        "label": "Rp18.000.000",
        "reason": "Jumlahkan kekurangan cukai dan sanksi denda yang ditetapkan."
      },
      {
        "label": "Rp3.000.000",
        "reason": "Kekurangan cukai belum dimasukkan."
      },
      {
        "label": "Rp15.000.000",
        "reason": "Komponen denda terlewat."
      },
      {
        "label": "Rp12.000.000",
        "reason": "Denda adalah tambahan kewajiban, bukan pengurang."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam perhitungan pengajuan keberatan kepabeanan sejak penetapan, 17 hari dari periode tersebut telah terpakai. Berapa hari tersisa dari jangka standar?",
    "choices": [
      {
        "label": "60 hari",
        "reason": "Ini durasi awal."
      },
      {
        "label": "43 hari",
        "reason": "Pengajuan kepabeanan memakai 60 hari. Kurangi 17 hari terpakai."
      },
      {
        "label": "17 hari",
        "reason": "Ini waktu yang telah terpakai."
      },
      {
        "label": "77 hari",
        "reason": "Hari yang sudah terpakai keliru ditambahkan."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pengajuan keberatan kepabeanan mensyaratkan jaminan penuh atas tagihan Rp74.000.000. Nilai jaminan yang sudah disiapkan Rp21.000.000. Berapa tambahan jaminan yang dibutuhkan?",
    "choices": [
      {
        "label": "Rp21.000.000",
        "reason": "Ini yang telah disiapkan."
      },
      {
        "label": "Rp74.000.000",
        "reason": "Tagihan penuh sudah sebagian ditutup oleh jaminan yang disiapkan."
      },
      {
        "label": "Rp53.000.000",
        "reason": "Kekurangan adalah Rp74.000.000 dikurangi Rp21.000.000."
      },
      {
        "label": "Rp95.000.000",
        "reason": "Menjumlahkan keduanya memperbesar kebutuhan secara keliru."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam keberatan cukai tanpa pengecualian, surat menetapkan kekurangan cukai Rp16.000.000 dan denda Rp6.000.000. Berapa nilai jaminan untuk kedua komponen itu?",
    "choices": [
      {
        "label": "Rp22.000.000",
        "reason": "Jumlahkan kekurangan cukai dan sanksi denda yang ditetapkan."
      },
      {
        "label": "Rp10.000.000",
        "reason": "Denda adalah tambahan kewajiban, bukan pengurang."
      },
      {
        "label": "Rp16.000.000",
        "reason": "Komponen denda terlewat."
      },
      {
        "label": "Rp6.000.000",
        "reason": "Kekurangan cukai belum dimasukkan."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam perhitungan pengajuan keberatan cukai sejak tagihan diterima, 8 hari dari periode tersebut telah terpakai. Berapa hari tersisa dari jangka standar?",
    "choices": [
      {
        "label": "30 hari",
        "reason": "Ini durasi awal."
      },
      {
        "label": "8 hari",
        "reason": "Ini waktu yang telah terpakai."
      },
      {
        "label": "22 hari",
        "reason": "Pengajuan bidang cukai memakai 30 hari. Kurangi 8 hari terpakai."
      },
      {
        "label": "38 hari",
        "reason": "Hari yang sudah terpakai keliru ditambahkan."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pengajuan keberatan kepabeanan mensyaratkan jaminan penuh atas tagihan Rp88.000.000. Nilai jaminan yang sudah disiapkan Rp24.000.000. Berapa tambahan jaminan yang dibutuhkan?",
    "choices": [
      {
        "label": "Rp24.000.000",
        "reason": "Ini yang telah disiapkan."
      },
      {
        "label": "Rp112.000.000",
        "reason": "Menjumlahkan keduanya memperbesar kebutuhan secara keliru."
      },
      {
        "label": "Rp64.000.000",
        "reason": "Kekurangan adalah Rp88.000.000 dikurangi Rp24.000.000."
      },
      {
        "label": "Rp88.000.000",
        "reason": "Tagihan penuh sudah sebagian ditutup oleh jaminan yang disiapkan."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam keberatan cukai tanpa pengecualian, surat menetapkan kekurangan cukai Rp17.000.000 dan denda Rp9.000.000. Berapa nilai jaminan untuk kedua komponen itu?",
    "choices": [
      {
        "label": "Rp17.000.000",
        "reason": "Komponen denda terlewat."
      },
      {
        "label": "Rp9.000.000",
        "reason": "Kekurangan cukai belum dimasukkan."
      },
      {
        "label": "Rp26.000.000",
        "reason": "Jumlahkan kekurangan cukai dan sanksi denda yang ditetapkan."
      },
      {
        "label": "Rp8.000.000",
        "reason": "Denda adalah tambahan kewajiban, bukan pengurang."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam perhitungan pemberian keputusan sejak permohonan diterima, 36 hari dari periode tersebut telah terpakai. Berapa hari tersisa dari jangka standar?",
    "choices": [
      {
        "label": "24 hari",
        "reason": "Direktur Jenderal memiliki 60 hari untuk memutus. Kurangi 36 hari terpakai."
      },
      {
        "label": "60 hari",
        "reason": "Ini durasi awal."
      },
      {
        "label": "96 hari",
        "reason": "Hari yang sudah terpakai keliru ditambahkan."
      },
      {
        "label": "36 hari",
        "reason": "Ini waktu yang telah terpakai."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pengajuan keberatan kepabeanan mensyaratkan jaminan penuh atas tagihan Rp102.000.000. Nilai jaminan yang sudah disiapkan Rp27.000.000. Berapa tambahan jaminan yang dibutuhkan?",
    "choices": [
      {
        "label": "Rp102.000.000",
        "reason": "Tagihan penuh sudah sebagian ditutup oleh jaminan yang disiapkan."
      },
      {
        "label": "Rp129.000.000",
        "reason": "Menjumlahkan keduanya memperbesar kebutuhan secara keliru."
      },
      {
        "label": "Rp75.000.000",
        "reason": "Kekurangan adalah Rp102.000.000 dikurangi Rp27.000.000."
      },
      {
        "label": "Rp27.000.000",
        "reason": "Ini yang telah disiapkan."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam keberatan cukai tanpa pengecualian, surat menetapkan kekurangan cukai Rp18.000.000 dan denda Rp12.000.000. Berapa nilai jaminan untuk kedua komponen itu?",
    "choices": [
      {
        "label": "Rp12.000.000",
        "reason": "Kekurangan cukai belum dimasukkan."
      },
      {
        "label": "Rp6.000.000",
        "reason": "Denda adalah tambahan kewajiban, bukan pengurang."
      },
      {
        "label": "Rp30.000.000",
        "reason": "Jumlahkan kekurangan cukai dan sanksi denda yang ditetapkan."
      },
      {
        "label": "Rp18.000.000",
        "reason": "Komponen denda terlewat."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam perhitungan masa klaim setelah jaminan keberatan berakhir, 23 hari dari periode tersebut telah terpakai. Berapa hari tersisa dari jangka standar?",
    "choices": [
      {
        "label": "7 hari",
        "reason": "Periode klaim standar 30 hari. Kurangi 23 hari terpakai."
      },
      {
        "label": "53 hari",
        "reason": "Hari yang sudah terpakai keliru ditambahkan."
      },
      {
        "label": "30 hari",
        "reason": "Ini durasi awal."
      },
      {
        "label": "23 hari",
        "reason": "Ini waktu yang telah terpakai."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Pengajuan keberatan kepabeanan mensyaratkan jaminan penuh atas tagihan Rp116.000.000. Nilai jaminan yang sudah disiapkan Rp30.000.000. Berapa tambahan jaminan yang dibutuhkan?",
    "choices": [
      {
        "label": "Rp146.000.000",
        "reason": "Menjumlahkan keduanya memperbesar kebutuhan secara keliru."
      },
      {
        "label": "Rp30.000.000",
        "reason": "Ini yang telah disiapkan."
      },
      {
        "label": "Rp116.000.000",
        "reason": "Tagihan penuh sudah sebagian ditutup oleh jaminan yang disiapkan."
      },
      {
        "label": "Rp86.000.000",
        "reason": "Kekurangan adalah Rp116.000.000 dikurangi Rp30.000.000."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam keberatan cukai tanpa pengecualian, surat menetapkan kekurangan cukai Rp19.000.000 dan denda Rp15.000.000. Berapa nilai jaminan untuk kedua komponen itu?",
    "choices": [
      {
        "label": "Rp4.000.000",
        "reason": "Denda adalah tambahan kewajiban, bukan pengurang."
      },
      {
        "label": "Rp19.000.000",
        "reason": "Komponen denda terlewat."
      },
      {
        "label": "Rp15.000.000",
        "reason": "Kekurangan cukai belum dimasukkan."
      },
      {
        "label": "Rp34.000.000",
        "reason": "Jumlahkan kekurangan cukai dan sanksi denda yang ditetapkan."
      }
    ],
    "key": 3,
    "family": 8
  },
  {
    "topic": "Keberatan dan fungsi DJBC",
    "ref": "https://beacukai.go.id/keberatan-penetapan-nilai-pabean",
    "prompt": "Dalam perhitungan masa minimum penjaminan sejak tanda terima berkas, 42 hari dari periode tersebut telah terpakai. Berapa hari tersisa dari jangka standar?",
    "choices": [
      {
        "label": "18 hari",
        "reason": "Masa minimum jaminan adalah 60 hari. Kurangi 42 hari terpakai."
      },
      {
        "label": "102 hari",
        "reason": "Hari yang sudah terpakai keliru ditambahkan."
      },
      {
        "label": "42 hari",
        "reason": "Ini waktu yang telah terpakai."
      },
      {
        "label": "60 hari",
        "reason": "Ini durasi awal."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB motor listrik USD 900. Angkut USD 100 dan premi asing USD 25 terpisah. Kurs Rp15.000, tarif 5%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp675.000",
        "reason": "Hanya FOB dihitung."
      },
      {
        "label": "Rp750.000",
        "reason": "Premi asing belum ditambahkan."
      },
      {
        "label": "Rp768.750",
        "reason": "CIF USD 1025 × Rp15.000 × 5%."
      },
      {
        "label": "Rp15.375.000",
        "reason": "Ini nilai pabean rupiah sebelum tarif."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Bea masuk motor listrik Rp1.500.000 dengan tarif tunggal 5%. Kurs Rp15.000 per USD. Jika angkut dan asuransi total USD 100, berapa FOB?",
    "choices": [
      {
        "label": "USD 2.000",
        "reason": "Ini nilai CIF."
      },
      {
        "label": "USD 100",
        "reason": "Ini bea masuk dalam USD."
      },
      {
        "label": "USD 2.100",
        "reason": "Biaya justru ditambahkan saat mencari FOB."
      },
      {
        "label": "USD 1.900",
        "reason": "Bagi pungutan dengan 5% dan kurs untuk mendapat CIF USD 2000. Kurangi USD 100."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "PIB mencakup suku cadang Rp12 juta bertarif 5% dan motor listrik Rp25 juta bertarif 15%. Keduanya nilai pabean. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp3.700.000",
        "reason": "Rata-rata tarif sederhana mengabaikan perbedaan nilai pabean."
      },
      {
        "label": "Rp4.350.000",
        "reason": "Jumlahkan Rp600.000 dan Rp3.750.000 setelah menghitung per pos."
      },
      {
        "label": "Rp600.000",
        "reason": "Hanya suku cadang dihitung."
      },
      {
        "label": "Rp3.750.000",
        "reason": "Hanya kelompok kedua dihitung."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Faktur CIF motor listrik menunjukkan USD 1100. Ternyata biaya angkut USD 200 terhitung dua kali. Dengan tarif 5% dan kurs Rp15.000, berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp150.000",
        "reason": "Koreksi satu biaya USD 200. Kalikan kurs dan tarif 5%."
      },
      {
        "label": "Rp3.000.000",
        "reason": "Ini penurunan nilai pabean sebelum tarif."
      },
      {
        "label": "Rp675.000",
        "reason": "Ini pungutan sesudah koreksi."
      },
      {
        "label": "Rp825.000",
        "reason": "Ini pungutan sebelum koreksi."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam kiriman gabungan, motor listrik bernilai FOB USD 520 dari total USD 2.000. Angkut dan premi gabungan USD 200 dialokasikan proporsional terhadap FOB. Berapa biaya alokasi untuk motor listrik?",
    "choices": [
      {
        "label": "USD 200",
        "reason": "Ini seluruh biaya."
      },
      {
        "label": "USD 52",
        "reason": "Proporsi 520 dibagi 2.000 dikali biaya 200."
      },
      {
        "label": "USD 572",
        "reason": "Ini CIF setelah biaya ditambahkan."
      },
      {
        "label": "USD 148",
        "reason": "Ini bagian kelompok lainnya."
      }
    ],
    "key": 1,
    "family": 6
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean motor listrik tetap Rp30 juta. Setelah koreksi, tarif turun dari 11% ke 6%. Berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp5.100.000",
        "reason": "Kedua pungutan dijumlahkan."
      },
      {
        "label": "Rp1.500.000",
        "reason": "Tarif turun 5 poin persentase. Kalikan 0,05 dengan Rp30 juta."
      },
      {
        "label": "Rp1.800.000",
        "reason": "Ini pungutan baru."
      },
      {
        "label": "Rp3.300.000",
        "reason": "Ini pungutan lama."
      }
    ],
    "key": 1,
    "family": 7
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli 25 unit motor listrik seharga USD 75 per unit. Angkut dan premi total USD 125. Kurs Rp16.000 dan tarif 10%. Berapa bea masuk per unit?",
    "choices": [
      {
        "label": "Rp3.200.000",
        "reason": "Ini pungutan semua unit."
      },
      {
        "label": "Rp1.280.000",
        "reason": "Ini nilai per unit sebelum tarif."
      },
      {
        "label": "Rp128.000",
        "reason": "Alokasi biaya per unit USD 5. Kalikan USD 80 dengan 16.000 dan 10%."
      },
      {
        "label": "Rp120.000",
        "reason": "Biaya bersama terlewat."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF motor listrik USD 900. Pengepakan USD 20 dan royalti terkait produk USD 35 sebagai syarat jual beli belum termasuk. Angkut USD 100 sudah tercakup. Berapa dasar setelah penyesuaian dalam USD?",
    "choices": [
      {
        "label": "USD 935",
        "reason": "Pengepakan terlewat."
      },
      {
        "label": "USD 955",
        "reason": "Tambahkan 20 dan 35 ke 900 tanpa menghitung ulang angkut."
      },
      {
        "label": "USD 1.055",
        "reason": "Angkut terhitung dua kali."
      },
      {
        "label": "USD 920",
        "reason": "Royalti yang memenuhi syarat terlewat."
      }
    ],
    "key": 1,
    "family": 9
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB pompa USD 1045. Angkut USD 115 dan premi asing USD 30 terpisah. Kurs Rp15.500, tarif 10%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp1.798.000",
        "reason": "Premi asing belum ditambahkan."
      },
      {
        "label": "Rp1.619.750",
        "reason": "Hanya FOB dihitung."
      },
      {
        "label": "Rp18.445.000",
        "reason": "Ini nilai pabean rupiah sebelum tarif."
      },
      {
        "label": "Rp1.844.500",
        "reason": "CIF USD 1190 × Rp15.500 × 10%."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Bea masuk pompa Rp4.650.000 dengan tarif tunggal 10%. Kurs Rp15.500 per USD. Jika angkut dan asuransi total USD 115, berapa FOB?",
    "choices": [
      {
        "label": "USD 2.885",
        "reason": "Bagi pungutan dengan 10% dan kurs untuk mendapat CIF USD 3000. Kurangi USD 115."
      },
      {
        "label": "USD 3.000",
        "reason": "Ini nilai CIF."
      },
      {
        "label": "USD 3.115",
        "reason": "Biaya justru ditambahkan saat mencari FOB."
      },
      {
        "label": "USD 300",
        "reason": "Ini bea masuk dalam USD."
      }
    ],
    "key": 0,
    "family": 3
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "PIB mencakup suku cadang Rp14 juta bertarif 6% dan pompa Rp28 juta bertarif 16%. Keduanya nilai pabean. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp840.000",
        "reason": "Hanya suku cadang dihitung."
      },
      {
        "label": "Rp4.620.000",
        "reason": "Rata-rata tarif sederhana mengabaikan perbedaan nilai pabean."
      },
      {
        "label": "Rp5.320.000",
        "reason": "Jumlahkan Rp840.000 dan Rp4.480.000 setelah menghitung per pos."
      },
      {
        "label": "Rp4.480.000",
        "reason": "Hanya kelompok kedua dihitung."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Faktur CIF pompa menunjukkan USD 1270. Ternyata biaya angkut USD 225 terhitung dua kali. Dengan tarif 10% dan kurs Rp15.500, berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp1.968.500",
        "reason": "Ini pungutan sebelum koreksi."
      },
      {
        "label": "Rp1.619.750",
        "reason": "Ini pungutan sesudah koreksi."
      },
      {
        "label": "Rp3.487.500",
        "reason": "Ini penurunan nilai pabean sebelum tarif."
      },
      {
        "label": "Rp348.750",
        "reason": "Koreksi satu biaya USD 225. Kalikan kurs dan tarif 10%."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam kiriman gabungan, pompa bernilai FOB USD 600 dari total USD 2.000. Angkut dan premi gabungan USD 250 dialokasikan proporsional terhadap FOB. Berapa biaya alokasi untuk pompa?",
    "choices": [
      {
        "label": "USD 175",
        "reason": "Ini bagian kelompok lainnya."
      },
      {
        "label": "USD 250",
        "reason": "Ini seluruh biaya."
      },
      {
        "label": "USD 675",
        "reason": "Ini CIF setelah biaya ditambahkan."
      },
      {
        "label": "USD 75",
        "reason": "Proporsi 600 dibagi 2.000 dikali biaya 250."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean pompa tetap Rp34 juta. Setelah koreksi, tarif turun dari 12% ke 7%. Berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp2.380.000",
        "reason": "Ini pungutan baru."
      },
      {
        "label": "Rp4.080.000",
        "reason": "Ini pungutan lama."
      },
      {
        "label": "Rp6.460.000",
        "reason": "Kedua pungutan dijumlahkan."
      },
      {
        "label": "Rp1.700.000",
        "reason": "Tarif turun 5 poin persentase. Kalikan 0,05 dengan Rp34 juta."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli 30 unit pompa seharga USD 85 per unit. Angkut dan premi total USD 150. Kurs Rp16.000 dan tarif 10%. Berapa bea masuk per unit?",
    "choices": [
      {
        "label": "Rp144.000",
        "reason": "Alokasi biaya per unit USD 5. Kalikan USD 90 dengan 16.000 dan 10%."
      },
      {
        "label": "Rp1.440.000",
        "reason": "Ini nilai per unit sebelum tarif."
      },
      {
        "label": "Rp136.000",
        "reason": "Biaya bersama terlewat."
      },
      {
        "label": "Rp4.320.000",
        "reason": "Ini pungutan semua unit."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF pompa USD 1045. Pengepakan USD 21 dan royalti terkait produk USD 40 sebagai syarat jual beli belum termasuk. Angkut USD 115 sudah tercakup. Berapa dasar setelah penyesuaian dalam USD?",
    "choices": [
      {
        "label": "USD 1.221",
        "reason": "Angkut terhitung dua kali."
      },
      {
        "label": "USD 1.085",
        "reason": "Pengepakan terlewat."
      },
      {
        "label": "USD 1.106",
        "reason": "Tambahkan 21 dan 40 ke 1045 tanpa menghitung ulang angkut."
      },
      {
        "label": "USD 1.066",
        "reason": "Royalti yang memenuhi syarat terlewat."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB bantalan mesin USD 1190. Angkut USD 130 dan premi asing USD 35 terpisah. Kurs Rp16.000, tarif 15%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp3.168.000",
        "reason": "Premi asing belum ditambahkan."
      },
      {
        "label": "Rp3.252.000",
        "reason": "CIF USD 1355 × Rp16.000 × 15%."
      },
      {
        "label": "Rp2.856.000",
        "reason": "Hanya FOB dihitung."
      },
      {
        "label": "Rp21.680.000",
        "reason": "Ini nilai pabean rupiah sebelum tarif."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Bea masuk bantalan mesin Rp9.600.000 dengan tarif tunggal 15%. Kurs Rp16.000 per USD. Jika angkut dan asuransi total USD 130, berapa FOB?",
    "choices": [
      {
        "label": "USD 4.000",
        "reason": "Ini nilai CIF."
      },
      {
        "label": "USD 4.130",
        "reason": "Biaya justru ditambahkan saat mencari FOB."
      },
      {
        "label": "USD 3.870",
        "reason": "Bagi pungutan dengan 15% dan kurs untuk mendapat CIF USD 4000. Kurangi USD 130."
      },
      {
        "label": "USD 600",
        "reason": "Ini bea masuk dalam USD."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "PIB mencakup suku cadang Rp16 juta bertarif 7% dan bantalan mesin Rp31 juta bertarif 17%. Keduanya nilai pabean. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp5.640.000",
        "reason": "Rata-rata tarif sederhana mengabaikan perbedaan nilai pabean."
      },
      {
        "label": "Rp5.270.000",
        "reason": "Hanya kelompok kedua dihitung."
      },
      {
        "label": "Rp6.390.000",
        "reason": "Jumlahkan Rp1.120.000 dan Rp5.270.000 setelah menghitung per pos."
      },
      {
        "label": "Rp1.120.000",
        "reason": "Hanya suku cadang dihitung."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Faktur CIF bantalan mesin menunjukkan USD 1440. Ternyata biaya angkut USD 250 terhitung dua kali. Dengan tarif 15% dan kurs Rp16.000, berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp600.000",
        "reason": "Koreksi satu biaya USD 250. Kalikan kurs dan tarif 15%."
      },
      {
        "label": "Rp4.000.000",
        "reason": "Ini penurunan nilai pabean sebelum tarif."
      },
      {
        "label": "Rp3.456.000",
        "reason": "Ini pungutan sebelum koreksi."
      },
      {
        "label": "Rp2.856.000",
        "reason": "Ini pungutan sesudah koreksi."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam kiriman gabungan, bantalan mesin bernilai FOB USD 680 dari total USD 2.000. Angkut dan premi gabungan USD 300 dialokasikan proporsional terhadap FOB. Berapa biaya alokasi untuk bantalan mesin?",
    "choices": [
      {
        "label": "USD 300",
        "reason": "Ini seluruh biaya."
      },
      {
        "label": "USD 198",
        "reason": "Ini bagian kelompok lainnya."
      },
      {
        "label": "USD 782",
        "reason": "Ini CIF setelah biaya ditambahkan."
      },
      {
        "label": "USD 102",
        "reason": "Proporsi 680 dibagi 2.000 dikali biaya 300."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean bantalan mesin tetap Rp38 juta. Setelah koreksi, tarif turun dari 13% ke 8%. Berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp1.900.000",
        "reason": "Tarif turun 5 poin persentase. Kalikan 0,05 dengan Rp38 juta."
      },
      {
        "label": "Rp7.980.000",
        "reason": "Kedua pungutan dijumlahkan."
      },
      {
        "label": "Rp4.940.000",
        "reason": "Ini pungutan lama."
      },
      {
        "label": "Rp3.040.000",
        "reason": "Ini pungutan baru."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli 35 unit bantalan mesin seharga USD 95 per unit. Angkut dan premi total USD 175. Kurs Rp16.000 dan tarif 10%. Berapa bea masuk per unit?",
    "choices": [
      {
        "label": "Rp5.600.000",
        "reason": "Ini pungutan semua unit."
      },
      {
        "label": "Rp152.000",
        "reason": "Biaya bersama terlewat."
      },
      {
        "label": "Rp160.000",
        "reason": "Alokasi biaya per unit USD 5. Kalikan USD 100 dengan 16.000 dan 10%."
      },
      {
        "label": "Rp1.600.000",
        "reason": "Ini nilai per unit sebelum tarif."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF bantalan mesin USD 1190. Pengepakan USD 22 dan royalti terkait produk USD 45 sebagai syarat jual beli belum termasuk. Angkut USD 130 sudah tercakup. Berapa dasar setelah penyesuaian dalam USD?",
    "choices": [
      {
        "label": "USD 1.235",
        "reason": "Pengepakan terlewat."
      },
      {
        "label": "USD 1.387",
        "reason": "Angkut terhitung dua kali."
      },
      {
        "label": "USD 1.212",
        "reason": "Royalti yang memenuhi syarat terlewat."
      },
      {
        "label": "USD 1.257",
        "reason": "Tambahkan 22 dan 45 ke 1190 tanpa menghitung ulang angkut."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB kopling USD 1335. Angkut USD 145 dan premi asing USD 40 terpisah. Kurs Rp16.500, tarif 20%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp25.080.000",
        "reason": "Ini nilai pabean rupiah sebelum tarif."
      },
      {
        "label": "Rp4.405.500",
        "reason": "Hanya FOB dihitung."
      },
      {
        "label": "Rp5.016.000",
        "reason": "CIF USD 1520 × Rp16.500 × 20%."
      },
      {
        "label": "Rp4.884.000",
        "reason": "Premi asing belum ditambahkan."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Bea masuk kopling Rp16.500.000 dengan tarif tunggal 20%. Kurs Rp16.500 per USD. Jika angkut dan asuransi total USD 145, berapa FOB?",
    "choices": [
      {
        "label": "USD 5.000",
        "reason": "Ini nilai CIF."
      },
      {
        "label": "USD 5.145",
        "reason": "Biaya justru ditambahkan saat mencari FOB."
      },
      {
        "label": "USD 1.000",
        "reason": "Ini bea masuk dalam USD."
      },
      {
        "label": "USD 4.855",
        "reason": "Bagi pungutan dengan 20% dan kurs untuk mendapat CIF USD 5000. Kurangi USD 145."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "PIB mencakup suku cadang Rp18 juta bertarif 8% dan kopling Rp34 juta bertarif 18%. Keduanya nilai pabean. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp6.760.000",
        "reason": "Rata-rata tarif sederhana mengabaikan perbedaan nilai pabean."
      },
      {
        "label": "Rp7.560.000",
        "reason": "Jumlahkan Rp1.440.000 dan Rp6.120.000 setelah menghitung per pos."
      },
      {
        "label": "Rp6.120.000",
        "reason": "Hanya kelompok kedua dihitung."
      },
      {
        "label": "Rp1.440.000",
        "reason": "Hanya suku cadang dihitung."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Faktur CIF kopling menunjukkan USD 1610. Ternyata biaya angkut USD 275 terhitung dua kali. Dengan tarif 20% dan kurs Rp16.500, berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp4.405.500",
        "reason": "Ini pungutan sesudah koreksi."
      },
      {
        "label": "Rp4.537.500",
        "reason": "Ini penurunan nilai pabean sebelum tarif."
      },
      {
        "label": "Rp5.313.000",
        "reason": "Ini pungutan sebelum koreksi."
      },
      {
        "label": "Rp907.500",
        "reason": "Koreksi satu biaya USD 275. Kalikan kurs dan tarif 20%."
      }
    ],
    "key": 3,
    "family": 5
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam kiriman gabungan, kopling bernilai FOB USD 760 dari total USD 2.000. Angkut dan premi gabungan USD 350 dialokasikan proporsional terhadap FOB. Berapa biaya alokasi untuk kopling?",
    "choices": [
      {
        "label": "USD 893",
        "reason": "Ini CIF setelah biaya ditambahkan."
      },
      {
        "label": "USD 350",
        "reason": "Ini seluruh biaya."
      },
      {
        "label": "USD 133",
        "reason": "Proporsi 760 dibagi 2.000 dikali biaya 350."
      },
      {
        "label": "USD 217",
        "reason": "Ini bagian kelompok lainnya."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean kopling tetap Rp42 juta. Setelah koreksi, tarif turun dari 14% ke 9%. Berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp9.660.000",
        "reason": "Kedua pungutan dijumlahkan."
      },
      {
        "label": "Rp5.880.000",
        "reason": "Ini pungutan lama."
      },
      {
        "label": "Rp2.100.000",
        "reason": "Tarif turun 5 poin persentase. Kalikan 0,05 dengan Rp42 juta."
      },
      {
        "label": "Rp3.780.000",
        "reason": "Ini pungutan baru."
      }
    ],
    "key": 2,
    "family": 7
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli 40 unit kopling seharga USD 105 per unit. Angkut dan premi total USD 200. Kurs Rp16.000 dan tarif 10%. Berapa bea masuk per unit?",
    "choices": [
      {
        "label": "Rp168.000",
        "reason": "Biaya bersama terlewat."
      },
      {
        "label": "Rp176.000",
        "reason": "Alokasi biaya per unit USD 5. Kalikan USD 110 dengan 16.000 dan 10%."
      },
      {
        "label": "Rp1.760.000",
        "reason": "Ini nilai per unit sebelum tarif."
      },
      {
        "label": "Rp7.040.000",
        "reason": "Ini pungutan semua unit."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF kopling USD 1335. Pengepakan USD 23 dan royalti terkait produk USD 50 sebagai syarat jual beli belum termasuk. Angkut USD 145 sudah tercakup. Berapa dasar setelah penyesuaian dalam USD?",
    "choices": [
      {
        "label": "USD 1.408",
        "reason": "Tambahkan 23 dan 50 ke 1335 tanpa menghitung ulang angkut."
      },
      {
        "label": "USD 1.385",
        "reason": "Pengepakan terlewat."
      },
      {
        "label": "USD 1.553",
        "reason": "Angkut terhitung dua kali."
      },
      {
        "label": "USD 1.358",
        "reason": "Royalti yang memenuhi syarat terlewat."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "FOB katup USD 1480. Angkut USD 160 dan premi asing USD 45 terpisah. Kurs Rp17.000, tarif 25%. Berapa bea masuk?",
    "choices": [
      {
        "label": "Rp6.970.000",
        "reason": "Premi asing belum ditambahkan."
      },
      {
        "label": "Rp6.290.000",
        "reason": "Hanya FOB dihitung."
      },
      {
        "label": "Rp28.645.000",
        "reason": "Ini nilai pabean rupiah sebelum tarif."
      },
      {
        "label": "Rp7.161.250",
        "reason": "CIF USD 1685 × Rp17.000 × 25%."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Bea masuk katup Rp25.500.000 dengan tarif tunggal 25%. Kurs Rp17.000 per USD. Jika angkut dan asuransi total USD 160, berapa FOB?",
    "choices": [
      {
        "label": "USD 6.160",
        "reason": "Biaya justru ditambahkan saat mencari FOB."
      },
      {
        "label": "USD 5.840",
        "reason": "Bagi pungutan dengan 25% dan kurs untuk mendapat CIF USD 6000. Kurangi USD 160."
      },
      {
        "label": "USD 1.500",
        "reason": "Ini bea masuk dalam USD."
      },
      {
        "label": "USD 6.000",
        "reason": "Ini nilai CIF."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "PIB mencakup suku cadang Rp20 juta bertarif 9% dan katup Rp37 juta bertarif 19%. Keduanya nilai pabean. Berapa total bea masuk?",
    "choices": [
      {
        "label": "Rp7.030.000",
        "reason": "Hanya kelompok kedua dihitung."
      },
      {
        "label": "Rp7.980.000",
        "reason": "Rata-rata tarif sederhana mengabaikan perbedaan nilai pabean."
      },
      {
        "label": "Rp1.800.000",
        "reason": "Hanya suku cadang dihitung."
      },
      {
        "label": "Rp8.830.000",
        "reason": "Jumlahkan Rp1.800.000 dan Rp7.030.000 setelah menghitung per pos."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Faktur CIF katup menunjukkan USD 1780. Ternyata biaya angkut USD 300 terhitung dua kali. Dengan tarif 25% dan kurs Rp17.000, berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp7.565.000",
        "reason": "Ini pungutan sebelum koreksi."
      },
      {
        "label": "Rp5.100.000",
        "reason": "Ini penurunan nilai pabean sebelum tarif."
      },
      {
        "label": "Rp1.275.000",
        "reason": "Koreksi satu biaya USD 300. Kalikan kurs dan tarif 25%."
      },
      {
        "label": "Rp6.290.000",
        "reason": "Ini pungutan sesudah koreksi."
      }
    ],
    "key": 2,
    "family": 5
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Dalam kiriman gabungan, katup bernilai FOB USD 840 dari total USD 2.000. Angkut dan premi gabungan USD 400 dialokasikan proporsional terhadap FOB. Berapa biaya alokasi untuk katup?",
    "choices": [
      {
        "label": "USD 400",
        "reason": "Ini seluruh biaya."
      },
      {
        "label": "USD 1.008",
        "reason": "Ini CIF setelah biaya ditambahkan."
      },
      {
        "label": "USD 168",
        "reason": "Proporsi 840 dibagi 2.000 dikali biaya 400."
      },
      {
        "label": "USD 232",
        "reason": "Ini bagian kelompok lainnya."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Nilai pabean katup tetap Rp46 juta. Setelah koreksi, tarif turun dari 15% ke 10%. Berapa penurunan bea masuk?",
    "choices": [
      {
        "label": "Rp2.300.000",
        "reason": "Tarif turun 5 poin persentase. Kalikan 0,05 dengan Rp46 juta."
      },
      {
        "label": "Rp11.500.000",
        "reason": "Kedua pungutan dijumlahkan."
      },
      {
        "label": "Rp4.600.000",
        "reason": "Ini pungutan baru."
      },
      {
        "label": "Rp6.900.000",
        "reason": "Ini pungutan lama."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "Importir membeli 45 unit katup seharga USD 115 per unit. Angkut dan premi total USD 225. Kurs Rp16.000 dan tarif 10%. Berapa bea masuk per unit?",
    "choices": [
      {
        "label": "Rp184.000",
        "reason": "Biaya bersama terlewat."
      },
      {
        "label": "Rp8.640.000",
        "reason": "Ini pungutan semua unit."
      },
      {
        "label": "Rp192.000",
        "reason": "Alokasi biaya per unit USD 5. Kalikan USD 120 dengan 16.000 dan 10%."
      },
      {
        "label": "Rp1.920.000",
        "reason": "Ini nilai per unit sebelum tarif."
      }
    ],
    "key": 2,
    "family": 8
  },
  {
    "topic": "Hitungan bea masuk",
    "ref": "https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk",
    "prompt": "CIF katup USD 1480. Pengepakan USD 24 dan royalti terkait produk USD 55 sebagai syarat jual beli belum termasuk. Angkut USD 160 sudah tercakup. Berapa dasar setelah penyesuaian dalam USD?",
    "choices": [
      {
        "label": "USD 1.559",
        "reason": "Tambahkan 24 dan 55 ke 1480 tanpa menghitung ulang angkut."
      },
      {
        "label": "USD 1.719",
        "reason": "Angkut terhitung dua kali."
      },
      {
        "label": "USD 1.504",
        "reason": "Royalti yang memenuhi syarat terlewat."
      },
      {
        "label": "USD 1.535",
        "reason": "Pengepakan terlewat."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar motor listrik mencatat 16 peti, masing-masing 8 kotak berisi 12 unit. Satu peti kurang satu kotak penuh dan satu kotak lain kurang 2 unit. Berapa jumlah fisik?",
    "choices": [
      {
        "label": "1.524 unit",
        "reason": "Kekurangan kotak terbuka terlewat."
      },
      {
        "label": "1.534 unit",
        "reason": "Kotak yang hilang belum dikurangi."
      },
      {
        "label": "1.522 unit",
        "reason": "Seharusnya 1536, dikurangi 12 dan 2."
      },
      {
        "label": "1.536 unit",
        "reason": "Ini catatan dokumen."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto kiriman motor listrik 1000 kg sudah termasuk 24 peti kosong masing-masing 4 kg dan 3 palet masing-masing 12 kg. Tentukan neto.",
    "choices": [
      {
        "label": "964 kg",
        "reason": "Belum mengurangi peti."
      },
      {
        "label": "904 kg",
        "reason": "Belum mengurangi palet."
      },
      {
        "label": "868 kg",
        "reason": "Tara peti dan palet 132 kg. Kurangi dari 1000 kg."
      },
      {
        "label": "1.132 kg",
        "reason": "Tara ditambahkan lagi."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice berisi 30 lusin motor listrik. Ditemukan 28 lusin penuh dan 5 buah lepas. Berapa kekurangan dalam buah?",
    "choices": [
      {
        "label": "24 buah",
        "reason": "Barang lepas belum diperhitungkan."
      },
      {
        "label": "341 buah",
        "reason": "Ini seluruh fisik."
      },
      {
        "label": "360 buah",
        "reason": "Ini total pada invoice."
      },
      {
        "label": "19 buah",
        "reason": "Dua lusin setara 24 buah. Kurangi 5 yang tersedia."
      }
    ],
    "key": 3,
    "family": 4
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Gudang motor listrik memiliki saldo awal 230 unit. Masuk 540, keluar 359, dan ada retur masuk 8 unit di luar penerimaan tadi. Tentukan saldo buku.",
    "choices": [
      {
        "label": "419 unit",
        "reason": "230 + 540 − 359 + 8 = 419."
      },
      {
        "label": "403 unit",
        "reason": "Retur dicatat sebagai pengeluaran."
      },
      {
        "label": "411 unit",
        "reason": "Retur belum masuk."
      },
      {
        "label": "189 unit",
        "reason": "Saldo awal terlewat."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Produk cair 800 liter memiliki massa jenis 0,80 kg per liter. Berat wadah kosong 20 kg. Berapa bruto yang diharapkan?",
    "choices": [
      {
        "label": "660 kg",
        "reason": "Massa cairan 640 kg, lalu tambahkan wadah 20 kg."
      },
      {
        "label": "640 kg",
        "reason": "Ini berat neto."
      },
      {
        "label": "620 kg",
        "reason": "Wadah seharusnya ditambahkan."
      },
      {
        "label": "820 kg",
        "reason": "Liter dianggap kilogram."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dari sampel 12 karton motor listrik, ada 2 karton yang masing-masing kurang 2 unit dari standar 20. Karton sampel lain sesuai. Berapa kekurangan dalam sampel?",
    "choices": [
      {
        "label": "24 unit",
        "reason": "Kekurangan diterapkan ke seluruh sampel."
      },
      {
        "label": "40 unit",
        "reason": "Ini kapasitas standar karton yang bermasalah."
      },
      {
        "label": "240 unit",
        "reason": "Ini isi standar semua karton sampel."
      },
      {
        "label": "4 unit",
        "reason": "Hanya 2 karton terdampak. Kalikan dengan 2 per karton."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dokumen mencatat 120 unit model P dan 80 model Q. Fisik menunjukkan 116 P dan 84 Q. Jika selisih absolut tiap model dijumlahkan tanpa saling menghapus, berapa hasilnya?",
    "choices": [
      {
        "label": "4 unit",
        "reason": "Hanya satu model dihitung."
      },
      {
        "label": "8 unit",
        "reason": "Kekurangan P dan kelebihan Q masing-masing 4. Jumlah absolut 8."
      },
      {
        "label": "200 unit",
        "reason": "Ini total seluruh model."
      },
      {
        "label": "0 unit",
        "reason": "Ini selisih bersih kedua tipe."
      }
    ],
    "key": 1,
    "family": 8
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Tercatat 680 unit motor listrik dengan isi seragam 17 unit per karton. Sebanyak 38 karton sudah diverifikasi. Berapa karton belum diverifikasi?",
    "choices": [
      {
        "label": "2 karton",
        "reason": "Total 680 dibagi 17 = 40 karton. Kurangi 38."
      },
      {
        "label": "34 karton",
        "reason": "Ini unit tersisa, bukan jumlah karton."
      },
      {
        "label": "38 karton",
        "reason": "Ini yang sudah diverifikasi."
      },
      {
        "label": "40 karton",
        "reason": "Ini seluruh karton."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar pompa mencatat 19 peti, masing-masing 9 kotak berisi 14 unit. Satu peti kurang satu kotak penuh dan satu kotak lain kurang 3 unit. Berapa jumlah fisik?",
    "choices": [
      {
        "label": "2.391 unit",
        "reason": "Kotak yang hilang belum dikurangi."
      },
      {
        "label": "2.377 unit",
        "reason": "Seharusnya 2394, dikurangi 14 dan 3."
      },
      {
        "label": "2.394 unit",
        "reason": "Ini catatan dokumen."
      },
      {
        "label": "2.380 unit",
        "reason": "Kekurangan kotak terbuka terlewat."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto kiriman pompa 1120 kg sudah termasuk 25 peti kosong masing-masing 4 kg dan 4 palet masing-masing 12 kg. Tentukan neto.",
    "choices": [
      {
        "label": "1.268 kg",
        "reason": "Tara ditambahkan lagi."
      },
      {
        "label": "1.072 kg",
        "reason": "Belum mengurangi peti."
      },
      {
        "label": "1.020 kg",
        "reason": "Belum mengurangi palet."
      },
      {
        "label": "972 kg",
        "reason": "Tara peti dan palet 148 kg. Kurangi dari 1120 kg."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice berisi 36 lusin pompa. Ditemukan 34 lusin penuh dan 7 buah lepas. Berapa kekurangan dalam buah?",
    "choices": [
      {
        "label": "415 buah",
        "reason": "Ini seluruh fisik."
      },
      {
        "label": "24 buah",
        "reason": "Barang lepas belum diperhitungkan."
      },
      {
        "label": "17 buah",
        "reason": "Dua lusin setara 24 buah. Kurangi 7 yang tersedia."
      },
      {
        "label": "432 buah",
        "reason": "Ini total pada invoice."
      }
    ],
    "key": 2,
    "family": 4
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Gudang pompa memiliki saldo awal 257 unit. Masuk 585, keluar 380, dan ada retur masuk 11 unit di luar penerimaan tadi. Tentukan saldo buku.",
    "choices": [
      {
        "label": "473 unit",
        "reason": "257 + 585 − 380 + 11 = 473."
      },
      {
        "label": "451 unit",
        "reason": "Retur dicatat sebagai pengeluaran."
      },
      {
        "label": "216 unit",
        "reason": "Saldo awal terlewat."
      },
      {
        "label": "462 unit",
        "reason": "Retur belum masuk."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Produk cair 900 liter memiliki massa jenis 0,75 kg per liter. Berat wadah kosong 22 kg. Berapa bruto yang diharapkan?",
    "choices": [
      {
        "label": "697 kg",
        "reason": "Massa cairan 675 kg, lalu tambahkan wadah 22 kg."
      },
      {
        "label": "922 kg",
        "reason": "Liter dianggap kilogram."
      },
      {
        "label": "675 kg",
        "reason": "Ini berat neto."
      },
      {
        "label": "653 kg",
        "reason": "Wadah seharusnya ditambahkan."
      }
    ],
    "key": 0,
    "family": 6
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dari sampel 14 karton pompa, ada 3 karton yang masing-masing kurang 3 unit dari standar 21. Karton sampel lain sesuai. Berapa kekurangan dalam sampel?",
    "choices": [
      {
        "label": "63 unit",
        "reason": "Ini kapasitas standar karton yang bermasalah."
      },
      {
        "label": "42 unit",
        "reason": "Kekurangan diterapkan ke seluruh sampel."
      },
      {
        "label": "294 unit",
        "reason": "Ini isi standar semua karton sampel."
      },
      {
        "label": "9 unit",
        "reason": "Hanya 3 karton terdampak. Kalikan dengan 3 per karton."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dokumen mencatat 135 unit model P dan 89 model Q. Fisik menunjukkan 130 P dan 94 Q. Jika selisih absolut tiap model dijumlahkan tanpa saling menghapus, berapa hasilnya?",
    "choices": [
      {
        "label": "10 unit",
        "reason": "Kekurangan P dan kelebihan Q masing-masing 5. Jumlah absolut 10."
      },
      {
        "label": "5 unit",
        "reason": "Hanya satu model dihitung."
      },
      {
        "label": "224 unit",
        "reason": "Ini total seluruh model."
      },
      {
        "label": "0 unit",
        "reason": "Ini selisih bersih kedua tipe."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Tercatat 810 unit pompa dengan isi seragam 18 unit per karton. Sebanyak 42 karton sudah diverifikasi. Berapa karton belum diverifikasi?",
    "choices": [
      {
        "label": "3 karton",
        "reason": "Total 810 dibagi 18 = 45 karton. Kurangi 42."
      },
      {
        "label": "45 karton",
        "reason": "Ini seluruh karton."
      },
      {
        "label": "54 karton",
        "reason": "Ini unit tersisa, bukan jumlah karton."
      },
      {
        "label": "42 karton",
        "reason": "Ini yang sudah diverifikasi."
      }
    ],
    "key": 0,
    "family": 9
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar bantalan mesin mencatat 22 peti, masing-masing 10 kotak berisi 16 unit. Satu peti kurang satu kotak penuh dan satu kotak lain kurang 4 unit. Berapa jumlah fisik?",
    "choices": [
      {
        "label": "3.520 unit",
        "reason": "Ini catatan dokumen."
      },
      {
        "label": "3.516 unit",
        "reason": "Kotak yang hilang belum dikurangi."
      },
      {
        "label": "3.504 unit",
        "reason": "Kekurangan kotak terbuka terlewat."
      },
      {
        "label": "3.500 unit",
        "reason": "Seharusnya 3520, dikurangi 16 dan 4."
      }
    ],
    "key": 3,
    "family": 2
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto kiriman bantalan mesin 1240 kg sudah termasuk 26 peti kosong masing-masing 4 kg dan 5 palet masing-masing 12 kg. Tentukan neto.",
    "choices": [
      {
        "label": "1.136 kg",
        "reason": "Belum mengurangi palet."
      },
      {
        "label": "1.180 kg",
        "reason": "Belum mengurangi peti."
      },
      {
        "label": "1.404 kg",
        "reason": "Tara ditambahkan lagi."
      },
      {
        "label": "1.076 kg",
        "reason": "Tara peti dan palet 164 kg. Kurangi dari 1240 kg."
      }
    ],
    "key": 3,
    "family": 3
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice berisi 42 lusin bantalan mesin. Ditemukan 40 lusin penuh dan 9 buah lepas. Berapa kekurangan dalam buah?",
    "choices": [
      {
        "label": "24 buah",
        "reason": "Barang lepas belum diperhitungkan."
      },
      {
        "label": "15 buah",
        "reason": "Dua lusin setara 24 buah. Kurangi 9 yang tersedia."
      },
      {
        "label": "504 buah",
        "reason": "Ini total pada invoice."
      },
      {
        "label": "489 buah",
        "reason": "Ini seluruh fisik."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Gudang bantalan mesin memiliki saldo awal 284 unit. Masuk 630, keluar 401, dan ada retur masuk 14 unit di luar penerimaan tadi. Tentukan saldo buku.",
    "choices": [
      {
        "label": "527 unit",
        "reason": "284 + 630 − 401 + 14 = 527."
      },
      {
        "label": "513 unit",
        "reason": "Retur belum masuk."
      },
      {
        "label": "499 unit",
        "reason": "Retur dicatat sebagai pengeluaran."
      },
      {
        "label": "243 unit",
        "reason": "Saldo awal terlewat."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Produk cair 1000 liter memiliki massa jenis 0,90 kg per liter. Berat wadah kosong 24 kg. Berapa bruto yang diharapkan?",
    "choices": [
      {
        "label": "876 kg",
        "reason": "Wadah seharusnya ditambahkan."
      },
      {
        "label": "1.024 kg",
        "reason": "Liter dianggap kilogram."
      },
      {
        "label": "924 kg",
        "reason": "Massa cairan 900 kg, lalu tambahkan wadah 24 kg."
      },
      {
        "label": "900 kg",
        "reason": "Ini berat neto."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dari sampel 16 karton bantalan mesin, ada 4 karton yang masing-masing kurang 4 unit dari standar 22. Karton sampel lain sesuai. Berapa kekurangan dalam sampel?",
    "choices": [
      {
        "label": "16 unit",
        "reason": "Hanya 4 karton terdampak. Kalikan dengan 4 per karton."
      },
      {
        "label": "88 unit",
        "reason": "Ini kapasitas standar karton yang bermasalah."
      },
      {
        "label": "352 unit",
        "reason": "Ini isi standar semua karton sampel."
      },
      {
        "label": "64 unit",
        "reason": "Kekurangan diterapkan ke seluruh sampel."
      }
    ],
    "key": 0,
    "family": 7
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dokumen mencatat 150 unit model P dan 98 model Q. Fisik menunjukkan 144 P dan 104 Q. Jika selisih absolut tiap model dijumlahkan tanpa saling menghapus, berapa hasilnya?",
    "choices": [
      {
        "label": "12 unit",
        "reason": "Kekurangan P dan kelebihan Q masing-masing 6. Jumlah absolut 12."
      },
      {
        "label": "248 unit",
        "reason": "Ini total seluruh model."
      },
      {
        "label": "6 unit",
        "reason": "Hanya satu model dihitung."
      },
      {
        "label": "0 unit",
        "reason": "Ini selisih bersih kedua tipe."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Tercatat 950 unit bantalan mesin dengan isi seragam 19 unit per karton. Sebanyak 46 karton sudah diverifikasi. Berapa karton belum diverifikasi?",
    "choices": [
      {
        "label": "76 karton",
        "reason": "Ini unit tersisa, bukan jumlah karton."
      },
      {
        "label": "50 karton",
        "reason": "Ini seluruh karton."
      },
      {
        "label": "46 karton",
        "reason": "Ini yang sudah diverifikasi."
      },
      {
        "label": "4 karton",
        "reason": "Total 950 dibagi 19 = 50 karton. Kurangi 46."
      }
    ],
    "key": 3,
    "family": 9
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar kopling mencatat 25 peti, masing-masing 11 kotak berisi 18 unit. Satu peti kurang satu kotak penuh dan satu kotak lain kurang 5 unit. Berapa jumlah fisik?",
    "choices": [
      {
        "label": "4.932 unit",
        "reason": "Kekurangan kotak terbuka terlewat."
      },
      {
        "label": "4.945 unit",
        "reason": "Kotak yang hilang belum dikurangi."
      },
      {
        "label": "4.927 unit",
        "reason": "Seharusnya 4950, dikurangi 18 dan 5."
      },
      {
        "label": "4.950 unit",
        "reason": "Ini catatan dokumen."
      }
    ],
    "key": 2,
    "family": 2
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto kiriman kopling 1360 kg sudah termasuk 27 peti kosong masing-masing 4 kg dan 6 palet masing-masing 12 kg. Tentukan neto.",
    "choices": [
      {
        "label": "1.288 kg",
        "reason": "Belum mengurangi peti."
      },
      {
        "label": "1.180 kg",
        "reason": "Tara peti dan palet 180 kg. Kurangi dari 1360 kg."
      },
      {
        "label": "1.540 kg",
        "reason": "Tara ditambahkan lagi."
      },
      {
        "label": "1.252 kg",
        "reason": "Belum mengurangi palet."
      }
    ],
    "key": 1,
    "family": 3
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice berisi 48 lusin kopling. Ditemukan 46 lusin penuh dan 11 buah lepas. Berapa kekurangan dalam buah?",
    "choices": [
      {
        "label": "13 buah",
        "reason": "Dua lusin setara 24 buah. Kurangi 11 yang tersedia."
      },
      {
        "label": "24 buah",
        "reason": "Barang lepas belum diperhitungkan."
      },
      {
        "label": "563 buah",
        "reason": "Ini seluruh fisik."
      },
      {
        "label": "576 buah",
        "reason": "Ini total pada invoice."
      }
    ],
    "key": 0,
    "family": 4
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Gudang kopling memiliki saldo awal 311 unit. Masuk 675, keluar 422, dan ada retur masuk 17 unit di luar penerimaan tadi. Tentukan saldo buku.",
    "choices": [
      {
        "label": "270 unit",
        "reason": "Saldo awal terlewat."
      },
      {
        "label": "581 unit",
        "reason": "311 + 675 − 422 + 17 = 581."
      },
      {
        "label": "564 unit",
        "reason": "Retur belum masuk."
      },
      {
        "label": "547 unit",
        "reason": "Retur dicatat sebagai pengeluaran."
      }
    ],
    "key": 1,
    "family": 5
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Produk cair 1100 liter memiliki massa jenis 0,85 kg per liter. Berat wadah kosong 26 kg. Berapa bruto yang diharapkan?",
    "choices": [
      {
        "label": "1.126 kg",
        "reason": "Liter dianggap kilogram."
      },
      {
        "label": "909 kg",
        "reason": "Wadah seharusnya ditambahkan."
      },
      {
        "label": "935 kg",
        "reason": "Ini berat neto."
      },
      {
        "label": "961 kg",
        "reason": "Massa cairan 935 kg, lalu tambahkan wadah 26 kg."
      }
    ],
    "key": 3,
    "family": 6
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dari sampel 18 karton kopling, ada 5 karton yang masing-masing kurang 5 unit dari standar 23. Karton sampel lain sesuai. Berapa kekurangan dalam sampel?",
    "choices": [
      {
        "label": "115 unit",
        "reason": "Ini kapasitas standar karton yang bermasalah."
      },
      {
        "label": "414 unit",
        "reason": "Ini isi standar semua karton sampel."
      },
      {
        "label": "90 unit",
        "reason": "Kekurangan diterapkan ke seluruh sampel."
      },
      {
        "label": "25 unit",
        "reason": "Hanya 5 karton terdampak. Kalikan dengan 5 per karton."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dokumen mencatat 165 unit model P dan 107 model Q. Fisik menunjukkan 158 P dan 114 Q. Jika selisih absolut tiap model dijumlahkan tanpa saling menghapus, berapa hasilnya?",
    "choices": [
      {
        "label": "14 unit",
        "reason": "Kekurangan P dan kelebihan Q masing-masing 7. Jumlah absolut 14."
      },
      {
        "label": "7 unit",
        "reason": "Hanya satu model dihitung."
      },
      {
        "label": "272 unit",
        "reason": "Ini total seluruh model."
      },
      {
        "label": "0 unit",
        "reason": "Ini selisih bersih kedua tipe."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Tercatat 1100 unit kopling dengan isi seragam 20 unit per karton. Sebanyak 50 karton sudah diverifikasi. Berapa karton belum diverifikasi?",
    "choices": [
      {
        "label": "100 karton",
        "reason": "Ini unit tersisa, bukan jumlah karton."
      },
      {
        "label": "50 karton",
        "reason": "Ini yang sudah diverifikasi."
      },
      {
        "label": "5 karton",
        "reason": "Total 1100 dibagi 20 = 55 karton. Kurangi 50."
      },
      {
        "label": "55 karton",
        "reason": "Ini seluruh karton."
      }
    ],
    "key": 2,
    "family": 9
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Daftar katup mencatat 28 peti, masing-masing 12 kotak berisi 20 unit. Satu peti kurang satu kotak penuh dan satu kotak lain kurang 6 unit. Berapa jumlah fisik?",
    "choices": [
      {
        "label": "6.720 unit",
        "reason": "Ini catatan dokumen."
      },
      {
        "label": "6.694 unit",
        "reason": "Seharusnya 6720, dikurangi 20 dan 6."
      },
      {
        "label": "6.714 unit",
        "reason": "Kotak yang hilang belum dikurangi."
      },
      {
        "label": "6.700 unit",
        "reason": "Kekurangan kotak terbuka terlewat."
      }
    ],
    "key": 1,
    "family": 2
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Bruto kiriman katup 1480 kg sudah termasuk 28 peti kosong masing-masing 4 kg dan 7 palet masing-masing 12 kg. Tentukan neto.",
    "choices": [
      {
        "label": "1.368 kg",
        "reason": "Belum mengurangi palet."
      },
      {
        "label": "1.396 kg",
        "reason": "Belum mengurangi peti."
      },
      {
        "label": "1.284 kg",
        "reason": "Tara peti dan palet 196 kg. Kurangi dari 1480 kg."
      },
      {
        "label": "1.676 kg",
        "reason": "Tara ditambahkan lagi."
      }
    ],
    "key": 2,
    "family": 3
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Invoice berisi 54 lusin katup. Ditemukan 52 lusin penuh dan 13 buah lepas. Berapa kekurangan dalam buah?",
    "choices": [
      {
        "label": "637 buah",
        "reason": "Ini seluruh fisik."
      },
      {
        "label": "11 buah",
        "reason": "Dua lusin setara 24 buah. Kurangi 13 yang tersedia."
      },
      {
        "label": "24 buah",
        "reason": "Barang lepas belum diperhitungkan."
      },
      {
        "label": "648 buah",
        "reason": "Ini total pada invoice."
      }
    ],
    "key": 1,
    "family": 4
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Gudang katup memiliki saldo awal 338 unit. Masuk 720, keluar 443, dan ada retur masuk 20 unit di luar penerimaan tadi. Tentukan saldo buku.",
    "choices": [
      {
        "label": "635 unit",
        "reason": "338 + 720 − 443 + 20 = 635."
      },
      {
        "label": "615 unit",
        "reason": "Retur belum masuk."
      },
      {
        "label": "595 unit",
        "reason": "Retur dicatat sebagai pengeluaran."
      },
      {
        "label": "297 unit",
        "reason": "Saldo awal terlewat."
      }
    ],
    "key": 0,
    "family": 5
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Produk cair 1200 liter memiliki massa jenis 0,70 kg per liter. Berat wadah kosong 28 kg. Berapa bruto yang diharapkan?",
    "choices": [
      {
        "label": "812 kg",
        "reason": "Wadah seharusnya ditambahkan."
      },
      {
        "label": "840 kg",
        "reason": "Ini berat neto."
      },
      {
        "label": "868 kg",
        "reason": "Massa cairan 840 kg, lalu tambahkan wadah 28 kg."
      },
      {
        "label": "1.228 kg",
        "reason": "Liter dianggap kilogram."
      }
    ],
    "key": 2,
    "family": 6
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dari sampel 20 karton katup, ada 6 karton yang masing-masing kurang 6 unit dari standar 24. Karton sampel lain sesuai. Berapa kekurangan dalam sampel?",
    "choices": [
      {
        "label": "120 unit",
        "reason": "Kekurangan diterapkan ke seluruh sampel."
      },
      {
        "label": "144 unit",
        "reason": "Ini kapasitas standar karton yang bermasalah."
      },
      {
        "label": "480 unit",
        "reason": "Ini isi standar semua karton sampel."
      },
      {
        "label": "36 unit",
        "reason": "Hanya 6 karton terdampak. Kalikan dengan 6 per karton."
      }
    ],
    "key": 3,
    "family": 7
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Dokumen mencatat 180 unit model P dan 116 model Q. Fisik menunjukkan 172 P dan 124 Q. Jika selisih absolut tiap model dijumlahkan tanpa saling menghapus, berapa hasilnya?",
    "choices": [
      {
        "label": "16 unit",
        "reason": "Kekurangan P dan kelebihan Q masing-masing 8. Jumlah absolut 16."
      },
      {
        "label": "0 unit",
        "reason": "Ini selisih bersih kedua tipe."
      },
      {
        "label": "296 unit",
        "reason": "Ini total seluruh model."
      },
      {
        "label": "8 unit",
        "reason": "Hanya satu model dihitung."
      }
    ],
    "key": 0,
    "family": 8
  },
  {
    "topic": "Pemeriksaan dan rekonsiliasi",
    "ref": "https://www.beacukai.go.id/impor-untuk-dipakai",
    "prompt": "Tercatat 1260 unit katup dengan isi seragam 21 unit per karton. Sebanyak 54 karton sudah diverifikasi. Berapa karton belum diverifikasi?",
    "choices": [
      {
        "label": "6 karton",
        "reason": "Total 1260 dibagi 21 = 60 karton. Kurangi 54."
      },
      {
        "label": "126 karton",
        "reason": "Ini unit tersisa, bukan jumlah karton."
      },
      {
        "label": "60 karton",
        "reason": "Ini seluruh karton."
      },
      {
        "label": "54 karton",
        "reason": "Ini yang sudah diverifikasi."
      }
    ],
    "key": 0,
    "family": 9
  }
];
