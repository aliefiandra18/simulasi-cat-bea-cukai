'use strict';
// Dibuat oleh node bank/build.cjs
const bankPs = [
 [
  {
   "topic": 0,
   "prompt": "Bandingkan data asal dan salinan. Huruf besar, tanda baca, serta nol di depan ikut diperiksa. Kolom mana yang berbeda?<span class=\"dataCompare\"><b>Kolom</b><b>Asal</b><b>Salinan</b><span>Nomor</span><span>T9K-872105</span><span>T9K-872105</span><span>Segel</span><span>S4-827105</span><span>S4-827105</span><span>Rak</span><span>A3-07</span><span>A3-07</span><span>Jumlah</span><span>21 karton</span><span>12 karton</span></span>",
   "options": [
    "Nomor",
    "Jumlah",
    "Rak",
    "Segel"
   ],
   "key": 1,
   "reason": "Kolom Jumlah berubah dari 21 karton menjadi 12 karton. Tiga kolom lainnya identik.",
   "group": "check0"
  },
  {
   "topic": 0,
   "prompt": "Bandingkan data asal dan salinan. Huruf besar, tanda baca, serta nol di depan ikut diperiksa. Kolom mana yang berbeda?<span class=\"dataCompare\"><b>Kolom</b><b>Asal</b><b>Salinan</b><span>Nomor</span><span>T2K-548371</span><span>T2K-543871</span><span>Segel</span><span>S0-543871</span><span>S0-543871</span><span>Rak</span><span>A9-04</span><span>A9-04</span><span>Jumlah</span><span>83 karton</span><span>83 karton</span></span>",
   "options": [
    "Nomor",
    "Segel",
    "Rak",
    "Jumlah"
   ],
   "key": 0,
   "reason": "Kolom Nomor berubah dari T2K-548371 menjadi T2K-543871. Tiga kolom lainnya identik.",
   "group": "check0"
  },
  {
   "topic": 0,
   "prompt": "Bandingkan data asal dan salinan. Huruf besar, tanda baca, serta nol di depan ikut diperiksa. Kolom mana yang berbeda?<span class=\"dataCompare\"><b>Kolom</b><b>Asal</b><b>Salinan</b><span>Nomor</span><span>T4K-156792</span><span>T4K-156792</span><span>Segel</span><span>S0-156729</span><span>S0-156792</span><span>Rak</span><span>A3-05</span><span>A3-05</span><span>Jumlah</span><span>67 karton</span><span>67 karton</span></span>",
   "options": [
    "Jumlah",
    "Rak",
    "Nomor",
    "Segel"
   ],
   "key": 3,
   "reason": "Kolom Segel berubah dari S0-156729 menjadi S0-156792. Tiga kolom lainnya identik.",
   "group": "check0"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali kelompok B8 muncul utuh? Hitung per kelompok, jangan gabungkan dua kelompok.<span class=\"sampleCode\">8B  88  88  B8  8B  BB<br>88  8B  BB  88  BB  BB<br>BB  BB  BB  BB  BB  B8<br>B8  8B  8B  8B  88  BB</span>",
   "options": [
    "5",
    "6",
    "4",
    "3"
   ],
   "key": 3,
   "reason": "Kelompok yang cocok ada di urutan 4, 18, 19, dibaca dari kiri ke kanan lalu ke baris berikutnya.",
   "group": "check1"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali kelompok 8B muncul utuh? Hitung per kelompok, jangan gabungkan dua kelompok.<span class=\"sampleCode\">88  88  BB  8B  88  BB<br>88  8B  88  B8  BB  88<br>8B  BB  BB  B8  BB  8B<br>88  BB  BB  B8  BB  8B</span>",
   "options": [
    "5",
    "3",
    "4",
    "6"
   ],
   "key": 0,
   "reason": "Kelompok yang cocok ada di urutan 4, 8, 13, 18, 24, dibaca dari kiri ke kanan lalu ke baris berikutnya.",
   "group": "check1"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali kelompok B8 muncul utuh? Hitung per kelompok, jangan gabungkan dua kelompok.<span class=\"sampleCode\">8B  B8  BB  BB  88  8B<br>8B  BB  8B  88  88  8B<br>BB  B8  88  88  B8  88<br>88  8B  8B  BB  8B  B8</span>",
   "options": [
    "3",
    "5",
    "4",
    "6"
   ],
   "key": 2,
   "reason": "Kelompok yang cocok ada di urutan 2, 14, 17, 24, dibaca dari kiri ke kanan lalu ke baris berikutnya.",
   "group": "check1"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu baris berisi dua nomor identik. Pilih barisnya.<span class=\"sampleCode\">K1 • 872105  /  782105<br>K2 • 721058  /  721058<br>K3 • 210587  /  215087<br>K4 • 105872  /  105782</span>",
   "options": [
    "K4",
    "K1",
    "K3",
    "K2"
   ],
   "key": 3,
   "reason": "Pada baris K2 kedua nomor persis sama. Pada setiap baris lain, dua digit yang bersebelahan tertukar.",
   "group": "check2"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu baris berisi dua nomor identik. Pilih barisnya.<span class=\"sampleCode\">K1 • 914382  /  194382<br>K2 • 143829  /  134829<br>K3 • 438291  /  438291<br>K4 • 382914  /  382194</span>",
   "options": [
    "K3",
    "K2",
    "K4",
    "K1"
   ],
   "key": 0,
   "reason": "Pada baris K3 kedua nomor persis sama. Pada setiap baris lain, dua digit yang bersebelahan tertukar.",
   "group": "check2"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu baris berisi dua nomor identik. Pilih barisnya.<span class=\"sampleCode\">K1 • 756841  /  756841<br>K2 • 568417  /  586417<br>K3 • 684175  /  681475<br>K4 • 841756  /  841576</span>",
   "options": [
    "K4",
    "K1",
    "K2",
    "K3"
   ],
   "key": 1,
   "reason": "Pada baris K1 kedua nomor persis sama. Pada setiap baris lain, dua digit yang bersebelahan tertukar.",
   "group": "check2"
  },
  {
   "topic": 0,
   "prompt": "Berapa posisi digit yang berbeda antara kedua label?<span class=\"sampleCode\">ID-872105<br>ID-882105</span>",
   "options": [
    "1",
    "2",
    "4",
    "3"
   ],
   "key": 0,
   "reason": "Setelah ID-, digit yang berubah berada di posisi 2 dari kiri. Hitung posisi yang berbeda satu per satu.",
   "group": "check3"
  },
  {
   "topic": 0,
   "prompt": "Berapa posisi digit yang berbeda antara kedua label?<span class=\"sampleCode\">ID-927568<br>ID-938578</span>",
   "options": [
    "1",
    "2",
    "4",
    "3"
   ],
   "key": 3,
   "reason": "Setelah ID-, digit yang berubah berada di posisi 2, 3, 5 dari kiri. Hitung posisi yang berbeda satu per satu.",
   "group": "check3"
  },
  {
   "topic": 0,
   "prompt": "Berapa posisi digit yang berbeda antara kedua label?<span class=\"sampleCode\">ID-697532<br>ID-707543</span>",
   "options": [
    "4",
    "2",
    "1",
    "3"
   ],
   "key": 0,
   "reason": "Setelah ID-, digit yang berubah berada di posisi 1, 2, 5, 6 dari kiri. Hitung posisi yang berbeda satu per satu.",
   "group": "check3"
  },
  {
   "topic": 0,
   "prompt": "Satu baris rekap peti mencatat total yang keliru. Pilih baris tersebut.<span class=\"sampleCode\">P1 · 3 × 12 = 36<br>P2 · 4 × 12 = 49<br>P3 · 5 × 12 = 60<br>P4 · 6 × 12 = 72</span>",
   "options": [
    "P1",
    "P2",
    "P3",
    "P4"
   ],
   "key": 1,
   "reason": "Pada P2, 4 × 12 = 48. Angka di rekap lebih satu unit.",
   "group": "check4"
  },
  {
   "topic": 0,
   "prompt": "Satu baris rekap peti mencatat total yang keliru. Pilih baris tersebut.<span class=\"sampleCode\">P1 · 3 × 11 = 33<br>P2 · 4 × 11 = 44<br>P3 · 5 × 11 = 56<br>P4 · 6 × 11 = 66</span>",
   "options": [
    "P3",
    "P1",
    "P2",
    "P4"
   ],
   "key": 0,
   "reason": "Pada P3, 5 × 11 = 55. Angka di rekap lebih satu unit.",
   "group": "check4"
  },
  {
   "topic": 0,
   "prompt": "Satu baris rekap peti mencatat total yang keliru. Pilih baris tersebut.<span class=\"sampleCode\">P1 · 3 × 22 = 67<br>P2 · 4 × 22 = 88<br>P3 · 5 × 22 = 110<br>P4 · 6 × 22 = 132</span>",
   "options": [
    "P1",
    "P4",
    "P2",
    "P3"
   ],
   "key": 0,
   "reason": "Pada P1, 3 × 22 = 66. Angka di rekap lebih satu unit.",
   "group": "check4"
  },
  {
   "topic": 0,
   "prompt": "Pasangan baris mana yang memuat nomor identik?<span class=\"sampleCode\">1. BX-827105<br>2. BX-872105<br>3. B8-872105<br>4. B8-827105<br>5. XB-872105<br>6. BX-72105<br>7. B8-0872105<br>8. BX-0872105<br>9. BX-72105</span>",
   "options": [
    "Baris 2 dan 7",
    "Baris 4 dan 9",
    "Baris 6 dan 9",
    "Baris 6 dan 7"
   ],
   "key": 2,
   "reason": "Nomor BX-72105 muncul di baris 6 dan 9. Perhatikan awalan BX, XB, B8 dan panjang nomor.",
   "group": "check5"
  },
  {
   "topic": 0,
   "prompt": "Pasangan baris mana yang memuat nomor identik?<span class=\"sampleCode\">1. BX-59361<br>2. XB-759361<br>3. B8-759361<br>4. BX-759361<br>5. BX-0759361<br>6. B8-759631<br>7. B8-0759361<br>8. BX-759631<br>9. BX-759361</span>",
   "options": [
    "Baris 1 dan 7",
    "Baris 4 dan 9",
    "Baris 4 dan 7",
    "Baris 6 dan 9"
   ],
   "key": 1,
   "reason": "Nomor BX-759361 muncul di baris 4 dan 9. Perhatikan awalan BX, XB, B8 dan panjang nomor.",
   "group": "check5"
  },
  {
   "topic": 0,
   "prompt": "Pasangan baris mana yang memuat nomor identik?<span class=\"sampleCode\">1. B8-0186524<br>2. XB-186524<br>3. B8-186254<br>4. BX-86524<br>5. BX-0186524<br>6. B8-186524<br>7. BX-186254<br>8. BX-186524<br>9. XB-186524</span>",
   "options": [
    "Baris 2 dan 7",
    "Baris 5 dan 7",
    "Baris 1 dan 9",
    "Baris 2 dan 9"
   ],
   "key": 3,
   "reason": "Nomor XB-186524 muncul di baris 2 dan 9. Perhatikan awalan BX, XB, B8 dan panjang nomor.",
   "group": "check5"
  },
  {
   "topic": 0,
   "prompt": "Acuan segel tercetak sebagai berikut. Abaikan hanya spasi dan tanda hubung. Pilih kode yang memuat urutan karakter sama.<span class=\"sampleCode\">B8-872 105</span>",
   "options": [
    "88872105",
    "B8827105",
    "8B872105",
    "B8872105"
   ],
   "key": 3,
   "reason": "Setelah spasi dan tanda hubung dilepas, urutannya B8872105. Perhatikan huruf B dan angka 8.",
   "group": "check6"
  },
  {
   "topic": 0,
   "prompt": "Acuan segel tercetak sebagai berikut. Abaikan hanya spasi dan tanda hubung. Pilih kode yang memuat urutan karakter sama.<span class=\"sampleCode\">B8-568 417</span>",
   "options": [
    "B8568417",
    "8B568417",
    "88568417",
    "B8564817"
   ],
   "key": 0,
   "reason": "Setelah spasi dan tanda hubung dilepas, urutannya B8568417. Perhatikan huruf B dan angka 8.",
   "group": "check6"
  },
  {
   "topic": 0,
   "prompt": "Acuan segel tercetak sebagai berikut. Abaikan hanya spasi dan tanda hubung. Pilih kode yang memuat urutan karakter sama.<span class=\"sampleCode\">B8-013 524</span>",
   "options": [
    "B8031524",
    "8B013524",
    "88013524",
    "B8013524"
   ],
   "key": 3,
   "reason": "Setelah spasi dan tanda hubung dilepas, urutannya B8013524. Perhatikan huruf B dan angka 8.",
   "group": "check6"
  },
  {
   "topic": 0,
   "prompt": "Pilih salinan yang sama persis dengan kode ini.<span class=\"psPattern\">DJ-35264809</span>",
   "options": [
    "DJ-32564809",
    "DJ-35264089",
    "DJ-35264890",
    "DJ-35264809"
   ],
   "key": 3,
   "reason": "Hitung posisi dari kiri setelah tanda hubung. DJ-35264089 menukar digit ke-6 dan ke-7. DJ-35264890 menukar digit ke-7 dan ke-8. DJ-32564809 menukar digit ke-2 dan ke-3.",
   "group": "check7"
  },
  {
   "topic": 0,
   "prompt": "Pilih salinan yang sama persis dengan kode ini.<span class=\"psPattern\">IM-61984230</span>",
   "options": [
    "IM-61948230",
    "IM-61984203",
    "IM-61982430",
    "IM-61984230"
   ],
   "key": 3,
   "reason": "Hitung posisi dari kiri setelah tanda hubung. IM-61948230 menukar digit ke-4 dan ke-5. IM-61984203 menukar digit ke-7 dan ke-8. IM-61982430 menukar digit ke-5 dan ke-6.",
   "group": "check7"
  },
  {
   "topic": 0,
   "prompt": "Gunakan kunci berikut untuk mengubah PTKM menjadi empat angka.<span class=\"sampleCode\">M = 7  K = 6  P = 3  T = 8</span>",
   "options": [
    "3867",
    "8367",
    "3768",
    "3876"
   ],
   "key": 0,
   "reason": "Baca tiap huruf sesuai urutan pada soal. P menjadi 3, T menjadi 8, K menjadi 6, M menjadi 7.",
   "group": "check8"
  },
  {
   "topic": 0,
   "prompt": "Gunakan kunci berikut untuk mengubah SNTR menjadi empat angka.<span class=\"sampleCode\">T = 4  S = 7  R = 2  N = 3</span>",
   "options": [
    "7243",
    "7324",
    "7342",
    "3742"
   ],
   "key": 2,
   "reason": "Baca tiap huruf sesuai urutan pada soal. S menjadi 7, N menjadi 3, T menjadi 4, R menjadi 2.",
   "group": "check8"
  },
  {
   "topic": 0,
   "prompt": "Gunakan kunci berikut untuk mengubah PKRM menjadi empat angka.<span class=\"sampleCode\">K = 9  P = 5  R = 7  M = 4</span>",
   "options": [
    "5947",
    "5974",
    "9574",
    "5479"
   ],
   "key": 1,
   "reason": "Baca tiap huruf sesuai urutan pada soal. P menjadi 5, K menjadi 9, R menjadi 7, M menjadi 4.",
   "group": "check8"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali pasangan MK muncul berdampingan dari kiri ke kanan?<span class=\"sampleCode\">KMKTMKTMMTTKKMMTMTMK</span>",
   "options": [
    "6",
    "3",
    "2",
    "8"
   ],
   "key": 1,
   "reason": "Pasangan itu dimulai di posisi 2, 5, 19 dari kiri. Urutan sebaliknya tidak dihitung.",
   "group": "check9"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali pasangan NT muncul berdampingan dari kiri ke kanan?<span class=\"sampleCode\">TTTNTNNTQTTQNNTQNTNT</span>",
   "options": [
    "0",
    "7",
    "5",
    "8"
   ],
   "key": 2,
   "reason": "Pasangan itu dimulai di posisi 4, 7, 14, 17, 19 dari kiri. Urutan sebaliknya tidak dihitung.",
   "group": "check9"
  },
  {
   "topic": 0,
   "prompt": "Berapa kali pasangan PQ muncul berdampingan dari kiri ke kanan?<span class=\"sampleCode\">QQNPQPNPNQNNQNQQNNPQ</span>",
   "options": [
    "5",
    "8",
    "2",
    "1"
   ],
   "key": 2,
   "reason": "Pasangan itu dimulai di posisi 4, 19 dari kiri. Urutan sebaliknya tidak dihitung.",
   "group": "check9"
  },
  {
   "topic": 0,
   "prompt": "Bandingkan daftar acuan dengan keempat pilihan. Kode mana yang tidak ada di daftar?<span class=\"sampleCode\">P-7638<br>M-6387<br>K-3876<br>T-8763</span>",
   "options": [
    "T-6783",
    "M-6387",
    "P-7638",
    "K-3876"
   ],
   "key": 0,
   "reason": "Acuan untuk huruf T adalah T-8763. Digit pertama dan ketiga pada pilihan itu tertukar.",
   "group": "check10"
  },
  {
   "topic": 0,
   "prompt": "Bandingkan daftar acuan dengan keempat pilihan. Kode mana yang tidak ada di daftar?<span class=\"sampleCode\">S-9265<br>T-5926<br>Q-2659<br>M-6592</span>",
   "options": [
    "M-6592",
    "S-6295",
    "Q-2659",
    "T-5926"
   ],
   "key": 1,
   "reason": "Acuan untuk huruf S adalah S-9265. Digit pertama dan ketiga pada pilihan itu tertukar.",
   "group": "check10"
  },
  {
   "topic": 0,
   "prompt": "Bandingkan daftar acuan dengan keempat pilihan. Kode mana yang tidak ada di daftar?<span class=\"sampleCode\">S-7163<br>Q-3716<br>T-1637<br>N-6371</span>",
   "options": [
    "S-7163",
    "T-3617",
    "N-6371",
    "Q-3716"
   ],
   "key": 1,
   "reason": "Acuan untuk huruf T adalah T-1637. Digit pertama dan ketiga pada pilihan itu tertukar.",
   "group": "check10"
  },
  {
   "topic": 0,
   "prompt": "Kode mana yang belum tercatat dalam daftar?<span class=\"sampleCode\">M7 T7 K8 K7 T3 K6 M6 T6 M3 K3 T8</span>",
   "options": [
    "M6",
    "M7",
    "M3",
    "M8"
   ],
   "key": 3,
   "reason": "Periksa hanya kode berawalan M. Yang tercatat M7, M6, M3.",
   "group": "check11"
  },
  {
   "topic": 0,
   "prompt": "Kode mana yang belum tercatat dalam daftar?<span class=\"sampleCode\">N7 M6 S7 M8 N8 S6 N4 M7 S4 N6 S8</span>",
   "options": [
    "M7",
    "M4",
    "M6",
    "M8"
   ],
   "key": 1,
   "reason": "Periksa hanya kode berawalan M. Yang tercatat M6, M8, M7.",
   "group": "check11"
  },
  {
   "topic": 0,
   "prompt": "Kode mana yang belum tercatat dalam daftar?<span class=\"sampleCode\">Q9 K1 R3 R9 R2 K9 Q2 Q1 K2 K3 Q3</span>",
   "options": [
    "R3",
    "R9",
    "R2",
    "R1"
   ],
   "key": 3,
   "reason": "Periksa hanya kode berawalan R. Yang tercatat R3, R2, R9.",
   "group": "check11"
  },
  {
   "topic": 0,
   "prompt": "Hitung kode yang diawali M atau diakhiri 7. Kode yang memenuhi keduanya dihitung sekali.<span class=\"sampleCode\">M6 M6 T8 K7 K7 M6 T8 K7 T8 T8 M6 M7 K7 M7</span>",
   "options": [
    "5",
    "2",
    "8",
    "10"
   ],
   "key": 3,
   "reason": "M7 muncul 2 kali, K7 muncul 4 kali, dan M6 muncul 4 kali. Ketiganya memenuhi setidaknya satu syarat.",
   "group": "check12"
  },
  {
   "topic": 0,
   "prompt": "Hitung kode yang diawali S atau diakhiri 5. Kode yang memenuhi keduanya dihitung sekali.<span class=\"sampleCode\">T7 K5 T7 S5 K5 T7 K5 S5 K5 S5 T7 S2</span>",
   "options": [
    "5",
    "3",
    "8",
    "6"
   ],
   "key": 2,
   "reason": "S5 muncul 3 kali, K5 muncul 4 kali, dan S2 muncul 1 kali. Ketiganya memenuhi setidaknya satu syarat.",
   "group": "check12"
  },
  {
   "topic": 0,
   "prompt": "Hitung kode yang diawali N atau diakhiri 1. Kode yang memenuhi keduanya dihitung sekali.<span class=\"sampleCode\">N1 P8 R1 R1 P8 N7 P8 N1 R1 N7 P8</span>",
   "options": [
    "0",
    "1",
    "7",
    "6"
   ],
   "key": 2,
   "reason": "N1 muncul 2 kali, R1 muncul 3 kali, dan N7 muncul 2 kali. Ketiganya memenuhi setidaknya satu syarat.",
   "group": "check12"
  },
  {
   "topic": 0,
   "prompt": "Nomor label berurutan tanpa jeda. Temukan satu nomor yang hilang.<span class=\"sampleCode\">353 357 360 354 356 355 358 352</span>",
   "options": [
    "353",
    "358",
    "359",
    "360"
   ],
   "key": 2,
   "reason": "Urutkan dari 352 hingga 360. Di antara 358 dan 360 seharusnya ada 359.",
   "group": "check13"
  },
  {
   "topic": 0,
   "prompt": "Nomor label berurutan tanpa jeda. Temukan satu nomor yang hilang.<span class=\"sampleCode\">449 448 447 450 445 446 452 444</span>",
   "options": [
    "451",
    "452",
    "445",
    "450"
   ],
   "key": 0,
   "reason": "Urutkan dari 444 hingga 452. Di antara 450 dan 452 seharusnya ada 451.",
   "group": "check13"
  },
  {
   "topic": 0,
   "prompt": "Nomor label berurutan tanpa jeda. Temukan satu nomor yang hilang.<span class=\"sampleCode\">210 202 207 205 204 203 209 208</span>",
   "options": [
    "207",
    "206",
    "209",
    "205"
   ],
   "key": 1,
   "reason": "Urutkan dari 202 hingga 210. Di antara 205 dan 207 seharusnya ada 206.",
   "group": "check13"
  },
  {
   "topic": 0,
   "prompt": "Pilih isi baris ke-1 dari atas dan kolom ke-1 dari kanan.<span class=\"sampleCode\">P8  K3  K8  T8<br>M3  T3  T6  M8<br>P7  T7  M7  K6<br>P3  P6  M6  K7</span>",
   "options": [
    "T8",
    "P8",
    "P3",
    "K7"
   ],
   "key": 0,
   "reason": "Kolom ke-1 dari kanan setara kolom ke-4 dari kiri. Perpotongannya dengan baris 1 adalah T8.",
   "group": "check14"
  },
  {
   "topic": 0,
   "prompt": "Pilih isi baris ke-1 dari atas dan kolom ke-4 dari kanan.<span class=\"sampleCode\">K8  R7  R4  K4<br>M7  M4  K7  M1<br>R1  Q7  R8  Q1<br>M8  K1  Q8  Q4</span>",
   "options": [
    "K8",
    "M8",
    "K4",
    "Q4"
   ],
   "key": 0,
   "reason": "Kolom ke-4 dari kanan setara kolom ke-1 dari kiri. Perpotongannya dengan baris 1 adalah K8.",
   "group": "check14"
  },
  {
   "topic": 0,
   "prompt": "Pilih isi baris ke-1 dari atas dan kolom ke-3 dari kanan.<span class=\"sampleCode\">K4  Q9  K7  M4<br>K9  K5  Q4  P9<br>M9  M5  Q5  P7<br>M7  P4  P5  Q7</span>",
   "options": [
    "P5",
    "P4",
    "K7",
    "Q9"
   ],
   "key": 3,
   "reason": "Kolom ke-3 dari kanan setara kolom ke-2 dari kiri. Perpotongannya dengan baris 1 adalah Q9.",
   "group": "check14"
  },
  {
   "topic": 0,
   "prompt": "Catatan harus diurutkan dari waktu paling awal. Kode apa yang menempati urutan ke-1?<span class=\"sampleCode\">M   09.17<br>K   09.15<br>T   09.18<br>P   09.16</span>",
   "options": [
    "K",
    "M",
    "P",
    "T"
   ],
   "key": 0,
   "reason": "Urutan waktunya K 09.15, P 09.16, M 09.17, T 09.18.",
   "group": "check15"
  },
  {
   "topic": 0,
   "prompt": "Catatan harus diurutkan dari waktu paling awal. Kode apa yang menempati urutan ke-4?<span class=\"sampleCode\">K   09.32<br>T   09.30<br>S   09.33<br>R   09.31</span>",
   "options": [
    "T",
    "K",
    "S",
    "R"
   ],
   "key": 2,
   "reason": "Urutan waktunya T 09.30, R 09.31, K 09.32, S 09.33.",
   "group": "check15"
  },
  {
   "topic": 0,
   "prompt": "Catatan harus diurutkan dari waktu paling awal. Kode apa yang menempati urutan ke-2?<span class=\"sampleCode\">S   09.15<br>T   09.14<br>R   09.13<br>N   09.16</span>",
   "options": [
    "N",
    "T",
    "S",
    "R"
   ],
   "key": 1,
   "reason": "Urutan waktunya R 09.13, T 09.14, S 09.15, N 09.16.",
   "group": "check15"
  },
  {
   "topic": 0,
   "prompt": "Periksa empat pasangan nomor pada daftar M-7683. Pilih pasangan yang kedua nomornya berbeda.",
   "options": [
    "319254768 / 319254768",
    "683192547 / 683192547",
    "831925476 / 831925476",
    "768319254 / 768913254"
   ],
   "key": 3,
   "reason": "Pada pasangan 768319254 / 768913254, digit keempat dan keenam bertukar tempat.",
   "group": "check16"
  },
  {
   "topic": 0,
   "prompt": "Periksa empat pasangan nomor pada daftar P-8234. Pilih pasangan yang kedua nomornya berbeda.",
   "options": [
    "823465971 / 823564971",
    "234659718 / 234659718",
    "465971823 / 465971823",
    "346597182 / 346597182"
   ],
   "key": 0,
   "reason": "Pada pasangan 823465971 / 823564971, digit keempat dan keenam bertukar tempat.",
   "group": "check16"
  },
  {
   "topic": 0,
   "prompt": "Periksa empat pasangan nomor pada daftar Q-1586. Pilih pasangan yang kedua nomornya berbeda.",
   "options": [
    "586937421 / 586937421",
    "693742158 / 693742158",
    "869374215 / 869374215",
    "158693742 / 158396742"
   ],
   "key": 3,
   "reason": "Pada pasangan 158693742 / 158396742, digit keempat dan keenam bertukar tempat.",
   "group": "check16"
  }
 ],
 [
  {
   "topic": 1,
   "prompt": "9, 12, 18, 27, 39, …",
   "options": [
    "54",
    "53",
    "57",
    "51"
   ],
   "key": 0,
   "reason": "Selisihnya +3, +6, +9, +12. Tambahkan 15 pada 39 sehingga hasilnya 54.",
   "group": "num0"
  },
  {
   "topic": 1,
   "prompt": "8, 11, 17, 26, 38, …",
   "options": [
    "56",
    "53",
    "50",
    "52"
   ],
   "key": 1,
   "reason": "Selisihnya +3, +6, +9, +12. Tambahkan 15 pada 38 sehingga hasilnya 53.",
   "group": "num0"
  },
  {
   "topic": 1,
   "prompt": "Ada 11 peti berisi 24 unit per peti. Seperempat dari seluruh unit sudah diperiksa. Berapa unit yang tersisa?",
   "options": [
    "198",
    "66",
    "220",
    "264"
   ],
   "key": 0,
   "reason": "Satu peti setara 24 unit. Sisa tiga perempatnya setara 18 unit per peti. Jadi 18 × 11 = 198 unit.",
   "group": "num1"
  },
  {
   "topic": 1,
   "prompt": "Ada 7 peti berisi 24 unit per peti. Seperempat dari seluruh unit sudah diperiksa. Berapa unit yang tersisa?",
   "options": [
    "168",
    "140",
    "126",
    "42"
   ],
   "key": 2,
   "reason": "Satu peti setara 24 unit. Sisa tiga perempatnya setara 18 unit per peti. Jadi 18 × 7 = 126 unit.",
   "group": "num1"
  },
  {
   "topic": 1,
   "prompt": "9, 18, 17, 34, 33, …",
   "options": [
    "66",
    "68",
    "32",
    "67"
   ],
   "key": 0,
   "reason": "Operasinya bergantian, kali 2 lalu kurangi 1. Setelah pengurangan terakhir, kalikan 33 dengan 2.",
   "group": "num2"
  },
  {
   "topic": 1,
   "prompt": "3, 6, 5, 10, 9, …",
   "options": [
    "20",
    "8",
    "19",
    "18"
   ],
   "key": 3,
   "reason": "Operasinya bergantian, kali 2 lalu kurangi 1. Setelah pengurangan terakhir, kalikan 9 dengan 2.",
   "group": "num2"
  },
  {
   "topic": 1,
   "prompt": "Rasio paket kecil terhadap besar adalah 3 banding 5. Jika totalnya 88, berapa paket kecil?",
   "options": [
    "88",
    "22",
    "55",
    "33"
   ],
   "key": 3,
   "reason": "Ada 8 bagian setara. Satu bagian berisi 11 paket. Paket kecil mengambil 3 bagian, jadi 3 × 11 = 33.",
   "group": "num3"
  },
  {
   "topic": 1,
   "prompt": "Rasio paket kecil terhadap besar adalah 3 banding 5. Jika totalnya 56, berapa paket kecil?",
   "options": [
    "56",
    "14",
    "35",
    "21"
   ],
   "key": 3,
   "reason": "Ada 8 bagian setara. Satu bagian berisi 7 paket. Paket kecil mengambil 3 bagian, jadi 3 × 7 = 21.",
   "group": "num3"
  },
  {
   "topic": 1,
   "prompt": "Mesin memindai 36 label setiap 4 menit dengan laju tetap. Berapa label dalam 14 menit?",
   "options": [
    "144",
    "126",
    "108",
    "90"
   ],
   "key": 1,
   "reason": "Bagi 36 dengan 4 untuk mendapat 9 label per menit. Kalikan dengan 14 untuk memperoleh 126 label.",
   "group": "num4"
  },
  {
   "topic": 1,
   "prompt": "Mesin memindai 40 label setiap 4 menit dengan laju tetap. Berapa label dalam 14 menit?",
   "options": [
    "160",
    "140",
    "100",
    "120"
   ],
   "key": 1,
   "reason": "Bagi 40 dengan 4 untuk mendapat 10 label per menit. Kalikan dengan 14 untuk memperoleh 140 label.",
   "group": "num4"
  },
  {
   "topic": 1,
   "prompt": "4, 24, 7, 22, 10, 20, 13, …",
   "options": [
    "16",
    "18",
    "19",
    "22"
   ],
   "key": 1,
   "reason": "Pisahkan suku ganjil dan genap. Suku ganjil naik 3, suku genap turun 2. Suku kedelapan adalah 20 − 2.",
   "group": "num5"
  },
  {
   "topic": 1,
   "prompt": "10, 30, 13, 28, 16, 26, 19, …",
   "options": [
    "22",
    "24",
    "28",
    "25"
   ],
   "key": 1,
   "reason": "Pisahkan suku ganjil dan genap. Suku ganjil naik 3, suku genap turun 2. Suku kedelapan adalah 26 − 2.",
   "group": "num5"
  },
  {
   "topic": 1,
   "prompt": "4, 9, 19, 39, …",
   "options": [
    "79",
    "80",
    "77",
    "78"
   ],
   "key": 0,
   "reason": "Setiap suku dikali dua, lalu ditambah satu. Jadi 2 × 39 + 1 = 79.",
   "group": "num6"
  },
  {
   "topic": 1,
   "prompt": "9, 19, 39, 79, …",
   "options": [
    "160",
    "157",
    "158",
    "159"
   ],
   "key": 3,
   "reason": "Setiap suku dikali dua, lalu ditambah satu. Jadi 2 × 79 + 1 = 159.",
   "group": "num6"
  },
  {
   "topic": 1,
   "prompt": "4, 5, 9, 18, 34, …",
   "options": [
    "59",
    "60",
    "54",
    "58"
   ],
   "key": 0,
   "reason": "Selisihnya 1, 4, 9, dan 16, yaitu kuadrat 1 sampai 4. Tambahkan 25 untuk suku berikutnya.",
   "group": "num7"
  },
  {
   "topic": 1,
   "prompt": "11, 12, 16, 25, 41, …",
   "options": [
    "61",
    "67",
    "66",
    "65"
   ],
   "key": 2,
   "reason": "Selisihnya 1, 4, 9, dan 16, yaitu kuadrat 1 sampai 4. Tambahkan 25 untuk suku berikutnya.",
   "group": "num7"
  },
  {
   "topic": 1,
   "prompt": "Setelah 12 paket dipindahkan dari rak A ke rak B, isinya sama banyak. Jika totalnya 80 paket, berapa isi awal rak A?",
   "options": [
    "28",
    "64",
    "40",
    "52"
   ],
   "key": 3,
   "reason": "Saat sama banyak, tiap rak berisi 40. Tambahkan kembali 12 paket yang tadi keluar dari A.",
   "group": "num8"
  },
  {
   "topic": 1,
   "prompt": "Setelah 24 paket dipindahkan dari rak A ke rak B, isinya sama banyak. Jika totalnya 160 paket, berapa isi awal rak A?",
   "options": [
    "128",
    "104",
    "80",
    "56"
   ],
   "key": 1,
   "reason": "Saat sama banyak, tiap rak berisi 80. Tambahkan kembali 24 paket yang tadi keluar dari A.",
   "group": "num8"
  },
  {
   "topic": 1,
   "prompt": "Dua loket bekerja bersamaan tanpa jeda. Loket A memproses 4 berkas tiap 3 menit, loket B memproses 4 berkas tiap 4 menit. Berapa total berkas dalam 12 menit?",
   "options": [
    "32",
    "28",
    "24",
    "29"
   ],
   "key": 1,
   "reason": "Dalam 12 menit, A menyelesaikan 4 kelompok dan B menyelesaikan 3 kelompok. Totalnya 4 × 4 + 3 × 4 = 28.",
   "group": "num9"
  },
  {
   "topic": 1,
   "prompt": "Dua loket bekerja bersamaan tanpa jeda. Loket A memproses 5 berkas tiap 3 menit, loket B memproses 7 berkas tiap 4 menit. Berapa total berkas dalam 12 menit?",
   "options": [
    "48",
    "36",
    "42",
    "41"
   ],
   "key": 3,
   "reason": "Dalam 12 menit, A menyelesaikan 4 kelompok dan B menyelesaikan 3 kelompok. Totalnya 4 × 5 + 3 × 7 = 41.",
   "group": "num9"
  },
  {
   "topic": 1,
   "prompt": "Rata-rata berat 5 peti adalah 19 kg. Satu peti seberat 11 kg dikeluarkan. Berapa rata-rata berat empat peti yang tersisa?",
   "options": [
    "21",
    "20",
    "19",
    "17"
   ],
   "key": 0,
   "reason": "Total awal 95 kg. Setelah dikurangi 11 kg, sisanya 84 kg. Bagi empat.",
   "group": "num10"
  },
  {
   "topic": 1,
   "prompt": "Rata-rata berat 5 peti adalah 17 kg. Satu peti seberat 9 kg dikeluarkan. Berapa rata-rata berat empat peti yang tersisa?",
   "options": [
    "15",
    "17",
    "18",
    "19"
   ],
   "key": 3,
   "reason": "Total awal 85 kg. Setelah dikurangi 9 kg, sisanya 76 kg. Bagi empat.",
   "group": "num10"
  },
  {
   "topic": 1,
   "prompt": "Sebanyak 20% dari 200 label perlu dicetak ulang. Dari kelompok tersebut, 30% sudah selesai. Berapa label yang masih perlu dicetak ulang?",
   "options": [
    "28",
    "60",
    "40",
    "12"
   ],
   "key": 0,
   "reason": "Kelompok cetak ulang berisi 40 label. Sisanya 70% dari kelompok ini, yaitu 28 label.",
   "group": "num11"
  },
  {
   "topic": 1,
   "prompt": "Sebanyak 20% dari 350 label perlu dicetak ulang. Dari kelompok tersebut, 30% sudah selesai. Berapa label yang masih perlu dicetak ulang?",
   "options": [
    "70",
    "21",
    "105",
    "49"
   ],
   "key": 3,
   "reason": "Kelompok cetak ulang berisi 70 label. Sisanya 70% dari kelompok ini, yaitu 49 label.",
   "group": "num11"
  },
  {
   "topic": 1,
   "prompt": "Berat bruto 4 kotak identik adalah 36 kg. Setiap kotak kosong beratnya 2 kg. Berapa berat bersih isi satu kotak?",
   "options": [
    "5",
    "9",
    "8",
    "7"
   ],
   "key": 3,
   "reason": "Berat satu kotak beserta isinya 9 kg. Kurangi berat kemasan satu kali untuk mendapatkan 7 kg.",
   "group": "num12"
  },
  {
   "topic": 1,
   "prompt": "Berat bruto 8 kotak identik adalah 96 kg. Setiap kotak kosong beratnya 2 kg. Berapa berat bersih isi satu kotak?",
   "options": [
    "8",
    "12",
    "11",
    "10"
   ],
   "key": 3,
   "reason": "Berat satu kotak beserta isinya 12 kg. Kurangi berat kemasan satu kali untuk mendapatkan 10 kg.",
   "group": "num12"
  },
  {
   "topic": 1,
   "prompt": "Target pemeriksaan 48 paket. Pada jam pertama selesai sepertiga target. Jam kedua selesai seperempat dari sisanya. Berapa paket belum diperiksa?",
   "options": [
    "20",
    "32",
    "12",
    "24"
   ],
   "key": 3,
   "reason": "Setelah jam pertama tersisa 32. Jam kedua menyelesaikan 8 paket sehingga sisanya 24.",
   "group": "num13"
  },
  {
   "topic": 1,
   "prompt": "Target pemeriksaan 120 paket. Pada jam pertama selesai sepertiga target. Jam kedua selesai seperempat dari sisanya. Berapa paket belum diperiksa?",
   "options": [
    "50",
    "30",
    "80",
    "60"
   ],
   "key": 3,
   "reason": "Setelah jam pertama tersisa 80. Jam kedua menyelesaikan 20 paket sehingga sisanya 60.",
   "group": "num13"
  },
  {
   "topic": 1,
   "prompt": "Ada 74 peti dan setiap kendaraan membawa paling banyak 9 peti. Berapa kendaraan paling sedikit agar semua peti berangkat sekaligus?",
   "options": [
    "10",
    "9",
    "11",
    "8"
   ],
   "key": 1,
   "reason": "8 kendaraan hanya memuat 72 peti. Dua peti sisanya membutuhkan satu kendaraan lagi.",
   "group": "num14"
  },
  {
   "topic": 1,
   "prompt": "Ada 86 peti dan setiap kendaraan membawa paling banyak 14 peti. Berapa kendaraan paling sedikit agar semua peti berangkat sekaligus?",
   "options": [
    "7",
    "9",
    "6",
    "8"
   ],
   "key": 0,
   "reason": "6 kendaraan hanya memuat 84 peti. Dua peti sisanya membutuhkan satu kendaraan lagi.",
   "group": "num14"
  },
  {
   "topic": 1,
   "prompt": "Setelah naik 25%, jumlah berkas harian menjadi 70. Berapa jumlah sebelum kenaikan?",
   "options": [
    "52",
    "56",
    "60",
    "64"
   ],
   "key": 1,
   "reason": "Jumlah baru setara 5 bagian. Bagi 70 dengan 5 lalu kali 4 untuk kembali ke jumlah awal.",
   "group": "num15"
  },
  {
   "topic": 1,
   "prompt": "Setelah naik 25%, jumlah berkas harian menjadi 65. Berapa jumlah sebelum kenaikan?",
   "options": [
    "52",
    "48",
    "56",
    "60"
   ],
   "key": 0,
   "reason": "Jumlah baru setara 5 bagian. Bagi 65 dengan 5 lalu kali 4 untuk kembali ke jumlah awal.",
   "group": "num15"
  },
  {
   "topic": 1,
   "prompt": "Sebuah palet memuat 9 lapis dengan 8 kotak di setiap lapis. Setiap kotak berisi 9 unit. Berapa unit dalam dua palet?",
   "options": [
    "1314",
    "1287",
    "1296",
    "1305"
   ],
   "key": 2,
   "reason": "Tiap palet memuat 72 kotak. Dua palet memuat 144 kotak, masing-masing 9 unit.",
   "group": "num16"
  },
  {
   "topic": 1,
   "prompt": "Sebuah palet memuat 13 lapis dengan 3 kotak di setiap lapis. Setiap kotak berisi 10 unit. Berapa unit dalam dua palet?",
   "options": [
    "780",
    "800",
    "770",
    "790"
   ],
   "key": 0,
   "reason": "Tiap palet memuat 39 kotak. Dua palet memuat 78 kotak, masing-masing 10 unit.",
   "group": "num16"
  },
  {
   "topic": 1,
   "prompt": "Petugas mulai mencatat pada pukul 08.14 dan selesai pukul 10.22. Ada satu jeda 9 menit. Berapa menit ia aktif mencatat?",
   "options": [
    "118",
    "119",
    "121",
    "120"
   ],
   "key": 1,
   "reason": "Selang waktunya 120 + 8 menit. Kurangi 9 menit untuk jeda.",
   "group": "num17"
  },
  {
   "topic": 1,
   "prompt": "Petugas mulai mencatat pada pukul 08.20 dan selesai pukul 10.22. Ada satu jeda 5 menit. Berapa menit ia aktif mencatat?",
   "options": [
    "116",
    "119",
    "118",
    "117"
   ],
   "key": 3,
   "reason": "Selang waktunya 120 + 2 menit. Kurangi 5 menit untuk jeda.",
   "group": "num17"
  },
  {
   "topic": 1,
   "prompt": "Dari 72 label, 27 bertanda merah. Berapa label merah yang harus ditambahkan agar tepat separuh dari seluruh label berwarna merah?",
   "options": [
    "18",
    "36",
    "9",
    "27"
   ],
   "key": 0,
   "reason": "Jumlah label lain tetap 45. Agar sama banyak, tambahkan 45 − 27 label merah.",
   "group": "num18"
  },
  {
   "topic": 1,
   "prompt": "Dari 88 label, 33 bertanda merah. Berapa label merah yang harus ditambahkan agar tepat separuh dari seluruh label berwarna merah?",
   "options": [
    "22",
    "11",
    "33",
    "44"
   ],
   "key": 0,
   "reason": "Jumlah label lain tetap 55. Agar sama banyak, tambahkan 55 − 33 label merah.",
   "group": "num18"
  },
  {
   "topic": 1,
   "prompt": "Bilangan berapa yang jika dikali 8, lalu ditambah 9, menghasilkan 81?",
   "options": [
    "8",
    "9",
    "11",
    "10"
   ],
   "key": 1,
   "reason": "Kurangi hasil dengan 9 menjadi 72, lalu bagi dengan 8.",
   "group": "num19"
  },
  {
   "topic": 1,
   "prompt": "Bilangan berapa yang jika dikali 3, lalu ditambah 9, menghasilkan 54?",
   "options": [
    "14",
    "16",
    "17",
    "15"
   ],
   "key": 3,
   "reason": "Kurangi hasil dengan 9 menjadi 45, lalu bagi dengan 3.",
   "group": "num19"
  },
  {
   "topic": 1,
   "prompt": "9, 17, 26, 43, 69, …",
   "options": [
    "112",
    "128",
    "120",
    "104"
   ],
   "key": 0,
   "reason": "Setiap suku mulai suku ketiga diperoleh dengan menjumlahkan dua suku sebelumnya. Jadi 43 + 69 = 112.",
   "group": "num20"
  },
  {
   "topic": 1,
   "prompt": "7, 15, 22, 37, 59, …",
   "options": [
    "96",
    "112",
    "104",
    "88"
   ],
   "key": 0,
   "reason": "Setiap suku mulai suku ketiga diperoleh dengan menjumlahkan dua suku sebelumnya. Jadi 37 + 59 = 96.",
   "group": "num20"
  },
  {
   "topic": 1,
   "prompt": "Pada denah berskala 1 banding 500, jarak dua pintu adalah 9 cm. Berapa meter jarak sebenarnya?",
   "options": [
    "45",
    "40",
    "50",
    "55"
   ],
   "key": 0,
   "reason": "Setiap sentimeter mewakili 500 cm atau 5 meter. Kalikan 9 dengan 5.",
   "group": "num21"
  },
  {
   "topic": 1,
   "prompt": "Pada denah berskala 1 banding 500, jarak dua pintu adalah 11 cm. Berapa meter jarak sebenarnya?",
   "options": [
    "65",
    "60",
    "50",
    "55"
   ],
   "key": 3,
   "reason": "Setiap sentimeter mewakili 500 cm atau 5 meter. Kalikan 11 dengan 5.",
   "group": "num21"
  },
  {
   "topic": 1,
   "prompt": "Gudang menerima 14 ton barang. Sebanyak 9 ton dan 800 kg sudah keluar. Berapa kilogram yang tersisa?",
   "options": [
    "4100",
    "4400",
    "4300",
    "4200"
   ],
   "key": 3,
   "reason": "Ubah ton ke kilogram. Selisih 5 ton setara 5000 kg. Kurangi lagi 800 kg.",
   "group": "num22"
  },
  {
   "topic": 1,
   "prompt": "Gudang menerima 23 ton barang. Sebanyak 10 ton dan 800 kg sudah keluar. Berapa kilogram yang tersisa?",
   "options": [
    "12400",
    "12200",
    "12100",
    "12300"
   ],
   "key": 1,
   "reason": "Ubah ton ke kilogram. Selisih 13 ton setara 13000 kg. Kurangi lagi 800 kg.",
   "group": "num22"
  },
  {
   "topic": 1,
   "prompt": "Satu tim beranggotakan 8 orang menyelesaikan pekerjaan dalam 18 jam. Jika jumlah pekerja menjadi 16 dengan laju yang sama dan pekerjaan bisa dibagi rata, perlu berapa jam?",
   "options": [
    "8",
    "10",
    "11",
    "9"
   ],
   "key": 3,
   "reason": "Jumlah orang dua kali lipat, sehingga waktu untuk volume pekerjaan tetap menjadi separuh dari 18 jam.",
   "group": "num23"
  },
  {
   "topic": 1,
   "prompt": "Satu tim beranggotakan 8 orang menyelesaikan pekerjaan dalam 22 jam. Jika jumlah pekerja menjadi 16 dengan laju yang sama dan pekerjaan bisa dibagi rata, perlu berapa jam?",
   "options": [
    "12",
    "13",
    "11",
    "10"
   ],
   "key": 2,
   "reason": "Jumlah orang dua kali lipat, sehingga waktu untuk volume pekerjaan tetap menjadi separuh dari 22 jam.",
   "group": "num23"
  },
  {
   "topic": 1,
   "prompt": "Dalam 9 kotak, tiap kotak berisi 14 botol. Dari setiap kotak, 8 botol dipindahkan. Berapa botol yang masih berada di seluruh kotak?",
   "options": [
    "72",
    "45",
    "54",
    "63"
   ],
   "key": 2,
   "reason": "Sisa per kotak adalah 14 − 8 = 6 botol. Kalikan dengan 9 kotak.",
   "group": "num24"
  },
  {
   "topic": 1,
   "prompt": "Dalam 13 kotak, tiap kotak berisi 18 botol. Dari setiap kotak, 8 botol dipindahkan. Berapa botol yang masih berada di seluruh kotak?",
   "options": [
    "117",
    "156",
    "130",
    "143"
   ],
   "key": 2,
   "reason": "Sisa per kotak adalah 18 − 8 = 10 botol. Kalikan dengan 13 kotak.",
   "group": "num24"
  }
 ],
 [
  {
   "topic": 2,
   "prompt": "Semua paket bertanda R harus ditimbang ulang. Paket K ditimbang ulang. Apakah K pasti bertanda R?",
   "options": [
    "Pasti tidak",
    "Belum bisa dipastikan",
    "K pasti rusak",
    "Pasti ya"
   ],
   "key": 1,
   "reason": "Aturan hanya menyebut akibat tanda R. Paket lain juga bisa ditimbang ulang. Penyebab lain dan kondisi K belum diketahui.",
   "group": "logic0"
  },
  {
   "topic": 2,
   "prompt": "Rina datang sebelum Arif. Dedi datang setelah Arif. Sari datang sebelum Rina. Siapa yang datang kedua?",
   "options": [
    "Dedi",
    "Arif",
    "Sari",
    "Rina"
   ],
   "key": 3,
   "reason": "Susun dari paling awal. Sari mendahului Rina, lalu Arif dan terakhir Dedi. Jadi Rina berada di urutan kedua.",
   "group": "logic1"
  },
  {
   "topic": 2,
   "prompt": "Pilih kode yang dimulai huruf B, berakhir angka genap, dan jumlah dua digitnya lebih dari 10.",
   "options": [
    "B-64",
    "D-86",
    "B-85",
    "B-74"
   ],
   "key": 3,
   "reason": "B-74 berakhir 4 dan jumlahnya 11. B-64 hanya berjumlah 10, D-86 berawalan D, dan B-85 berakhir ganjil.",
   "group": "logic2"
  },
  {
   "topic": 2,
   "prompt": "Jika sistem mati, lampu merah menyala. Lampu merah tidak menyala. Anggap aturan selalu berlaku. Apa yang pasti?",
   "options": [
    "Sistem mati",
    "Sistem tidak mati",
    "Lampu rusak",
    "Semua berkas lengkap"
   ],
   "key": 1,
   "reason": "Jika sistem mati, kita wajib melihat lampu merah menyala. Karena itu tidak terjadi, sistem tidak mati. Kondisi lampu dan berkas lainnya tidak disebutkan.",
   "group": "logic3"
  },
  {
   "topic": 2,
   "prompt": "Balik urutan 2 7 4 9, buang angka pertama dari hasilnya, lalu tambahkan 1 pada angka terakhir. Apa hasilnya?",
   "options": [
    "9 4 8",
    "3 7 4",
    "4 7 3",
    "4 7 2"
   ],
   "key": 2,
   "reason": "Urutan terbalik menjadi 9 4 7 2. Buang 9 sehingga tersisa 4 7 2. Ubah angka terakhir dari 2 menjadi 3.",
   "group": "logic4"
  },
  {
   "topic": 2,
   "prompt": "Tidak ada berkas rusak yang boleh diarsipkan. Sebagian berkas biru rusak. Apa yang pasti?",
   "options": [
    "Semua berkas biru boleh diarsipkan",
    "Semua berkas biru rusak",
    "Semua berkas rusak berwarna biru",
    "Sebagian berkas biru tidak boleh diarsipkan"
   ],
   "key": 3,
   "reason": "Larangan berlaku untuk bagian berkas biru yang rusak. Warna berkas rusak lainnya dan kondisi seluruh berkas biru tidak diketahui.",
   "group": "logic5"
  },
  {
   "topic": 2,
   "prompt": "Setiap peti yang ditandai X masuk daftar P. Tidak satu pun peti dalam daftar P dikirim hari ini. Peti G dikirim hari ini. Apa yang pasti benar?",
   "options": [
    "G diperiksa kemarin",
    "G tidak ditandai X",
    "G ada dalam P",
    "G ditandai X"
   ],
   "key": 1,
   "reason": "Jika G bertanda X, G masuk P dan tidak mungkin dikirim hari ini. Karena G dikirim, G tidak bertanda X.",
   "group": "logic6"
  },
  {
   "topic": 2,
   "prompt": "Berkas K, L, M, dan N ditangani satu per satu. L tepat setelah K. N sebelum K. M bukan yang terakhir. Manakah urutan yang mungkin?",
   "options": [
    "M – N – K – L",
    "N – K – M – L",
    "K – L – N – M",
    "N – K – L – M"
   ],
   "key": 0,
   "reason": "Pasangan K dan L harus berdampingan. N harus mendahului pasangan itu dan M tidak boleh menutup urutan. M – N – K – L memenuhi ketiganya.",
   "group": "logic7"
  },
  {
   "topic": 2,
   "prompt": "Jika ada selisih, catatan dibuka kembali. Catatan hanya bisa dibuka kembali jika penyelia hadir. Diketahui penyelia tidak hadir. Menurut aturan soal, apa kesimpulannya?",
   "options": [
    "Penyelia sudah pulang",
    "Ada selisih",
    "Tidak ada selisih",
    "Catatan dibuka kembali"
   ],
   "key": 2,
   "reason": "Ketidakhadiran penyelia membuat pembukaan kembali mustahil. Jika ada selisih, pembukaan wajib terjadi. Jadi tidak ada selisih menurut dua premis ini.",
   "group": "logic8"
  },
  {
   "topic": 2,
   "prompt": "“Sebagian kiriman yang tiba pagi ini belum ditimbang.” Kalimat mana yang harus benar?",
   "options": [
    "Mayoritas kiriman belum ditimbang",
    "Tidak ada kiriman yang ditimbang",
    "Ada kiriman pagi ini yang belum ditimbang",
    "Semua kiriman yang belum ditimbang tiba pagi ini"
   ],
   "key": 2,
   "reason": "Sebagian menjamin keberadaan minimal satu kiriman seperti itu. Tidak ada informasi tentang persentase atau waktu kedatangan kiriman lain.",
   "group": "logic9"
  },
  {
   "topic": 2,
   "prompt": "Pasangan mana yang hubungannya paling mirip dengan timbangan dan massa?",
   "options": [
    "Jam dan alarm",
    "Kompas dan peta",
    "Meteran dan jalan",
    "Termometer dan suhu"
   ],
   "key": 3,
   "reason": "Hubungannya alat dengan besaran yang diukur. Termometer mengukur suhu. Jalan adalah objek yang dapat diukur, sementara alarm dan peta bukan besaran.",
   "group": "logic10"
  },
  {
   "topic": 2,
   "prompt": "Pilih kata yang paling setara dengan “selisih” dalam kalimat “Petugas menemukan selisih antara catatan dan hasil hitung.”",
   "options": [
    "Kelebihan",
    "Perbedaan",
    "Kekurangan",
    "Perselisihan"
   ],
   "key": 1,
   "reason": "Selisih menyatakan perbedaan. Arah perbedaannya belum diketahui, sehingga kelebihan dan kekurangan terlalu spesifik.",
   "group": "logic11"
  },
  {
   "topic": 2,
   "prompt": "Susun huruf pada K7M2R5 menurut abjad terbalik, diikuti digit dari kecil ke besar. Tukar karakter kedua dan kelima hasil itu. Pilih hasil akhir.",
   "options": [
    "R5K2M7",
    "R2K5M7",
    "RMK257",
    "K5M2R7"
   ],
   "key": 0,
   "reason": "Urutan pertama RMK257. Karakter kedua M dan kelima 5 bertukar tempat menjadi R5K2M7.",
   "group": "logic12"
  },
  {
   "topic": 2,
   "prompt": "Kode A, B, C, D mewakili 3, 5, 2, 8. Ganti huruf pada BADC menjadi angka. Jika angkanya genap, kurangi satu. Jika ganjil, tambah dua. Apa hasilnya?",
   "options": [
    "7517",
    "7571",
    "5371",
    "7573"
   ],
   "key": 1,
   "reason": "BADC menjadi 5382. Angka 5 dan 3 berubah menjadi 7 dan 5. Angka 8 dan 2 berubah menjadi 7 dan 1.",
   "group": "logic13"
  },
  {
   "topic": 2,
   "prompt": "Tiga petugas menjaga loket 1, 2, dan 3, masing-masing satu orang. Dita tidak di loket 1. Rafi di sebelah kiri Dita. Nia tidak di loket 3. Nomor loket meningkat ke kanan. Di mana Dita?",
   "options": [
    "Loket 2",
    "Loket 1",
    "Tidak dapat ditentukan",
    "Loket 3"
   ],
   "key": 3,
   "reason": "Jika Dita di loket 2, Rafi harus di 1 sehingga Nia di 3, bertentangan dengan syarat. Dita hanya bisa berada di loket 3.",
   "group": "logic14"
  },
  {
   "topic": 2,
   "prompt": "Pernyataan “semua label pada peti merah terbaca” dinyatakan salah. Apa yang pasti?",
   "options": [
    "Hanya label peti merah yang rusak",
    "Ada peti merah tanpa label",
    "Ada label pada peti merah yang tidak terbaca",
    "Semua label peti merah tidak terbaca"
   ],
   "key": 2,
   "reason": "Untuk menyangkal klaim semua, diperlukan minimal satu contoh label yang tidak terbaca pada peti merah.",
   "group": "logic15"
  },
  {
   "topic": 2,
   "prompt": "Hanya satu dari dua jalur, A atau B, yang aktif. Ketika B aktif, petugas C berjaga. Hari ini C berjaga. Apa yang dapat disimpulkan?",
   "options": [
    "Pasti B yang aktif",
    "Pasti A yang aktif",
    "Jalur aktif belum dapat dipastikan",
    "Kedua jalur aktif"
   ],
   "key": 2,
   "reason": "C dapat berjaga meski A aktif. Aturan menjamin kehadiran C jika B aktif, tetapi tidak membatasi C hanya untuk jalur B.",
   "group": "logic16"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, kiriman dengan berat di atas 20 kg masuk meja B. Kiriman berlabel ungu selalu masuk meja C, termasuk yang beratnya di atas 20 kg. Sisanya masuk meja A. Ke mana kiriman ungu seberat 20 kg dan kiriman putih seberat 20 kg diarahkan, secara berurutan?",
   "options": [
    "C dan B",
    "A dan C",
    "B dan A",
    "C dan A"
   ],
   "key": 3,
   "reason": "Label ungu langsung menuju C. Berat persis 20 kg belum melampaui batas, sehingga kiriman putih masuk A.",
   "group": "logic17"
  },
  {
   "topic": 2,
   "prompt": "Tiga peti memiliki berat berbeda. P lebih ringan dari Q, R lebih berat dari P. Informasi tambahan mana yang cukup untuk menentukan peti terberat?",
   "options": [
    "Q lebih ringan dari R",
    "P paling ringan",
    "Q lebih berat dari P",
    "R bukan yang paling ringan"
   ],
   "key": 0,
   "reason": "Q dan R sudah diketahui lebih berat dari P. Perbandingan langsung antara Q dan R diperlukan untuk menetapkan yang paling berat.",
   "group": "logic18"
  },
  {
   "topic": 2,
   "prompt": "Tiga loket dibuka berurutan. Loket biru dibuka sesudah hijau tetapi sebelum putih. Pernyataan apa yang pasti benar?",
   "options": [
    "Biru dibuka pertama",
    "Hijau dibuka pertama",
    "Hijau dibuka terakhir",
    "Putih dibuka kedua"
   ],
   "key": 1,
   "reason": "Urutannya hijau, biru, putih. Ada tepat tiga loket sehingga hijau berada di posisi pertama.",
   "group": "logic19"
  },
  {
   "topic": 2,
   "prompt": "Semua dokumen di baki A sudah dipindai. Sebagian dokumen di baki A berwarna kuning. Apa yang pasti?",
   "options": [
    "Semua dokumen pindai berwarna kuning",
    "Ada dokumen kuning yang sudah dipindai",
    "Semua dokumen kuning sudah dipindai",
    "Tidak ada dokumen kuning di luar baki A"
   ],
   "key": 1,
   "reason": "Ambil satu dokumen kuning dari baki A. Karena semua isi baki A dipindai, dokumen itu juga dipindai.",
   "group": "logic20"
  },
  {
   "topic": 2,
   "prompt": "Pilih kata yang paling dekat dengan arti “menelaah” pada kalimat “Ia menelaah laporan sebelum memberi catatan.”",
   "options": [
    "Mengantar",
    "Mengkaji",
    "Mengesahkan",
    "Merangkum"
   ],
   "key": 1,
   "reason": "Menelaah berarti mempelajari atau mengkaji. Merangkum dan mengesahkan adalah kegiatan lain yang dapat dilakukan setelah kajian.",
   "group": "logic21"
  },
  {
   "topic": 2,
   "prompt": "Hubungan antara denah dan ruangan setara dengan hubungan antara apa?",
   "options": [
    "Meter dan panjang",
    "Pintu dan kunci",
    "Buku dan halaman",
    "Peta dan wilayah"
   ],
   "key": 3,
   "reason": "Denah menggambarkan susunan ruangan sebagaimana peta menggambarkan wilayah.",
   "group": "logic22"
  },
  {
   "topic": 2,
   "prompt": "Pilih kata yang tidak termasuk kelompok yang sama jika dikelompokkan berdasarkan fungsi utama.",
   "options": [
    "Stopwatch",
    "Palet",
    "Neraca",
    "Termometer"
   ],
   "key": 1,
   "reason": "Tiga pilihan merupakan alat ukur waktu, suhu, dan massa. Palet menjadi alas untuk menyusun atau memindahkan barang.",
   "group": "logic23"
  },
  {
   "topic": 2,
   "prompt": "Jika berkas selesai, pesan dikirim. Jika pesan dikirim, nomor tiket tercatat. Nomor tiket belum tercatat. Apa yang pasti menurut dua aturan ini?",
   "options": [
    "Berkas belum selesai",
    "Pesan sudah dikirim",
    "Sistem mengalami gangguan",
    "Berkas sudah selesai"
   ],
   "key": 0,
   "reason": "Berkas selesai mengharuskan adanya pesan dan nomor tiket. Ketiadaan nomor meniadakan kemungkinan berkas sudah selesai.",
   "group": "logic24"
  },
  {
   "topic": 2,
   "prompt": "Hari pertama giliran tim A adalah Selasa. Tim A bertugas setiap empat hari sekali. Pada hari apa giliran keempat jatuh?",
   "options": [
    "Jumat",
    "Senin",
    "Minggu",
    "Sabtu"
   ],
   "key": 2,
   "reason": "Dari giliran pertama ke keempat ada tiga jeda atau 12 hari. Dua belas hari setelah Selasa adalah Minggu.",
   "group": "logic25"
  },
  {
   "topic": 2,
   "prompt": "Ubah setiap huruf pada G4K7 menjadi huruf berikutnya dalam alfabet. Lalu tukar posisi kedua angka tanpa memindahkan huruf. Apa hasilnya?",
   "options": [
    "H4L7",
    "H7L4",
    "L7H4",
    "G7K4"
   ],
   "key": 1,
   "reason": "G dan K menjadi H dan L. Setelah angka 4 dan 7 bertukar, diperoleh H7L4.",
   "group": "logic26"
  },
  {
   "topic": 2,
   "prompt": "Dalam kode tertentu, MERAH ditulis HAREM. Dengan aturan yang sama, bagaimana KAPAL ditulis?",
   "options": [
    "LAKAP",
    "PALAK",
    "LAPAK",
    "KALAP"
   ],
   "key": 2,
   "reason": "Setiap huruf dibaca dari belakang ke depan. Membalik KAPAL menghasilkan LAPAK.",
   "group": "logic27"
  },
  {
   "topic": 2,
   "prompt": "Hanya kendaraan dengan izin yang dapat masuk. Mobil T memiliki izin. Apakah mobil T pasti masuk?",
   "options": [
    "Pasti masuk",
    "Izinnya pasti kedaluwarsa",
    "Belum tentu",
    "Pasti ditolak"
   ],
   "key": 2,
   "reason": "Izin adalah syarat perlu. Tidak ada informasi bahwa semua pemegang izin benar-benar masuk.",
   "group": "logic28"
  },
  {
   "topic": 2,
   "prompt": "Empat orang berdiri berjajar. B tepat di kiri C. A di ujung kanan. D tidak di ujung kiri. Siapa di urutan ketiga dari kiri?",
   "options": [
    "A",
    "D",
    "C",
    "B"
   ],
   "key": 1,
   "reason": "A di posisi keempat. D tidak boleh di posisi pertama, sehingga B dan C menempati dua posisi pertama dan D posisi ketiga.",
   "group": "logic29"
  },
  {
   "topic": 2,
   "prompt": "Sebuah nomor valid jika dan hanya jika diawali R dan memuat tepat dua angka berbeda. Pilih nomor valid.",
   "options": [
    "R57",
    "T57",
    "R55",
    "R507"
   ],
   "key": 0,
   "reason": "R57 dimulai R dan memuat dua digit berlainan. R55 mengulang digit, T57 berawalan salah, dan R507 memuat tiga digit.",
   "group": "logic30"
  },
  {
   "topic": 2,
   "prompt": "Baca aturan ini berurutan. Hapus setiap huruf vokal dari PELABUHAN, lalu ambil tiga huruf terakhir yang tersisa. Apa hasilnya?",
   "options": [
    "HAN",
    "LBH",
    "BHN",
    "PLB"
   ],
   "key": 2,
   "reason": "Konsonan yang tersisa adalah P L B H N. Tiga yang terakhir adalah B H N.",
   "group": "logic31"
  },
  {
   "topic": 2,
   "prompt": "“Jadwal pemeriksaan dimajukan dua hari dari Jumat.” Kapan pemeriksaan berlangsung pada minggu yang sama?",
   "options": [
    "Selasa",
    "Kamis",
    "Rabu",
    "Minggu"
   ],
   "key": 2,
   "reason": "Dimajukan berarti lebih awal. Sehari sebelumnya Kamis dan dua hari sebelumnya Rabu.",
   "group": "logic32"
  },
  {
   "topic": 2,
   "prompt": "Tiga peti P, Q, dan R masing-masing berisi kain, sepatu, atau buku, satu jenis per peti dan masing-masing jenis dipakai sekali. P berisi buku. R tidak berisi kain. Apa isi Q?",
   "options": [
    "Buku",
    "Kain",
    "Belum dapat ditentukan",
    "Sepatu"
   ],
   "key": 1,
   "reason": "Setelah buku masuk P, R harus berisi sepatu. Kain tersisa untuk Q.",
   "group": "logic33"
  },
  {
   "topic": 2,
   "prompt": "Jika tepat satu dari penanda A dan B menyala, bel berbunyi. Jika keduanya sama-sama hidup atau mati, bel diam. Bel diam dan A menyala. Bagaimana keadaan B?",
   "options": [
    "Mati",
    "Berkedip bergantian",
    "Menyala",
    "Tidak dapat dipastikan"
   ],
   "key": 2,
   "reason": "Bel diam berarti keadaan kedua penanda sama. Karena A menyala, B juga menyala.",
   "group": "logic34"
  },
  {
   "topic": 2,
   "prompt": "Kalimat mana yang maknanya setara dengan “Tidak satu pun paket di rak itu tanpa label”?",
   "options": [
    "Semua paket di rak itu memiliki label",
    "Setiap label berada di rak itu",
    "Hanya satu paket di rak itu berlabel",
    "Tidak ada paket berlabel di rak itu"
   ],
   "key": 0,
   "reason": "Peniadaan paket tanpa label berarti setiap paket di rak tersebut memiliki label.",
   "group": "logic35"
  },
  {
   "topic": 2,
   "prompt": "Sebuah catatan menyebutkan bahwa jumlah antrean menurun setelah loket kedua dibuka. Kesimpulan mana yang didukung langsung oleh catatan?",
   "options": [
    "Penurunan terjadi sesudah pembukaan loket kedua",
    "Loket pertama pasti ditutup",
    "Loket kedua satu-satunya penyebab penurunan",
    "Semua pemohon pindah ke loket kedua"
   ],
   "key": 0,
   "reason": "Catatan memberi urutan peristiwa. Penyebab tunggal, perpindahan orang, dan penutupan loket tidak dinyatakan.",
   "group": "logic36"
  },
  {
   "topic": 2,
   "prompt": "Pilih pasangan dengan hubungan yang sama seperti “termometer terhadap derajat Celsius”, yaitu alat dan satuan yang dapat ditunjukkannya.",
   "options": [
    "Timbangan dan meter",
    "Kompas dan liter",
    "Neraca dan kilogram",
    "Jam dan suhu"
   ],
   "key": 2,
   "reason": "Neraca dapat menunjukkan massa dalam kilogram. Pilihan lain menghubungkan alat dengan besaran atau satuan yang tidak cocok.",
   "group": "logic37"
  },
  {
   "topic": 2,
   "prompt": "Ganti semua angka ganjil pada 47263 dengan nol. Kemudian baca dari kanan ke kiri. Pertahankan nol di depan.",
   "options": [
    "40260",
    "06204",
    "60204",
    "06274"
   ],
   "key": 1,
   "reason": "Setelah 7 dan 3 diganti, urutannya 40260. Dibalik menjadi 06204.",
   "group": "logic38"
  },
  {
   "topic": 2,
   "prompt": "Urutan prioritas dari tertinggi ke terendah ialah khusus, cepat, reguler. Untuk prioritas sama, nomor lebih kecil lebih dulu. Mana yang dipanggil kedua dari reguler 01, cepat 09, khusus 12, dan cepat 04?",
   "options": [
    "Reguler 01",
    "Cepat 04",
    "Cepat 09",
    "Khusus 12"
   ],
   "key": 1,
   "reason": "Khusus 12 didahulukan, kemudian cepat 04, cepat 09, dan akhirnya reguler 01.",
   "group": "logic39"
  },
  {
   "topic": 2,
   "prompt": "Dua pernyataan diketahui benar. Semua arsip digital memiliki salinan. Tidak ada arsip yang memiliki salinan di lemari Z. Apa yang pasti?",
   "options": [
    "Semua arsip digital di lemari Z",
    "Lemari Z pasti kosong",
    "Tidak ada arsip digital di lemari Z",
    "Semua arsip bersalinan adalah digital"
   ],
   "key": 2,
   "reason": "Arsip digital harus memiliki salinan sehingga tidak mungkin berada di Z. Z tetap dapat berisi arsip lain.",
   "group": "logic40"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata “sementara” dalam konteks penempatan sementara.",
   "options": [
    "Singkat",
    "Permanen",
    "Terjadwal",
    "Berkala"
   ],
   "key": 1,
   "reason": "Penempatan sementara dibatasi waktu, sedangkan penempatan permanen bersifat tetap.",
   "group": "logic41"
  },
  {
   "topic": 2,
   "prompt": "Jika tanda merah ada, periksa berat. Jika tanda biru ada, periksa jumlah. Jika kedua tanda ada, periksa jumlah lebih dahulu. Sebuah peti memiliki kedua tanda. Langkah yang sesuai adalah …",
   "options": [
    "Jumlah saja",
    "Jumlah lalu berat",
    "Berat lalu jumlah",
    "Berat saja"
   ],
   "key": 1,
   "reason": "Kedua aturan berlaku. Aturan ketiga menentukan urutan, bukan membatalkan salah satu pemeriksaan.",
   "group": "logic42"
  },
  {
   "topic": 2,
   "prompt": "Empat map diurutkan menurut huruf pertama lalu nilai angka dari kecil ke besar. Urutan mana yang benar?",
   "options": [
    "B1, A2, B7, A11",
    "A2, A11, B1, B7",
    "A11, A2, B1, B7",
    "A2, B1, B7, A11"
   ],
   "key": 1,
   "reason": "Kelompok A mendahului B. Dalam kelompok A nilai 2 lebih kecil dari 11.",
   "group": "logic43"
  },
  {
   "topic": 2,
   "prompt": "Pada kode D–H–L–P, huruf maju dengan langkah tetap dalam alfabet. Huruf berikutnya adalah …",
   "options": [
    "V",
    "T",
    "U",
    "S"
   ],
   "key": 1,
   "reason": "Nomor huruf berturut-turut 4, 8, 12, dan 16. Huruf ke-20 adalah T.",
   "group": "logic44"
  },
  {
   "topic": 2,
   "prompt": "P, Q, R mendapat tiga giliran berbeda. P tidak pertama, Q tidak terakhir, dan R sesudah P. Siapa pertama?",
   "options": [
    "R",
    "Bisa P atau Q",
    "Q",
    "P"
   ],
   "key": 2,
   "reason": "P tidak pertama dan masih diikuti R, sehingga P kedua, R ketiga, dan Q pertama.",
   "group": "logic45"
  },
  {
   "topic": 2,
   "prompt": "Pilih ringkasan paling akurat. “Dari 12 kotak yang datang, 8 diperiksa pagi hari. Empat sisanya dijadwalkan sore hari.”",
   "options": [
    "Empat dipastikan selesai sore hari",
    "Delapan sudah diperiksa dan empat dijadwalkan",
    "Ada empat kotak rusak",
    "Semua sudah diperiksa"
   ],
   "key": 1,
   "reason": "Jadwal menyatakan rencana. Teks hanya memastikan delapan kotak sudah diperiksa dan tidak menyebut kerusakan.",
   "group": "logic46"
  },
  {
   "topic": 2,
   "prompt": "Seorang petugas mengikuti pola kerja dua hari bertugas lalu satu hari libur, berulang dari hari pertama. Hari ke-17 berada pada tahap mana?",
   "options": [
    "Hari libur",
    "Hari bertugas kedua",
    "Hari bertugas pertama",
    "Tidak dapat ditentukan"
   ],
   "key": 1,
   "reason": "Lima siklus penuh menghabiskan 15 hari. Hari ke-16 dan 17 adalah dua hari bertugas berikutnya.",
   "group": "logic47"
  },
  {
   "topic": 2,
   "prompt": "Berapa banyak pernyataan berikut yang benar untuk kode B-724? (1) Angka pertama ganjil. (2) Jumlah digitnya 14. (3) Angka terakhir lebih besar dari angka tengah.",
   "options": [
    "Dua",
    "Satu",
    "Tiga",
    "Tidak ada"
   ],
   "key": 0,
   "reason": "Angka 7 ganjil dan 4 lebih besar dari 2. Jumlah digitnya 13, jadi pernyataan kedua salah.",
   "group": "logic48"
  },
  {
   "topic": 2,
   "prompt": "Kartu A mencantumkan “sebelum jam 9”, kartu B “pukul 9 atau sesudahnya”, kartu C “sesudah jam 9”. Kartu mana saja yang sesuai untuk kedatangan tepat pukul 09.00?",
   "options": [
    "C saja",
    "A dan B",
    "B dan C",
    "B saja"
   ],
   "key": 3,
   "reason": "Hanya B yang menyertakan waktu tepat pada batas. A dan C menyatakan pertidaksamaan ketat.",
   "group": "logic49"
  }
 ],
 [
  {
   "topic": 3,
   "prompt": "Simbol mana yang melanjutkan pola ini?<span class=\"psPattern\">←　↑　→　↓　?</span>",
   "options": [
    "→",
    "↓",
    "←",
    "↑"
   ],
   "key": 2,
   "reason": "Setiap panah berputar 90° searah jarum jam. Langkah kelima kembali ke arah awal.",
   "group": "vis0"
  },
  {
   "topic": 3,
   "prompt": "Simbol mana yang melanjutkan pola ini?<span class=\"psPattern\">←　↓　↑　←　→　?</span>",
   "options": [
    "↓",
    "←",
    "↑",
    "→"
   ],
   "key": 2,
   "reason": "Putar 90° berlawanan arah jarum jam, lalu 180°. Ulangi dua langkah itu. Berikutnya putar 90° berlawanan arah jarum jam.",
   "group": "vis1"
  },
  {
   "topic": 3,
   "prompt": "Simbol mana yang melanjutkan pola ini?<span class=\"psPattern\">○　■　○○　■■　○○○　?</span>",
   "options": [
    "■■",
    "○○○○",
    "■■■",
    "□□□"
   ],
   "key": 2,
   "reason": "Lingkaran kosong diikuti persegi penuh dengan jumlah yang sama. Setelah tiga lingkaran, pilih tiga persegi penuh.",
   "group": "vis2"
  },
  {
   "topic": 3,
   "prompt": "Simbol mana yang melanjutkan pola ini?<span class=\"psPattern\">●○○　○●○　○○●　○●○　?</span>",
   "options": [
    "●○●",
    "○●○",
    "○○●",
    "●○○"
   ],
   "key": 3,
   "reason": "Titik penuh bergerak ke kanan sampai ujung, lalu kembali ke kiri satu posisi tiap langkah.",
   "group": "vis3"
  },
  {
   "topic": 3,
   "prompt": "Simbol mana yang melanjutkan pola ini?<span class=\"psPattern\">△　▴　□　■　○　?</span>",
   "options": [
    "□",
    "○",
    "△",
    "●"
   ],
   "key": 3,
   "reason": "Setiap bentuk kosong muncul dua kali, pertama sebagai garis luar lalu sebagai bentuk penuh. Lingkaran kosong diikuti lingkaran penuh.",
   "group": "vis4"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi kotak bertanda tanya.<span class=\"psMatrix\"><span>■</span><span>▲</span><span>●</span><span>●</span><span>■</span><span>▲</span><span>▲</span><span>●</span><span>?</span></span>",
   "options": [
    "■",
    "▲",
    "●",
    "■■"
   ],
   "key": 0,
   "reason": "Setiap baris bergeser satu posisi ke kanan secara melingkar. Setiap kolom dan baris memuat ketiga bentuk tepat satu kali. Jadi yang kurang adalah ■.",
   "group": "vis5"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi kotak bertanda tanya.<span class=\"psMatrix\"><span>↓</span><span>←</span><span>↑</span><span>↑</span><span>→</span><span>↓</span><span>↓</span><span>←</span><span>?</span></span>",
   "options": [
    "↑",
    "↓",
    "→",
    "←"
   ],
   "key": 0,
   "reason": "Ke kanan, panah berputar 90° searah jarum jam. Ke bawah, arahnya berbalik 180°. Keduanya memberi ↑.",
   "group": "vis6"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi kotak bertanda tanya.<span class=\"psMatrix\"><span>○○○</span><span>●●○</span><span>●●○</span><span>●○○</span><span>○●●</span><span>●●●</span><span>●●○</span><span>○●●</span><span>?</span></span>",
   "options": [
    "●●●",
    "○●○",
    "●○●",
    "○○○"
   ],
   "key": 2,
   "reason": "Bandingkan posisi titik kiri dan tengah di setiap baris. Jika warna berbeda, hasilnya hitam. Jika sama, putih. Pada baris terakhir hanya posisi pertama dan ketiga yang berbeda.",
   "group": "vis7"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi kotak bertanda tanya.<span class=\"psMatrix\"><span>■</span><span>▲</span><span>■▲</span><span>●</span><span>■</span><span>●■</span><span>▲</span><span>●</span><span>?</span></span>",
   "options": [
    "●▲",
    "▲▲",
    "▲●",
    "●●"
   ],
   "key": 2,
   "reason": "Kotak kanan menggabungkan bentuk di kiri lalu tengah dengan urutan tetap. Baris bawah menghasilkan ▲●.",
   "group": "vis8"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi kotak bertanda tanya.<span class=\"psMatrix\"><span>△</span><span>▲▲</span><span>△△△</span><span>○</span><span>●●</span><span>○○○</span><span>□</span><span>■■</span><span>?</span></span>",
   "options": [
    "□□□",
    "△△△",
    "□□",
    "■■■"
   ],
   "key": 0,
   "reason": "Satu bentuk kosong menjadi dua bentuk penuh lalu tiga bentuk kosong. Bentuk dasar baris terakhir adalah persegi.",
   "group": "vis9"
  },
  {
   "topic": 3,
   "prompt": "Pada denah, arah atas adalah utara. Kamu menghadap ←, lalu berputar 90° ke kiri, berbalik 180°, dan berputar 90° ke kanan. Ke arah mana kamu menghadap?",
   "options": [
    "↓",
    "←",
    "→",
    "↑"
   ],
   "key": 2,
   "reason": "Putaran kiri dan kanan saling meniadakan. Yang tersisa adalah setengah putaran dari ← ke →.",
   "group": "vis10"
  },
  {
   "topic": 3,
   "prompt": "Sebuah label dilihat melalui cermin di sebelah kanan. Bagaimana bayangannya?<span class=\"psPattern\">◀ ● ↑ □</span>",
   "options": [
    "□ ↓ ● ▶",
    "▶ ● ↑ □",
    "□ ↑ ● ▶",
    "□ ↑ ● ◀"
   ],
   "key": 2,
   "reason": "Cermin vertikal membalik urutan kiri dan kanan. Segitiga mengarah ke kanan, sedangkan panah atas tetap mengarah ke atas.",
   "group": "vis11"
  },
  {
   "topic": 3,
   "prompt": "Mulai dari B2. Kolom A sampai E berurutan ke kanan dan nomor baris bertambah ke bawah. Bergerak dua kotak ke kanan, dua ke bawah, satu ke kiri, lalu satu ke atas. Di mana posisi akhir?",
   "options": [
    "D3",
    "B3",
    "C4",
    "C3"
   ],
   "key": 3,
   "reason": "Urutannya B2, D2, D4, C4, lalu C3. Perubahan kolom dan baris masing-masing bertambah satu.",
   "group": "vis12"
  },
  {
   "topic": 3,
   "prompt": "Sebuah kubus memiliki tiga pasang sisi berlawanan, yaitu A–D, B–E, dan C–F. Jika A berada di atas dan B di depan, sisi mana yang mungkin berada di kanan?",
   "options": [
    "D atau E",
    "A atau F",
    "C atau F",
    "B atau C"
   ],
   "key": 2,
   "reason": "D pasti di bawah dan E di belakang. Sisi kiri dan kanan diisi C serta F. Tanpa orientasi tambahan kita tidak bisa memilih satu saja.",
   "group": "vis13"
  },
  {
   "topic": 3,
   "prompt": "Kamu menghadap timur. Belok ke kiri 90°, maju 5 meter, lalu berbalik dan maju 9 meter. Di arah mana posisimu dari titik awal?",
   "options": [
    "barat",
    "timur",
    "selatan",
    "utara"
   ],
   "key": 2,
   "reason": "Gerakan yang kedua lebih jauh 4 meter. Arahnya berlawanan dengan gerak pertama, yaitu selatan.",
   "group": "space0"
  },
  {
   "topic": 3,
   "prompt": "Kamu menghadap timur. Belok ke kanan 90°, maju 2 meter, lalu berbalik dan maju 9 meter. Di arah mana posisimu dari titik awal?",
   "options": [
    "barat",
    "selatan",
    "timur",
    "utara"
   ],
   "key": 3,
   "reason": "Gerakan yang kedua lebih jauh 7 meter. Arahnya berlawanan dengan gerak pertama, yaitu utara.",
   "group": "space0"
  },
  {
   "topic": 3,
   "prompt": "Kamu menghadap selatan. Belok ke kanan 90°, maju 3 meter, lalu berbalik dan maju 7 meter. Di arah mana posisimu dari titik awal?",
   "options": [
    "barat",
    "timur",
    "utara",
    "selatan"
   ],
   "key": 1,
   "reason": "Gerakan yang kedua lebih jauh 4 meter. Arahnya berlawanan dengan gerak pertama, yaitu timur.",
   "group": "space0"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi matriks. Perhatikan perpindahan posisi dua bentuk pada setiap baris.<span class=\"psMatrix\"><span>●■</span><span>■◆</span><span>◆●</span><span>■◆</span><span>◆●</span><span>●■</span><span>◆●</span><span>●■</span><span>?</span></span>",
   "options": [
    "●■",
    "◆■",
    "◆●",
    "■◆"
   ],
   "key": 3,
   "reason": "Pola sepasang bentuk bergeser satu kotak ke kiri pada setiap baris. Pasangan pertama baris kedua menjadi pasangan terakhir baris ketiga.",
   "group": "space1"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi matriks. Perhatikan perpindahan posisi dua bentuk pada setiap baris.<span class=\"psMatrix\"><span>●▲</span><span>▲◆</span><span>◆●</span><span>▲◆</span><span>◆●</span><span>●▲</span><span>◆●</span><span>●▲</span><span>?</span></span>",
   "options": [
    "◆▲",
    "●▲",
    "◆●",
    "▲◆"
   ],
   "key": 3,
   "reason": "Pola sepasang bentuk bergeser satu kotak ke kiri pada setiap baris. Pasangan pertama baris kedua menjadi pasangan terakhir baris ketiga.",
   "group": "space1"
  },
  {
   "topic": 3,
   "prompt": "Lengkapi matriks. Perhatikan perpindahan posisi dua bentuk pada setiap baris.<span class=\"psMatrix\"><span>▲◆</span><span>◆●</span><span>●▲</span><span>◆●</span><span>●▲</span><span>▲◆</span><span>●▲</span><span>▲◆</span><span>?</span></span>",
   "options": [
    "◆●",
    "●▲",
    "●◆",
    "▲◆"
   ],
   "key": 0,
   "reason": "Pola sepasang bentuk bergeser satu kotak ke kiri pada setiap baris. Pasangan pertama baris kedua menjadi pasangan terakhir baris ketiga.",
   "group": "space1"
  },
  {
   "topic": 3,
   "prompt": "Panah → diputar seperempat putaran ke kiri sebanyak 5 kali. Bagaimana arah akhirnya?",
   "options": [
    "↓",
    "↑",
    "→",
    "←"
   ],
   "key": 1,
   "reason": "Ikuti putarannya satu per satu. → · ↑ · ← · ↓ · → · ↑.",
   "group": "space2"
  },
  {
   "topic": 3,
   "prompt": "Panah ↓ diputar seperempat putaran ke kiri sebanyak 4 kali. Bagaimana arah akhirnya?",
   "options": [
    "←",
    "↓",
    "→",
    "↑"
   ],
   "key": 1,
   "reason": "Ikuti putarannya satu per satu. ↓ · → · ↑ · ← · ↓.",
   "group": "space2"
  },
  {
   "topic": 3,
   "prompt": "Panah ← diputar seperempat putaran ke kiri sebanyak 6 kali. Bagaimana arah akhirnya?",
   "options": [
    "→",
    "↓",
    "←",
    "↑"
   ],
   "key": 0,
   "reason": "Ikuti putarannya satu per satu. ← · ↓ · → · ↑ · ← · ↓ · →.",
   "group": "space2"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris atas dan bawah. Jika susunan ●■ / ◆▲ dicerminkan terhadap garis horizontal, bagaimana hasilnya?",
   "options": [
    "◆● / ▲■",
    "◆▲ / ●■",
    "■● / ▲◆",
    "▲◆ / ■●"
   ],
   "key": 1,
   "reason": "Cermin horizontal menukar baris atas dengan bawah tanpa mengubah urutan kiri dan kanan pada setiap baris.",
   "group": "space3"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris atas dan bawah. Jika susunan ◆● / ■▲ dicerminkan terhadap garis horizontal, bagaimana hasilnya?",
   "options": [
    "■▲ / ◆●",
    "■◆ / ▲●",
    "●◆ / ▲■",
    "▲■ / ●◆"
   ],
   "key": 0,
   "reason": "Cermin horizontal menukar baris atas dengan bawah tanpa mengubah urutan kiri dan kanan pada setiap baris.",
   "group": "space3"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris atas dan bawah. Jika susunan ◆■ / ▲● dicerminkan terhadap garis horizontal, bagaimana hasilnya?",
   "options": [
    "■◆ / ●▲",
    "▲● / ◆■",
    "▲◆ / ●■",
    "●▲ / ■◆"
   ],
   "key": 1,
   "reason": "Cermin horizontal menukar baris atas dengan bawah tanpa mengubah urutan kiri dan kanan pada setiap baris.",
   "group": "space3"
  },
  {
   "topic": 3,
   "prompt": "Empat simbol berulang dengan urutan yang sama. Tentukan simbol selanjutnya.<span class=\"psPattern\">●　■　◆　▲　●　■　◆　?</span>",
   "options": [
    "●",
    "▲",
    "◆",
    "■"
   ],
   "key": 1,
   "reason": "Setelah empat langkah, posisi dalam siklus kembali ke awal. Simbol kedelapan sama dengan simbol keempat, yaitu ▲.",
   "group": "space4"
  },
  {
   "topic": 3,
   "prompt": "Empat simbol berulang dengan urutan yang sama. Tentukan simbol selanjutnya.<span class=\"psPattern\">▲　◆　●　■　▲　◆　●　?</span>",
   "options": [
    "◆",
    "▲",
    "■",
    "●"
   ],
   "key": 2,
   "reason": "Setelah empat langkah, posisi dalam siklus kembali ke awal. Simbol kedelapan sama dengan simbol keempat, yaitu ■.",
   "group": "space4"
  },
  {
   "topic": 3,
   "prompt": "Empat simbol berulang dengan urutan yang sama. Tentukan simbol selanjutnya.<span class=\"psPattern\">▲　●　■　◆　▲　●　■　?</span>",
   "options": [
    "●",
    "■",
    "▲",
    "◆"
   ],
   "key": 3,
   "reason": "Setelah empat langkah, posisi dalam siklus kembali ke awal. Simbol kedelapan sama dengan simbol keempat, yaitu ◆.",
   "group": "space4"
  },
  {
   "topic": 3,
   "prompt": "Sebuah kubus besar tersusun dari 5 × 5 × 5 kubus kecil. Sebanyak 2 lapis teratas diangkat. Berapa kubus kecil yang tersisa?",
   "options": [
    "70",
    "75",
    "76",
    "80"
   ],
   "key": 1,
   "reason": "Satu lapis berisi 25 kubus. Setelah pengangkatan, 3 lapis masih tersisa. Kalikan keduanya.",
   "group": "space5"
  },
  {
   "topic": 3,
   "prompt": "Sebuah kubus besar tersusun dari 6 × 6 × 6 kubus kecil. Sebanyak 2 lapis teratas diangkat. Berapa kubus kecil yang tersisa?",
   "options": [
    "150",
    "138",
    "145",
    "144"
   ],
   "key": 3,
   "reason": "Satu lapis berisi 36 kubus. Setelah pengangkatan, 4 lapis masih tersisa. Kalikan keduanya.",
   "group": "space5"
  },
  {
   "topic": 3,
   "prompt": "Sebuah kubus besar tersusun dari 4 × 4 × 4 kubus kecil. Sebanyak 2 lapis teratas diangkat. Berapa kubus kecil yang tersisa?",
   "options": [
    "33",
    "32",
    "36",
    "28"
   ],
   "key": 1,
   "reason": "Satu lapis berisi 16 kubus. Setelah pengangkatan, 2 lapis masih tersisa. Kalikan keduanya.",
   "group": "space5"
  },
  {
   "topic": 3,
   "prompt": "Pilih pasangan yang tepat untuk melanjutkan pola.<span class=\"psPattern\">●■　■●　●◆　◆●　●▲　?</span>",
   "options": [
    "●▲",
    "■▲",
    "▲●",
    "▲■"
   ],
   "key": 2,
   "reason": "Setiap pasangan langsung diikuti kebalikannya. Membalik ●▲ menghasilkan ▲●.",
   "group": "space6"
  },
  {
   "topic": 3,
   "prompt": "Pilih pasangan yang tepat untuk melanjutkan pola.<span class=\"psPattern\">■▲　▲■　■◆　◆■　■●　?</span>",
   "options": [
    "●▲",
    "■●",
    "▲●",
    "●■"
   ],
   "key": 3,
   "reason": "Setiap pasangan langsung diikuti kebalikannya. Membalik ■● menghasilkan ●■.",
   "group": "space6"
  },
  {
   "topic": 3,
   "prompt": "Pilih pasangan yang tepat untuk melanjutkan pola.<span class=\"psPattern\">●■　■●　●▲　▲●　●◆　?</span>",
   "options": [
    "◆●",
    "◆■",
    "■◆",
    "●◆"
   ],
   "key": 0,
   "reason": "Setiap pasangan langsung diikuti kebalikannya. Membalik ●◆ menghasilkan ◆●.",
   "group": "space6"
  },
  {
   "topic": 3,
   "prompt": "Tiap baris memakai aturan yang sama. Lengkapi sel terakhir.<span class=\"psMatrix\"><span>●●■</span><span>●</span><span>■</span><span>●◆◆</span><span>◆</span><span>●</span><span>■■▲</span><span>■</span><span>?</span></span>",
   "options": [
    "■",
    "●",
    "◆",
    "▲"
   ],
   "key": 3,
   "reason": "Hapus kedua salinan simbol yang ditunjukkan kotak tengah dari kotak kiri. Pada baris terakhir, setelah dua ■ dihapus, tersisa ▲.",
   "group": "space7"
  },
  {
   "topic": 3,
   "prompt": "Tiap baris memakai aturan yang sama. Lengkapi sel terakhir.<span class=\"psMatrix\"><span>●●▲</span><span>●</span><span>▲</span><span>●◆◆</span><span>◆</span><span>●</span><span>▲▲■</span><span>▲</span><span>?</span></span>",
   "options": [
    "■",
    "▲",
    "◆",
    "●"
   ],
   "key": 0,
   "reason": "Hapus kedua salinan simbol yang ditunjukkan kotak tengah dari kotak kiri. Pada baris terakhir, setelah dua ▲ dihapus, tersisa ■.",
   "group": "space7"
  },
  {
   "topic": 3,
   "prompt": "Tiap baris memakai aturan yang sama. Lengkapi sel terakhir.<span class=\"psMatrix\"><span>■■●</span><span>■</span><span>●</span><span>■▲▲</span><span>▲</span><span>■</span><span>●●◆</span><span>●</span><span>?</span></span>",
   "options": [
    "▲",
    "■",
    "◆",
    "●"
   ],
   "key": 2,
   "reason": "Hapus kedua salinan simbol yang ditunjukkan kotak tengah dari kotak kiri. Pada baris terakhir, setelah dua ● dihapus, tersisa ◆.",
   "group": "space7"
  },
  {
   "topic": 3,
   "prompt": "Di denah, pos X berada di sebelah timur dari Y. Pos Z berada di sebelah utara dari Y. Dari X ke Y lalu ke Z, ke mana kamu harus berbelok di Y?",
   "options": [
    "Kanan 90°",
    "Berbalik",
    "Kiri 90°",
    "Lurus"
   ],
   "key": 0,
   "reason": "Dari X menuju Y kamu menghadap barat. Tujuan berikutnya utara, sehingga harus berbelok ke kanan.",
   "group": "space8"
  },
  {
   "topic": 3,
   "prompt": "Di denah, pos X berada di sebelah selatan dari Y. Pos Z berada di sebelah barat dari Y. Dari X ke Y lalu ke Z, ke mana kamu harus berbelok di Y?",
   "options": [
    "Berbalik",
    "Kanan 90°",
    "Kiri 90°",
    "Lurus"
   ],
   "key": 2,
   "reason": "Dari X menuju Y kamu menghadap utara. Tujuan berikutnya barat, sehingga harus berbelok ke kiri.",
   "group": "space8"
  },
  {
   "topic": 3,
   "prompt": "Di denah, pos X berada di sebelah timur dari Y. Pos Z berada di sebelah selatan dari Y. Dari X ke Y lalu ke Z, ke mana kamu harus berbelok di Y?",
   "options": [
    "Berbalik",
    "Kiri 90°",
    "Kanan 90°",
    "Lurus"
   ],
   "key": 1,
   "reason": "Dari X menuju Y kamu menghadap barat. Tujuan berikutnya selatan, sehingga harus berbelok ke kiri.",
   "group": "space8"
  },
  {
   "topic": 3,
   "prompt": "Berapa kali simbol ● muncul pada dua diagonal utama? Kotak pusat hanya dihitung sekali.<span class=\"psMatrix\"><span>●</span><span>■</span><span>◆</span><span>◆</span><span>●</span><span>▲</span><span>■</span><span>◆</span><span>●</span></span>",
   "options": [
    "4",
    "3",
    "2",
    "5"
   ],
   "key": 1,
   "reason": "Baca empat sudut dan pusat saja. Urut dari kiri atas, kanan atas, tengah, kiri bawah, dan kanan bawah diperoleh ● ◆ ● ■ ●.",
   "group": "space9"
  },
  {
   "topic": 3,
   "prompt": "Berapa kali simbol ■ muncul pada dua diagonal utama? Kotak pusat hanya dihitung sekali.<span class=\"psMatrix\"><span>■</span><span>▲</span><span>●</span><span>●</span><span>▲</span><span>◆</span><span>▲</span><span>●</span><span>◆</span></span>",
   "options": [
    "1",
    "4",
    "3",
    "2"
   ],
   "key": 0,
   "reason": "Baca empat sudut dan pusat saja. Urut dari kiri atas, kanan atas, tengah, kiri bawah, dan kanan bawah diperoleh ■ ● ▲ ▲ ◆.",
   "group": "space9"
  },
  {
   "topic": 3,
   "prompt": "Berapa kali simbol ◆ muncul pada dua diagonal utama? Kotak pusat hanya dihitung sekali.<span class=\"psMatrix\"><span>◆</span><span>■</span><span>◆</span><span>●</span><span>◆</span><span>▲</span><span>◆</span><span>●</span><span>◆</span></span>",
   "options": [
    "4",
    "3",
    "2",
    "5"
   ],
   "key": 3,
   "reason": "Baca empat sudut dan pusat saja. Urut dari kiri atas, kanan atas, tengah, kiri bawah, dan kanan bawah diperoleh ◆ ◆ ◆ ◆ ◆.",
   "group": "space9"
  },
  {
   "topic": 3,
   "prompt": "Urutan dua panah di setiap kotak mengikuti pola yang sama dari kiri ke kanan. Lengkapi kotak kosong.<span class=\"psMatrix\"><span>→→</span><span>↓↑</span><span>←←</span><span>↓↑</span><span>←←</span><span>↑↓</span><span>←←</span><span>↑↓</span><span>?</span></span>",
   "options": [
    "↑↓",
    "←←",
    "→→",
    "↓↑"
   ],
   "key": 2,
   "reason": "Panah pertama berputar 90° ke kanan dan panah kedua 90° ke kiri di tiap langkah. Dari ↑↓ diperoleh →→.",
   "group": "space10"
  },
  {
   "topic": 3,
   "prompt": "Urutan dua panah di setiap kotak mengikuti pola yang sama dari kiri ke kanan. Lengkapi kotak kosong.<span class=\"psMatrix\"><span>↓↓</span><span>←→</span><span>↑↑</span><span>←→</span><span>↑↑</span><span>→←</span><span>↑↑</span><span>→←</span><span>?</span></span>",
   "options": [
    "↑↑",
    "↓↓",
    "→←",
    "←→"
   ],
   "key": 1,
   "reason": "Panah pertama berputar 90° ke kanan dan panah kedua 90° ke kiri di tiap langkah. Dari →← diperoleh ↓↓.",
   "group": "space10"
  },
  {
   "topic": 3,
   "prompt": "Urutan dua panah di setiap kotak mengikuti pola yang sama dari kiri ke kanan. Lengkapi kotak kosong.<span class=\"psMatrix\"><span>↑↑</span><span>→←</span><span>↓↓</span><span>→←</span><span>↓↓</span><span>←→</span><span>↓↓</span><span>←→</span><span>?</span></span>",
   "options": [
    "←→",
    "↓↓",
    "↑↑",
    "→←"
   ],
   "key": 2,
   "reason": "Panah pertama berputar 90° ke kanan dan panah kedua 90° ke kiri di tiap langkah. Dari ←→ diperoleh ↑↑.",
   "group": "space10"
  },
  {
   "topic": 3,
   "prompt": "Sebuah lantai persegi terdiri dari 5 × 5 ubin. Hanya ubin pada bingkai terluar yang diwarnai. Berapa ubin berwarna?",
   "options": [
    "20",
    "18",
    "12",
    "16"
   ],
   "key": 3,
   "reason": "Bagian dalam berukuran 3 × 3. Dari 25 ubin, kurangi 9 ubin dalam agar sudut tidak dihitung dua kali.",
   "group": "space11"
  },
  {
   "topic": 3,
   "prompt": "Sebuah lantai persegi terdiri dari 7 × 7 ubin. Hanya ubin pada bingkai terluar yang diwarnai. Berapa ubin berwarna?",
   "options": [
    "20",
    "26",
    "24",
    "28"
   ],
   "key": 2,
   "reason": "Bagian dalam berukuran 5 × 5. Dari 49 ubin, kurangi 25 ubin dalam agar sudut tidak dihitung dua kali.",
   "group": "space11"
  },
  {
   "topic": 3,
   "prompt": "Sebuah lantai persegi terdiri dari 6 × 6 ubin. Hanya ubin pada bingkai terluar yang diwarnai. Berapa ubin berwarna?",
   "options": [
    "22",
    "24",
    "20",
    "16"
   ],
   "key": 2,
   "reason": "Bagian dalam berukuran 4 × 4. Dari 36 ubin, kurangi 16 ubin dalam agar sudut tidak dihitung dua kali.",
   "group": "space11"
  }
 ],
 [
  {
   "topic": 4,
   "prompt": "Saya memeriksa ulang kode saat antrean mulai panjang.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketelitian saat terdesak. Ingat kapan kamu terakhir mengecek angka di bawah tekanan. Bagian mana yang paling rawan terlewat?",
   "group": "work0"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta penjelasan ketika instruksi terasa ambigu.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Komunikasi. Coba rumuskan satu pertanyaan singkat yang bisa memperjelas tugas sebelum kamu mulai.",
   "group": "work1"
  },
  {
   "topic": 4,
   "prompt": "Saat menerima koreksi, saya langsung membela keputusan saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Respons terhadap masukan. Ingat satu koreksi terakhir. Bagaimana kamu memastikan bahwa kamu memahami maksud pemberi masukan?",
   "group": "work2"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi tahu rekan ketika pekerjaan saya berpotensi terlambat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koordinasi. Pikirkan kapan rekan perlu diberi kabar dan informasi apa yang mereka butuhkan untuk menyesuaikan rencana.",
   "group": "work3"
  },
  {
   "topic": 4,
   "prompt": "Setelah terganggu, saya sulit kembali ke langkah terakhir pekerjaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan fokus. Coba ingat gangguan terakhir. Apakah menandai langkah yang sudah selesai bisa membantumu melanjutkan pekerjaan?",
   "group": "work4"
  },
  {
   "topic": 4,
   "prompt": "Saya mencatat kekeliruan yang saya buat meski sudah diperbaiki.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Ingat kesalahan yang pernah berulang. Catatan singkat apa yang bisa membantumu mencegahnya?",
   "group": "work5"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya mengelompokkan dokumen yang mirip sebelum memeriksanya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Penataan pekerjaan. Ingat pekerjaan dengan banyak berkas. Apa yang kamu jadikan dasar untuk mengelompokkannya?",
   "group": "work6"
  },
  {
   "topic": 4,
   "prompt": "Ketika harus menunggu konfirmasi, saya beralih ke tugas yang dapat dikerjakan sendiri.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pemanfaatan waktu. Bagaimana kamu kembali ke tugas awal setelah konfirmasi datang?",
   "group": "work7"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa lebih tenang saat urutan pemeriksaan ditetapkan sejak awal.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kebutuhan akan struktur. Kapan urutan tetap membantumu dan kapan kamu perlu menyesuaikannya?",
   "group": "work8"
  },
  {
   "topic": 4,
   "prompt": "Saat bertugas bersama orang baru, saya biasanya memulai percakapan pembagian pekerjaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Inisiatif. Siapa yang membuka pembicaraan tentang pembagian tugas di kelompok terakhirmu?",
   "group": "work9"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menunggu sampai rapat selesai untuk mengajukan pertanyaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Waktu berkomunikasi. Apa yang biasanya kamu pertimbangkan sebelum bertanya di tengah diskusi?",
   "group": "work10"
  },
  {
   "topic": 4,
   "prompt": "Ketika mengejar tenggat, perhatian saya mudah terpusat pada jumlah pekerjaan yang selesai.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Orientasi hasil. Bagaimana kamu menilai mutu pekerjaan ketika batas waktu mendekat?",
   "group": "work11"
  },
  {
   "topic": 4,
   "prompt": "Jika ada perubahan kecil pada formulir, saya lebih dulu membandingkannya dengan versi lama.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Adaptasi prosedur. Bagian apa yang paling sering berubah dan bagaimana kamu mengetahuinya?",
   "group": "work12"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa nyaman menyampaikan perkiraan waktu meski hasil akhir belum pasti.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Komunikasi ketidakpastian. Bagaimana kamu menjelaskan bahwa waktu tersebut masih berupa perkiraan?",
   "group": "work13"
  },
  {
   "topic": 4,
   "prompt": "Saya membutuhkan suasana yang tenang ketika menyalin deretan angka.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Lingkungan kerja. Ingat pekerjaan di tempat ramai. Apa yang terjadi pada kecepatan dan ketelitianmu?",
   "group": "work14"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung mengambil alih tugas rekan ketika cara kerjanya berbeda dari cara saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian tanggung jawab. Ingat kapan perbedaan cara kerja memengaruhi hasil dan kapan hasilnya tetap sama.",
   "group": "work15"
  },
  {
   "topic": 4,
   "prompt": "Saya sering mengingat kembali percakapan yang tegang setelah jam kerja berakhir.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan pengalaman. Apa yang biasanya membantumu kembali fokus pada kegiatan berikutnya?",
   "group": "work16"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih mudah memahami arahan melalui contoh daripada penjelasan lisan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Cara belajar. Pikirkan satu prosedur yang baru kamu pelajari. Bagian mana yang membutuhkan contoh?",
   "group": "work17"
  },
  {
   "topic": 4,
   "prompt": "Saya membandingkan hasil hitung saya dengan rekan sebelum menyampaikan angka akhir.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pemeriksaan silang. Bagaimana kamu dan rekan menangani hasil hitung yang berbeda?",
   "group": "work18"
  },
  {
   "topic": 4,
   "prompt": "Saya agak sulit mengubah pendapat setelah menyampaikan kesimpulan kepada tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keterbukaan pada bukti. Kapan terakhir kali informasi baru membuatmu memperbarui kesimpulan?",
   "group": "work19"
  },
  {
   "topic": 4,
   "prompt": "Saya suka memecah pekerjaan panjang menjadi beberapa target kecil.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perencanaan. Bandingkan tempo kerjamu ketika ada dan tidak ada target antara.",
   "group": "work20"
  },
  {
   "topic": 4,
   "prompt": "Ketika diminta menjelaskan aturan yang sama berulang kali, jawaban saya cenderung makin singkat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kesabaran dalam pelayanan. Bagaimana kamu mengenali bahwa orang terakhir sudah menerima informasi yang cukup?",
   "group": "work21"
  },
  {
   "topic": 4,
   "prompt": "Saat menerima informasi sensitif, saya memikirkan siapa saja yang memerlukan informasi itu.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kehati-hatian. Pikirkan situasi tanpa menyebut data pribadi. Apa dasar pemilihan penerima informasimu?",
   "group": "work22"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih suka menerima umpan balik secara tertulis.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Penerimaan umpan balik. Format masukan seperti apa yang paling mudah kamu tindak lanjuti?",
   "group": "work23"
  },
  {
   "topic": 4,
   "prompt": "Ketika melakukan tugas rutin, pikiran saya sering beralih pada pekerjaan berikutnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Konsentrasi. Ingat tanda pertama ketika perhatianmu mulai teralihkan. Apa yang kamu lakukan saat itu?",
   "group": "work24"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa perlu menanyakan kembali prioritas ketika dua orang memberi tugas bersamaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Penetapan prioritas. Bagaimana kamu menjelaskan keterbatasan waktu kepada kedua pihak?",
   "group": "work25"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya mengingatkan rekan sebelum batas waktu bersama terlewati.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koordinasi waktu. Ingat cara dan waktu kamu menyampaikan pengingat terakhir.",
   "group": "work26"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih nyaman bekerja di belakang layar daripada menjelaskan hasil kepada orang banyak.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Preferensi peran. Apa yang membantumu ketika pekerjaan memerlukan penjelasan di depan kelompok?",
   "group": "work27"
  },
  {
   "topic": 4,
   "prompt": "Ketika ditanya hal yang belum saya pahami, saya merasa perlu segera memberi jawaban.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Respons terhadap ketidakpastian. Apa yang kamu lakukan ketika perlu memeriksa informasi sebelum menjawab?",
   "group": "work28"
  },
  {
   "topic": 4,
   "prompt": "Setelah jeda, saya biasanya membaca ulang catatan terakhir sebelum melanjutkan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kesinambungan kerja. Pikirkan bagaimana kamu menentukan titik mulai setelah pergantian kegiatan.",
   "group": "work29"
  },
  {
   "topic": 4,
   "prompt": "Saya menyukai tugas yang mengharuskan saya mencari penyebab selisih kecil.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketertarikan pada rincian. Apa yang membuatmu tetap tertarik atau cepat lelah saat menelusuri perbedaan kecil?",
   "group": "work30"
  },
  {
   "topic": 4,
   "prompt": "Saya mudah merasa terburu-buru ketika seseorang mengamati pekerjaan saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Respons terhadap pengamatan. Bandingkan caramu bekerja sendiri dan saat didampingi orang lain.",
   "group": "work31"
  },
  {
   "topic": 4,
   "prompt": "Saya terbiasa mengajak anggota tim yang pendiam untuk menyampaikan pendapatnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelibatan rekan. Bagaimana kamu memberi ruang bagi pendapat berbeda tanpa memaksa orang berbicara?",
   "group": "work32"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menyelesaikan satu jenis pekerjaan dalam jumlah banyak sebelum beralih ke jenis lain.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengaturan alur kerja. Apa dampak mengerjakan tugas sejenis sekaligus terhadap fokus dan antrean tugas lain?",
   "group": "work33"
  },
  {
   "topic": 4,
   "prompt": "Saat penjelasan saya disalahpahami, saya cenderung mengulang kalimat yang sama.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Penyesuaian komunikasi. Coba ingat kapan contoh konkret lebih membantu daripada mengulang penjelasan.",
   "group": "work34"
  },
  {
   "topic": 4,
   "prompt": "Saya sering membandingkan waktu yang saya perlukan dengan rencana awal.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pemantauan diri. Kegiatan apa yang biasanya paling meleset dari perkiraanmu?",
   "group": "work35"
  },
  {
   "topic": 4,
   "prompt": "Ketika usulan tidak dipakai, saya tetap tertarik mengetahui alasan pilihan tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Respons terhadap keputusan. Bagaimana keputusan terakhir tim memengaruhi kontribusimu setelahnya?",
   "group": "work36"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung memikirkan masalah yang baru muncul sebelum merampungkan catatan pekerjaan sebelumnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Peralihan perhatian. Ingat satu gangguan mendadak. Bagaimana kamu memastikan catatan sebelumnya tetap utuh?",
   "group": "work37"
  },
  {
   "topic": 4,
   "prompt": "Saat pergantian giliran, saya cenderung menyampaikan pekerjaan tertunda secara lisan saja.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Ingat proses serah terima terakhir. Informasi apa yang mungkin sulit diingat rekan setelah beberapa jam?",
   "group": "work38"
  },
  {
   "topic": 4,
   "prompt": "Ketika ada dua catatan yang berbeda, saya bisa menunda kesimpulan sampai sumbernya jelas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengambilan keputusan. Pikirkan satu kejadian saat data yang kamu pegang bertentangan. Apa yang kamu cek lebih dahulu?",
   "group": "work39"
  },
  {
   "topic": 4,
   "prompt": "Saat orang di depan saya mulai meninggikan suara, tempo bicara saya ikut meningkat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan emosi. Ingat peristiwa terakhir ketika lawan bicaramu tidak sabar. Apa dampak responsmu pada percakapan berikutnya?",
   "group": "work40"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih nyaman meminta pendapat rekan sebelum menyampaikan temuan yang belum lengkap.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kerja sama. Coba ingat satu temuan yang masih meragukan. Kapan masukan rekan membantu dan kapan kamu perlu meneruskannya sendiri?",
   "group": "work41"
  },
  {
   "topic": 4,
   "prompt": "Saya mudah kehilangan fokus ketika harus membandingkan banyak nomor yang serupa.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perhatian berkelanjutan. Lihat kapan kesalahan mulai meningkat pada latihan terakhir. Apa yang berubah saat itu?",
   "group": "work42"
  },
  {
   "topic": 4,
   "prompt": "Ketika rekan dekat meminta perlakuan khusus, saya merasa sulit menolak secara langsung.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas profesional. Ingat bagaimana kamu menyampaikan batas kepada seseorang yang kamu kenal baik.",
   "group": "work43"
  },
  {
   "topic": 4,
   "prompt": "Saat urutan prioritas berubah, saya perlu waktu untuk menyesuaikan cara kerja.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Adaptasi. Coba ceritakan perubahan tugas terakhir dan langkah pertama yang kamu ambil.",
   "group": "work44"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya menjelaskan ulang instruksi dengan kata-kata sendiri sebelum mulai bekerja dalam tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pemahaman bersama. Ingat satu instruksi yang ditafsirkan berbeda oleh anggota tim. Apa yang membantu menyamakan pemahaman?",
   "group": "work45"
  },
  {
   "topic": 4,
   "prompt": "Ketika target waktu semakin dekat, saya lebih sering berpindah tugas sebelum menyelesaikan tugas pertama.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengaturan tempo. Ingat tugas yang memiliki tenggat bersamaan. Bagaimana kamu menandai bagian yang belum selesai?",
   "group": "work46"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih suka menyelesaikan persoalan yang sulit sendiri sebelum meminta bantuan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Pikirkan batas waktu atau kondisi yang membuatmu memutuskan untuk mencari bantuan.",
   "group": "work47"
  },
  {
   "topic": 4,
   "prompt": "Saya mudah mengingat bagian pekerjaan yang belum selesai meski tidak mencatatnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengorganisasian. Bandingkan ingatanmu dengan daftar pekerjaan nyata pada hari yang sibuk. Apa yang sempat luput?",
   "group": "work48"
  },
  {
   "topic": 4,
   "prompt": "Ketika saya menemukan kesalahan pada pekerjaan rekan yang lebih senior, saya ragu membahasnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Komunikasi tim. Ingat situasi ketika kamu berbeda pendapat dengan orang yang lebih berpengalaman. Apa yang membuat diskusi mudah atau sulit?",
   "group": "work49"
  }
 ]
];
