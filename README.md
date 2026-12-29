# Ruang CAT • Latihan Bea Cukai

Aplikasi web untuk berlatih SKB CAT, psikotes, dan Tes Koran secara mandiri. Materi latihan disusun untuk persiapan formasi Petugas Lalu Lintas Barang Impor, Ekspor, dan Barang Kena Cukai jalur SMA/sederajat.

![Ilustrasi pelabuhan dengan kapal dan peti kemas](pelabuhan.svg)

## Pilihan latihan

| Modul | Isi | Waktu |
| --- | --- | --- |
| SKB CAT | 100 soal dari bank 1.000 soal, mencakup 10 topik | 90 menit |
| Psikotes | 50 soal lengkap, 25 soal singkat, atau 5 soal per bagian | 30, 15, atau 3 menit |
| Tes Koran | Penjumlahan dua angka acak dengan jawaban 0 untuk genap dan 1 untuk ganjil | 1, 3, 5, 10, atau 15 menit |

- **SKB CAT** mengacak soal dan pilihan, menyediakan penanda ragu-ragu, serta menampilkan pembahasan setiap opsi. Jawaban benar mendapat 5 poin dengan skor maksimum 500.
- **Psikotes** memuat 500 soal dalam lima bagian, masing-masing 100 soal. Setiap latihan lengkap mengambil 10 soal per bagian secara acak. Selama satu putaran 10 sesi lengkap, setiap soal muncul satu kali. Latihan singkat dan per bagian berbagi rotasi terpisah sehingga soal di kedua jenis rotasi dapat beririsan. Nilai dihitung dari seluruh soal objektif, termasuk yang kosong. Bagian kepribadian hanya untuk refleksi.
- **Tes Koran** menghitung kecepatan dan ketelitian serta menampilkan grafik konsistensi. Untuk sesi 10 dan 15 menit, satu interval berlangsung satu menit.

Ketiga modul menyimpan riwayat di browser. Gunakan alamat situs, perangkat, dan profil browser yang sama untuk melanjutkan latihan. Timer tetap berjalan ketika halaman ditutup.

## Menjalankan di Windows

Ekstrak ZIP, buka folder yang berisi `index.html` di VS Code, lalu buka terminal PowerShell. Jika Python 3.12 sudah terpasang, jalankan:

```powershell
py -3.12 -m http.server 8000 --bind 127.0.0.1
```

Buka [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Tekan Ctrl+C untuk menghentikan server. Alternatifnya, buka `index.html` dengan Live Server. Aplikasi memakai HTML, CSS, dan JavaScript tanpa dependensi runtime tambahan.

## Terbitkan lewat GitHub Pages

1. Buat repositori kosong bernama `simulasi-cat-bea-cukai`. Pilih **Public** untuk GitHub Free jika kode dan kunci latihan boleh dilihat umum.
2. Pilih **uploading an existing file** atau **Add file → Upload files**. Seret semua isi folder hasil ekstraksi, termasuk folder `bank`. Pastikan `index.html` sejajar dengan README di tingkat teratas.
3. Simpan dengan **Commit changes** di branch `main`.
4. Buka **Settings → Pages → Build and deployment**. Pilih **Deploy from a branch**, lalu `main` dan `/(root)`. Klik **Save**.
5. Periksa proses publikasi di **Actions**. Setelah berhasil, buka **Settings → Pages → Visit site**. Uji semua menu dan muat ulang satu sesi latihan untuk memastikan jawaban bertahan.

Alamat standar proyek mengikuti pola `https://USERNAME.github.io/simulasi-cat-bea-cukai/`. Gunakan alamat yang ditampilkan GitHub. Jika halaman 404, periksa lokasi `index.html`, branch, folder sumber, dan status deployment. Perubahan di situs privat tidak otomatis masuk ke repositori ini.

## Struktur kode

| Berkas | Fungsi |
| --- | --- |
| `index.html`, `app.js`, `soal.js`, `history.js` | Antarmuka, soal, penilaian, dan riwayat SKB CAT |
| `psikotes.html`, `psikotes.js`, `latihan-psikotes.js`, `riwayat-psikotes.js` | Paket psikotes, rotasi soal, dan grafik perkembangan |
| `tes-koran.html`, `tes-koran.js` | Timer, input keyboard, dan hasil per interval |
| `ganjil-genap.html` | Pengalihan tautan lama ke Tes Koran |
| `style.css`, `psikotes.css`, `tes-koran.css`, `pelabuhan.svg` | Tampilan dan ilustrasi |
| `bank/build.cjs`, `bank/tambahan.cjs`, `bank/test.cjs` | Generator bank psikotes dan pengujian rotasi |

## Pengembangan dan pengujian

Rotasi psikotes dimulai saat latihan baru dibuat. Muat ulang melanjutkan sesi aktif, termasuk sesi yang dimulai sebelum pembaruan. Setelah 10 sesi lengkap, aplikasi mengacak ulang bank. Penghapusan data browser atau pindah perangkat memulai putaran tersendiri.

Bank soal sudah tersedia. Untuk mengubah materi psikotes, edit `bank/build.cjs` atau `bank/tambahan.cjs`, lalu jalankan perintah berikut dari folder utama dengan Node.js versi modern. Perintah pertama menulis ulang `latihan-psikotes.js`. Perintah kedua menguji rotasi 4.000 sesi.

```powershell
node bank/build.cjs
node bank/test.cjs
```

### Bank SKB CAT

Setiap sesi memuat 10 soal per topik, terdiri atas 5 soal dari bank awal dan 5 dari tambahan. Satu kelompok kasus hanya muncul sekali dalam satu sesi. Soal dan pilihan A–D diacak. Satu putaran mencakup seluruh 1.000 soal dalam 10 sesi tanpa mengulang ID jika data situs tetap tersimpan di browser yang sama. Sesi lama tetap bisa diselesaikan. Putaran baru dimulai saat pengguna memulai latihan berikutnya setelah pembaruan.

- `soal.js` menyimpan 500 soal awal. Pertahankan urutan untuk menjaga kecocokan sesi tersimpan.
- `bank/kasus.js` menambahkan 500 soal melalui kasus tunggal, analisis dua situasi dan variasi data hitungan. Setiap opsi memiliki alasan. Urutan data menentukan ID, jadi jangan mengubah urutannya.
- `bank/acak.js` mengatur pengambilan soal dan rotasi. Jalankan `node bank/test-skb.cjs` dari direktori utama untuk memeriksa bank, kunci, pembahasan dan rotasi.
- Materi tambahan mengacu pada panduan DJBC tentang [impor](https://beacukai.go.id/impor-untuk-dipakai), [ekspor](https://beacukai.go.id/faq-tatalaksana-ekspor), [cukai](https://beacukai.go.id/faq-cukai-nppbkc), [nilai pabean](https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk) dan rujukan per soal. Angka kasus, kurs dan tarif simulasi merupakan data latihan. Tingkat kesulitan belum dikalibrasi terhadap ujian resmi.

## Batasan dan rujukan

Ruang CAT adalah proyek latihan independen. Soal, waktu, dan penilaian merupakan rancangan latihan. Hasilnya tidak menentukan kelulusan CPNS. Kunci jawaban berada di sisi pengguna sehingga aplikasi ini hanya cocok untuk latihan mandiri. Data latihan tersimpan lewat localStorage dan dapat hilang jika data situs dihapus.

- [Rekrutmen Kementerian Keuangan](https://rekrutmen.kemenkeu.go.id/)
- [Bea Cukai](https://www.beacukai.go.id/)
- [Panduan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
