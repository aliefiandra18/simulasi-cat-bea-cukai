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
  },
  {
   "topic": 0,
   "prompt": "Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?<span class=\"sampleCode\">1. T4X6X2T\n2. T4X6X4T\n3. T4X6X4M\n4. T2X3X6T</span>",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "key": 1,
   "reason": "Baris 2. Kode T4X6X4T simetris terhadap angka tengah 6. Periksa pasangan karakter dari kedua ujung.",
   "group": "plus-0-0"
  },
  {
   "topic": 0,
   "prompt": "Di setiap baris, nomor kanan seharusnya lebih besar 2 dari nomor kiri. Mana yang menyimpang?<span class=\"sampleCode\">1. 331  |  333\n2. 348  |  351\n3. 365  |  367\n4. 382  |  384</span>",
   "options": [
    "1",
    "4",
    "3",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Selisihnya 3, sedangkan selisih yang diminta 2.",
   "group": "plus-0-1"
  },
  {
   "topic": 0,
   "prompt": "Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai XT?<span class=\"sampleCode\">TT XX XT TX XT\nXT XT TX XT XT</span>",
   "options": [
    "2",
    "3",
    "1",
    "4"
   ],
   "key": 0,
   "reason": "Cari pasangan tercetak TX pada urutan ke-4, 8. Ada 2 pasangan.",
   "group": "plus-0-2"
  },
  {
   "topic": 0,
   "prompt": "Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.<span class=\"sampleCode\">X6 T4 R2 T5 M3 K7\nX4 T6 R2 T5 M3 K7</span>",
   "options": [
    "4 dan 5",
    "2 dan 3",
    "5 dan 6",
    "1 dan 2"
   ],
   "key": 3,
   "reason": "Angka 6 dan 4 bertukar di posisi 1 dan 2.",
   "group": "plus-0-3"
  },
  {
   "topic": 0,
   "prompt": "Semua pencatatan seharusnya berlangsung tepat 12 menit. Baris mana yang tidak sesuai?<span class=\"sampleCode\">1. 06.11 – 06.23\n2. 07.12 – 07.22\n3. 08.13 – 08.25\n4. 09.14 – 09.26</span>",
   "options": [
    "1",
    "4",
    "2",
    "3"
   ],
   "key": 2,
   "reason": "Baris 2. Waktu akhir dikurangi awal menghasilkan 10 menit, kurang 2 menit.",
   "group": "plus-0-4"
  },
  {
   "topic": 0,
   "prompt": "Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-3?<span class=\"sampleCode\">T K M R X R K T M T X X</span>",
   "options": [
    "R",
    "X",
    "K",
    "M"
   ],
   "key": 3,
   "reason": "Urutannya K K M M R R T T T X X X. Posisi ke-3 berisi M.",
   "group": "plus-0-5"
  },
  {
   "topic": 0,
   "prompt": "Setiap baris wajib memuat masing-masing huruf T, X, R, dan M tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. TXRM\n2. XMRM\n3. RTMX\n4. MRXT</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 0,
   "reason": "Baris 2. Huruf M muncul dua kali dan T tidak ada.",
   "group": "plus-0-6"
  },
  {
   "topic": 0,
   "prompt": "Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?<span class=\"sampleCode\">325  0358  336\n402  380  347\n369  391  314</span>",
   "options": [
    "402",
    "380",
    "336",
    "325"
   ],
   "key": 2,
   "reason": "Penanda 0358 berada pada urutan ke-2. Nomor sesudahnya ialah 336.",
   "group": "plus-0-7"
  },
  {
   "topic": 0,
   "prompt": "Baca label T-754326-X. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.",
   "options": [
    "X-623475-T",
    "X-754326-T",
    "X-623457-T",
    "T-623457-X"
   ],
   "key": 2,
   "reason": "Awalan menjadi X, urutan terbalik adalah 623457, dan akhiran menjadi T.",
   "group": "plus-0-8"
  },
  {
   "topic": 0,
   "prompt": "Hitung semua label yang hurufnya T sekaligus angkanya bukan 6.<span class=\"sampleCode\">T4 X6 T6 T6\nX4 T6 T6 T6\nT6 T4 T6 T4</span>",
   "options": [
    "2",
    "5",
    "4",
    "3"
   ],
   "key": 3,
   "reason": "Hanya T4 yang memenuhi kedua syarat. Letaknya pada nomor 1, 10, 12.",
   "group": "plus-0-9"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?<span class=\"sampleCode\">1. M6T4T6M\n2. M6T4R6M\n3. M6T4T6K\n4. M8T1T4M</span>",
   "options": [
    "4",
    "3",
    "1",
    "2"
   ],
   "key": 2,
   "reason": "Baris 1. Kode M6T4T6M simetris terhadap angka tengah 4. Periksa pasangan karakter dari kedua ujung.",
   "group": "plus-0-0"
  },
  {
   "topic": 0,
   "prompt": "Di setiap baris, nomor kanan seharusnya lebih besar 3 dari nomor kiri. Mana yang menyimpang?<span class=\"sampleCode\">1. 414  |  418\n2. 431  |  434\n3. 448  |  451\n4. 465  |  468</span>",
   "options": [
    "3",
    "4",
    "2",
    "1"
   ],
   "key": 3,
   "reason": "Baris 1. Selisihnya 4, sedangkan selisih yang diminta 3.",
   "group": "plus-0-1"
  },
  {
   "topic": 0,
   "prompt": "Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai TM?<span class=\"sampleCode\">TM TM TT MT MT\nTM MM TM MT TM</span>",
   "options": [
    "4",
    "5",
    "3",
    "2"
   ],
   "key": 2,
   "reason": "Cari pasangan tercetak MT pada urutan ke-4, 5, 9. Ada 3 pasangan.",
   "group": "plus-0-2"
  },
  {
   "topic": 0,
   "prompt": "Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.<span class=\"sampleCode\">M2 M6 S3 R8 K1 T4\nM2 M3 S6 R8 K1 T4</span>",
   "options": [
    "4 dan 5",
    "2 dan 3",
    "3 dan 4",
    "1 dan 2"
   ],
   "key": 1,
   "reason": "Angka 6 dan 3 bertukar di posisi 2 dan 3.",
   "group": "plus-0-3"
  },
  {
   "topic": 0,
   "prompt": "Semua pencatatan seharusnya berlangsung tepat 15 menit. Baris mana yang tidak sesuai?<span class=\"sampleCode\">1. 06.11 – 06.24\n2. 07.12 – 07.27\n3. 08.13 – 08.28\n4. 09.14 – 09.29</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 3,
   "reason": "Baris 1. Waktu akhir dikurangi awal menghasilkan 13 menit, kurang 2 menit.",
   "group": "plus-0-4"
  },
  {
   "topic": 0,
   "prompt": "Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-4?<span class=\"sampleCode\">M M K S R T T T S K M R</span>",
   "options": [
    "M",
    "T",
    "R",
    "K"
   ],
   "key": 0,
   "reason": "Urutannya K K M M M R R S S T T T. Posisi ke-4 berisi M.",
   "group": "plus-0-5"
  },
  {
   "topic": 0,
   "prompt": "Setiap baris wajib memuat masing-masing huruf M, T, R, dan K tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. MTRT\n2. TKRM\n3. RMKT\n4. KRTM</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Huruf T muncul dua kali dan K tidak ada.",
   "group": "plus-0-6"
  },
  {
   "topic": 0,
   "prompt": "Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?<span class=\"sampleCode\">463  474  419\n0430  452  397\n485  441  408</span>",
   "options": [
    "485",
    "452",
    "419",
    "397"
   ],
   "key": 1,
   "reason": "Penanda 0430 berada pada urutan ke-4. Nomor sesudahnya ialah 452.",
   "group": "plus-0-7"
  },
  {
   "topic": 0,
   "prompt": "Baca label M-426813-T. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.",
   "options": [
    "T-318642-M",
    "M-318624-T",
    "T-426813-M",
    "T-318624-M"
   ],
   "key": 3,
   "reason": "Awalan menjadi T, urutan terbalik adalah 318624, dan akhiran menjadi M.",
   "group": "plus-0-8"
  },
  {
   "topic": 0,
   "prompt": "Hitung semua label yang hurufnya M sekaligus angkanya bukan 4.<span class=\"sampleCode\">M6 M4 M4 M6\nT6 M4 M4 M6\nM4 M6 M4 T4</span>",
   "options": [
    "3",
    "4",
    "6",
    "5"
   ],
   "key": 1,
   "reason": "Hanya M6 yang memenuhi kedua syarat. Letaknya pada nomor 1, 4, 8, 10.",
   "group": "plus-0-9"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?<span class=\"sampleCode\">1. S2K7K9S\n2. S2K7K2S\n3. S2K7K2T\n4. S9K6K7S</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 1,
   "reason": "Baris 2. Kode S2K7K2S simetris terhadap angka tengah 7. Periksa pasangan karakter dari kedua ujung.",
   "group": "plus-0-0"
  },
  {
   "topic": 0,
   "prompt": "Di setiap baris, nomor kanan seharusnya lebih besar 4 dari nomor kiri. Mana yang menyimpang?<span class=\"sampleCode\">1. 497  |  501\n2. 514  |  519\n3. 531  |  535\n4. 548  |  552</span>",
   "options": [
    "3",
    "4",
    "1",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Selisihnya 5, sedangkan selisih yang diminta 4.",
   "group": "plus-0-1"
  },
  {
   "topic": 0,
   "prompt": "Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai KS?<span class=\"sampleCode\">KS KK SK SS KS\nKS SK SK SK KS</span>",
   "options": [
    "4",
    "3",
    "5",
    "6"
   ],
   "key": 0,
   "reason": "Cari pasangan tercetak SK pada urutan ke-3, 7, 8, 9. Ada 4 pasangan.",
   "group": "plus-0-2"
  },
  {
   "topic": 0,
   "prompt": "Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.<span class=\"sampleCode\">V3 S5 K7 X9 T6 S2\nV3 S5 K9 X7 T6 S2</span>",
   "options": [
    "1 dan 2",
    "4 dan 5",
    "3 dan 4",
    "5 dan 6"
   ],
   "key": 2,
   "reason": "Angka 7 dan 9 bertukar di posisi 3 dan 4.",
   "group": "plus-0-3"
  },
  {
   "topic": 0,
   "prompt": "Semua pencatatan seharusnya berlangsung tepat 18 menit. Baris mana yang tidak sesuai?<span class=\"sampleCode\">1. 06.11 – 06.29\n2. 07.12 – 07.28\n3. 08.13 – 08.31\n4. 09.14 – 09.32</span>",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "key": 1,
   "reason": "Baris 2. Waktu akhir dikurangi awal menghasilkan 16 menit, kurang 2 menit.",
   "group": "plus-0-4"
  },
  {
   "topic": 0,
   "prompt": "Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-5?<span class=\"sampleCode\">K V S X V S T T K X S K</span>",
   "options": [
    "V",
    "S",
    "X",
    "T"
   ],
   "key": 1,
   "reason": "Urutannya K K K S S S T T V V X X. Posisi ke-5 berisi S.",
   "group": "plus-0-5"
  },
  {
   "topic": 0,
   "prompt": "Setiap baris wajib memuat masing-masing huruf S, K, X, dan T tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. SKXT\n2. KTXT\n3. XSTK\n4. TXKS</span>",
   "options": [
    "4",
    "2",
    "3",
    "1"
   ],
   "key": 1,
   "reason": "Baris 2. Huruf T muncul dua kali dan S tidak ada.",
   "group": "plus-0-6"
  },
  {
   "topic": 0,
   "prompt": "Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?<span class=\"sampleCode\">524  546  568\n513  535  0491\n480  557  502</span>",
   "options": [
    "535",
    "557",
    "480",
    "502"
   ],
   "key": 2,
   "reason": "Penanda 0491 berada pada urutan ke-6. Nomor sesudahnya ialah 480.",
   "group": "plus-0-7"
  },
  {
   "topic": 0,
   "prompt": "Baca label S-257396-K. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.",
   "options": [
    "K-693725-S",
    "K-693752-S",
    "S-693752-K",
    "K-257396-S"
   ],
   "key": 1,
   "reason": "Awalan menjadi K, urutan terbalik adalah 693752, dan akhiran menjadi S.",
   "group": "plus-0-8"
  },
  {
   "topic": 0,
   "prompt": "Hitung semua label yang hurufnya S sekaligus angkanya bukan 7.<span class=\"sampleCode\">S2 K7 S7 S7\nS2 S2 S7 S7\nS2 K2 S2 S7</span>",
   "options": [
    "5",
    "7",
    "6",
    "4"
   ],
   "key": 0,
   "reason": "Hanya S2 yang memenuhi kedua syarat. Letaknya pada nomor 1, 5, 6, 9, 11.",
   "group": "plus-0-9"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?<span class=\"sampleCode\">1. R1M3M8R\n2. R1M3M1R\n3. R1M3M1K\n4. R8M7M3R</span>",
   "options": [
    "3",
    "1",
    "4",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Kode R1M3M1R simetris terhadap angka tengah 3. Periksa pasangan karakter dari kedua ujung.",
   "group": "plus-0-0"
  },
  {
   "topic": 0,
   "prompt": "Di setiap baris, nomor kanan seharusnya lebih besar 5 dari nomor kiri. Mana yang menyimpang?<span class=\"sampleCode\">1. 580  |  585\n2. 597  |  603\n3. 614  |  619\n4. 631  |  636</span>",
   "options": [
    "3",
    "4",
    "1",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Selisihnya 6, sedangkan selisih yang diminta 5.",
   "group": "plus-0-1"
  },
  {
   "topic": 0,
   "prompt": "Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai MR?<span class=\"sampleCode\">RM MR RR RM MR\nRM MR RM MM RM</span>",
   "options": [
    "4",
    "6",
    "7",
    "5"
   ],
   "key": 3,
   "reason": "Cari pasangan tercetak RM pada urutan ke-1, 4, 6, 8, 10. Ada 5 pasangan.",
   "group": "plus-0-2"
  },
  {
   "topic": 0,
   "prompt": "Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.<span class=\"sampleCode\">R2 M3 V4 K7 R1 X8\nR2 M3 V4 K1 R7 X8</span>",
   "options": [
    "1 dan 2",
    "4 dan 5",
    "3 dan 4",
    "5 dan 6"
   ],
   "key": 1,
   "reason": "Angka 7 dan 1 bertukar di posisi 4 dan 5.",
   "group": "plus-0-3"
  },
  {
   "topic": 0,
   "prompt": "Semua pencatatan seharusnya berlangsung tepat 21 menit. Baris mana yang tidak sesuai?<span class=\"sampleCode\">1. 06.11 – 06.32\n2. 07.12 – 07.31\n3. 08.13 – 08.34\n4. 09.14 – 09.35</span>",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "key": 0,
   "reason": "Baris 2. Waktu akhir dikurangi awal menghasilkan 19 menit, kurang 2 menit.",
   "group": "plus-0-4"
  },
  {
   "topic": 0,
   "prompt": "Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-6?<span class=\"sampleCode\">M R M V M R X V K K R X</span>",
   "options": [
    "R",
    "X",
    "K",
    "M"
   ],
   "key": 0,
   "reason": "Urutannya K K M M M R R R V V X X. Posisi ke-6 berisi R.",
   "group": "plus-0-5"
  },
  {
   "topic": 0,
   "prompt": "Setiap baris wajib memuat masing-masing huruf R, M, X, dan K tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. RMXK\n2. MKXK\n3. XRKM\n4. KXMR</span>",
   "options": [
    "2",
    "1",
    "4",
    "3"
   ],
   "key": 0,
   "reason": "Baris 2. Huruf K muncul dua kali dan R tidak ada.",
   "group": "plus-0-6"
  },
  {
   "topic": 0,
   "prompt": "Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?<span class=\"sampleCode\">651  607  629\n596  618  563\n574  0585  640</span>",
   "options": [
    "640",
    "574",
    "607",
    "651"
   ],
   "key": 0,
   "reason": "Penanda 0585 berada pada urutan ke-8. Nomor sesudahnya ialah 640.",
   "group": "plus-0-7"
  },
  {
   "topic": 0,
   "prompt": "Baca label R-273481-M. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.",
   "options": [
    "M-273481-R",
    "M-184327-R",
    "M-184372-R",
    "R-184372-M"
   ],
   "key": 2,
   "reason": "Awalan menjadi M, urutan terbalik adalah 184372, dan akhiran menjadi R.",
   "group": "plus-0-8"
  },
  {
   "topic": 0,
   "prompt": "Hitung semua label yang hurufnya R sekaligus angkanya bukan 3.<span class=\"sampleCode\">M1 R1 R3 R1\nR3 R1 R1 R3\nR3 M3 R1 R1</span>",
   "options": [
    "8",
    "6",
    "7",
    "5"
   ],
   "key": 1,
   "reason": "Hanya R1 yang memenuhi kedua syarat. Letaknya pada nomor 2, 4, 6, 7, 11, 12.",
   "group": "plus-0-9"
  },
  {
   "topic": 0,
   "prompt": "Hanya satu kode yang tetap sama jika seluruh karakternya dibaca dari belakang. Baris mana?<span class=\"sampleCode\">1. V5T9T5V\n2. V5T9R5V\n3. V5T9T5K\n4. V2T4T9V</span>",
   "options": [
    "1",
    "3",
    "4",
    "2"
   ],
   "key": 0,
   "reason": "Baris 1. Kode V5T9T5V simetris terhadap angka tengah 9. Periksa pasangan karakter dari kedua ujung.",
   "group": "plus-0-0"
  },
  {
   "topic": 0,
   "prompt": "Di setiap baris, nomor kanan seharusnya lebih besar 6 dari nomor kiri. Mana yang menyimpang?<span class=\"sampleCode\">1. 663  |  670\n2. 680  |  686\n3. 697  |  703\n4. 714  |  720</span>",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "key": 2,
   "reason": "Baris 1. Selisihnya 7, sedangkan selisih yang diminta 6.",
   "group": "plus-0-1"
  },
  {
   "topic": 0,
   "prompt": "Setiap pasangan dibaca dari kanan ke kiri tanpa menukar letak antarpasangan. Berapa yang terbaca sebagai TV?<span class=\"sampleCode\">VV VT TV TV VT\nVT TT VT VT VT</span>",
   "options": [
    "8",
    "6",
    "7",
    "5"
   ],
   "key": 1,
   "reason": "Cari pasangan tercetak VT pada urutan ke-2, 5, 6, 8, 9, 10. Ada 6 pasangan.",
   "group": "plus-0-2"
  },
  {
   "topic": 0,
   "prompt": "Dua angka bertukar posisi dari baris atas ke bawah. Huruf tetap. Tentukan kedua posisi dari kiri.<span class=\"sampleCode\">T9 R2 V8 S6 V5 K4\nT9 R2 V8 S6 V4 K5</span>",
   "options": [
    "2 dan 3",
    "5 dan 6",
    "3 dan 4",
    "1 dan 2"
   ],
   "key": 1,
   "reason": "Angka 5 dan 4 bertukar di posisi 5 dan 6.",
   "group": "plus-0-3"
  },
  {
   "topic": 0,
   "prompt": "Semua pencatatan seharusnya berlangsung tepat 24 menit. Baris mana yang tidak sesuai?<span class=\"sampleCode\">1. 06.11 – 06.33\n2. 07.12 – 07.36\n3. 08.13 – 08.37\n4. 09.14 – 09.38</span>",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "key": 1,
   "reason": "Baris 1. Waktu akhir dikurangi awal menghasilkan 22 menit, kurang 2 menit.",
   "group": "plus-0-4"
  },
  {
   "topic": 0,
   "prompt": "Urutkan huruf berikut menurut abjad, termasuk setiap pengulangan. Apa huruf ke-7?<span class=\"sampleCode\">K T K T R V V R S V T S</span>",
   "options": [
    "T",
    "S",
    "V",
    "K"
   ],
   "key": 0,
   "reason": "Urutannya K K R R S S T T T V V V. Posisi ke-7 berisi T.",
   "group": "plus-0-5"
  },
  {
   "topic": 0,
   "prompt": "Setiap baris wajib memuat masing-masing huruf V, T, R, dan K tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. VTRT\n2. TKRV\n3. RVKT\n4. KRTV</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Huruf T muncul dua kali dan K tidak ada.",
   "group": "plus-0-6"
  },
  {
   "topic": 0,
   "prompt": "Cari nomor dengan nol tambahan di depan. Berapa nilai yang tertera tepat setelahnya jika dibaca per baris dari kiri ke kanan, lalu kembali ke awal setelah akhir daftar?<span class=\"sampleCode\">0690  679  712\n668  701  646\n734  657  723</span>",
   "options": [
    "712",
    "679",
    "668",
    "723"
   ],
   "key": 1,
   "reason": "Penanda 0690 berada pada urutan ke-1. Nomor sesudahnya ialah 679.",
   "group": "plus-0-7"
  },
  {
   "topic": 0,
   "prompt": "Baca label V-428596-T. Tukar huruf di kedua ujung dan balik urutan angka. Pilih hasil tepat.",
   "options": [
    "T-695842-V",
    "T-695824-V",
    "T-428596-V",
    "V-695824-T"
   ],
   "key": 1,
   "reason": "Awalan menjadi T, urutan terbalik adalah 695824, dan akhiran menjadi V.",
   "group": "plus-0-8"
  },
  {
   "topic": 0,
   "prompt": "Hitung semua label yang hurufnya V sekaligus angkanya bukan 9.<span class=\"sampleCode\">V9 V5 V5 V5\nV5 T5 V5 V5\nV5 T9 V9 V9</span>",
   "options": [
    "8",
    "6",
    "9",
    "7"
   ],
   "key": 3,
   "reason": "Hanya V5 yang memenuhi kedua syarat. Letaknya pada nomor 2, 3, 4, 5, 7, 8, 9.",
   "group": "plus-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 190–194  |  5\n2. 210–215  |  6\n3. 230–236  |  7\n4. 250–257  |  7</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 3,
   "reason": "Baris 4. Jumlahnya 257 − 250 + 1 = 8. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. K31M9N / N9B13K\n2. K32M9N / N9M23K\n3. K33M9N / N9M33K\n4. K34M9N / N9M43K</span>",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Urutan yang benar dari belakang adalah N9M13K. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir T7? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">R5 T7 M9 B2\nT7 R5 K3 T7\nB2 T7 R5 K3</span>",
   "options": [
    "7",
    "8",
    "9",
    "6"
   ],
   "key": 0,
   "reason": "Kemunculan pertama di posisi 2, terakhir di posisi 10. Selisih posisi dikurangi satu menghasilkan 7.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 21 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 9.07 → 9.30\n2. 9.24 → 9.45\n3. 9.41 → 10.02\n4. 9.58 → 10.19</span>",
   "options": [
    "1",
    "2",
    "4",
    "3"
   ],
   "key": 0,
   "reason": "Baris 1. Dari 9.07 seharusnya menjadi 9.28. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">K-3-9-8-2-7-5-M</span>",
   "options": [
    "387",
    "327",
    "925",
    "385"
   ],
   "key": 0,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 3, 8, dan 7.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 10026 / 26171\n2. 10052 / 52172\n3. 10078 / 79173\n4. 10104 / 04174</span>",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "key": 3,
   "reason": "Baris 3. Kode kanan harus diawali 78, sesuai akhiran 10078.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">K3 R5 R5 K3 M9\nT7 M9 R5 M9 M9\nR5 T7 M9 T7</span>",
   "options": [
    "K3",
    "R5",
    "T7",
    "M9"
   ],
   "key": 0,
   "reason": "T7 muncul 3 kali, R5 muncul 4 kali, K3 muncul 2 kali, M9 muncul 5 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">T7  R5  K3  M9\nT7  R5  K3  M9\nT7  R5  K3  m9\nT7  R5  K3  M9</span>",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "key": 0,
   "reason": "Pada baris ketiga kolom 4, M9 berubah menjadi m9.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 7. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">170 184 191 198\n205 212 219 226</span>",
   "options": [
    "177",
    "176",
    "178",
    "184"
   ],
   "key": 0,
   "reason": "Di antara 170 dan 184 terdapat loncatan 14. Tambahkan 7 pada nomor pertama untuk memperoleh 177.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf K tepat dua kali dan angka 3 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. KM3K9N\n2. K9KN3M\n3. MKK3N3\n4. 3K9NMK</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 3,
   "reason": "Baris 3. Angka 3 muncul dua kali. Semua baris telah memuat dua huruf K.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 221–226  |  6\n2. 241–247  |  7\n3. 261–268  |  7\n4. 281–289  |  9</span>",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "key": 0,
   "reason": "Baris 3. Jumlahnya 268 − 261 + 1 = 8. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. E21S4D / D4V12E\n2. E22S4D / D4S22E\n3. E23S4D / D4S32E\n4. E24S4D / D4S42E</span>",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Urutan yang benar dari belakang adalah D4S12E. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir S4? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">T7 S4 G6 D3\nV5 T7 S4 S4\nD3 V5 T7 S4</span>",
   "options": [
    "8",
    "9",
    "10",
    "11"
   ],
   "key": 1,
   "reason": "Kemunculan pertama di posisi 2, terakhir di posisi 12. Selisih posisi dikurangi satu menghasilkan 9.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 22 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 9.20 → 9.42\n2. 9.37 → 10.01\n3. 9.54 → 10.16\n4. 10.11 → 10.33</span>",
   "options": [
    "2",
    "1",
    "4",
    "3"
   ],
   "key": 0,
   "reason": "Baris 2. Dari 9.37 seharusnya menjadi 9.59. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">E-2-4-3-5-6-7-S</span>",
   "options": [
    "236",
    "237",
    "457",
    "256"
   ],
   "key": 0,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 2, 3, dan 6.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 10745 / 45202\n2. 10771 / 72203\n3. 10797 / 97204\n4. 10823 / 23205</span>",
   "options": [
    "4",
    "3",
    "1",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Kode kanan harus diawali 71, sesuai akhiran 10771.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">E2 E2 S4 T7 E2\nE2 G6 T7 G6 E2\nS4 S4 G6 S4</span>",
   "options": [
    "G6",
    "E2",
    "T7",
    "S4"
   ],
   "key": 2,
   "reason": "T7 muncul 2 kali, S4 muncul 4 kali, E2 muncul 5 kali, G6 muncul 3 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">T7  S4  E2  G6\nT7  S4  E2  G6\nt7  S4  E2  G6\nT7  S4  E2  G6</span>",
   "options": [
    "3",
    "4",
    "2",
    "1"
   ],
   "key": 3,
   "reason": "Pada baris ketiga kolom 1, T7 berubah menjadi t7.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 9. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">201 210 228 237\n246 255 264 273</span>",
   "options": [
    "219",
    "218",
    "228",
    "220"
   ],
   "key": 0,
   "reason": "Di antara 210 dan 228 terdapat loncatan 18. Tambahkan 9 pada nomor pertama untuk memperoleh 219.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf E tepat dua kali dan angka 2 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. ES2E4D\n2. E4ED2S\n3. SEE2D2\n4. 2E4DSE</span>",
   "options": [
    "1",
    "2",
    "4",
    "3"
   ],
   "key": 3,
   "reason": "Baris 3. Angka 2 muncul dua kali. Semua baris telah memuat dua huruf E.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 252–258  |  7\n2. 272–279  |  7\n3. 292–300  |  9\n4. 312–321  |  10</span>",
   "options": [
    "3",
    "4",
    "1",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Jumlahnya 279 − 272 + 1 = 8. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. H41T9V / V9T14H\n2. H42T9V / V9T24H\n3. H43T9V / V9F34H\n4. H44T9V / V9T44H</span>",
   "options": [
    "3",
    "4",
    "1",
    "2"
   ],
   "key": 0,
   "reason": "Baris 3. Urutan yang benar dari belakang adalah V9T34H. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir F3? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">F3 H4 L2 T9\nF3 C5 F3 F3\nT9 V1 C5 H4</span>",
   "options": [
    "5",
    "8",
    "6",
    "7"
   ],
   "key": 2,
   "reason": "Kemunculan pertama di posisi 1, terakhir di posisi 8. Selisih posisi dikurangi satu menghasilkan 6.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 23 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 9.33 → 9.56\n2. 9.50 → 10.13\n3. 10.07 → 10.30\n4. 10.24 → 10.49</span>",
   "options": [
    "4",
    "1",
    "3",
    "2"
   ],
   "key": 0,
   "reason": "Baris 4. Dari 10.24 seharusnya menjadi 10.47. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">H-4-9-1-3-2-5-T</span>",
   "options": [
    "412",
    "432",
    "415",
    "935"
   ],
   "key": 0,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 4, 1, dan 2.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 11464 / 64233\n2. 11490 / 91234\n3. 11516 / 16235\n4. 11542 / 42236</span>",
   "options": [
    "1",
    "3",
    "4",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Kode kanan harus diawali 90, sesuai akhiran 11490.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">C5 C5 L2 H4 H4\nH4 F3 C5 H4 F3\nC5 L2 H4 L2</span>",
   "options": [
    "H4",
    "F3",
    "L2",
    "C5"
   ],
   "key": 1,
   "reason": "C5 muncul 4 kali, H4 muncul 5 kali, F3 muncul 2 kali, L2 muncul 3 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">C5  H4  F3  L2\nC5  H4  F3  L2\nc5  H4  F3  L2\nC5  H4  F3  L2</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 2,
   "reason": "Pada baris ketiga kolom 1, C5 berubah menjadi c5.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 11. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">232 243 254 276\n287 298 309 320</span>",
   "options": [
    "265",
    "264",
    "276",
    "266"
   ],
   "key": 0,
   "reason": "Di antara 254 dan 276 terdapat loncatan 22. Tambahkan 11 pada nomor pertama untuk memperoleh 265.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf H tepat dua kali dan angka 4 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. HT4H4V\n2. H9HV4T\n3. THH4V9\n4. 4H9VTH</span>",
   "options": [
    "4",
    "2",
    "3",
    "1"
   ],
   "key": 3,
   "reason": "Baris 1. Angka 4 muncul dua kali. Semua baris telah memuat dua huruf H.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 283–290  |  7\n2. 303–311  |  9\n3. 323–332  |  10\n4. 343–353  |  11</span>",
   "options": [
    "2",
    "1",
    "4",
    "3"
   ],
   "key": 1,
   "reason": "Baris 1. Jumlahnya 290 − 283 + 1 = 8. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. K21P8U / U8R12K\n2. K22P8U / U8P22K\n3. K23P8U / U8P32K\n4. K24P8U / U8P42K</span>",
   "options": [
    "4",
    "1",
    "3",
    "2"
   ],
   "key": 1,
   "reason": "Baris 1. Urutan yang benar dari belakang adalah U8P12K. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir P8? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">L1 K2 U5 P8\nD7 P8 K2 U5\nR6 D7 P8 P8</span>",
   "options": [
    "8",
    "6",
    "7",
    "9"
   ],
   "key": 2,
   "reason": "Kemunculan pertama di posisi 4, terakhir di posisi 12. Selisih posisi dikurangi satu menghasilkan 7.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 24 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 9.46 → 10.10\n2. 10.03 → 10.27\n3. 10.20 → 10.46\n4. 10.37 → 11.01</span>",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "key": 2,
   "reason": "Baris 3. Dari 10.20 seharusnya menjadi 10.44. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">K-2-8-5-6-1-7-P</span>",
   "options": [
    "251",
    "867",
    "257",
    "261"
   ],
   "key": 0,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 2, 5, dan 1.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 12183 / 84264\n2. 12209 / 09265\n3. 12235 / 35266\n4. 12261 / 61267</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Kode kanan harus diawali 83, sesuai akhiran 12183.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">L1 L1 U5 U5 P8\nP8 L1 U5 K2 P8\nK2 L1 P8 P8</span>",
   "options": [
    "P8",
    "U5",
    "L1",
    "K2"
   ],
   "key": 3,
   "reason": "L1 muncul 4 kali, K2 muncul 2 kali, U5 muncul 3 kali, P8 muncul 5 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">L1  K2  U5  P8\nL1  K2  U5  P8\nL1  K2  U5  p8\nL1  K2  U5  P8</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 3,
   "reason": "Pada baris ketiga kolom 4, P8 berubah menjadi p8.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 13. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">263 276 289 302\n328 341 354 367</span>",
   "options": [
    "314",
    "328",
    "316",
    "315"
   ],
   "key": 3,
   "reason": "Di antara 302 dan 328 terdapat loncatan 26. Tambahkan 13 pada nomor pertama untuk memperoleh 315.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf K tepat dua kali dan angka 2 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. KP2K8U\n2. K8KU2P\n3. PKK2U8\n4. 2K2UPK</span>",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "key": 0,
   "reason": "Baris 4. Angka 2 muncul dua kali. Semua baris telah memuat dua huruf K.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 314–322  |  8\n2. 334–343  |  10\n3. 354–364  |  11\n4. 374–385  |  12</span>",
   "options": [
    "1",
    "3",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Jumlahnya 322 − 314 + 1 = 9. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. S81R3V / V3R18S\n2. S82R3V / V3R28S\n3. S83R3V / V3R38S\n4. S84R3V / V3G48S</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 1,
   "reason": "Baris 4. Urutan yang benar dari belakang adalah V3R48S. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir E9? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">R3 L1 G2 E9\nS8 R3 L1 E9\nV7 E9 R3 E9</span>",
   "options": [
    "8",
    "7",
    "9",
    "6"
   ],
   "key": 1,
   "reason": "Kemunculan pertama di posisi 4, terakhir di posisi 12. Selisih posisi dikurangi satu menghasilkan 7.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 25 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 9.59 → 10.24\n2. 10.16 → 10.43\n3. 10.33 → 10.58\n4. 10.50 → 11.15</span>",
   "options": [
    "1",
    "2",
    "4",
    "3"
   ],
   "key": 1,
   "reason": "Baris 2. Dari 10.16 seharusnya menjadi 10.41. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">S-8-3-7-2-1-9-R</span>",
   "options": [
    "821",
    "329",
    "879",
    "871"
   ],
   "key": 3,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 8, 7, dan 1.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 12902 / 03295\n2. 12928 / 28296\n3. 12954 / 54297\n4. 12980 / 80298</span>",
   "options": [
    "4",
    "1",
    "3",
    "2"
   ],
   "key": 1,
   "reason": "Baris 1. Kode kanan harus diawali 02, sesuai akhiran 12902.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">R3 V7 G2 L1 R3\nL1 G2 R3 V7 V7\nV7 L1 R3 V7</span>",
   "options": [
    "G2",
    "L1",
    "R3",
    "V7"
   ],
   "key": 0,
   "reason": "R3 muncul 4 kali, L1 muncul 3 kali, G2 muncul 2 kali, V7 muncul 5 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">R3  L1  G2  V7\nR3  L1  G2  V7\nr3  L1  G2  V7\nR3  L1  G2  V7</span>",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "key": 1,
   "reason": "Pada baris ketiga kolom 1, R3 berubah menjadi r3.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 15. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">294 309 324 339\n354 384 399 414</span>",
   "options": [
    "370",
    "368",
    "384",
    "369"
   ],
   "key": 3,
   "reason": "Di antara 354 dan 384 terdapat loncatan 30. Tambahkan 15 pada nomor pertama untuk memperoleh 369.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf S tepat dua kali dan angka 8 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. SR8S3V\n2. S3SV8R\n3. RSS8V8\n4. 8S3VRS</span>",
   "options": [
    "2",
    "3",
    "1",
    "4"
   ],
   "key": 1,
   "reason": "Baris 3. Angka 8 muncul dua kali. Semua baris telah memuat dua huruf S.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 345–354  |  10\n2. 365–375  |  10\n3. 385–396  |  12\n4. 405–417  |  13</span>",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "key": 0,
   "reason": "Baris 2. Jumlahnya 375 − 365 + 1 = 11. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. G61P4F / F4P16G\n2. G62P4F / F4P26G\n3. G63P4F / F4K36G\n4. G64P4F / F4P46G</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 3,
   "reason": "Baris 3. Urutan yang benar dari belakang adalah F4P36G. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir F7? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">G6 S8 B3 K5\nF7 F7 S8 B3\nF7 P4 F7 S8</span>",
   "options": [
    "7",
    "6",
    "4",
    "5"
   ],
   "key": 3,
   "reason": "Kemunculan pertama di posisi 5, terakhir di posisi 11. Selisih posisi dikurangi satu menghasilkan 5.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 26 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 10.12 → 10.38\n2. 10.29 → 10.57\n3. 10.46 → 11.12\n4. 11.03 → 11.29</span>",
   "options": [
    "4",
    "3",
    "1",
    "2"
   ],
   "key": 3,
   "reason": "Baris 2. Dari 10.29 seharusnya menjadi 10.55. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">G-6-4-7-5-3-8-P</span>",
   "options": [
    "653",
    "458",
    "673",
    "678"
   ],
   "key": 2,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 6, 7, dan 3.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 13621 / 22326\n2. 13647 / 47327\n3. 13673 / 73328\n4. 13699 / 99329</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 3,
   "reason": "Baris 1. Kode kanan harus diawali 21, sesuai akhiran 13621.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">S8 K5 B3 S8 G6\nB3 G6 B3 B3 K5\nB3 K5 G6 G6</span>",
   "options": [
    "S8",
    "B3",
    "K5",
    "G6"
   ],
   "key": 0,
   "reason": "G6 muncul 4 kali, S8 muncul 2 kali, B3 muncul 5 kali, K5 muncul 3 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">G6  S8  B3  K5\nG6  S8  B3  K5\nG6  S8  B3  k5\nG6  S8  B3  K5</span>",
   "options": [
    "2",
    "1",
    "4",
    "3"
   ],
   "key": 2,
   "reason": "Pada baris ketiga kolom 4, K5 berubah menjadi k5.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 17. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">325 342 359 376\n393 410 444 461</span>",
   "options": [
    "426",
    "444",
    "427",
    "428"
   ],
   "key": 2,
   "reason": "Di antara 410 dan 444 terdapat loncatan 34. Tambahkan 17 pada nomor pertama untuk memperoleh 427.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf G tepat dua kali dan angka 6 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. GP6G4F\n2. G4GF6P\n3. PGG6F6\n4. 6G4FPG</span>",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "key": 1,
   "reason": "Baris 3. Angka 6 muncul dua kali. Semua baris telah memuat dua huruf G.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 376–386  |  11\n2. 396–407  |  12\n3. 416–428  |  12\n4. 436–449  |  14</span>",
   "options": [
    "4",
    "2",
    "3",
    "1"
   ],
   "key": 2,
   "reason": "Baris 3. Jumlahnya 428 − 416 + 1 = 13. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. P81A6G / G6A18P\n2. P82A6G / G6S28P\n3. P83A6G / G6A38P\n4. P84A6G / G6A48P</span>",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "key": 2,
   "reason": "Baris 2. Urutan yang benar dari belakang adalah G6A28P. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir G5? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">G5 P8 K1 G5\nS4 E2 P8 G5\nA6 S4 G5 P8</span>",
   "options": [
    "11",
    "8",
    "9",
    "10"
   ],
   "key": 2,
   "reason": "Kemunculan pertama di posisi 1, terakhir di posisi 11. Selisih posisi dikurangi satu menghasilkan 9.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 27 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 10.25 → 10.52\n2. 10.42 → 11.09\n3. 10.59 → 11.26\n4. 11.16 → 11.45</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 2,
   "reason": "Baris 4. Dari 11.16 seharusnya menjadi 11.43. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">P-8-6-5-4-2-1-A</span>",
   "options": [
    "842",
    "641",
    "851",
    "852"
   ],
   "key": 3,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 8, 5, dan 2.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 14340 / 40357\n2. 14366 / 67358\n3. 14392 / 92359\n4. 14418 / 18360</span>",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "key": 0,
   "reason": "Baris 2. Kode kanan harus diawali 66, sesuai akhiran 14366.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">E2 K1 K1 G5 G5\nK1 P8 G5 G5 P8\nK1 E2 E2 K1</span>",
   "options": [
    "E2",
    "K1",
    "P8",
    "G5"
   ],
   "key": 2,
   "reason": "G5 muncul 4 kali, E2 muncul 3 kali, P8 muncul 2 kali, K1 muncul 5 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">G5  E2  P8  K1\nG5  E2  P8  K1\ng5  E2  P8  K1\nG5  E2  P8  K1</span>",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "key": 1,
   "reason": "Pada baris ketiga kolom 1, G5 berubah menjadi g5.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 19. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">356 375 394 413\n432 451 470 508</span>",
   "options": [
    "508",
    "489",
    "490",
    "488"
   ],
   "key": 1,
   "reason": "Di antara 470 dan 508 terdapat loncatan 38. Tambahkan 19 pada nomor pertama untuk memperoleh 489.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf P tepat dua kali dan angka 8 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. PA8P6G\n2. P6PG8A\n3. APP8G8\n4. 8P6GAP</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 3,
   "reason": "Baris 3. Angka 8 muncul dua kali. Semua baris telah memuat dua huruf P.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 407–418  |  12\n2. 427–439  |  13\n3. 447–460  |  14\n4. 467–481  |  14</span>",
   "options": [
    "1",
    "4",
    "3",
    "2"
   ],
   "key": 1,
   "reason": "Baris 4. Jumlahnya 481 − 467 + 1 = 15. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. M31K1B / B1D13M\n2. M32K1B / B1K23M\n3. M33K1B / B1K33M\n4. M34K1B / B1K43M</span>",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "key": 0,
   "reason": "Baris 1. Urutan yang benar dari belakang adalah B1K13M. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir B5? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">V2 M3 K1 H6\nB5 V2 B5 K1\nH6 D9 B5 B5</span>",
   "options": [
    "5",
    "8",
    "7",
    "6"
   ],
   "key": 3,
   "reason": "Kemunculan pertama di posisi 5, terakhir di posisi 12. Selisih posisi dikurangi satu menghasilkan 6.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 28 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 10.38 → 11.06\n2. 10.55 → 11.23\n3. 11.12 → 11.42\n4. 11.29 → 11.57</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 0,
   "reason": "Baris 3. Dari 11.12 seharusnya menjadi 11.40. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">M-3-1-5-9-2-6-K</span>",
   "options": [
    "392",
    "352",
    "356",
    "196"
   ],
   "key": 1,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 3, 5, dan 2.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 15059 / 59388\n2. 15085 / 86389\n3. 15111 / 11390\n4. 15137 / 37391</span>",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "key": 1,
   "reason": "Baris 2. Kode kanan harus diawali 85, sesuai akhiran 15085.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">K1 K1 M3 M3 K1\nV2 V2 M3 B5 V2\nM3 M3 B5 K1</span>",
   "options": [
    "M3",
    "V2",
    "B5",
    "K1"
   ],
   "key": 2,
   "reason": "V2 muncul 3 kali, B5 muncul 2 kali, M3 muncul 5 kali, K1 muncul 4 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">V2  B5  M3  K1\nV2  B5  M3  K1\nV2  B5  m3  K1\nV2  B5  M3  K1</span>",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Pada baris ketiga kolom 3, M3 berubah menjadi m3.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 21. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">387 429 450 471\n492 513 534 555</span>",
   "options": [
    "429",
    "408",
    "409",
    "407"
   ],
   "key": 1,
   "reason": "Di antara 387 dan 429 terdapat loncatan 42. Tambahkan 21 pada nomor pertama untuk memperoleh 408.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf M tepat dua kali dan angka 3 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. MK3M1B\n2. M1MB3K\n3. KMM3B3\n4. 3M1BKM</span>",
   "options": [
    "4",
    "1",
    "3",
    "2"
   ],
   "key": 2,
   "reason": "Baris 3. Angka 3 muncul dua kali. Semua baris telah memuat dua huruf M.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 438–450  |  13\n2. 458–471  |  13\n3. 478–492  |  15\n4. 498–513  |  16</span>",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "key": 0,
   "reason": "Baris 2. Jumlahnya 471 − 458 + 1 = 14. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. K21R3L / L3R12K\n2. K22R3L / L3R22K\n3. K23R3L / L3R32K\n4. K24R3L / L3A42K</span>",
   "options": [
    "2",
    "4",
    "1",
    "3"
   ],
   "key": 1,
   "reason": "Baris 4. Urutan yang benar dari belakang adalah L3R42K. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir E4? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">E4 R3 T5 E4\nL8 K2 R3 T5\nE4 L8 E4 R3</span>",
   "options": [
    "8",
    "10",
    "9",
    "11"
   ],
   "key": 2,
   "reason": "Kemunculan pertama di posisi 1, terakhir di posisi 11. Selisih posisi dikurangi satu menghasilkan 9.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 29 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 10.51 → 11.20\n2. 11.08 → 11.39\n3. 11.25 → 11.54\n4. 11.42 → 12.11</span>",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "key": 0,
   "reason": "Baris 2. Dari 11.08 seharusnya menjadi 11.37. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">K-2-3-8-1-5-4-R</span>",
   "options": [
    "215",
    "285",
    "314",
    "284"
   ],
   "key": 1,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 2, 8, dan 5.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 15778 / 78419\n2. 15804 / 05420\n3. 15830 / 30421\n4. 15856 / 56422</span>",
   "options": [
    "4",
    "2",
    "1",
    "3"
   ],
   "key": 1,
   "reason": "Baris 2. Kode kanan harus diawali 04, sesuai akhiran 15804.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">R3 E4 E4 K2 E4\nK2 E4 R3 T5 K2\nK2 K2 T5 T5</span>",
   "options": [
    "E4",
    "T5",
    "R3",
    "K2"
   ],
   "key": 2,
   "reason": "K2 muncul 5 kali, R3 muncul 2 kali, E4 muncul 4 kali, T5 muncul 3 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">K2  R3  E4  T5\nK2  R3  E4  T5\nK2  r3  E4  T5\nK2  R3  E4  T5</span>",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "key": 2,
   "reason": "Pada baris ketiga kolom 2, R3 berubah menjadi r3.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 23. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">418 441 487 510\n533 556 579 602</span>",
   "options": [
    "464",
    "465",
    "463",
    "487"
   ],
   "key": 0,
   "reason": "Di antara 441 dan 487 terdapat loncatan 46. Tambahkan 23 pada nomor pertama untuk memperoleh 464.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf K tepat dua kali dan angka 2 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. KR2K3L\n2. K3KL2R\n3. RKK2L2\n4. 2K3LRK</span>",
   "options": [
    "1",
    "4",
    "3",
    "2"
   ],
   "key": 2,
   "reason": "Baris 3. Angka 2 muncul dua kali. Semua baris telah memuat dua huruf K.",
   "group": "lanjut-0-9"
  },
  {
   "topic": 0,
   "prompt": "Nomor awal dan akhir termasuk dalam rentang. Baris mana yang salah mencatat jumlah label?<span class=\"sampleCode\">1. 469–482  |  14\n2. 489–503  |  15\n3. 509–524  |  15\n4. 529–545  |  17</span>",
   "options": [
    "1",
    "3",
    "4",
    "2"
   ],
   "key": 1,
   "reason": "Baris 3. Jumlahnya 524 − 509 + 1 = 16. Nomor pertama juga dihitung.",
   "group": "lanjut-0-0"
  },
  {
   "topic": 0,
   "prompt": "Periksa dua sisi tanda garis miring. Pada baris mana bagian kanan BUKAN kebalikan persis bagian kiri?<span class=\"sampleCode\">1. D51R3K / K3R15D\n2. D52R3K / K3R25D\n3. D53R3K / K3H35D\n4. D54R3K / K3R45D</span>",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "key": 2,
   "reason": "Baris 3. Urutan yang benar dari belakang adalah K3R35D. Periksa mulai dari kedua ujung.",
   "group": "lanjut-0-1"
  },
  {
   "topic": 0,
   "prompt": "Berapa banyak kelompok di antara kemunculan pertama dan terakhir B8? Baca per baris dari kiri ke kanan. Jangan hitung kedua ujung.<span class=\"sampleCode\">K1 U2 B8 R3\nB8 B8 U2 D5\nR3 H4 K1 B8</span>",
   "options": [
    "8",
    "7",
    "10",
    "9"
   ],
   "key": 0,
   "reason": "Kemunculan pertama di posisi 3, terakhir di posisi 12. Selisih posisi dikurangi satu menghasilkan 8.",
   "group": "lanjut-0-2"
  },
  {
   "topic": 0,
   "prompt": "Setiap jadwal bergeser 30 menit ke waktu yang lebih siang. Pilih baris yang salah.<span class=\"sampleCode\">1. 11.04 → 11.34\n2. 11.21 → 11.51\n3. 11.38 → 12.08\n4. 11.55 → 12.27</span>",
   "options": [
    "1",
    "4",
    "2",
    "3"
   ],
   "key": 1,
   "reason": "Baris 4. Dari 11.55 seharusnya menjadi 12.25. Waktu tercetak lebih lambat dua menit.",
   "group": "lanjut-0-3"
  },
  {
   "topic": 0,
   "prompt": "Ambil hanya angka pada posisi ganjil dari kiri. Hitung posisi di antara digit saja.<span class=\"sampleCode\">D-5-3-1-4-2-8-R</span>",
   "options": [
    "542",
    "512",
    "348",
    "518"
   ],
   "key": 1,
   "reason": "Digit ke-1, ke-3, dan ke-5 berturut-turut adalah 5, 1, dan 2.",
   "group": "lanjut-0-4"
  },
  {
   "topic": 0,
   "prompt": "Dua digit terakhir kode kiri harus sama dengan dua digit pertama kode kanan. Pilih pasangan yang melanggar.<span class=\"sampleCode\">1. 16497 / 98450\n2. 16523 / 23451\n3. 16549 / 49452\n4. 16575 / 75453</span>",
   "options": [
    "4",
    "3",
    "2",
    "1"
   ],
   "key": 3,
   "reason": "Baris 1. Kode kanan harus diawali 97, sesuai akhiran 16497.",
   "group": "lanjut-0-5"
  },
  {
   "topic": 0,
   "prompt": "Kelompok mana yang paling jarang muncul?<span class=\"sampleCode\">K1 B8 B8 B8 U2\nK1 B8 B8 D5 K1\nU2 D5 D5 D5</span>",
   "options": [
    "K1",
    "B8",
    "U2",
    "D5"
   ],
   "key": 2,
   "reason": "K1 muncul 3 kali, U2 muncul 2 kali, D5 muncul 4 kali, B8 muncul 5 kali. Frekuensi terendah adalah dua.",
   "group": "lanjut-0-6"
  },
  {
   "topic": 0,
   "prompt": "Kolom berapa dari kiri yang tidak konsisten dalam penggunaan huruf besar?<span class=\"sampleCode\">K1  U2  D5  B8\nK1  U2  D5  B8\nK1  U2  d5  B8\nK1  U2  D5  B8</span>",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "key": 0,
   "reason": "Pada baris ketiga kolom 3, D5 berubah menjadi d5.",
   "group": "lanjut-0-7"
  },
  {
   "topic": 0,
   "prompt": "Nomor urut bertambah 25. Satu nomor di tengah terlewat. Nomor berapa itu?<span class=\"sampleCode\">449 474 499 549\n574 599 624 649</span>",
   "options": [
    "524",
    "523",
    "525",
    "549"
   ],
   "key": 0,
   "reason": "Di antara 499 dan 549 terdapat loncatan 50. Tambahkan 25 pada nomor pertama untuk memperoleh 524.",
   "group": "lanjut-0-8"
  },
  {
   "topic": 0,
   "prompt": "Kode harus berisi huruf D tepat dua kali dan angka 5 tepat sekali. Baris mana yang gagal?<span class=\"sampleCode\">1. DR5D3K\n2. D3DK5R\n3. RDD5K3\n4. 5D5KRD</span>",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "key": 3,
   "reason": "Baris 4. Angka 5 muncul dua kali. Semua baris telah memuat dua huruf D.",
   "group": "lanjut-0-9"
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
  },
  {
   "topic": 1,
   "prompt": "Dari 400 paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?",
   "options": [
    "240",
    "140",
    "220",
    "180"
   ],
   "key": 3,
   "reason": "Setelah pagi tersisa 240. Kurangi seperempatnya (60) sehingga sisa akhir 180.",
   "group": "plus-1-0"
  },
  {
   "topic": 1,
   "prompt": "Tim A memeriksa 4 berkas per menit. Tim B mulai 3 menit kemudian dengan laju 6 berkas per menit. Berapa total saat A sudah bekerja 8 menit?",
   "options": [
    "62",
    "80",
    "68",
    "50"
   ],
   "key": 0,
   "reason": "A memeriksa 8 × 4 = 32, B memeriksa 5 × 6 = 30. Jumlahnya 62.",
   "group": "plus-1-1"
  },
  {
   "topic": 1,
   "prompt": "Lengkapi deret dengan dua operasi bergantian. 4, 10, 20, 26, 52, 58, …",
   "options": [
    "116",
    "64",
    "122",
    "110"
   ],
   "key": 0,
   "reason": "Pola tambah 6, lalu kali dua. Setelah 58 lakukan perkalian sehingga diperoleh 116.",
   "group": "plus-1-2"
  },
  {
   "topic": 1,
   "prompt": "Baki A dan B bersama-sama memuat 56 map. Setelah 4 map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?",
   "options": [
    "28",
    "24",
    "32",
    "36"
   ],
   "key": 3,
   "reason": "Satu bagian bernilai 8. A setelah pemindahan berisi 32. Kembalikan 4 map sehingga awalnya ada 36.",
   "group": "plus-1-3"
  },
  {
   "topic": 1,
   "prompt": "Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap 8 menit dan lainnya tiap 12 menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?",
   "options": [
    "12",
    "48",
    "20",
    "24"
   ],
   "key": 3,
   "reason": "Kelipatan persekutuan terkecil 8 dan 12 ialah 24. Ini pertemuan pertama setelah bunyi awal.",
   "group": "plus-1-4"
  },
  {
   "topic": 1,
   "prompt": "Median lima waktu dalam menit adalah 6. Empat waktunya 2, 11, 5, dan 9. Hitung total waktu kelima proses itu.",
   "options": [
    "31",
    "30",
    "27",
    "33"
   ],
   "key": 3,
   "reason": "Dua data di bawah dan dua di atas median. Data kelima harus 6, sehingga totalnya 33 menit.",
   "group": "plus-1-5"
  },
  {
   "topic": 1,
   "prompt": "Ada 4 peti masing-masing 10 kg dan 8 peti masing-masing 22 kg. Berapa rata-rata berat per peti dalam kg?",
   "options": [
    "18",
    "14",
    "22",
    "19"
   ],
   "key": 0,
   "reason": "Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × 22) dengan 3. Hasilnya 18 kg.",
   "group": "plus-1-6"
  },
  {
   "topic": 1,
   "prompt": "Satu mesin mencetak 8 label tiap menit. Setelah bekerja 4 menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?",
   "options": [
    "64",
    "56",
    "40",
    "80"
   ],
   "key": 1,
   "reason": "Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total 8 × 7 = 56.",
   "group": "plus-1-7"
  },
  {
   "topic": 1,
   "prompt": "Tersedia 6 warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?",
   "options": [
    "15",
    "36",
    "21",
    "30"
   ],
   "key": 0,
   "reason": "Ada 6 pilihan pertama dan 5 pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya 15.",
   "group": "plus-1-8"
  },
  {
   "topic": 1,
   "prompt": "Satu tim menuntaskan 24 laporan pada hari pertama. Tiap hari berikutnya hasil naik 6 laporan. Berapa jumlah laporan selama empat hari pertama?",
   "options": [
    "132",
    "156",
    "114",
    "120"
   ],
   "key": 0,
   "reason": "Total dasar 4 × 24, ditambah kenaikan (0 + 1 + 2 + 3) × 6. Hasilnya 132.",
   "group": "plus-1-9"
  },
  {
   "topic": 1,
   "prompt": "Dari 500 paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?",
   "options": [
    "300",
    "225",
    "175",
    "275"
   ],
   "key": 1,
   "reason": "Setelah pagi tersisa 300. Kurangi seperempatnya (75) sehingga sisa akhir 225.",
   "group": "plus-1-0"
  },
  {
   "topic": 1,
   "prompt": "Tim A memeriksa 5 berkas per menit. Tim B mulai 3 menit kemudian dengan laju 7 berkas per menit. Berapa total saat A sudah bekerja 10 menit?",
   "options": [
    "105",
    "84",
    "99",
    "120"
   ],
   "key": 2,
   "reason": "A memeriksa 10 × 5 = 50, B memeriksa 7 × 7 = 49. Jumlahnya 99.",
   "group": "plus-1-1"
  },
  {
   "topic": 1,
   "prompt": "Lengkapi deret dengan dua operasi bergantian. 5, 12, 24, 31, 62, 69, …",
   "options": [
    "131",
    "138",
    "145",
    "76"
   ],
   "key": 1,
   "reason": "Pola tambah 7, lalu kali dua. Setelah 69 lakukan perkalian sehingga diperoleh 138.",
   "group": "plus-1-2"
  },
  {
   "topic": 1,
   "prompt": "Baki A dan B bersama-sama memuat 70 map. Setelah 5 map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?",
   "options": [
    "40",
    "30",
    "45",
    "35"
   ],
   "key": 2,
   "reason": "Satu bagian bernilai 10. A setelah pemindahan berisi 40. Kembalikan 5 map sehingga awalnya ada 45.",
   "group": "plus-1-3"
  },
  {
   "topic": 1,
   "prompt": "Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap 10 menit dan lainnya tiap 15 menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?",
   "options": [
    "30",
    "15",
    "25",
    "60"
   ],
   "key": 0,
   "reason": "Kelipatan persekutuan terkecil 10 dan 15 ialah 30. Ini pertemuan pertama setelah bunyi awal.",
   "group": "plus-1-4"
  },
  {
   "topic": 1,
   "prompt": "Median lima waktu dalam menit adalah 7. Empat waktunya 3, 12, 6, dan 10. Hitung total waktu kelima proses itu.",
   "options": [
    "36",
    "31",
    "35",
    "38"
   ],
   "key": 3,
   "reason": "Dua data di bawah dan dua di atas median. Data kelima harus 7, sehingga totalnya 38 menit.",
   "group": "plus-1-5"
  },
  {
   "topic": 1,
   "prompt": "Ada 5 peti masing-masing 10 kg dan 10 peti masing-masing 25 kg. Berapa rata-rata berat per peti dalam kg?",
   "options": [
    "21",
    "20",
    "15",
    "25"
   ],
   "key": 1,
   "reason": "Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × 25) dengan 3. Hasilnya 20 kg.",
   "group": "plus-1-6"
  },
  {
   "topic": 1,
   "prompt": "Satu mesin mencetak 10 label tiap menit. Setelah bekerja 5 menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?",
   "options": [
    "90",
    "80",
    "110",
    "60"
   ],
   "key": 1,
   "reason": "Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total 10 × 8 = 80.",
   "group": "plus-1-7"
  },
  {
   "topic": 1,
   "prompt": "Tersedia 7 warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?",
   "options": [
    "21",
    "28",
    "49",
    "42"
   ],
   "key": 0,
   "reason": "Ada 7 pilihan pertama dan 6 pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya 21.",
   "group": "plus-1-8"
  },
  {
   "topic": 1,
   "prompt": "Satu tim menuntaskan 30 laporan pada hari pertama. Tiap hari berikutnya hasil naik 7 laporan. Berapa jumlah laporan selama empat hari pertama?",
   "options": [
    "190",
    "148",
    "162",
    "141"
   ],
   "key": 2,
   "reason": "Total dasar 4 × 30, ditambah kenaikan (0 + 1 + 2 + 3) × 7. Hasilnya 162.",
   "group": "plus-1-9"
  },
  {
   "topic": 1,
   "prompt": "Dari 600 paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?",
   "options": [
    "360",
    "330",
    "270",
    "210"
   ],
   "key": 2,
   "reason": "Setelah pagi tersisa 360. Kurangi seperempatnya (90) sehingga sisa akhir 270.",
   "group": "plus-1-0"
  },
  {
   "topic": 1,
   "prompt": "Tim A memeriksa 6 berkas per menit. Tim B mulai 3 menit kemudian dengan laju 8 berkas per menit. Berapa total saat A sudah bekerja 12 menit?",
   "options": [
    "150",
    "126",
    "144",
    "168"
   ],
   "key": 2,
   "reason": "A memeriksa 12 × 6 = 72, B memeriksa 9 × 8 = 72. Jumlahnya 144.",
   "group": "plus-1-1"
  },
  {
   "topic": 1,
   "prompt": "Lengkapi deret dengan dua operasi bergantian. 6, 14, 28, 36, 72, 80, …",
   "options": [
    "168",
    "88",
    "160",
    "152"
   ],
   "key": 2,
   "reason": "Pola tambah 8, lalu kali dua. Setelah 80 lakukan perkalian sehingga diperoleh 160.",
   "group": "plus-1-2"
  },
  {
   "topic": 1,
   "prompt": "Baki A dan B bersama-sama memuat 84 map. Setelah 6 map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?",
   "options": [
    "54",
    "48",
    "42",
    "36"
   ],
   "key": 0,
   "reason": "Satu bagian bernilai 12. A setelah pemindahan berisi 48. Kembalikan 6 map sehingga awalnya ada 54.",
   "group": "plus-1-3"
  },
  {
   "topic": 1,
   "prompt": "Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap 12 menit dan lainnya tiap 18 menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?",
   "options": [
    "18",
    "72",
    "36",
    "30"
   ],
   "key": 2,
   "reason": "Kelipatan persekutuan terkecil 12 dan 18 ialah 36. Ini pertemuan pertama setelah bunyi awal.",
   "group": "plus-1-4"
  },
  {
   "topic": 1,
   "prompt": "Median lima waktu dalam menit adalah 8. Empat waktunya 4, 13, 7, dan 11. Hitung total waktu kelima proses itu.",
   "options": [
    "43",
    "41",
    "35",
    "40"
   ],
   "key": 0,
   "reason": "Dua data di bawah dan dua di atas median. Data kelima harus 8, sehingga totalnya 43 menit.",
   "group": "plus-1-5"
  },
  {
   "topic": 1,
   "prompt": "Ada 6 peti masing-masing 10 kg dan 12 peti masing-masing 28 kg. Berapa rata-rata berat per peti dalam kg?",
   "options": [
    "22",
    "16",
    "28",
    "23"
   ],
   "key": 0,
   "reason": "Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × 28) dengan 3. Hasilnya 22 kg.",
   "group": "plus-1-6"
  },
  {
   "topic": 1,
   "prompt": "Satu mesin mencetak 12 label tiap menit. Setelah bekerja 6 menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?",
   "options": [
    "120",
    "144",
    "84",
    "108"
   ],
   "key": 3,
   "reason": "Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total 12 × 9 = 108.",
   "group": "plus-1-7"
  },
  {
   "topic": 1,
   "prompt": "Tersedia 8 warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?",
   "options": [
    "28",
    "64",
    "36",
    "56"
   ],
   "key": 0,
   "reason": "Ada 8 pilihan pertama dan 7 pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya 28.",
   "group": "plus-1-8"
  },
  {
   "topic": 1,
   "prompt": "Satu tim menuntaskan 36 laporan pada hari pertama. Tiap hari berikutnya hasil naik 8 laporan. Berapa jumlah laporan selama empat hari pertama?",
   "options": [
    "224",
    "176",
    "168",
    "192"
   ],
   "key": 3,
   "reason": "Total dasar 4 × 36, ditambah kenaikan (0 + 1 + 2 + 3) × 8. Hasilnya 192.",
   "group": "plus-1-9"
  },
  {
   "topic": 1,
   "prompt": "Dari 700 paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?",
   "options": [
    "420",
    "385",
    "245",
    "315"
   ],
   "key": 3,
   "reason": "Setelah pagi tersisa 420. Kurangi seperempatnya (105) sehingga sisa akhir 315.",
   "group": "plus-1-0"
  },
  {
   "topic": 1,
   "prompt": "Tim A memeriksa 7 berkas per menit. Tim B mulai 3 menit kemudian dengan laju 9 berkas per menit. Berapa total saat A sudah bekerja 14 menit?",
   "options": [
    "197",
    "224",
    "203",
    "176"
   ],
   "key": 0,
   "reason": "A memeriksa 14 × 7 = 98, B memeriksa 11 × 9 = 99. Jumlahnya 197.",
   "group": "plus-1-1"
  },
  {
   "topic": 1,
   "prompt": "Lengkapi deret dengan dua operasi bergantian. 7, 16, 32, 41, 82, 91, …",
   "options": [
    "100",
    "173",
    "191",
    "182"
   ],
   "key": 3,
   "reason": "Pola tambah 9, lalu kali dua. Setelah 91 lakukan perkalian sehingga diperoleh 182.",
   "group": "plus-1-2"
  },
  {
   "topic": 1,
   "prompt": "Baki A dan B bersama-sama memuat 98 map. Setelah 7 map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?",
   "options": [
    "56",
    "42",
    "63",
    "49"
   ],
   "key": 2,
   "reason": "Satu bagian bernilai 14. A setelah pemindahan berisi 56. Kembalikan 7 map sehingga awalnya ada 63.",
   "group": "plus-1-3"
  },
  {
   "topic": 1,
   "prompt": "Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap 14 menit dan lainnya tiap 21 menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?",
   "options": [
    "21",
    "42",
    "84",
    "35"
   ],
   "key": 1,
   "reason": "Kelipatan persekutuan terkecil 14 dan 21 ialah 42. Ini pertemuan pertama setelah bunyi awal.",
   "group": "plus-1-4"
  },
  {
   "topic": 1,
   "prompt": "Median lima waktu dalam menit adalah 9. Empat waktunya 5, 14, 8, dan 12. Hitung total waktu kelima proses itu.",
   "options": [
    "46",
    "45",
    "48",
    "39"
   ],
   "key": 2,
   "reason": "Dua data di bawah dan dua di atas median. Data kelima harus 9, sehingga totalnya 48 menit.",
   "group": "plus-1-5"
  },
  {
   "topic": 1,
   "prompt": "Ada 7 peti masing-masing 10 kg dan 14 peti masing-masing 31 kg. Berapa rata-rata berat per peti dalam kg?",
   "options": [
    "31",
    "24",
    "25",
    "17"
   ],
   "key": 1,
   "reason": "Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × 31) dengan 3. Hasilnya 24 kg.",
   "group": "plus-1-6"
  },
  {
   "topic": 1,
   "prompt": "Satu mesin mencetak 14 label tiap menit. Setelah bekerja 7 menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?",
   "options": [
    "112",
    "140",
    "154",
    "182"
   ],
   "key": 1,
   "reason": "Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total 14 × 10 = 140.",
   "group": "plus-1-7"
  },
  {
   "topic": 1,
   "prompt": "Tersedia 9 warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?",
   "options": [
    "36",
    "72",
    "45",
    "81"
   ],
   "key": 0,
   "reason": "Ada 9 pilihan pertama dan 8 pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya 36.",
   "group": "plus-1-8"
  },
  {
   "topic": 1,
   "prompt": "Satu tim menuntaskan 42 laporan pada hari pertama. Tiap hari berikutnya hasil naik 9 laporan. Berapa jumlah laporan selama empat hari pertama?",
   "options": [
    "222",
    "195",
    "204",
    "258"
   ],
   "key": 0,
   "reason": "Total dasar 4 × 42, ditambah kenaikan (0 + 1 + 2 + 3) × 9. Hasilnya 222.",
   "group": "plus-1-9"
  },
  {
   "topic": 1,
   "prompt": "Dari 800 paket, 40% diperiksa pagi hari. Sore hari tim memeriksa 25% dari sisanya. Berapa paket yang belum diperiksa?",
   "options": [
    "280",
    "360",
    "440",
    "480"
   ],
   "key": 1,
   "reason": "Setelah pagi tersisa 480. Kurangi seperempatnya (120) sehingga sisa akhir 360.",
   "group": "plus-1-0"
  },
  {
   "topic": 1,
   "prompt": "Tim A memeriksa 8 berkas per menit. Tim B mulai 3 menit kemudian dengan laju 10 berkas per menit. Berapa total saat A sudah bekerja 16 menit?",
   "options": [
    "234",
    "258",
    "264",
    "288"
   ],
   "key": 1,
   "reason": "A memeriksa 16 × 8 = 128, B memeriksa 13 × 10 = 130. Jumlahnya 258.",
   "group": "plus-1-1"
  },
  {
   "topic": 1,
   "prompt": "Lengkapi deret dengan dua operasi bergantian. 8, 18, 36, 46, 92, 102, …",
   "options": [
    "214",
    "204",
    "194",
    "112"
   ],
   "key": 1,
   "reason": "Pola tambah 10, lalu kali dua. Setelah 102 lakukan perkalian sehingga diperoleh 204.",
   "group": "plus-1-2"
  },
  {
   "topic": 1,
   "prompt": "Baki A dan B bersama-sama memuat 112 map. Setelah 8 map dipindah dari A ke B, rasio A terhadap B menjadi 4 banding 3. Berapa isi A semula?",
   "options": [
    "48",
    "64",
    "56",
    "72"
   ],
   "key": 3,
   "reason": "Satu bagian bernilai 16. A setelah pemindahan berisi 64. Kembalikan 8 map sehingga awalnya ada 72.",
   "group": "plus-1-3"
  },
  {
   "topic": 1,
   "prompt": "Dua alarm pertama kali berbunyi bersama pukul 08.00. Satu berulang tiap 16 menit dan lainnya tiap 24 menit. Berapa menit setelah pukul 08.00 keduanya pertama kali berbunyi bersamaan lagi?",
   "options": [
    "40",
    "24",
    "48",
    "96"
   ],
   "key": 2,
   "reason": "Kelipatan persekutuan terkecil 16 dan 24 ialah 48. Ini pertemuan pertama setelah bunyi awal.",
   "group": "plus-1-4"
  },
  {
   "topic": 1,
   "prompt": "Median lima waktu dalam menit adalah 10. Empat waktunya 6, 15, 9, dan 13. Hitung total waktu kelima proses itu.",
   "options": [
    "43",
    "51",
    "53",
    "50"
   ],
   "key": 2,
   "reason": "Dua data di bawah dan dua di atas median. Data kelima harus 10, sehingga totalnya 53 menit.",
   "group": "plus-1-5"
  },
  {
   "topic": 1,
   "prompt": "Ada 8 peti masing-masing 10 kg dan 16 peti masing-masing 34 kg. Berapa rata-rata berat per peti dalam kg?",
   "options": [
    "34",
    "27",
    "26",
    "18"
   ],
   "key": 2,
   "reason": "Kelompok berat berjumlah dua kali kelompok ringan. Bagi (10 + 2 × 34) dengan 3. Hasilnya 26 kg.",
   "group": "plus-1-6"
  },
  {
   "topic": 1,
   "prompt": "Satu mesin mencetak 16 label tiap menit. Setelah bekerja 8 menit, mesin berhenti 2 menit, lalu bekerja dengan laju setengah semula selama 6 menit. Berapa label tercetak?",
   "options": [
    "176",
    "224",
    "144",
    "192"
   ],
   "key": 0,
   "reason": "Saat berhenti tidak ada hasil. Enam menit pada setengah laju setara tiga menit normal. Total 16 × 11 = 176.",
   "group": "plus-1-7"
  },
  {
   "topic": 1,
   "prompt": "Tersedia 10 warna map. Satu paket harus memakai dua warna berbeda tanpa memperhatikan urutan. Ada berapa pasangan warna?",
   "options": [
    "90",
    "100",
    "45",
    "55"
   ],
   "key": 2,
   "reason": "Ada 10 pilihan pertama dan 9 pilihan kedua. Bagi dua karena pasangan terbalik sama, hasilnya 45.",
   "group": "plus-1-8"
  },
  {
   "topic": 1,
   "prompt": "Satu tim menuntaskan 48 laporan pada hari pertama. Tiap hari berikutnya hasil naik 10 laporan. Berapa jumlah laporan selama empat hari pertama?",
   "options": [
    "222",
    "252",
    "232",
    "292"
   ],
   "key": 1,
   "reason": "Total dasar 4 × 48, ditambah kenaikan (0 + 1 + 2 + 3) × 10. Hasilnya 252.",
   "group": "plus-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 12 peti penuh berisi 75 unit. Berapa peti besar?",
   "options": [
    "3",
    "9",
    "12",
    "6"
   ],
   "key": 1,
   "reason": "Jika semuanya kecil, jumlahnya 48. Selisih 27 berasal dari tambahan 3 unit per peti besar. Jadi ada 9 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 24 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "30",
    "36",
    "24",
    "27"
   ],
   "key": 0,
   "reason": "Sisa 80% sama dengan 24 gram. Bagi dengan 0,8 untuk mendapatkan 30 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 9 dan 18 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "12",
    "3",
    "9",
    "6"
   ],
   "key": 3,
   "reason": "Dalam 18 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 18 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 39 entri. Ada 24 entri bertanda X dan 21 bertanda Y. Tepat 3 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "3",
    "9",
    "12",
    "6"
   ],
   "key": 1,
   "reason": "Gabungan dua kelompok berjumlah 36. Jumlah kedua daftar adalah 45. Selisihnya 9 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.26. Jaraknya 9 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "7.41",
    "7.49",
    "7.50",
    "7.57"
   ],
   "key": 1,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 15 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 3, 7, 9, 15, 23, 37, …",
   "options": [
    "60",
    "61",
    "58",
    "59"
   ],
   "key": 3,
   "reason": "3 + 7 − 1 = 9. Aturan yang sama memberi 23 + 37 − 1 = 59.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp3.000 ditambah Rp2.500 per kotak. Jika total Rp38.000, berapa kotak yang dikirim?",
   "options": [
    "14",
    "7",
    "13",
    "15"
   ],
   "key": 0,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp35.000 dibagi Rp2.500 menghasilkan 14 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 22 peti jika tiap perjalanan memuat paling banyak 7 peti utuh?",
   "options": [
    "2",
    "5",
    "3",
    "4"
   ],
   "key": 3,
   "reason": "3 perjalanan mengangkut 21 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 15 map, 6 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "3",
    "6",
    "9",
    "4"
   ],
   "key": 0,
   "reason": "Map selain biru tetap 9. Agar sama banyak, tambahkan 9 − 6 = 3 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 18 tiket bernomor 1 sampai 18, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "15",
    "12",
    "6",
    "9"
   ],
   "key": 1,
   "reason": "Ada 9 kelipatan 2 dan 6 kelipatan 3. Kurangi 3 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 16 peti penuh berisi 100 unit. Berapa peti besar?",
   "options": [
    "16",
    "8",
    "12",
    "4"
   ],
   "key": 2,
   "reason": "Jika semuanya kecil, jumlahnya 64. Selisih 36 berasal dari tambahan 3 unit per peti besar. Jadi ada 12 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 32 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "40",
    "32",
    "36",
    "48"
   ],
   "key": 0,
   "reason": "Sisa 80% sama dengan 32 gram. Bagi dengan 0,8 untuk mendapatkan 40 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 12 dan 24 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "8",
    "12",
    "16",
    "4"
   ],
   "key": 0,
   "reason": "Dalam 24 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 24 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 52 entri. Ada 32 entri bertanda X dan 28 bertanda Y. Tepat 4 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "16",
    "8",
    "12",
    "4"
   ],
   "key": 2,
   "reason": "Gabungan dua kelompok berjumlah 48. Jumlah kedua daftar adalah 60. Selisihnya 12 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.31. Jaraknya 12 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "7.51",
    "8.00",
    "8.07",
    "7.59"
   ],
   "key": 3,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 20 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 4, 9, 12, 20, 31, 50, …",
   "options": [
    "82",
    "79",
    "81",
    "80"
   ],
   "key": 3,
   "reason": "4 + 9 − 1 = 12. Aturan yang sama memberi 31 + 50 − 1 = 80.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp4.000 ditambah Rp2.500 per kotak. Jika total Rp49.000, berapa kotak yang dikirim?",
   "options": [
    "18",
    "9",
    "17",
    "19"
   ],
   "key": 0,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp45.000 dibagi Rp2.500 menghasilkan 18 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 37 peti jika tiap perjalanan memuat paling banyak 9 peti utuh?",
   "options": [
    "6",
    "4",
    "3",
    "5"
   ],
   "key": 3,
   "reason": "4 perjalanan mengangkut 36 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 20 map, 8 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "8",
    "12",
    "5",
    "4"
   ],
   "key": 3,
   "reason": "Map selain biru tetap 12. Agar sama banyak, tambahkan 12 − 8 = 4 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 24 tiket bernomor 1 sampai 24, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "8",
    "12",
    "20",
    "16"
   ],
   "key": 3,
   "reason": "Ada 12 kelipatan 2 dan 8 kelipatan 3. Kurangi 4 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 20 peti penuh berisi 125 unit. Berapa peti besar?",
   "options": [
    "15",
    "10",
    "20",
    "5"
   ],
   "key": 0,
   "reason": "Jika semuanya kecil, jumlahnya 80. Selisih 45 berasal dari tambahan 3 unit per peti besar. Jadi ada 15 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 40 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "45",
    "50",
    "40",
    "60"
   ],
   "key": 1,
   "reason": "Sisa 80% sama dengan 40 gram. Bagi dengan 0,8 untuk mendapatkan 50 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 15 dan 30 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "5",
    "15",
    "20",
    "10"
   ],
   "key": 3,
   "reason": "Dalam 30 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 30 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 65 entri. Ada 40 entri bertanda X dan 35 bertanda Y. Tepat 5 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "10",
    "15",
    "5",
    "20"
   ],
   "key": 1,
   "reason": "Gabungan dua kelompok berjumlah 60. Jumlah kedua daftar adalah 75. Selisihnya 15 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.36. Jaraknya 15 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.17",
    "8.01",
    "8.10",
    "8.09"
   ],
   "key": 3,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 25 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 5, 11, 15, 25, 39, 63, …",
   "options": [
    "101",
    "103",
    "102",
    "100"
   ],
   "key": 0,
   "reason": "5 + 11 − 1 = 15. Aturan yang sama memberi 39 + 63 − 1 = 101.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp5.000 ditambah Rp2.500 per kotak. Jika total Rp60.000, berapa kotak yang dikirim?",
   "options": [
    "22",
    "23",
    "21",
    "11"
   ],
   "key": 0,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp55.000 dibagi Rp2.500 menghasilkan 22 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 56 peti jika tiap perjalanan memuat paling banyak 11 peti utuh?",
   "options": [
    "7",
    "4",
    "5",
    "6"
   ],
   "key": 3,
   "reason": "5 perjalanan mengangkut 55 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 25 map, 10 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "6",
    "15",
    "10",
    "5"
   ],
   "key": 3,
   "reason": "Map selain biru tetap 15. Agar sama banyak, tambahkan 15 − 10 = 5 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 30 tiket bernomor 1 sampai 30, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "15",
    "25",
    "10",
    "20"
   ],
   "key": 3,
   "reason": "Ada 15 kelipatan 2 dan 10 kelipatan 3. Kurangi 5 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 24 peti penuh berisi 150 unit. Berapa peti besar?",
   "options": [
    "24",
    "18",
    "12",
    "6"
   ],
   "key": 1,
   "reason": "Jika semuanya kecil, jumlahnya 96. Selisih 54 berasal dari tambahan 3 unit per peti besar. Jadi ada 18 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 48 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "54",
    "48",
    "60",
    "72"
   ],
   "key": 2,
   "reason": "Sisa 80% sama dengan 48 gram. Bagi dengan 0,8 untuk mendapatkan 60 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 18 dan 36 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "24",
    "12",
    "18",
    "6"
   ],
   "key": 1,
   "reason": "Dalam 36 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 36 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 78 entri. Ada 48 entri bertanda X dan 42 bertanda Y. Tepat 6 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "12",
    "24",
    "18",
    "6"
   ],
   "key": 2,
   "reason": "Gabungan dua kelompok berjumlah 72. Jumlah kedua daftar adalah 90. Selisihnya 18 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.41. Jaraknya 18 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.20",
    "8.27",
    "8.11",
    "8.19"
   ],
   "key": 3,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 30 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 6, 13, 18, 30, 47, 76, …",
   "options": [
    "121",
    "123",
    "122",
    "124"
   ],
   "key": 2,
   "reason": "6 + 13 − 1 = 18. Aturan yang sama memberi 47 + 76 − 1 = 122.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp6.000 ditambah Rp2.500 per kotak. Jika total Rp71.000, berapa kotak yang dikirim?",
   "options": [
    "13",
    "27",
    "26",
    "25"
   ],
   "key": 2,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp65.000 dibagi Rp2.500 menghasilkan 26 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 79 peti jika tiap perjalanan memuat paling banyak 13 peti utuh?",
   "options": [
    "5",
    "8",
    "7",
    "6"
   ],
   "key": 2,
   "reason": "6 perjalanan mengangkut 78 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 30 map, 12 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "12",
    "18",
    "6",
    "7"
   ],
   "key": 2,
   "reason": "Map selain biru tetap 18. Agar sama banyak, tambahkan 18 − 12 = 6 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 36 tiket bernomor 1 sampai 36, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "30",
    "24",
    "12",
    "18"
   ],
   "key": 1,
   "reason": "Ada 18 kelipatan 2 dan 12 kelipatan 3. Kurangi 6 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 28 peti penuh berisi 175 unit. Berapa peti besar?",
   "options": [
    "21",
    "7",
    "28",
    "14"
   ],
   "key": 0,
   "reason": "Jika semuanya kecil, jumlahnya 112. Selisih 63 berasal dari tambahan 3 unit per peti besar. Jadi ada 21 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 56 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "56",
    "70",
    "63",
    "84"
   ],
   "key": 1,
   "reason": "Sisa 80% sama dengan 56 gram. Bagi dengan 0,8 untuk mendapatkan 70 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 21 dan 42 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "14",
    "7",
    "28",
    "21"
   ],
   "key": 0,
   "reason": "Dalam 42 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 42 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 91 entri. Ada 56 entri bertanda X dan 49 bertanda Y. Tepat 7 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "21",
    "28",
    "14",
    "7"
   ],
   "key": 0,
   "reason": "Gabungan dua kelompok berjumlah 84. Jumlah kedua daftar adalah 105. Selisihnya 21 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.46. Jaraknya 21 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.21",
    "8.30",
    "8.37",
    "8.29"
   ],
   "key": 3,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 35 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 7, 15, 21, 35, 55, 89, …",
   "options": [
    "144",
    "145",
    "143",
    "142"
   ],
   "key": 2,
   "reason": "7 + 15 − 1 = 21. Aturan yang sama memberi 55 + 89 − 1 = 143.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp7.000 ditambah Rp2.500 per kotak. Jika total Rp82.000, berapa kotak yang dikirim?",
   "options": [
    "15",
    "31",
    "30",
    "29"
   ],
   "key": 2,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp75.000 dibagi Rp2.500 menghasilkan 30 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 106 peti jika tiap perjalanan memuat paling banyak 15 peti utuh?",
   "options": [
    "7",
    "6",
    "9",
    "8"
   ],
   "key": 3,
   "reason": "7 perjalanan mengangkut 105 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 35 map, 14 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "7",
    "8",
    "14",
    "21"
   ],
   "key": 0,
   "reason": "Map selain biru tetap 21. Agar sama banyak, tambahkan 21 − 14 = 7 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 42 tiket bernomor 1 sampai 42, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "35",
    "14",
    "21",
    "28"
   ],
   "key": 3,
   "reason": "Ada 21 kelipatan 2 dan 14 kelipatan 3. Kurangi 7 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 32 peti penuh berisi 200 unit. Berapa peti besar?",
   "options": [
    "24",
    "16",
    "32",
    "8"
   ],
   "key": 0,
   "reason": "Jika semuanya kecil, jumlahnya 128. Selisih 72 berasal dari tambahan 3 unit per peti besar. Jadi ada 24 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 64 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "72",
    "80",
    "64",
    "96"
   ],
   "key": 1,
   "reason": "Sisa 80% sama dengan 64 gram. Bagi dengan 0,8 untuk mendapatkan 80 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 24 dan 48 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "8",
    "24",
    "32",
    "16"
   ],
   "key": 3,
   "reason": "Dalam 48 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 48 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 104 entri. Ada 64 entri bertanda X dan 56 bertanda Y. Tepat 8 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "24",
    "32",
    "8",
    "16"
   ],
   "key": 0,
   "reason": "Gabungan dua kelompok berjumlah 96. Jumlah kedua daftar adalah 120. Selisihnya 24 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.51. Jaraknya 24 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.40",
    "8.47",
    "8.39",
    "8.31"
   ],
   "key": 2,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 40 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 8, 17, 24, 40, 63, 102, …",
   "options": [
    "166",
    "165",
    "164",
    "163"
   ],
   "key": 2,
   "reason": "8 + 17 − 1 = 24. Aturan yang sama memberi 63 + 102 − 1 = 164.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp8.000 ditambah Rp2.500 per kotak. Jika total Rp93.000, berapa kotak yang dikirim?",
   "options": [
    "35",
    "34",
    "17",
    "33"
   ],
   "key": 1,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp85.000 dibagi Rp2.500 menghasilkan 34 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 137 peti jika tiap perjalanan memuat paling banyak 17 peti utuh?",
   "options": [
    "7",
    "9",
    "10",
    "8"
   ],
   "key": 1,
   "reason": "8 perjalanan mengangkut 136 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 40 map, 16 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "24",
    "8",
    "9",
    "16"
   ],
   "key": 1,
   "reason": "Map selain biru tetap 24. Agar sama banyak, tambahkan 24 − 16 = 8 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 48 tiket bernomor 1 sampai 48, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "24",
    "16",
    "40",
    "32"
   ],
   "key": 3,
   "reason": "Ada 24 kelipatan 2 dan 16 kelipatan 3. Kurangi 8 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 36 peti penuh berisi 225 unit. Berapa peti besar?",
   "options": [
    "36",
    "27",
    "18",
    "9"
   ],
   "key": 1,
   "reason": "Jika semuanya kecil, jumlahnya 144. Selisih 81 berasal dari tambahan 3 unit per peti besar. Jadi ada 27 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 72 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "90",
    "81",
    "108",
    "72"
   ],
   "key": 0,
   "reason": "Sisa 80% sama dengan 72 gram. Bagi dengan 0,8 untuk mendapatkan 90 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 27 dan 54 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "18",
    "36",
    "27",
    "9"
   ],
   "key": 0,
   "reason": "Dalam 54 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 54 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 117 entri. Ada 72 entri bertanda X dan 63 bertanda Y. Tepat 9 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "9",
    "36",
    "18",
    "27"
   ],
   "key": 3,
   "reason": "Gabungan dua kelompok berjumlah 108. Jumlah kedua daftar adalah 135. Selisihnya 27 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 7.56. Jaraknya 27 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.41",
    "8.50",
    "8.57",
    "8.49"
   ],
   "key": 3,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 45 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 9, 19, 27, 45, 71, 115, …",
   "options": [
    "187",
    "186",
    "184",
    "185"
   ],
   "key": 3,
   "reason": "9 + 19 − 1 = 27. Aturan yang sama memberi 71 + 115 − 1 = 185.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp9.000 ditambah Rp2.500 per kotak. Jika total Rp104.000, berapa kotak yang dikirim?",
   "options": [
    "38",
    "39",
    "37",
    "19"
   ],
   "key": 0,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp95.000 dibagi Rp2.500 menghasilkan 38 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 172 peti jika tiap perjalanan memuat paling banyak 19 peti utuh?",
   "options": [
    "9",
    "10",
    "11",
    "8"
   ],
   "key": 1,
   "reason": "9 perjalanan mengangkut 171 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 45 map, 18 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "9",
    "27",
    "10",
    "18"
   ],
   "key": 0,
   "reason": "Map selain biru tetap 27. Agar sama banyak, tambahkan 27 − 18 = 9 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 54 tiket bernomor 1 sampai 54, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "36",
    "45",
    "27",
    "18"
   ],
   "key": 0,
   "reason": "Ada 27 kelipatan 2 dan 18 kelipatan 3. Kurangi 9 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 40 peti penuh berisi 250 unit. Berapa peti besar?",
   "options": [
    "30",
    "40",
    "20",
    "10"
   ],
   "key": 0,
   "reason": "Jika semuanya kecil, jumlahnya 160. Selisih 90 berasal dari tambahan 3 unit per peti besar. Jadi ada 30 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 80 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "100",
    "80",
    "120",
    "90"
   ],
   "key": 0,
   "reason": "Sisa 80% sama dengan 80 gram. Bagi dengan 0,8 untuk mendapatkan 100 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 30 dan 60 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "10",
    "20",
    "30",
    "40"
   ],
   "key": 1,
   "reason": "Dalam 60 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 60 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 130 entri. Ada 80 entri bertanda X dan 70 bertanda Y. Tepat 10 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "20",
    "30",
    "10",
    "40"
   ],
   "key": 1,
   "reason": "Gabungan dua kelompok berjumlah 120. Jumlah kedua daftar adalah 150. Selisihnya 30 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 8.01. Jaraknya 30 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "8.59",
    "9.00",
    "8.51",
    "9.07"
   ],
   "key": 0,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 50 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 10, 21, 30, 50, 79, 128, …",
   "options": [
    "208",
    "206",
    "207",
    "205"
   ],
   "key": 1,
   "reason": "10 + 21 − 1 = 30. Aturan yang sama memberi 79 + 128 − 1 = 206.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp10.000 ditambah Rp2.500 per kotak. Jika total Rp115.000, berapa kotak yang dikirim?",
   "options": [
    "21",
    "41",
    "43",
    "42"
   ],
   "key": 3,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp105.000 dibagi Rp2.500 menghasilkan 42 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 211 peti jika tiap perjalanan memuat paling banyak 21 peti utuh?",
   "options": [
    "12",
    "10",
    "11",
    "9"
   ],
   "key": 2,
   "reason": "10 perjalanan mengangkut 210 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 50 map, 20 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "10",
    "11",
    "30",
    "20"
   ],
   "key": 0,
   "reason": "Map selain biru tetap 30. Agar sama banyak, tambahkan 30 − 20 = 10 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 60 tiket bernomor 1 sampai 60, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "30",
    "50",
    "40",
    "20"
   ],
   "key": 2,
   "reason": "Ada 30 kelipatan 2 dan 20 kelipatan 3. Kurangi 10 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 44 peti penuh berisi 275 unit. Berapa peti besar?",
   "options": [
    "33",
    "44",
    "11",
    "22"
   ],
   "key": 0,
   "reason": "Jika semuanya kecil, jumlahnya 176. Selisih 99 berasal dari tambahan 3 unit per peti besar. Jadi ada 33 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 88 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "110",
    "99",
    "88",
    "132"
   ],
   "key": 0,
   "reason": "Sisa 80% sama dengan 88 gram. Bagi dengan 0,8 untuk mendapatkan 110 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 33 dan 66 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "33",
    "44",
    "22",
    "11"
   ],
   "key": 2,
   "reason": "Dalam 66 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 66 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 143 entri. Ada 88 entri bertanda X dan 77 bertanda Y. Tepat 11 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "44",
    "33",
    "11",
    "22"
   ],
   "key": 1,
   "reason": "Gabungan dua kelompok berjumlah 132. Jumlah kedua daftar adalah 165. Selisihnya 33 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 8.06. Jaraknya 33 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "9.01",
    "9.09",
    "9.17",
    "9.10"
   ],
   "key": 1,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 55 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 11, 23, 33, 55, 87, 141, …",
   "options": [
    "226",
    "228",
    "229",
    "227"
   ],
   "key": 3,
   "reason": "11 + 23 − 1 = 33. Aturan yang sama memberi 87 + 141 − 1 = 227.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp11.000 ditambah Rp2.500 per kotak. Jika total Rp126.000, berapa kotak yang dikirim?",
   "options": [
    "45",
    "47",
    "23",
    "46"
   ],
   "key": 3,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp115.000 dibagi Rp2.500 menghasilkan 46 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 254 peti jika tiap perjalanan memuat paling banyak 23 peti utuh?",
   "options": [
    "10",
    "12",
    "13",
    "11"
   ],
   "key": 1,
   "reason": "11 perjalanan mengangkut 253 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 55 map, 22 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "12",
    "33",
    "11",
    "22"
   ],
   "key": 2,
   "reason": "Map selain biru tetap 33. Agar sama banyak, tambahkan 33 − 22 = 11 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 66 tiket bernomor 1 sampai 66, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "55",
    "33",
    "22",
    "44"
   ],
   "key": 3,
   "reason": "Ada 33 kelipatan 2 dan 22 kelipatan 3. Kurangi 11 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
  },
  {
   "topic": 1,
   "prompt": "Peti kecil memuat 4 unit, peti besar 7 unit. Sebanyak 48 peti penuh berisi 300 unit. Berapa peti besar?",
   "options": [
    "24",
    "48",
    "12",
    "36"
   ],
   "key": 3,
   "reason": "Jika semuanya kecil, jumlahnya 192. Selisih 108 berasal dari tambahan 3 unit per peti besar. Jadi ada 36 peti besar.",
   "group": "lanjut-1-0"
  },
  {
   "topic": 1,
   "prompt": "Setelah berat kemasan dikurangi 20%, beratnya menjadi 96 gram. Berapa gram berat kemasan sebelum pengurangan?",
   "options": [
    "108",
    "120",
    "96",
    "144"
   ],
   "key": 1,
   "reason": "Sisa 80% sama dengan 96 gram. Bagi dengan 0,8 untuk mendapatkan 120 gram.",
   "group": "lanjut-1-1"
  },
  {
   "topic": 1,
   "prompt": "Dua petugas memerlukan masing-masing 36 dan 72 menit untuk memeriksa satu tumpukan sendirian. Jika pekerjaan bisa dibagi dan laju tetap, berapa menit saat bekerja bersama?",
   "options": [
    "48",
    "36",
    "24",
    "12"
   ],
   "key": 2,
   "reason": "Dalam 72 menit petugas pertama bisa menyelesaikan dua tumpukan dan petugas kedua satu. Waktu per tumpukan adalah 72 dibagi 3.",
   "group": "lanjut-1-2"
  },
  {
   "topic": 1,
   "prompt": "Tim mencatat 156 entri. Ada 96 entri bertanda X dan 84 bertanda Y. Tepat 12 entri tidak memiliki tanda X maupun Y. Berapa yang memiliki kedua tanda?",
   "options": [
    "36",
    "24",
    "12",
    "48"
   ],
   "key": 0,
   "reason": "Gabungan dua kelompok berjumlah 144. Jumlah kedua daftar adalah 180. Selisihnya 36 dihitung ganda.",
   "group": "lanjut-1-3"
  },
  {
   "topic": 1,
   "prompt": "Sebuah kendaraan berangkat pukul 8.11. Jaraknya 36 km dengan laju tetap 36 km/jam. Ada satu pemberhentian 8 menit. Pukul berapa tiba?",
   "options": [
    "9.19",
    "9.20",
    "9.27",
    "9.11"
   ],
   "key": 0,
   "reason": "Tiap 3 km memerlukan 5 menit. Tambahkan 60 menit perjalanan dan 8 menit berhenti ke waktu berangkat.",
   "group": "lanjut-1-4"
  },
  {
   "topic": 1,
   "prompt": "Suku berikutnya dibentuk dari jumlah dua suku sebelumnya dikurangi suatu bilangan tetap. Lengkapi deret 12, 25, 36, 60, 95, 154, …",
   "options": [
    "247",
    "248",
    "250",
    "249"
   ],
   "key": 1,
   "reason": "12 + 25 − 1 = 36. Aturan yang sama memberi 95 + 154 − 1 = 248.",
   "group": "lanjut-1-5"
  },
  {
   "topic": 1,
   "prompt": "Biaya tetap Rp12.000 ditambah Rp2.500 per kotak. Jika total Rp137.000, berapa kotak yang dikirim?",
   "options": [
    "50",
    "25",
    "49",
    "51"
   ],
   "key": 0,
   "reason": "Kurangi biaya tetap terlebih dahulu. Sisa Rp125.000 dibagi Rp2.500 menghasilkan 50 kotak.",
   "group": "lanjut-1-6"
  },
  {
   "topic": 1,
   "prompt": "Berapa perjalanan minimum untuk memindahkan 301 peti jika tiap perjalanan memuat paling banyak 25 peti utuh?",
   "options": [
    "14",
    "12",
    "13",
    "11"
   ],
   "key": 2,
   "reason": "12 perjalanan mengangkut 300 peti. Satu peti terakhir membutuhkan satu perjalanan lagi.",
   "group": "lanjut-1-7"
  },
  {
   "topic": 1,
   "prompt": "Di antara 60 map, 24 berwarna biru. Berapa map biru yang perlu ditambahkan agar tepat separuh map berwarna biru?",
   "options": [
    "24",
    "36",
    "13",
    "12"
   ],
   "key": 3,
   "reason": "Map selain biru tetap 36. Agar sama banyak, tambahkan 36 − 24 = 12 map biru.",
   "group": "lanjut-1-8"
  },
  {
   "topic": 1,
   "prompt": "Dari 72 tiket bernomor 1 sampai 72, satu diambil secara acak. Berapa tiket yang nomornya habis dibagi 2 atau 3, termasuk yang memenuhi keduanya?",
   "options": [
    "24",
    "60",
    "48",
    "36"
   ],
   "key": 2,
   "reason": "Ada 36 kelipatan 2 dan 24 kelipatan 3. Kurangi 12 kelipatan 6 yang terhitung dua kali.",
   "group": "lanjut-1-9"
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
  },
  {
   "topic": 2,
   "prompt": "Semua berkas bertanda biru sudah dipindai. Tidak satu pun berkas yang sudah dipindai ada di baki T. Apa yang pasti benar?",
   "options": [
    "Semua berkas yang sudah dipindai bertanda biru",
    "Semua berkas di luar baki T sudah dipindai",
    "Tidak ada berkas bertanda biru di baki T",
    "Baki T kosong"
   ],
   "key": 2,
   "reason": "Kelompok bertanda biru merupakan bagian dari yang sudah dipindai. Seluruh kelompok itu berada di luar baki T, tetapi isi baki lainnya tidak diketahui.",
   "group": "plus-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hanya berkas yang sudah dipindai boleh menerima tanda biru. Berkas T4 sudah dipindai. Apa kesimpulan tentang tanda itu?",
   "options": [
    "Wajib diproses ulang",
    "Belum dapat dipastikan",
    "Pasti tidak boleh diberi tanda",
    "Pasti sudah mendapat tanda"
   ],
   "key": 1,
   "reason": "Sudah dipindai merupakan syarat perlu. Aturan tidak menyatakan setiap berkas yang memenuhi syarat pasti menerima tanda biru.",
   "group": "plus-2-1"
  },
  {
   "topic": 2,
   "prompt": "Empat tugas dilaksanakan berurutan. R tepat setelah X. T sebelum X. M setelah R. Pilih jadwal yang memenuhi seluruh syarat.",
   "options": [
    "T–X–R–M",
    "X–R–T–M",
    "M–T–X–R",
    "T–X–M–R"
   ],
   "key": 0,
   "reason": "Gabungkan X–R sebagai satu blok. T wajib sebelumnya dan M sesudahnya, sehingga tersusun T–X–R–M.",
   "group": "plus-2-2"
  },
  {
   "topic": 2,
   "prompt": "Mulai dari 462375. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.",
   "options": [
    "23546",
    "27546",
    "23564",
    "23746"
   ],
   "key": 0,
   "reason": "Setelah dipindah menjadi 237546. Digit ketiga adalah 7. Sisanya 23546.",
   "group": "plus-2-3"
  },
  {
   "topic": 2,
   "prompt": "Daftar tunggu dari depan ialah R2, X6, M3, T4. R2 dipindahkan ke belakang, kemudian T4 disisipkan tepat sebelum X6. Siapa urutan ketiga sekarang?",
   "options": [
    "X6",
    "T4",
    "R2",
    "M3"
   ],
   "key": 3,
   "reason": "Sesudah pemindahan pertama urutannya X6, M3, T4, R2. Setelah penyisipan menjadi T4, X6, M3, R2.",
   "group": "plus-2-4"
  },
  {
   "topic": 2,
   "prompt": "Dalam instruksi kerja, mana makna yang paling dekat dengan “menangguhkan”?",
   "options": [
    "mempercepat",
    "membatalkan",
    "menunda",
    "menyetujui"
   ],
   "key": 2,
   "reason": "Pelaksanaan digeser ke waktu lain dan masih dapat dilakukan.",
   "group": "plus-2-5"
  },
  {
   "topic": 2,
   "prompt": "Hubungan termometer dengan suhu setara dengan hubungan barometer dengan …",
   "options": [
    "tekanan udara",
    "curah hujan",
    "kecepatan angin",
    "kelembapan"
   ],
   "key": 0,
   "reason": "Pasangan pertama menghubungkan termometer dengan suhu. Dengan hubungan yang sama, barometer berkaitan langsung dengan tekanan udara. Dua alat ukur menunjukkan besaran yang berbeda.",
   "group": "plus-2-6"
  },
  {
   "topic": 2,
   "prompt": "Tepat satu dari loket T, X, dan R buka. Jika T tutup, maka X buka. Ternyata X tutup. Apa yang pasti benar?",
   "options": [
    "R buka",
    "T dan R buka",
    "T dan R tutup",
    "T buka dan R tutup"
   ],
   "key": 3,
   "reason": "Jika T tutup, X harus buka. Karena X tutup, T buka. Hanya satu yang buka sehingga R tutup.",
   "group": "plus-2-7"
  },
  {
   "topic": 2,
   "prompt": "Siklus pemeriksaan dimulai hari Senin dan berulang setiap 4 hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?",
   "options": [
    "Minggu",
    "Senin",
    "Sabtu",
    "Selasa"
   ],
   "key": 2,
   "reason": "Ada tiga selang, total 12 hari. Sisanya 5 hari setelah minggu penuh dibuang, yaitu Sabtu.",
   "group": "plus-2-8"
  },
  {
   "topic": 2,
   "prompt": "Nomor genap diarahkan ke jalur T, sisanya ke X. Nomor kelipatan tiga selalu dialihkan ke R setelah aturan pertama. Tentukan jalur akhir untuk 24 dan 25 secara berurutan.",
   "options": [
    "R dan X",
    "T dan R",
    "T dan X",
    "R dan T"
   ],
   "key": 0,
   "reason": "24 genap sekaligus kelipatan tiga sehingga berpindah ke R. Nomor 25 ganjil dan bukan kelipatan tiga sehingga menuju X.",
   "group": "plus-2-9"
  },
  {
   "topic": 2,
   "prompt": "Semua paket bertanda prioritas sudah ditimbang. Tidak satu pun paket yang sudah ditimbang ada di baki M. Apa yang pasti benar?",
   "options": [
    "Tidak ada paket bertanda prioritas di baki M",
    "Baki M kosong",
    "Semua paket di luar baki M sudah ditimbang",
    "Semua paket yang sudah ditimbang bertanda prioritas"
   ],
   "key": 0,
   "reason": "Kelompok bertanda prioritas merupakan bagian dari yang sudah ditimbang. Seluruh kelompok itu berada di luar baki M, tetapi isi baki lainnya tidak diketahui.",
   "group": "plus-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hanya paket yang sudah ditimbang boleh menerima tanda prioritas. Paket M6 sudah ditimbang. Apa kesimpulan tentang tanda itu?",
   "options": [
    "Pasti sudah mendapat tanda",
    "Pasti tidak boleh diberi tanda",
    "Belum dapat dipastikan",
    "Wajib diproses ulang"
   ],
   "key": 2,
   "reason": "Sudah ditimbang merupakan syarat perlu. Aturan tidak menyatakan setiap paket yang memenuhi syarat pasti menerima tanda prioritas.",
   "group": "plus-2-1"
  },
  {
   "topic": 2,
   "prompt": "Empat tugas dilaksanakan berurutan. R tepat setelah T. M sebelum T. K setelah R. Pilih jadwal yang memenuhi seluruh syarat.",
   "options": [
    "M–T–R–K",
    "M–T–K–R",
    "T–R–M–K",
    "K–M–T–R"
   ],
   "key": 0,
   "reason": "Gabungkan T–R sebagai satu blok. M wajib sebelumnya dan K sesudahnya, sehingga tersusun M–T–R–K.",
   "group": "plus-2-2"
  },
  {
   "topic": 2,
   "prompt": "Mulai dari 648132. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.",
   "options": [
    "83264",
    "81264",
    "81364",
    "81246"
   ],
   "key": 1,
   "reason": "Setelah dipindah menjadi 813264. Digit ketiga adalah 3. Sisanya 81264.",
   "group": "plus-2-3"
  },
  {
   "topic": 2,
   "prompt": "Daftar tunggu dari depan ialah T4, M6, K1, R8. T4 dipindahkan ke belakang, kemudian R8 disisipkan tepat sebelum M6. Siapa urutan ketiga sekarang?",
   "options": [
    "K1",
    "M6",
    "T4",
    "R8"
   ],
   "key": 0,
   "reason": "Sesudah pemindahan pertama urutannya M6, K1, R8, T4. Setelah penyisipan menjadi R8, M6, K1, T4.",
   "group": "plus-2-4"
  },
  {
   "topic": 2,
   "prompt": "Dalam instruksi kerja, mana makna yang paling dekat dengan “memverifikasi”?",
   "options": [
    "mengirim salinan",
    "menerjemahkan",
    "memeriksa kebenaran",
    "mengurutkan"
   ],
   "key": 2,
   "reason": "Verifikasi menguji apakah informasi sesuai dengan bukti.",
   "group": "plus-2-5"
  },
  {
   "topic": 2,
   "prompt": "Hubungan kompas dengan arah setara dengan hubungan stopwatch dengan …",
   "options": [
    "selang waktu",
    "jarak",
    "langkah",
    "kecepatan"
   ],
   "key": 0,
   "reason": "Pasangan pertama menghubungkan kompas dengan arah. Dengan hubungan yang sama, stopwatch berkaitan langsung dengan selang waktu. Keduanya menunjukkan hal yang dapat diketahui dengan alat itu.",
   "group": "plus-2-6"
  },
  {
   "topic": 2,
   "prompt": "Tepat satu dari loket M, T, dan R buka. Jika M tutup, maka T buka. Ternyata T tutup. Apa yang pasti benar?",
   "options": [
    "R buka",
    "M buka dan R tutup",
    "M dan R tutup",
    "M dan R buka"
   ],
   "key": 1,
   "reason": "Jika M tutup, T harus buka. Karena T tutup, M buka. Hanya satu yang buka sehingga R tutup.",
   "group": "plus-2-7"
  },
  {
   "topic": 2,
   "prompt": "Siklus pemeriksaan dimulai hari Selasa dan berulang setiap 5 hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?",
   "options": [
    "Sabtu",
    "Jumat",
    "Rabu",
    "Kamis"
   ],
   "key": 2,
   "reason": "Ada tiga selang, total 15 hari. Sisanya 1 hari setelah minggu penuh dibuang, yaitu Rabu.",
   "group": "plus-2-8"
  },
  {
   "topic": 2,
   "prompt": "Nomor genap diarahkan ke jalur M, sisanya ke T. Nomor kelipatan tiga selalu dialihkan ke R setelah aturan pertama. Tentukan jalur akhir untuk 30 dan 31 secara berurutan.",
   "options": [
    "M dan R",
    "R dan M",
    "M dan T",
    "R dan T"
   ],
   "key": 3,
   "reason": "30 genap sekaligus kelipatan tiga sehingga berpindah ke R. Nomor 31 ganjil dan bukan kelipatan tiga sehingga menuju T.",
   "group": "plus-2-9"
  },
  {
   "topic": 2,
   "prompt": "Semua peti bertanda ekspor sudah diukur. Tidak satu pun peti yang sudah diukur ada di baki S. Apa yang pasti benar?",
   "options": [
    "Semua peti di luar baki S sudah diukur",
    "Semua peti yang sudah diukur bertanda ekspor",
    "Tidak ada peti bertanda ekspor di baki S",
    "Baki S kosong"
   ],
   "key": 2,
   "reason": "Kelompok bertanda ekspor merupakan bagian dari yang sudah diukur. Seluruh kelompok itu berada di luar baki S, tetapi isi baki lainnya tidak diketahui.",
   "group": "plus-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hanya peti yang sudah diukur boleh menerima tanda ekspor. Peti S2 sudah diukur. Apa kesimpulan tentang tanda itu?",
   "options": [
    "Pasti tidak boleh diberi tanda",
    "Pasti sudah mendapat tanda",
    "Belum dapat dipastikan",
    "Wajib diproses ulang"
   ],
   "key": 2,
   "reason": "Sudah diukur merupakan syarat perlu. Aturan tidak menyatakan setiap peti yang memenuhi syarat pasti menerima tanda ekspor.",
   "group": "plus-2-1"
  },
  {
   "topic": 2,
   "prompt": "Empat tugas dilaksanakan berurutan. X tepat setelah K. S sebelum K. T setelah X. Pilih jadwal yang memenuhi seluruh syarat.",
   "options": [
    "T–S–K–X",
    "S–K–X–T",
    "S–K–T–X",
    "K–X–S–T"
   ],
   "key": 1,
   "reason": "Gabungkan K–X sebagai satu blok. S wajib sebelumnya dan T sesudahnya, sehingga tersusun S–K–X–T.",
   "group": "plus-2-2"
  },
  {
   "topic": 2,
   "prompt": "Mulai dari 279635. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.",
   "options": [
    "96572",
    "93527",
    "96527",
    "96327"
   ],
   "key": 2,
   "reason": "Setelah dipindah menjadi 963527. Digit ketiga adalah 3. Sisanya 96527.",
   "group": "plus-2-3"
  },
  {
   "topic": 2,
   "prompt": "Daftar tunggu dari depan ialah X9, S2, T6, K7. X9 dipindahkan ke belakang, kemudian K7 disisipkan tepat sebelum S2. Siapa urutan ketiga sekarang?",
   "options": [
    "K7",
    "S2",
    "X9",
    "T6"
   ],
   "key": 3,
   "reason": "Sesudah pemindahan pertama urutannya S2, T6, K7, X9. Setelah penyisipan menjadi K7, S2, T6, X9.",
   "group": "plus-2-4"
  },
  {
   "topic": 2,
   "prompt": "Dalam instruksi kerja, mana makna yang paling dekat dengan “merangkum”?",
   "options": [
    "menggandakan",
    "mengacak susunan",
    "mengambil pokok isi",
    "merinci setiap unsur"
   ],
   "key": 2,
   "reason": "Rangkuman mempertahankan gagasan utama dalam bentuk ringkas.",
   "group": "plus-2-5"
  },
  {
   "topic": 2,
   "prompt": "Hubungan arsiparis dengan arsip setara dengan hubungan pustakawan dengan …",
   "options": [
    "koleksi pustaka",
    "pesanan barang",
    "katalog harga",
    "anggaran"
   ],
   "key": 0,
   "reason": "Pasangan pertama menghubungkan arsiparis dengan arsip. Dengan hubungan yang sama, pustakawan berkaitan langsung dengan koleksi pustaka. Keduanya merupakan profesi dan objek yang dikelola.",
   "group": "plus-2-6"
  },
  {
   "topic": 2,
   "prompt": "Tepat satu dari loket S, K, dan X buka. Jika S tutup, maka K buka. Ternyata K tutup. Apa yang pasti benar?",
   "options": [
    "S dan X tutup",
    "S dan X buka",
    "S buka dan X tutup",
    "X buka"
   ],
   "key": 2,
   "reason": "Jika S tutup, K harus buka. Karena K tutup, S buka. Hanya satu yang buka sehingga X tutup.",
   "group": "plus-2-7"
  },
  {
   "topic": 2,
   "prompt": "Siklus pemeriksaan dimulai hari Rabu dan berulang setiap 6 hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?",
   "options": [
    "Minggu",
    "Rabu",
    "Selasa",
    "Senin"
   ],
   "key": 0,
   "reason": "Ada tiga selang, total 18 hari. Sisanya 4 hari setelah minggu penuh dibuang, yaitu Minggu.",
   "group": "plus-2-8"
  },
  {
   "topic": 2,
   "prompt": "Nomor genap diarahkan ke jalur S, sisanya ke K. Nomor kelipatan tiga selalu dialihkan ke X setelah aturan pertama. Tentukan jalur akhir untuk 36 dan 37 secara berurutan.",
   "options": [
    "S dan K",
    "X dan K",
    "X dan S",
    "S dan X"
   ],
   "key": 1,
   "reason": "36 genap sekaligus kelipatan tiga sehingga berpindah ke X. Nomor 37 ganjil dan bukan kelipatan tiga sehingga menuju K.",
   "group": "plus-2-9"
  },
  {
   "topic": 2,
   "prompt": "Semua surat bertanda rahasia sudah disegel. Tidak satu pun surat yang sudah disegel ada di baki R. Apa yang pasti benar?",
   "options": [
    "Semua surat di luar baki R sudah disegel",
    "Baki R kosong",
    "Tidak ada surat bertanda rahasia di baki R",
    "Semua surat yang sudah disegel bertanda rahasia"
   ],
   "key": 2,
   "reason": "Kelompok bertanda rahasia merupakan bagian dari yang sudah disegel. Seluruh kelompok itu berada di luar baki R, tetapi isi baki lainnya tidak diketahui.",
   "group": "plus-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hanya surat yang sudah disegel boleh menerima tanda rahasia. Surat R1 sudah disegel. Apa kesimpulan tentang tanda itu?",
   "options": [
    "Wajib diproses ulang",
    "Pasti sudah mendapat tanda",
    "Belum dapat dipastikan",
    "Pasti tidak boleh diberi tanda"
   ],
   "key": 2,
   "reason": "Sudah disegel merupakan syarat perlu. Aturan tidak menyatakan setiap surat yang memenuhi syarat pasti menerima tanda rahasia.",
   "group": "plus-2-1"
  },
  {
   "topic": 2,
   "prompt": "Empat tugas dilaksanakan berurutan. X tepat setelah M. R sebelum M. K setelah X. Pilih jadwal yang memenuhi seluruh syarat.",
   "options": [
    "R–M–K–X",
    "R–M–X–K",
    "M–X–R–K",
    "K–R–M–X"
   ],
   "key": 1,
   "reason": "Gabungkan M–X sebagai satu blok. R wajib sebelumnya dan K sesudahnya, sehingga tersusun R–M–X–K.",
   "group": "plus-2-2"
  },
  {
   "topic": 2,
   "prompt": "Mulai dari 138742. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.",
   "options": [
    "87413",
    "87213",
    "84213",
    "87231"
   ],
   "key": 1,
   "reason": "Setelah dipindah menjadi 874213. Digit ketiga adalah 4. Sisanya 87213.",
   "group": "plus-2-3"
  },
  {
   "topic": 2,
   "prompt": "Daftar tunggu dari depan ialah M3, K7, R1, X8. M3 dipindahkan ke belakang, kemudian X8 disisipkan tepat sebelum K7. Siapa urutan ketiga sekarang?",
   "options": [
    "R1",
    "K7",
    "M3",
    "X8"
   ],
   "key": 0,
   "reason": "Sesudah pemindahan pertama urutannya K7, R1, X8, M3. Setelah penyisipan menjadi X8, K7, R1, M3.",
   "group": "plus-2-4"
  },
  {
   "topic": 2,
   "prompt": "Dalam instruksi kerja, mana makna yang paling dekat dengan “mengalokasikan”?",
   "options": [
    "menarik kembali",
    "memperkirakan nilai",
    "menetapkan peruntukan",
    "menghapus kebutuhan"
   ],
   "key": 2,
   "reason": "Alokasi menentukan bagian sumber daya untuk kebutuhan tertentu.",
   "group": "plus-2-5"
  },
  {
   "topic": 2,
   "prompt": "Hubungan peta dengan wilayah setara dengan hubungan denah lantai dengan …",
   "options": [
    "tata letak ruang",
    "nilai properti",
    "waktu tempuh",
    "bahan bangunan"
   ],
   "key": 0,
   "reason": "Pasangan pertama menghubungkan peta dengan wilayah. Dengan hubungan yang sama, denah lantai berkaitan langsung dengan tata letak ruang. Keduanya menggambarkan susunan ruang pada skala tertentu.",
   "group": "plus-2-6"
  },
  {
   "topic": 2,
   "prompt": "Tepat satu dari loket R, M, dan X buka. Jika R tutup, maka M buka. Ternyata M tutup. Apa yang pasti benar?",
   "options": [
    "R dan X buka",
    "R dan X tutup",
    "X buka",
    "R buka dan X tutup"
   ],
   "key": 3,
   "reason": "Jika R tutup, M harus buka. Karena M tutup, R buka. Hanya satu yang buka sehingga X tutup.",
   "group": "plus-2-7"
  },
  {
   "topic": 2,
   "prompt": "Siklus pemeriksaan dimulai hari Kamis dan berulang setiap 7 hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?",
   "options": [
    "Minggu",
    "Sabtu",
    "Kamis",
    "Jumat"
   ],
   "key": 2,
   "reason": "Ada tiga selang, total 21 hari. Sisanya 0 hari setelah minggu penuh dibuang, yaitu Kamis.",
   "group": "plus-2-8"
  },
  {
   "topic": 2,
   "prompt": "Nomor genap diarahkan ke jalur R, sisanya ke M. Nomor kelipatan tiga selalu dialihkan ke X setelah aturan pertama. Tentukan jalur akhir untuk 42 dan 43 secara berurutan.",
   "options": [
    "X dan M",
    "R dan M",
    "X dan R",
    "R dan X"
   ],
   "key": 0,
   "reason": "42 genap sekaligus kelipatan tiga sehingga berpindah ke X. Nomor 43 ganjil dan bukan kelipatan tiga sehingga menuju M.",
   "group": "plus-2-9"
  },
  {
   "topic": 2,
   "prompt": "Semua laporan bertanda bulanan sudah ditinjau. Tidak satu pun laporan yang sudah ditinjau ada di baki V. Apa yang pasti benar?",
   "options": [
    "Baki V kosong",
    "Tidak ada laporan bertanda bulanan di baki V",
    "Semua laporan yang sudah ditinjau bertanda bulanan",
    "Semua laporan di luar baki V sudah ditinjau"
   ],
   "key": 1,
   "reason": "Kelompok bertanda bulanan merupakan bagian dari yang sudah ditinjau. Seluruh kelompok itu berada di luar baki V, tetapi isi baki lainnya tidak diketahui.",
   "group": "plus-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hanya laporan yang sudah ditinjau boleh menerima tanda bulanan. Laporan V5 sudah ditinjau. Apa kesimpulan tentang tanda itu?",
   "options": [
    "Pasti tidak boleh diberi tanda",
    "Belum dapat dipastikan",
    "Pasti sudah mendapat tanda",
    "Wajib diproses ulang"
   ],
   "key": 1,
   "reason": "Sudah ditinjau merupakan syarat perlu. Aturan tidak menyatakan setiap laporan yang memenuhi syarat pasti menerima tanda bulanan.",
   "group": "plus-2-1"
  },
  {
   "topic": 2,
   "prompt": "Empat tugas dilaksanakan berurutan. R tepat setelah T. V sebelum T. K setelah R. Pilih jadwal yang memenuhi seluruh syarat.",
   "options": [
    "T–R–V–K",
    "V–T–R–K",
    "V–T–K–R",
    "K–V–T–R"
   ],
   "key": 1,
   "reason": "Gabungkan T–R sebagai satu blok. V wajib sebelumnya dan K sesudahnya, sehingga tersusun V–T–R–K.",
   "group": "plus-2-2"
  },
  {
   "topic": 2,
   "prompt": "Mulai dari 592468. Pindahkan dua digit paling kiri ke belakang tanpa membaliknya, lalu hapus digit ketiga dari kiri. Pilih hasilnya.",
   "options": [
    "24859",
    "26859",
    "24659",
    "24895"
   ],
   "key": 0,
   "reason": "Setelah dipindah menjadi 246859. Digit ketiga adalah 6. Sisanya 24859.",
   "group": "plus-2-3"
  },
  {
   "topic": 2,
   "prompt": "Daftar tunggu dari depan ialah T9, K4, V5, R2. T9 dipindahkan ke belakang, kemudian R2 disisipkan tepat sebelum K4. Siapa urutan ketiga sekarang?",
   "options": [
    "T9",
    "V5",
    "R2",
    "K4"
   ],
   "key": 1,
   "reason": "Sesudah pemindahan pertama urutannya K4, V5, R2, T9. Setelah penyisipan menjadi R2, K4, V5, T9.",
   "group": "plus-2-4"
  },
  {
   "topic": 2,
   "prompt": "Dalam instruksi kerja, mana makna yang paling dekat dengan “merevisi”?",
   "options": [
    "menyebarkan",
    "memusnahkan",
    "mengesahkan",
    "memperbaiki isi"
   ],
   "key": 3,
   "reason": "Revisi mencakup peninjauan dan perubahan untuk memperbaiki isi.",
   "group": "plus-2-5"
  },
  {
   "topic": 2,
   "prompt": "Hubungan kilogram dengan massa setara dengan hubungan liter dengan …",
   "options": [
    "suhu",
    "luas",
    "panjang",
    "volume"
   ],
   "key": 3,
   "reason": "Pasangan pertama menghubungkan kilogram dengan massa. Dengan hubungan yang sama, liter berkaitan langsung dengan volume. Keduanya merupakan satuan dan besaran yang diukur.",
   "group": "plus-2-6"
  },
  {
   "topic": 2,
   "prompt": "Tepat satu dari loket V, T, dan R buka. Jika V tutup, maka T buka. Ternyata T tutup. Apa yang pasti benar?",
   "options": [
    "V dan R tutup",
    "V buka dan R tutup",
    "R buka",
    "V dan R buka"
   ],
   "key": 1,
   "reason": "Jika V tutup, T harus buka. Karena T tutup, V buka. Hanya satu yang buka sehingga R tutup.",
   "group": "plus-2-7"
  },
  {
   "topic": 2,
   "prompt": "Siklus pemeriksaan dimulai hari Jumat dan berulang setiap 8 hari kalender. Hari apa pemeriksaan keempat, jika hari pertama dihitung sebagai pemeriksaan pertama?",
   "options": [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis"
   ],
   "key": 0,
   "reason": "Ada tiga selang, total 24 hari. Sisanya 3 hari setelah minggu penuh dibuang, yaitu Senin.",
   "group": "plus-2-8"
  },
  {
   "topic": 2,
   "prompt": "Nomor genap diarahkan ke jalur V, sisanya ke T. Nomor kelipatan tiga selalu dialihkan ke R setelah aturan pertama. Tentukan jalur akhir untuk 48 dan 49 secara berurutan.",
   "options": [
    "R dan T",
    "V dan R",
    "V dan T",
    "R dan V"
   ],
   "key": 0,
   "reason": "48 genap sekaligus kelipatan tiga sehingga berpindah ke R. Nomor 49 ganjil dan bukan kelipatan tiga sehingga menuju T.",
   "group": "plus-2-9"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Agus lebih cepat dari Dewi tetapi lebih lambat dari Gita. Joko selesai di antara Agus dan Dewi. Siapa yang selesai ketiga?",
   "options": [
    "Joko",
    "Gita",
    "Agus",
    "Dewi"
   ],
   "key": 0,
   "reason": "Urutan tercepat hingga terakhir adalah Gita, Agus, Joko, Dewi. Posisi ketiga ditempati Joko.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Gita, Agus, Dewi, dan Joko masing-masing menjaga satu meja bernomor 1–4 dari kiri. Dewi tepat di kiri Gita. Agus di ujung kanan dan Joko tidak di ujung. Siapa di meja 2?",
   "options": [
    "Dewi",
    "Gita",
    "Joko",
    "Agus"
   ],
   "key": 1,
   "reason": "Agus menempati meja 4. Jika pasangan Dewi dan Gita di 2 dan 3, Joko harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Dewi bertugas, Agus harus ikut. Gita dan Joko tidak boleh bersama. Hari ini Gita sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Joko",
    "Gita",
    "Dewi",
    "Agus"
   ],
   "key": 3,
   "reason": "Joko tidak dapat mendampingi Gita. Memilih Dewi memerlukan tempat ketiga untuk Agus. Jadi hanya Agus yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada KMNBT ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "NTKM",
    "NBKM",
    "NBMK",
    "KMBT"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya NBTKM. Coret huruf ketiga, yaitu T, sehingga tersisa NBKM.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode T7 muncul, lampu M menyala atau bel N berbunyi, atau keduanya. Kode T7 muncul dan lampu M padam. Apa yang pasti?",
   "options": [
    "Lampu M rusak",
    "Kode T7 tidak muncul",
    "Bel N diam",
    "Bel N berbunyi"
   ],
   "key": 3,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel N. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret M dan T dari TBRMNK. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "R",
    "K",
    "N",
    "B"
   ],
   "key": 2,
   "reason": "Sisa dari kiri adalah BRNK. Dari kanan, huruf pertama K dan kedua N.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Bima lebih cepat dari Eka tetapi lebih lambat dari Hadi. Agus selesai di antara Bima dan Eka. Siapa yang selesai ketiga?",
   "options": [
    "Hadi",
    "Eka",
    "Agus",
    "Bima"
   ],
   "key": 2,
   "reason": "Urutan tercepat hingga terakhir adalah Hadi, Bima, Agus, Eka. Posisi ketiga ditempati Agus.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Hadi, Bima, Eka, dan Agus masing-masing menjaga satu meja bernomor 1–4 dari kiri. Eka tepat di kiri Hadi. Bima di ujung kanan dan Agus tidak di ujung. Siapa di meja 2?",
   "options": [
    "Hadi",
    "Bima",
    "Eka",
    "Agus"
   ],
   "key": 0,
   "reason": "Bima menempati meja 4. Jika pasangan Eka dan Hadi di 2 dan 3, Agus harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Eka bertugas, Bima harus ikut. Hadi dan Agus tidak boleh bersama. Hari ini Hadi sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Hadi",
    "Bima",
    "Eka",
    "Agus"
   ],
   "key": 1,
   "reason": "Agus tidak dapat mendampingi Hadi. Memilih Eka memerlukan tempat ketiga untuk Bima. Jadi hanya Bima yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada ESDVG ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "ESVG",
    "DVES",
    "DVSE",
    "DGES"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya DVGES. Coret huruf ketiga, yaitu G, sehingga tersisa DVES.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode T7 muncul, lampu S menyala atau bel D berbunyi, atau keduanya. Kode T7 muncul dan lampu S padam. Apa yang pasti?",
   "options": [
    "Bel D berbunyi",
    "Lampu S rusak",
    "Bel D diam",
    "Kode T7 tidak muncul"
   ],
   "key": 0,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel D. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret S dan G dari DVEGTS. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "V",
    "E",
    "D",
    "T"
   ],
   "key": 1,
   "reason": "Sisa dari kiri adalah DVET. Dari kanan, huruf pertama T dan kedua E.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Citra lebih cepat dari Farah tetapi lebih lambat dari Intan. Bima selesai di antara Citra dan Farah. Siapa yang selesai ketiga?",
   "options": [
    "Bima",
    "Intan",
    "Farah",
    "Citra"
   ],
   "key": 0,
   "reason": "Urutan tercepat hingga terakhir adalah Intan, Citra, Bima, Farah. Posisi ketiga ditempati Bima.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Intan, Citra, Farah, dan Bima masing-masing menjaga satu meja bernomor 1–4 dari kiri. Farah tepat di kiri Intan. Citra di ujung kanan dan Bima tidak di ujung. Siapa di meja 2?",
   "options": [
    "Bima",
    "Intan",
    "Citra",
    "Farah"
   ],
   "key": 1,
   "reason": "Citra menempati meja 4. Jika pasangan Farah dan Intan di 2 dan 3, Bima harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Farah bertugas, Citra harus ikut. Intan dan Bima tidak boleh bersama. Hari ini Intan sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Bima",
    "Farah",
    "Intan",
    "Citra"
   ],
   "key": 3,
   "reason": "Bima tidak dapat mendampingi Intan. Memilih Farah memerlukan tempat ketiga untuk Citra. Jadi hanya Citra yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada HTVFL ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "HTFL",
    "VLHT",
    "VFTH",
    "VFHT"
   ],
   "key": 3,
   "reason": "Setelah digeser, urutannya VFLHT. Coret huruf ketiga, yaitu L, sehingga tersisa VFHT.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode C5 muncul, lampu T menyala atau bel V berbunyi, atau keduanya. Kode C5 muncul dan lampu T padam. Apa yang pasti?",
   "options": [
    "Lampu T rusak",
    "Kode C5 tidak muncul",
    "Bel V berbunyi",
    "Bel V diam"
   ],
   "key": 2,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel V. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret T dan L dari HLTVFC. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "C",
    "V",
    "H",
    "F"
   ],
   "key": 3,
   "reason": "Sisa dari kiri adalah HVFC. Dari kanan, huruf pertama C dan kedua F.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Dewi lebih cepat dari Gita tetapi lebih lambat dari Joko. Citra selesai di antara Dewi dan Gita. Siapa yang selesai ketiga?",
   "options": [
    "Dewi",
    "Citra",
    "Gita",
    "Joko"
   ],
   "key": 1,
   "reason": "Urutan tercepat hingga terakhir adalah Joko, Dewi, Citra, Gita. Posisi ketiga ditempati Citra.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Joko, Dewi, Gita, dan Citra masing-masing menjaga satu meja bernomor 1–4 dari kiri. Gita tepat di kiri Joko. Dewi di ujung kanan dan Citra tidak di ujung. Siapa di meja 2?",
   "options": [
    "Citra",
    "Dewi",
    "Gita",
    "Joko"
   ],
   "key": 3,
   "reason": "Dewi menempati meja 4. Jika pasangan Gita dan Joko di 2 dan 3, Citra harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Gita bertugas, Dewi harus ikut. Joko dan Citra tidak boleh bersama. Hari ini Joko sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Dewi",
    "Joko",
    "Gita",
    "Citra"
   ],
   "key": 0,
   "reason": "Citra tidak dapat mendampingi Joko. Memilih Gita memerlukan tempat ketiga untuk Dewi. Jadi hanya Dewi yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada KPURL ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "ULKP",
    "URKP",
    "URPK",
    "KPRL"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya URLKP. Coret huruf ketiga, yaitu L, sehingga tersisa URKP.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode L1 muncul, lampu P menyala atau bel U berbunyi, atau keduanya. Kode L1 muncul dan lampu P padam. Apa yang pasti?",
   "options": [
    "Kode L1 tidak muncul",
    "Bel U diam",
    "Lampu P rusak",
    "Bel U berbunyi"
   ],
   "key": 3,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel U. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret P dan L dari DKRPLU. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "D",
    "K",
    "R",
    "U"
   ],
   "key": 2,
   "reason": "Sisa dari kiri adalah DKRU. Dari kanan, huruf pertama U dan kedua R.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Eka lebih cepat dari Hadi tetapi lebih lambat dari Agus. Dewi selesai di antara Eka dan Hadi. Siapa yang selesai ketiga?",
   "options": [
    "Eka",
    "Hadi",
    "Dewi",
    "Agus"
   ],
   "key": 2,
   "reason": "Urutan tercepat hingga terakhir adalah Agus, Eka, Dewi, Hadi. Posisi ketiga ditempati Dewi.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Agus, Eka, Hadi, dan Dewi masing-masing menjaga satu meja bernomor 1–4 dari kiri. Hadi tepat di kiri Agus. Eka di ujung kanan dan Dewi tidak di ujung. Siapa di meja 2?",
   "options": [
    "Hadi",
    "Eka",
    "Dewi",
    "Agus"
   ],
   "key": 3,
   "reason": "Eka menempati meja 4. Jika pasangan Hadi dan Agus di 2 dan 3, Dewi harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Hadi bertugas, Eka harus ikut. Agus dan Dewi tidak boleh bersama. Hari ini Agus sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Eka",
    "Hadi",
    "Agus",
    "Dewi"
   ],
   "key": 0,
   "reason": "Dewi tidak dapat mendampingi Agus. Memilih Hadi memerlukan tempat ketiga untuk Eka. Jadi hanya Eka yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada SRVGL ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "SRGL",
    "VGSR",
    "VGRS",
    "VLSR"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya VGLSR. Coret huruf ketiga, yaitu L, sehingga tersisa VGSR.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode R3 muncul, lampu R menyala atau bel V berbunyi, atau keduanya. Kode R3 muncul dan lampu R padam. Apa yang pasti?",
   "options": [
    "Lampu R rusak",
    "Bel V berbunyi",
    "Kode R3 tidak muncul",
    "Bel V diam"
   ],
   "key": 1,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel V. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret R dan L dari RLSEVG. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "S",
    "G",
    "E",
    "V"
   ],
   "key": 3,
   "reason": "Sisa dari kiri adalah SEVG. Dari kanan, huruf pertama G dan kedua V.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Farah lebih cepat dari Intan tetapi lebih lambat dari Bima. Eka selesai di antara Farah dan Intan. Siapa yang selesai ketiga?",
   "options": [
    "Bima",
    "Eka",
    "Intan",
    "Farah"
   ],
   "key": 1,
   "reason": "Urutan tercepat hingga terakhir adalah Bima, Farah, Eka, Intan. Posisi ketiga ditempati Eka.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Bima, Farah, Intan, dan Eka masing-masing menjaga satu meja bernomor 1–4 dari kiri. Intan tepat di kiri Bima. Farah di ujung kanan dan Eka tidak di ujung. Siapa di meja 2?",
   "options": [
    "Intan",
    "Bima",
    "Eka",
    "Farah"
   ],
   "key": 1,
   "reason": "Farah menempati meja 4. Jika pasangan Intan dan Bima di 2 dan 3, Eka harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Intan bertugas, Farah harus ikut. Bima dan Eka tidak boleh bersama. Hari ini Bima sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Farah",
    "Bima",
    "Intan",
    "Eka"
   ],
   "key": 0,
   "reason": "Eka tidak dapat mendampingi Bima. Memilih Intan memerlukan tempat ketiga untuk Farah. Jadi hanya Farah yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada GPFKB ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "FBGP",
    "FKGP",
    "GPKB",
    "FKPG"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya FKBGP. Coret huruf ketiga, yaitu B, sehingga tersisa FKGP.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode G6 muncul, lampu P menyala atau bel F berbunyi, atau keduanya. Kode G6 muncul dan lampu P padam. Apa yang pasti?",
   "options": [
    "Kode G6 tidak muncul",
    "Bel F berbunyi",
    "Lampu P rusak",
    "Bel F diam"
   ],
   "key": 1,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel F. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret P dan B dari BKGFPS. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "F",
    "K",
    "S",
    "G"
   ],
   "key": 0,
   "reason": "Sisa dari kiri adalah KGFS. Dari kanan, huruf pertama S dan kedua F.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Gita lebih cepat dari Joko tetapi lebih lambat dari Citra. Farah selesai di antara Gita dan Joko. Siapa yang selesai ketiga?",
   "options": [
    "Citra",
    "Farah",
    "Joko",
    "Gita"
   ],
   "key": 1,
   "reason": "Urutan tercepat hingga terakhir adalah Citra, Gita, Farah, Joko. Posisi ketiga ditempati Farah.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Citra, Gita, Joko, dan Farah masing-masing menjaga satu meja bernomor 1–4 dari kiri. Joko tepat di kiri Citra. Gita di ujung kanan dan Farah tidak di ujung. Siapa di meja 2?",
   "options": [
    "Citra",
    "Joko",
    "Gita",
    "Farah"
   ],
   "key": 0,
   "reason": "Gita menempati meja 4. Jika pasangan Joko dan Citra di 2 dan 3, Farah harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Joko bertugas, Gita harus ikut. Citra dan Farah tidak boleh bersama. Hari ini Citra sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Citra",
    "Farah",
    "Gita",
    "Joko"
   ],
   "key": 2,
   "reason": "Farah tidak dapat mendampingi Citra. Memilih Joko memerlukan tempat ketiga untuk Gita. Jadi hanya Gita yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada PAGSE ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "GSAP",
    "PASE",
    "GEPA",
    "GSPA"
   ],
   "key": 3,
   "reason": "Setelah digeser, urutannya GSEPA. Coret huruf ketiga, yaitu E, sehingga tersisa GSPA.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode G5 muncul, lampu A menyala atau bel G berbunyi, atau keduanya. Kode G5 muncul dan lampu A padam. Apa yang pasti?",
   "options": [
    "Kode G5 tidak muncul",
    "Bel G diam",
    "Lampu A rusak",
    "Bel G berbunyi"
   ],
   "key": 3,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel G. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret A dan E dari GPAKSE. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "P",
    "S",
    "K",
    "G"
   ],
   "key": 2,
   "reason": "Sisa dari kiri adalah GPKS. Dari kanan, huruf pertama S dan kedua K.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Hadi lebih cepat dari Agus tetapi lebih lambat dari Dewi. Gita selesai di antara Hadi dan Agus. Siapa yang selesai ketiga?",
   "options": [
    "Gita",
    "Agus",
    "Hadi",
    "Dewi"
   ],
   "key": 0,
   "reason": "Urutan tercepat hingga terakhir adalah Dewi, Hadi, Gita, Agus. Posisi ketiga ditempati Gita.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Dewi, Hadi, Agus, dan Gita masing-masing menjaga satu meja bernomor 1–4 dari kiri. Agus tepat di kiri Dewi. Hadi di ujung kanan dan Gita tidak di ujung. Siapa di meja 2?",
   "options": [
    "Gita",
    "Agus",
    "Dewi",
    "Hadi"
   ],
   "key": 2,
   "reason": "Hadi menempati meja 4. Jika pasangan Agus dan Dewi di 2 dan 3, Gita harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Agus bertugas, Hadi harus ikut. Dewi dan Gita tidak boleh bersama. Hari ini Dewi sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Dewi",
    "Gita",
    "Hadi",
    "Agus"
   ],
   "key": 2,
   "reason": "Gita tidak dapat mendampingi Dewi. Memilih Agus memerlukan tempat ketiga untuk Hadi. Jadi hanya Hadi yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada MKBDV ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "BVMK",
    "BDMK",
    "MKDV",
    "BDKM"
   ],
   "key": 1,
   "reason": "Setelah digeser, urutannya BDVMK. Coret huruf ketiga, yaitu V, sehingga tersisa BDMK.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode V2 muncul, lampu K menyala atau bel B berbunyi, atau keduanya. Kode V2 muncul dan lampu K padam. Apa yang pasti?",
   "options": [
    "Bel B berbunyi",
    "Bel B diam",
    "Lampu K rusak",
    "Kode V2 tidak muncul"
   ],
   "key": 0,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel B. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret K dan V dari DKVMHB. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "M",
    "B",
    "H",
    "D"
   ],
   "key": 2,
   "reason": "Sisa dari kiri adalah DMHB. Dari kanan, huruf pertama B dan kedua H.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Intan lebih cepat dari Bima tetapi lebih lambat dari Eka. Hadi selesai di antara Intan dan Bima. Siapa yang selesai ketiga?",
   "options": [
    "Eka",
    "Hadi",
    "Bima",
    "Intan"
   ],
   "key": 1,
   "reason": "Urutan tercepat hingga terakhir adalah Eka, Intan, Hadi, Bima. Posisi ketiga ditempati Hadi.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Eka, Intan, Bima, dan Hadi masing-masing menjaga satu meja bernomor 1–4 dari kiri. Bima tepat di kiri Eka. Intan di ujung kanan dan Hadi tidak di ujung. Siapa di meja 2?",
   "options": [
    "Bima",
    "Intan",
    "Hadi",
    "Eka"
   ],
   "key": 3,
   "reason": "Intan menempati meja 4. Jika pasangan Bima dan Eka di 2 dan 3, Hadi harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Bima bertugas, Intan harus ikut. Eka dan Hadi tidak boleh bersama. Hari ini Eka sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Intan",
    "Bima",
    "Hadi",
    "Eka"
   ],
   "key": 0,
   "reason": "Hadi tidak dapat mendampingi Eka. Memilih Bima memerlukan tempat ketiga untuk Intan. Jadi hanya Intan yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada KRLAT ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "LAKR",
    "LTKR",
    "KRAT",
    "LARK"
   ],
   "key": 0,
   "reason": "Setelah digeser, urutannya LATKR. Coret huruf ketiga, yaitu T, sehingga tersisa LAKR.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode K2 muncul, lampu R menyala atau bel L berbunyi, atau keduanya. Kode K2 muncul dan lampu R padam. Apa yang pasti?",
   "options": [
    "Lampu R rusak",
    "Bel L berbunyi",
    "Bel L diam",
    "Kode K2 tidak muncul"
   ],
   "key": 1,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel L. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret R dan T dari AKERTL. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "A",
    "L",
    "K",
    "E"
   ],
   "key": 3,
   "reason": "Sisa dari kiri adalah AKEL. Dari kanan, huruf pertama L dan kedua E.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Empat orang menyelesaikan pekerjaan pada waktu berbeda. Joko lebih cepat dari Citra tetapi lebih lambat dari Farah. Intan selesai di antara Joko dan Citra. Siapa yang selesai ketiga?",
   "options": [
    "Farah",
    "Intan",
    "Joko",
    "Citra"
   ],
   "key": 1,
   "reason": "Urutan tercepat hingga terakhir adalah Farah, Joko, Intan, Citra. Posisi ketiga ditempati Intan.",
   "group": "lanjut-2-0"
  },
  {
   "topic": 2,
   "prompt": "Farah, Joko, Citra, dan Intan masing-masing menjaga satu meja bernomor 1–4 dari kiri. Citra tepat di kiri Farah. Joko di ujung kanan dan Intan tidak di ujung. Siapa di meja 2?",
   "options": [
    "Intan",
    "Citra",
    "Farah",
    "Joko"
   ],
   "key": 2,
   "reason": "Joko menempati meja 4. Jika pasangan Citra dan Farah di 2 dan 3, Intan harus di ujung. Jadi pasangan itu di 1 dan 2.",
   "group": "lanjut-2-1"
  },
  {
   "topic": 2,
   "prompt": "Dua dari empat orang akan bertugas. Jika Citra bertugas, Joko harus ikut. Farah dan Intan tidak boleh bersama. Hari ini Farah sudah terpilih. Siapa pendampingnya?",
   "options": [
    "Citra",
    "Intan",
    "Farah",
    "Joko"
   ],
   "key": 3,
   "reason": "Intan tidak dapat mendampingi Farah. Memilih Citra memerlukan tempat ketiga untuk Joko. Jadi hanya Joko yang dapat mengisi satu tempat tersisa.",
   "group": "lanjut-2-2"
  },
  {
   "topic": 2,
   "prompt": "Pindahkan dua huruf pertama pada DRKHU ke belakang tanpa membalik urutannya. Lalu hilangkan huruf tengah. Apa hasilnya?",
   "options": [
    "KHRD",
    "KUDR",
    "KHDR",
    "DRHU"
   ],
   "key": 2,
   "reason": "Setelah digeser, urutannya KHUDR. Coret huruf ketiga, yaitu U, sehingga tersisa KHDR.",
   "group": "lanjut-2-3"
  },
  {
   "topic": 2,
   "prompt": "Dalam latihan ini, jika kode K1 muncul, lampu R menyala atau bel K berbunyi, atau keduanya. Kode K1 muncul dan lampu R padam. Apa yang pasti?",
   "options": [
    "Bel K berbunyi",
    "Bel K diam",
    "Kode K1 tidak muncul",
    "Lampu R rusak"
   ],
   "key": 0,
   "reason": "Salah satu sinyal harus aktif. Karena lampu padam, satu-satunya sinyal yang memenuhi aturan adalah bel K. Penyebab lampu padam tidak diketahui.",
   "group": "lanjut-2-4"
  },
  {
   "topic": 2,
   "prompt": "Coret R dan U dari DBUKRH. Baca empat huruf yang tersisa dari kanan. Manakah huruf kedua yang kamu baca?",
   "options": [
    "K",
    "H",
    "B",
    "D"
   ],
   "key": 0,
   "reason": "Sisa dari kiri adalah DBKH. Dari kanan, huruf pertama H dan kedua K.",
   "group": "lanjut-2-5"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “padu”.",
   "options": [
    "seragam",
    "padat",
    "renggang",
    "utuh"
   ],
   "key": 3,
   "reason": "Sesuatu yang padu menyatu menjadi satu kesatuan.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “cermat”.",
   "options": [
    "sederhana",
    "cepat",
    "teliti",
    "hemat waktu"
   ],
   "key": 2,
   "reason": "Dalam pemeriksaan, cermat berarti memperhatikan rincian dengan teliti.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “sahih”.",
   "options": [
    "valid",
    "resmi",
    "rapi",
    "terbaru"
   ],
   "key": 0,
   "reason": "Data sahih dapat diterima kebenarannya. Data baru belum tentu sahih.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “lugas”.",
   "options": [
    "berlebihan",
    "terus terang",
    "berulang",
    "terburu-buru"
   ],
   "key": 1,
   "reason": "Penyampaian lugas langsung pada pokok persoalan.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “kendala”.",
   "options": [
    "hambatan",
    "pilihan",
    "teguran",
    "perkiraan"
   ],
   "key": 0,
   "reason": "Kendala menghalangi atau membatasi kemajuan suatu pekerjaan.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “rancu”.",
   "options": [
    "kacau",
    "rinci",
    "ringkas",
    "utuh"
   ],
   "key": 0,
   "reason": "Penjelasan rancu mencampur hal-hal sehingga maknanya tidak jelas.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “tuntas”.",
   "options": [
    "selesai sebagian",
    "hampir rampung",
    "selesai sepenuhnya",
    "terjadwal"
   ],
   "key": 2,
   "reason": "Pekerjaan yang tuntas sudah diselesaikan secara menyeluruh.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “selaras”.",
   "options": [
    "sebanding jumlahnya",
    "berlawanan",
    "sejalan",
    "serentak"
   ],
   "key": 2,
   "reason": "Dua hal yang selaras sesuai satu sama lain meskipun waktunya berbeda.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “imbauan”.",
   "options": [
    "ajakan",
    "larangan mutlak",
    "putusan",
    "laporan"
   ],
   "key": 0,
   "reason": "Imbauan mengajak seseorang melakukan sesuatu.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih padanan kata yang paling tepat untuk “ikhtisar”.",
   "options": [
    "lampiran",
    "pembukaan",
    "ringkasan",
    "kutipan"
   ],
   "key": 2,
   "reason": "Ikhtisar memuat bagian penting secara singkat.",
   "group": "lanjut-2-6"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “stabil”.",
   "options": [
    "labil",
    "mantap",
    "tetap",
    "ajek"
   ],
   "key": 0,
   "reason": "Stabil berarti mantap, sedangkan labil mudah berubah.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “parsial”.",
   "options": [
    "menyeluruh",
    "sebagian",
    "terbatas",
    "sepotong"
   ],
   "key": 0,
   "reason": "Parsial hanya mencakup sebagian dari keseluruhan.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “permanen”.",
   "options": [
    "abadi",
    "sementara",
    "menetap",
    "tetap"
   ],
   "key": 1,
   "reason": "Permanen bersifat tetap. Sementara memiliki batas waktu.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “tersurat”.",
   "options": [
    "tercatat",
    "tertulis",
    "tersirat",
    "tersusun"
   ],
   "key": 2,
   "reason": "Tersurat dinyatakan jelas dalam tulisan. Tersirat perlu disimpulkan dari konteks.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “konkret”.",
   "options": [
    "abstrak",
    "nyata",
    "jelas",
    "berwujud"
   ],
   "key": 0,
   "reason": "Konkret dapat dikenali secara nyata. Abstrak berupa gagasan atau konsep.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “seragam”.",
   "options": [
    "sama",
    "senada",
    "sejenis",
    "beragam"
   ],
   "key": 3,
   "reason": "Seragam menunjukkan kesamaan. Beragam menunjukkan variasi.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “surplus”.",
   "options": [
    "defisit",
    "sisa",
    "kelebihan",
    "tambahan"
   ],
   "key": 0,
   "reason": "Surplus menunjukkan kelebihan dan defisit menunjukkan kekurangan.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “objektif”.",
   "options": [
    "faktual",
    "netral",
    "tidak memihak",
    "subjektif"
   ],
   "key": 3,
   "reason": "Subjektif dipengaruhi pandangan pribadi. Objektif bertumpu pada fakta.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “longgar”.",
   "options": [
    "renggang",
    "leluasa",
    "ketat",
    "lapang"
   ],
   "key": 2,
   "reason": "Aturan ketat membatasi lebih banyak hal daripada aturan longgar.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Pilih lawan kata yang paling tepat untuk “optimistis”.",
   "options": [
    "percaya diri",
    "penuh harapan",
    "yakin",
    "pesimistis"
   ],
   "key": 3,
   "reason": "Pesimistis cenderung memperkirakan hasil buruk. Optimistis mengharapkan hasil baik.",
   "group": "lanjut-2-7"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. kompas : arah = jam : …",
   "options": [
    "waktu",
    "dinding",
    "jarum",
    "tangan"
   ],
   "key": 0,
   "reason": "Hubungannya adalah alat dan hal yang ditunjukkan. Pasangan yang sesuai ialah jam dan waktu.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. kapal : nakhoda = pesawat : …",
   "options": [
    "penumpang",
    "bandara",
    "pilot",
    "mekanik"
   ],
   "key": 2,
   "reason": "Hubungannya adalah kendaraan dan orang yang mengemudikannya. Pasangan yang sesuai ialah pesawat dan pilot.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. buku : halaman = rantai : …",
   "options": [
    "besi",
    "gembok",
    "roda",
    "mata rantai"
   ],
   "key": 3,
   "reason": "Hubungannya adalah kesatuan dan bagian penyusunnya. Pasangan yang sesuai ialah rantai dan mata rantai.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. hujan : payung = terik : …",
   "options": [
    "awan gelap",
    "panas",
    "naungan",
    "cahaya"
   ],
   "key": 2,
   "reason": "Hubungannya adalah kondisi dan pelindung terhadap kondisi itu. Pasangan yang sesuai ialah terik dan naungan.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. padi : beras = gandum : …",
   "options": [
    "nasi",
    "ladang",
    "tepung terigu",
    "biji kopi"
   ],
   "key": 2,
   "reason": "Hubungannya adalah bahan dan hasil penggilingannya. Pasangan yang sesuai ialah gandum dan tepung terigu.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. koki : dapur = apoteker : …",
   "options": [
    "apotek",
    "pasien",
    "resep",
    "obat"
   ],
   "key": 0,
   "reason": "Hubungannya adalah profesi dan tempat kerja khasnya. Pasangan yang sesuai ialah apoteker dan apotek.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. huruf : kata = kata : …",
   "options": [
    "abjad",
    "kalimat",
    "suku kata",
    "tanda baca"
   ],
   "key": 1,
   "reason": "Hubungannya adalah unsur kecil yang disusun menjadi satuan lebih besar. Pasangan yang sesuai ialah kata dan kalimat.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. termometer : suhu = barometer : …",
   "options": [
    "tekanan udara",
    "jarak",
    "kecepatan angin",
    "curah hujan"
   ],
   "key": 0,
   "reason": "Hubungannya adalah alat ukur dan besaran yang diukur. Pasangan yang sesuai ialah barometer dan tekanan udara.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. pintu : engsel = roda : …",
   "options": [
    "ban",
    "rem",
    "jalan",
    "poros"
   ],
   "key": 3,
   "reason": "Hubungannya adalah benda dan tumpuan gerak putarnya. Pasangan yang sesuai ialah roda dan poros.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. detik : menit = menit : …",
   "options": [
    "hari",
    "tahun",
    "pekan",
    "jam"
   ],
   "key": 3,
   "reason": "Hubungannya adalah satuan waktu dan satuan yang nilainya 60 kali lebih besar. Pasangan yang sesuai ialah menit dan jam.",
   "group": "lanjut-2-8"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. jarum : menjahit = gergaji : …",
   "options": [
    "melipat",
    "mengukur",
    "mengecat",
    "memotong"
   ],
   "key": 3,
   "reason": "Hubungannya adalah alat dan fungsi utamanya. Pasangan yang sesuai ialah gergaji dan memotong.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. telinga : suara = mata : …",
   "options": [
    "cahaya",
    "aroma",
    "rasa",
    "suhu"
   ],
   "key": 0,
   "reason": "Hubungannya adalah indra dan rangsangan yang diterima. Pasangan yang sesuai ialah mata dan cahaya.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. perpustakaan : buku = garasi : …",
   "options": [
    "kendaraan",
    "bahan bakar",
    "mekanik",
    "pengemudi"
   ],
   "key": 0,
   "reason": "Hubungannya adalah tempat dan benda utama yang disimpan. Pasangan yang sesuai ialah garasi dan kendaraan.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. dokter : pasien = guru : …",
   "options": [
    "murid",
    "buku",
    "papan tulis",
    "kelas"
   ],
   "key": 0,
   "reason": "Hubungannya adalah profesi dan penerima langsung layanannya. Pasangan yang sesuai ialah guru dan murid.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. liter : volume = kilogram : …",
   "options": [
    "massa",
    "waktu",
    "gaya",
    "panjang"
   ],
   "key": 0,
   "reason": "Hubungannya adalah satuan dan besaran yang diukur. Pasangan yang sesuai ialah kilogram dan massa.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. benih : tanaman = telur ayam : …",
   "options": [
    "anak ayam",
    "sarang",
    "pakan",
    "bulu"
   ],
   "key": 0,
   "reason": "Hubungannya adalah tahap awal dan hasil perkembangannya. Pasangan yang sesuai ialah telur ayam dan anak ayam.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. roda : mobil = sayap : …",
   "options": [
    "pilot",
    "pesawat",
    "landasan",
    "udara"
   ],
   "key": 1,
   "reason": "Hubungannya adalah komponen dan kendaraan tempat komponen itu terpasang. Pasangan yang sesuai ialah sayap dan pesawat.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. gelap : terang = bising : …",
   "options": [
    "keras",
    "merdu",
    "ramai",
    "senyap"
   ],
   "key": 3,
   "reason": "Hubungannya adalah dua kondisi yang berlawanan. Pasangan yang sesuai ialah bising dan senyap.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. perahu : air = kereta api : …",
   "options": [
    "gerbong",
    "lokomotif",
    "stasiun",
    "rel"
   ],
   "key": 3,
   "reason": "Hubungannya adalah alat transportasi dan jalur yang dilalui. Pasangan yang sesuai ialah kereta api dan rel.",
   "group": "lanjut-2-9"
  },
  {
   "topic": 2,
   "prompt": "Lengkapi analogi berikut. penulis : novel = komponis : …",
   "options": [
    "panggung",
    "alat musik",
    "komposisi musik",
    "penonton"
   ],
   "key": 2,
   "reason": "Hubungannya adalah pencipta dan hasil karyanya. Pasangan yang sesuai ialah komponis dan komposisi musik.",
   "group": "lanjut-2-9"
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
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?<span class=\"psMatrix\"><span>T</span><span>X</span><span>R</span><span>M</span><span>K</span><span>4</span><span>6</span><span>2</span><span>3</span></span>",
   "options": [
    "6",
    "T",
    "3",
    "R"
   ],
   "key": 3,
   "reason": "Sudut kanan atas (R) berpindah ke kanan bawah. Pusat tetap di K.",
   "group": "plus-3-0"
  },
  {
   "topic": 3,
   "prompt": "Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan 2 di tengah baris bawah?<span class=\"psMatrix\"><span>T</span><span>X</span><span>R</span><span>M</span><span>K</span><span>4</span><span>6</span><span>2</span><span>3</span></span>",
   "options": [
    "X",
    "M",
    "4",
    "2"
   ],
   "key": 2,
   "reason": "Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu 4.",
   "group": "plus-3-1"
  },
  {
   "topic": 3,
   "prompt": "Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi 3 × 3 × 3 kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?",
   "options": [
    "24",
    "12",
    "36",
    "8"
   ],
   "key": 1,
   "reason": "Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi 1 kubus seperti itu, total 12.",
   "group": "plus-3-2"
  },
  {
   "topic": 3,
   "prompt": "Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan 1 dan 3, baris belakang 2 dan 4. Dilihat lurus dari depan, berapa kotak satuan pada siluet?",
   "options": [
    "4",
    "10",
    "5",
    "6"
   ],
   "key": 3,
   "reason": "Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya 2 + 4 = 6.",
   "group": "plus-3-3"
  },
  {
   "topic": 3,
   "prompt": "Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?<span class=\"psMatrix\"><span>●■</span><span>■◆</span><span>●◆</span><span>★◆</span><span>◆▲</span><span>★▲</span><span>■★</span><span>★●</span><span>?</span></span>",
   "options": [
    "★★",
    "■●",
    "★●",
    "■★"
   ],
   "key": 1,
   "reason": "Hapus ★ dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ■●.",
   "group": "plus-3-4"
  },
  {
   "topic": 3,
   "prompt": "Panah awal ↑. Putar 90° searah jarum jam sebanyak 3 kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?",
   "options": [
    "↓",
    "←",
    "↑",
    "→"
   ],
   "key": 3,
   "reason": "Setelah rotasi panah menunjuk ←. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya →.",
   "group": "plus-3-5"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris. Bayangkan papan ●■ / ◆★ diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?",
   "options": [
    "●◆ / ■★",
    "★◆ / ■●",
    "■● / ★◆",
    "◆★ / ●■"
   ],
   "key": 3,
   "reason": "Setelah diputar diperoleh ★◆ / ■●. Tukar kiri dan kanan di kedua baris menjadi ◆★ / ●■.",
   "group": "plus-3-6"
  },
  {
   "topic": 3,
   "prompt": "Pita 6 petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-2 dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?",
   "options": [
    "4",
    "2",
    "6",
    "5"
   ],
   "key": 3,
   "reason": "Dua posisi yang bertemu berjumlah 7. Kurangi 2 untuk mendapatkan petak 5.",
   "group": "plus-3-7"
  },
  {
   "topic": 3,
   "prompt": "Lima penanda tersusun melingkar searah jarum jam dalam urutan ●■◆★▲. Mulai di ◆. Maju 4 langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?",
   "options": [
    "★",
    "◆",
    "▲",
    "■"
   ],
   "key": 2,
   "reason": "Dari penanda ketiga maju bersih 2 langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ▲.",
   "group": "plus-3-8"
  },
  {
   "topic": 3,
   "prompt": "Mulai di kotak X. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?<span class=\"psMatrix\"><span>T</span><span>X</span><span>R</span><span>M</span><span>K</span><span>4</span><span>6</span><span>2</span><span>3</span></span>",
   "options": [
    "4",
    "3",
    "X",
    "6"
   ],
   "key": 1,
   "reason": "Urutan dari titik awal ialah X → R → 4 → 3. Kotak tengah tidak dilalui.",
   "group": "plus-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?<span class=\"psMatrix\"><span>M</span><span>T</span><span>R</span><span>K</span><span>S</span><span>6</span><span>4</span><span>8</span><span>1</span></span>",
   "options": [
    "1",
    "4",
    "M",
    "R"
   ],
   "key": 3,
   "reason": "Sudut kanan atas (R) berpindah ke kanan bawah. Pusat tetap di S.",
   "group": "plus-3-0"
  },
  {
   "topic": 3,
   "prompt": "Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan 8 di tengah baris bawah?<span class=\"psMatrix\"><span>M</span><span>T</span><span>R</span><span>K</span><span>S</span><span>6</span><span>4</span><span>8</span><span>1</span></span>",
   "options": [
    "8",
    "K",
    "T",
    "6"
   ],
   "key": 3,
   "reason": "Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu 6.",
   "group": "plus-3-1"
  },
  {
   "topic": 3,
   "prompt": "Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi 4 × 4 × 4 kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?",
   "options": [
    "16",
    "24",
    "48",
    "36"
   ],
   "key": 1,
   "reason": "Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi 2 kubus seperti itu, total 24.",
   "group": "plus-3-2"
  },
  {
   "topic": 3,
   "prompt": "Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan 2 dan 4, baris belakang 3 dan 5. Dilihat lurus dari depan, berapa kotak satuan pada siluet?",
   "options": [
    "6",
    "8",
    "7",
    "14"
   ],
   "key": 1,
   "reason": "Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya 3 + 5 = 8.",
   "group": "plus-3-3"
  },
  {
   "topic": 3,
   "prompt": "Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?<span class=\"psMatrix\"><span>◆●</span><span>●★</span><span>◆★</span><span>■★</span><span>★▲</span><span>■▲</span><span>●■</span><span>■◆</span><span>?</span></span>",
   "options": [
    "■◆",
    "■■",
    "●◆",
    "●■"
   ],
   "key": 2,
   "reason": "Hapus ■ dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ●◆.",
   "group": "plus-3-4"
  },
  {
   "topic": 3,
   "prompt": "Panah awal →. Putar 90° searah jarum jam sebanyak 4 kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?",
   "options": [
    "←",
    "↓",
    "→",
    "↑"
   ],
   "key": 0,
   "reason": "Setelah rotasi panah menunjuk →. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya ←.",
   "group": "plus-3-5"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris. Bayangkan papan ◆● / ★■ diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?",
   "options": [
    "●◆ / ■★",
    "■★ / ●◆",
    "★■ / ◆●",
    "◆★ / ●■"
   ],
   "key": 2,
   "reason": "Setelah diputar diperoleh ■★ / ●◆. Tukar kiri dan kanan di kedua baris menjadi ★■ / ◆●.",
   "group": "plus-3-6"
  },
  {
   "topic": 3,
   "prompt": "Pita 8 petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-3 dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?",
   "options": [
    "7",
    "3",
    "5",
    "6"
   ],
   "key": 3,
   "reason": "Dua posisi yang bertemu berjumlah 9. Kurangi 3 untuk mendapatkan petak 6.",
   "group": "plus-3-7"
  },
  {
   "topic": 3,
   "prompt": "Lima penanda tersusun melingkar searah jarum jam dalam urutan ◆●★■▲. Mulai di ★. Maju 5 langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?",
   "options": [
    "★",
    "◆",
    "■",
    "▲"
   ],
   "key": 1,
   "reason": "Dari penanda ketiga maju bersih 3 langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ◆.",
   "group": "plus-3-8"
  },
  {
   "topic": 3,
   "prompt": "Mulai di kotak R. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?<span class=\"psMatrix\"><span>M</span><span>T</span><span>R</span><span>K</span><span>S</span><span>6</span><span>4</span><span>8</span><span>1</span></span>",
   "options": [
    "K",
    "1",
    "8",
    "R"
   ],
   "key": 2,
   "reason": "Urutan dari titik awal ialah R → 6 → 1 → 8. Kotak tengah tidak dilalui.",
   "group": "plus-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?<span class=\"psMatrix\"><span>S</span><span>K</span><span>X</span><span>T</span><span>V</span><span>2</span><span>7</span><span>9</span><span>6</span></span>",
   "options": [
    "X",
    "S",
    "6",
    "7"
   ],
   "key": 0,
   "reason": "Sudut kanan atas (X) berpindah ke kanan bawah. Pusat tetap di V.",
   "group": "plus-3-0"
  },
  {
   "topic": 3,
   "prompt": "Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan 9 di tengah baris bawah?<span class=\"psMatrix\"><span>S</span><span>K</span><span>X</span><span>T</span><span>V</span><span>2</span><span>7</span><span>9</span><span>6</span></span>",
   "options": [
    "K",
    "9",
    "2",
    "T"
   ],
   "key": 2,
   "reason": "Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu 2.",
   "group": "plus-3-1"
  },
  {
   "topic": 3,
   "prompt": "Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi 5 × 5 × 5 kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?",
   "options": [
    "36",
    "48",
    "60",
    "24"
   ],
   "key": 0,
   "reason": "Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi 3 kubus seperti itu, total 36.",
   "group": "plus-3-2"
  },
  {
   "topic": 3,
   "prompt": "Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan 3 dan 5, baris belakang 4 dan 6. Dilihat lurus dari depan, berapa kotak satuan pada siluet?",
   "options": [
    "18",
    "9",
    "8",
    "10"
   ],
   "key": 3,
   "reason": "Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya 4 + 6 = 10.",
   "group": "plus-3-3"
  },
  {
   "topic": 3,
   "prompt": "Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?<span class=\"psMatrix\"><span>◆■</span><span>■●</span><span>◆●</span><span>★●</span><span>●▲</span><span>★▲</span><span>■★</span><span>★◆</span><span>?</span></span>",
   "options": [
    "■◆",
    "■★",
    "★★",
    "★◆"
   ],
   "key": 0,
   "reason": "Hapus ★ dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ■◆.",
   "group": "plus-3-4"
  },
  {
   "topic": 3,
   "prompt": "Panah awal ↓. Putar 90° searah jarum jam sebanyak 5 kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?",
   "options": [
    "↓",
    "↑",
    "←",
    "→"
   ],
   "key": 3,
   "reason": "Setelah rotasi panah menunjuk ←. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya →.",
   "group": "plus-3-5"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris. Bayangkan papan ◆■ / ●★ diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?",
   "options": [
    "■◆ / ★●",
    "◆● / ■★",
    "●★ / ◆■",
    "★● / ■◆"
   ],
   "key": 2,
   "reason": "Setelah diputar diperoleh ★● / ■◆. Tukar kiri dan kanan di kedua baris menjadi ●★ / ◆■.",
   "group": "plus-3-6"
  },
  {
   "topic": 3,
   "prompt": "Pita 10 petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-4 dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?",
   "options": [
    "4",
    "8",
    "7",
    "6"
   ],
   "key": 2,
   "reason": "Dua posisi yang bertemu berjumlah 11. Kurangi 4 untuk mendapatkan petak 7.",
   "group": "plus-3-7"
  },
  {
   "topic": 3,
   "prompt": "Lima penanda tersusun melingkar searah jarum jam dalam urutan ◆■●★▲. Mulai di ●. Maju 6 langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?",
   "options": [
    "◆",
    "▲",
    "■",
    "★"
   ],
   "key": 2,
   "reason": "Dari penanda ketiga maju bersih 4 langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ■.",
   "group": "plus-3-8"
  },
  {
   "topic": 3,
   "prompt": "Mulai di kotak 2. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?<span class=\"psMatrix\"><span>S</span><span>K</span><span>X</span><span>T</span><span>V</span><span>2</span><span>7</span><span>9</span><span>6</span></span>",
   "options": [
    "S",
    "7",
    "2",
    "9"
   ],
   "key": 1,
   "reason": "Urutan dari titik awal ialah 2 → 6 → 9 → 7. Kotak tengah tidak dilalui.",
   "group": "plus-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?<span class=\"psMatrix\"><span>R</span><span>M</span><span>X</span><span>K</span><span>V</span><span>1</span><span>3</span><span>8</span><span>7</span></span>",
   "options": [
    "3",
    "7",
    "X",
    "R"
   ],
   "key": 2,
   "reason": "Sudut kanan atas (X) berpindah ke kanan bawah. Pusat tetap di V.",
   "group": "plus-3-0"
  },
  {
   "topic": 3,
   "prompt": "Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan 8 di tengah baris bawah?<span class=\"psMatrix\"><span>R</span><span>M</span><span>X</span><span>K</span><span>V</span><span>1</span><span>3</span><span>8</span><span>7</span></span>",
   "options": [
    "M",
    "1",
    "8",
    "K"
   ],
   "key": 1,
   "reason": "Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu 1.",
   "group": "plus-3-1"
  },
  {
   "topic": 3,
   "prompt": "Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi 6 × 6 × 6 kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?",
   "options": [
    "32",
    "72",
    "60",
    "48"
   ],
   "key": 3,
   "reason": "Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi 4 kubus seperti itu, total 48.",
   "group": "plus-3-2"
  },
  {
   "topic": 3,
   "prompt": "Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan 4 dan 6, baris belakang 5 dan 7. Dilihat lurus dari depan, berapa kotak satuan pada siluet?",
   "options": [
    "10",
    "11",
    "12",
    "22"
   ],
   "key": 2,
   "reason": "Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya 5 + 7 = 12.",
   "group": "plus-3-3"
  },
  {
   "topic": 3,
   "prompt": "Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?<span class=\"psMatrix\"><span>●★</span><span>★▲</span><span>●▲</span><span>◆▲</span><span>▲■</span><span>◆■</span><span>★◆</span><span>◆●</span><span>?</span></span>",
   "options": [
    "◆●",
    "◆◆",
    "★◆",
    "★●"
   ],
   "key": 3,
   "reason": "Hapus ◆ dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ★●.",
   "group": "plus-3-4"
  },
  {
   "topic": 3,
   "prompt": "Panah awal ←. Putar 90° searah jarum jam sebanyak 6 kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?",
   "options": [
    "↓",
    "↑",
    "←",
    "→"
   ],
   "key": 2,
   "reason": "Setelah rotasi panah menunjuk →. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya ←.",
   "group": "plus-3-5"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris. Bayangkan papan ●★ / ▲◆ diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?",
   "options": [
    "◆▲ / ★●",
    "★● / ◆▲",
    "▲◆ / ●★",
    "●▲ / ★◆"
   ],
   "key": 2,
   "reason": "Setelah diputar diperoleh ◆▲ / ★●. Tukar kiri dan kanan di kedua baris menjadi ▲◆ / ●★.",
   "group": "plus-3-6"
  },
  {
   "topic": 3,
   "prompt": "Pita 12 petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-5 dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?",
   "options": [
    "7",
    "8",
    "5",
    "9"
   ],
   "key": 1,
   "reason": "Dua posisi yang bertemu berjumlah 13. Kurangi 5 untuk mendapatkan petak 8.",
   "group": "plus-3-7"
  },
  {
   "topic": 3,
   "prompt": "Lima penanda tersusun melingkar searah jarum jam dalam urutan ●★▲◆■. Mulai di ▲. Maju 7 langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?",
   "options": [
    "▲",
    "■",
    "●",
    "★"
   ],
   "key": 0,
   "reason": "Dari penanda ketiga maju bersih 5 langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ▲.",
   "group": "plus-3-8"
  },
  {
   "topic": 3,
   "prompt": "Mulai di kotak 7. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?<span class=\"psMatrix\"><span>R</span><span>M</span><span>X</span><span>K</span><span>V</span><span>1</span><span>3</span><span>8</span><span>7</span></span>",
   "options": [
    "K",
    "3",
    "7",
    "M"
   ],
   "key": 0,
   "reason": "Urutan dari titik awal ialah 7 → 8 → 3 → K. Kotak tengah tidak dilalui.",
   "group": "plus-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° searah jarum jam. Huruf apa yang kini berada di sudut kanan bawah?<span class=\"psMatrix\"><span>V</span><span>T</span><span>R</span><span>K</span><span>S</span><span>5</span><span>9</span><span>2</span><span>4</span></span>",
   "options": [
    "9",
    "4",
    "R",
    "V"
   ],
   "key": 2,
   "reason": "Sudut kanan atas (R) berpindah ke kanan bawah. Pusat tetap di S.",
   "group": "plus-3-0"
  },
  {
   "topic": 3,
   "prompt": "Cerminkan papan pada diagonal dari kiri atas ke kanan bawah. Simbol apa yang menggantikan 2 di tengah baris bawah?<span class=\"psMatrix\"><span>V</span><span>T</span><span>R</span><span>K</span><span>S</span><span>5</span><span>9</span><span>2</span><span>4</span></span>",
   "options": [
    "K",
    "T",
    "2",
    "5"
   ],
   "key": 3,
   "reason": "Pencerminan menukar baris dengan kolom. Posisi (3,2) menerima isi posisi (2,3), yaitu 5.",
   "group": "plus-3-1"
  },
  {
   "topic": 3,
   "prompt": "Kubus utuh dicat pada semua permukaan luar lalu dipotong menjadi 7 × 7 × 7 kubus kecil. Berapa kubus kecil yang tepat dua sisinya bercat?",
   "options": [
    "40",
    "84",
    "60",
    "72"
   ],
   "key": 2,
   "reason": "Tepat dua sisi bercat hanya terdapat pada rusuk selain kedua ujung. Ada 12 rusuk berisi 5 kubus seperti itu, total 60.",
   "group": "plus-3-2"
  },
  {
   "topic": 3,
   "prompt": "Empat tumpukan kubus pada lantai 2 × 2 memiliki tinggi baris depan 5 dan 7, baris belakang 6 dan 8. Dilihat lurus dari depan, berapa kotak satuan pada siluet?",
   "options": [
    "12",
    "13",
    "14",
    "26"
   ],
   "key": 2,
   "reason": "Ambil tinggi terbesar di tiap kolom tanpa menjumlahkan yang saling menutupi. Hasilnya 6 + 8 = 14.",
   "group": "plus-3-3"
  },
  {
   "topic": 3,
   "prompt": "Pada setiap baris, simbol yang muncul di kedua kotak pertama saling menghapus. Mana isi kotak terakhir?<span class=\"psMatrix\"><span>★▲</span><span>▲◆</span><span>★◆</span><span>●◆</span><span>◆■</span><span>●■</span><span>▲●</span><span>●★</span><span>?</span></span>",
   "options": [
    "●★",
    "●●",
    "▲●",
    "▲★"
   ],
   "key": 3,
   "reason": "Hapus ● dari kedua kotak pada baris terakhir. Baca sisa simbol dari kiri ke kanan, yaitu ▲★.",
   "group": "plus-3-4"
  },
  {
   "topic": 3,
   "prompt": "Panah awal ↑. Putar 90° searah jarum jam sebanyak 7 kali, lalu cerminkan melalui garis vertikal. Ke mana panah menunjuk?",
   "options": [
    "→",
    "↑",
    "↓",
    "←"
   ],
   "key": 0,
   "reason": "Setelah rotasi panah menunjuk ←. Cermin vertikal menukar kanan dengan kiri dan mempertahankan atas atau bawah. Hasilnya →.",
   "group": "plus-3-5"
  },
  {
   "topic": 3,
   "prompt": "Garis miring memisahkan baris. Bayangkan papan ★▲ / ◆● diputar 180°, lalu dua kolomnya ditukar. Bagaimana hasilnya?",
   "options": [
    "★◆ / ▲●",
    "●◆ / ▲★",
    "▲★ / ●◆",
    "◆● / ★▲"
   ],
   "key": 3,
   "reason": "Setelah diputar diperoleh ●◆ / ▲★. Tukar kiri dan kanan di kedua baris menjadi ◆● / ★▲.",
   "group": "plus-3-6"
  },
  {
   "topic": 3,
   "prompt": "Pita 14 petak dilipat dua tepat di tengah sehingga ujung kanan bertemu ujung kiri. Lubang dibuat menembus petak ke-6 dari kiri pada lipatan itu. Saat dibuka, petak mana lagi yang berlubang jika dihitung dari kiri?",
   "options": [
    "9",
    "8",
    "6",
    "10"
   ],
   "key": 0,
   "reason": "Dua posisi yang bertemu berjumlah 15. Kurangi 6 untuk mendapatkan petak 9.",
   "group": "plus-3-7"
  },
  {
   "topic": 3,
   "prompt": "Lima penanda tersusun melingkar searah jarum jam dalam urutan ★▲◆●■. Mulai di ◆. Maju 8 langkah searah jarum jam, lalu mundur dua langkah. Di mana kamu berhenti?",
   "options": [
    "▲",
    "●",
    "◆",
    "★"
   ],
   "key": 1,
   "reason": "Dari penanda ketiga maju bersih 6 langkah. Setelah setiap lima langkah posisi berulang. Hasilnya ●.",
   "group": "plus-3-8"
  },
  {
   "topic": 3,
   "prompt": "Mulai di kotak 2. Telusuri tepi papan searah jarum jam tiga langkah, satu langkah berpindah ke kotak berikutnya. Di mana akhirnya?<span class=\"psMatrix\"><span>V</span><span>T</span><span>R</span><span>K</span><span>S</span><span>5</span><span>9</span><span>2</span><span>4</span></span>",
   "options": [
    "2",
    "V",
    "K",
    "R"
   ],
   "key": 1,
   "reason": "Urutan dari titik awal ialah 2 → 9 → K → V. Kotak tengah tidak dilalui.",
   "group": "plus-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>K</span><span>M</span><span>N</span><span>B</span><span>T</span><span>R</span><span>L</span><span>D</span><span>S</span></span>",
   "options": [
    "BTR",
    "RTB",
    "MTD",
    "DTM"
   ],
   "key": 2,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas M berpindah ke kiri dan ujung bawah D ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah N?<span class=\"psMatrix\"><span>K</span><span>M</span><span>N</span><span>B</span><span>T</span><span>R</span><span>L</span><span>D</span><span>S</span></span>",
   "options": [
    "RTB",
    "RSD",
    "TRS",
    "BTR"
   ],
   "key": 0,
   "reason": "Dari N turun ke R, lalu ke kiri melewati T dan B.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>K</span><span>M</span><span>N</span><span>B</span><span>T</span><span>R</span><span>L</span><span>D</span><span>S</span></span>",
   "options": [
    "LRM",
    "LTN",
    "KTS",
    "DRK"
   ],
   "key": 0,
   "reason": "Baris baru ialah LSD, BRT, dan KNM. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 3 kali sebelum berganti. Jika urutannya ↑ ← ↓ → lalu berulang, apa panah ke-4?",
   "options": [
    "←",
    "↑",
    "↓",
    "→"
   ],
   "key": 0,
   "reason": "Sesudah 1 kelompok penuh, panah berikutnya memulai kelompok ke-2. Arahnya ←.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 3 × 4 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "5",
    "6",
    "2",
    "12"
   ],
   "key": 2,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 1 × 2 × 1, sehingga ada 2 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di K dan bergerak 6 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>K</span><span>M</span><span>N</span><span>B</span><span>T</span><span>R</span><span>L</span><span>D</span><span>S</span></span>",
   "options": [
    "B",
    "L",
    "D",
    "T"
   ],
   "key": 1,
   "reason": "Lintasannya K → M → N → R → S → D → L → B lalu kembali ke K. Sisa pembagian 6 dengan 8 adalah 6, sehingga posisi akhir L.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>■▲</span><span>◆▲</span><span>▲</span><span>★◆</span><span>◆●</span><span>◆</span><span>●■</span><span>▲●</span><span>?</span></span>",
   "options": [
    "▲",
    "◆",
    "●",
    "■"
   ],
   "key": 2,
   "reason": "Bandingkan ●■ dan ▲●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>■▲</span><span>◆★</span><span>■★</span><span>●◆</span><span>■▲</span><span>●▲</span><span>◆▲</span><span>★●</span><span>?</span></span>",
   "options": [
    "▲●",
    "◆●",
    "▲★",
    "◆★"
   ],
   "key": 1,
   "reason": "Kotak kiri terakhir dimulai ◆. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ◆●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 3 baris dan 5 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "6",
    "8",
    "5",
    "7"
   ],
   "key": 0,
   "reason": "Tidak perlu menghitung petak awal. Turun 2 kali dan ke kanan 4 kali, total 6 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 3 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "9",
    "6",
    "12",
    "10"
   ],
   "key": 0,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 5 kubus. Rata-ratanya 3, dikalikan 3 tingkat menjadi 9.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>E</span><span>S</span><span>D</span><span>V</span><span>G</span><span>T</span><span>B</span><span>H</span><span>M</span></span>",
   "options": [
    "SGH",
    "TGV",
    "VGT",
    "HGS"
   ],
   "key": 0,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas S berpindah ke kiri dan ujung bawah H ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah D?<span class=\"psMatrix\"><span>E</span><span>S</span><span>D</span><span>V</span><span>G</span><span>T</span><span>B</span><span>H</span><span>M</span></span>",
   "options": [
    "TMH",
    "GTM",
    "TGV",
    "VGT"
   ],
   "key": 2,
   "reason": "Dari D turun ke T, lalu ke kiri melewati G dan V.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>E</span><span>S</span><span>D</span><span>V</span><span>G</span><span>T</span><span>B</span><span>H</span><span>M</span></span>",
   "options": [
    "BTS",
    "BGD",
    "HTE",
    "EGM"
   ],
   "key": 0,
   "reason": "Baris baru ialah BMH, VTG, dan EDS. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 4 kali sebelum berganti. Jika urutannya → ↓ ← ↑ lalu berulang, apa panah ke-9?",
   "options": [
    "←",
    "↓",
    "→",
    "↑"
   ],
   "key": 0,
   "reason": "Sesudah 2 kelompok penuh, panah berikutnya memulai kelompok ke-3. Arahnya ←.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 4 × 5 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "12",
    "20",
    "13",
    "6"
   ],
   "key": 3,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 2 × 3 × 1, sehingga ada 6 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di E dan bergerak 7 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>E</span><span>S</span><span>D</span><span>V</span><span>G</span><span>T</span><span>B</span><span>H</span><span>M</span></span>",
   "options": [
    "E",
    "G",
    "V",
    "B"
   ],
   "key": 2,
   "reason": "Lintasannya E → S → D → T → M → H → B → V lalu kembali ke E. Sisa pembagian 7 dengan 8 adalah 7, sehingga posisi akhir V.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>◆●</span><span>▲●</span><span>●</span><span>★▲</span><span>▲■</span><span>▲</span><span>■◆</span><span>●■</span><span>?</span></span>",
   "options": [
    "●",
    "◆",
    "■",
    "▲"
   ],
   "key": 2,
   "reason": "Bandingkan ■◆ dan ●■. Hanya ■ muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>◆●</span><span>▲★</span><span>◆★</span><span>■▲</span><span>◆●</span><span>■●</span><span>▲●</span><span>★■</span><span>?</span></span>",
   "options": [
    "▲★",
    "●★",
    "●■",
    "▲■"
   ],
   "key": 3,
   "reason": "Kotak kiri terakhir dimulai ▲. Kotak tengah berakhir ■. Gabungkan keduanya menjadi ▲■.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 4 baris dan 6 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "10",
    "7",
    "9",
    "8"
   ],
   "key": 3,
   "reason": "Tidak perlu menghitung petak awal. Turun 3 kali dan ke kanan 5 kali, total 8 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 4 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "16",
    "20",
    "17",
    "12"
   ],
   "key": 0,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 7 kubus. Rata-ratanya 4, dikalikan 4 tingkat menjadi 16.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>H</span><span>T</span><span>V</span><span>F</span><span>L</span><span>C</span><span>M</span><span>N</span><span>B</span></span>",
   "options": [
    "NLT",
    "FLC",
    "TLN",
    "CLF"
   ],
   "key": 2,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas T berpindah ke kiri dan ujung bawah N ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah V?<span class=\"psMatrix\"><span>H</span><span>T</span><span>V</span><span>F</span><span>L</span><span>C</span><span>M</span><span>N</span><span>B</span></span>",
   "options": [
    "CLF",
    "LCB",
    "FLC",
    "CBN"
   ],
   "key": 0,
   "reason": "Dari V turun ke C, lalu ke kiri melewati L dan F.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>H</span><span>T</span><span>V</span><span>F</span><span>L</span><span>C</span><span>M</span><span>N</span><span>B</span></span>",
   "options": [
    "MLV",
    "HLB",
    "NCH",
    "MCT"
   ],
   "key": 3,
   "reason": "Baris baru ialah MBN, FCL, dan HVT. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 5 kali sebelum berganti. Jika urutannya ↓ → ↑ ← lalu berulang, apa panah ke-16?",
   "options": [
    "→",
    "↑",
    "←",
    "↓"
   ],
   "key": 2,
   "reason": "Sesudah 3 kelompok penuh, panah berikutnya memulai kelompok ke-4. Arahnya ←.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 5 × 6 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "25",
    "20",
    "12",
    "30"
   ],
   "key": 2,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 3 × 4 × 1, sehingga ada 12 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di H dan bergerak 8 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>H</span><span>T</span><span>V</span><span>F</span><span>L</span><span>C</span><span>M</span><span>N</span><span>B</span></span>",
   "options": [
    "H",
    "T",
    "L",
    "F"
   ],
   "key": 0,
   "reason": "Lintasannya H → T → V → C → B → N → M → F lalu kembali ke H. Sisa pembagian 8 dengan 8 adalah 0, sehingga posisi akhir H.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>★▲</span><span>■▲</span><span>▲</span><span>◆■</span><span>■●</span><span>■</span><span>●★</span><span>▲●</span><span>?</span></span>",
   "options": [
    "●",
    "■",
    "★",
    "▲"
   ],
   "key": 0,
   "reason": "Bandingkan ●★ dan ▲●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>★▲</span><span>■◆</span><span>★◆</span><span>●■</span><span>★▲</span><span>●▲</span><span>■▲</span><span>◆●</span><span>?</span></span>",
   "options": [
    "▲◆",
    "▲●",
    "■◆",
    "■●"
   ],
   "key": 3,
   "reason": "Kotak kiri terakhir dimulai ■. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ■●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 5 baris dan 7 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "11",
    "9",
    "12",
    "10"
   ],
   "key": 3,
   "reason": "Tidak perlu menghitung petak awal. Turun 4 kali dan ke kanan 6 kali, total 10 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 5 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "25",
    "30",
    "20",
    "26"
   ],
   "key": 0,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 9 kubus. Rata-ratanya 5, dikalikan 5 tingkat menjadi 25.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>K</span><span>P</span><span>U</span><span>R</span><span>L</span><span>D</span><span>N</span><span>H</span><span>B</span></span>",
   "options": [
    "RLD",
    "HLP",
    "DLR",
    "PLH"
   ],
   "key": 3,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas P berpindah ke kiri dan ujung bawah H ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah U?<span class=\"psMatrix\"><span>K</span><span>P</span><span>U</span><span>R</span><span>L</span><span>D</span><span>N</span><span>H</span><span>B</span></span>",
   "options": [
    "DLR",
    "DBH",
    "LDB",
    "RLD"
   ],
   "key": 0,
   "reason": "Dari U turun ke D, lalu ke kiri melewati L dan R.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>K</span><span>P</span><span>U</span><span>R</span><span>L</span><span>D</span><span>N</span><span>H</span><span>B</span></span>",
   "options": [
    "NLU",
    "KLB",
    "HDK",
    "NDP"
   ],
   "key": 3,
   "reason": "Baris baru ialah NBH, RDL, dan KUP. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 6 kali sebelum berganti. Jika urutannya ← ↑ → ↓ lalu berulang, apa panah ke-7?",
   "options": [
    "↑",
    "→",
    "←",
    "↓"
   ],
   "key": 0,
   "reason": "Sesudah 1 kelompok penuh, panah berikutnya memulai kelompok ke-2. Arahnya ↑.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 6 × 7 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "42",
    "30",
    "20",
    "41"
   ],
   "key": 2,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 4 × 5 × 1, sehingga ada 20 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di K dan bergerak 9 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>K</span><span>P</span><span>U</span><span>R</span><span>L</span><span>D</span><span>N</span><span>H</span><span>B</span></span>",
   "options": [
    "K",
    "P",
    "U",
    "L"
   ],
   "key": 1,
   "reason": "Lintasannya K → P → U → D → B → H → N → R lalu kembali ke K. Sisa pembagian 9 dengan 8 adalah 1, sehingga posisi akhir P.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>★▲</span><span>◆▲</span><span>▲</span><span>■◆</span><span>◆●</span><span>◆</span><span>●★</span><span>▲●</span><span>?</span></span>",
   "options": [
    "◆",
    "★",
    "▲",
    "●"
   ],
   "key": 3,
   "reason": "Bandingkan ●★ dan ▲●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>★▲</span><span>◆■</span><span>★■</span><span>●◆</span><span>★▲</span><span>●▲</span><span>◆▲</span><span>■●</span><span>?</span></span>",
   "options": [
    "◆■",
    "▲■",
    "◆●",
    "▲●"
   ],
   "key": 2,
   "reason": "Kotak kiri terakhir dimulai ◆. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ◆●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 6 baris dan 8 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "11",
    "14",
    "12",
    "13"
   ],
   "key": 2,
   "reason": "Tidak perlu menghitung petak awal. Turun 5 kali dan ke kanan 7 kali, total 12 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 6 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "37",
    "30",
    "42",
    "36"
   ],
   "key": 3,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 11 kubus. Rata-ratanya 6, dikalikan 6 tingkat menjadi 36.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>S</span><span>R</span><span>V</span><span>G</span><span>L</span><span>E</span><span>U</span><span>D</span><span>A</span></span>",
   "options": [
    "GLE",
    "ELG",
    "DLR",
    "RLD"
   ],
   "key": 3,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas R berpindah ke kiri dan ujung bawah D ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah V?<span class=\"psMatrix\"><span>S</span><span>R</span><span>V</span><span>G</span><span>L</span><span>E</span><span>U</span><span>D</span><span>A</span></span>",
   "options": [
    "GLE",
    "ELG",
    "LEA",
    "EAD"
   ],
   "key": 1,
   "reason": "Dari V turun ke E, lalu ke kiri melewati L dan G.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>S</span><span>R</span><span>V</span><span>G</span><span>L</span><span>E</span><span>U</span><span>D</span><span>A</span></span>",
   "options": [
    "ULV",
    "UER",
    "DES",
    "SLA"
   ],
   "key": 1,
   "reason": "Baris baru ialah UAD, GEL, dan SVR. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 7 kali sebelum berganti. Jika urutannya ↑ ← ↓ → lalu berulang, apa panah ke-15?",
   "options": [
    "→",
    "↓",
    "↑",
    "←"
   ],
   "key": 1,
   "reason": "Sesudah 2 kelompok penuh, panah berikutnya memulai kelompok ke-3. Arahnya ↓.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 7 × 8 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "56",
    "30",
    "61",
    "42"
   ],
   "key": 1,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 5 × 6 × 1, sehingga ada 30 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di S dan bergerak 10 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>S</span><span>R</span><span>V</span><span>G</span><span>L</span><span>E</span><span>U</span><span>D</span><span>A</span></span>",
   "options": [
    "R",
    "L",
    "E",
    "V"
   ],
   "key": 3,
   "reason": "Lintasannya S → R → V → E → A → D → U → G lalu kembali ke S. Sisa pembagian 10 dengan 8 adalah 2, sehingga posisi akhir V.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>▲●</span><span>◆●</span><span>●</span><span>★◆</span><span>◆■</span><span>◆</span><span>■▲</span><span>●■</span><span>?</span></span>",
   "options": [
    "▲",
    "■",
    "●",
    "◆"
   ],
   "key": 1,
   "reason": "Bandingkan ■▲ dan ●■. Hanya ■ muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>▲●</span><span>◆★</span><span>▲★</span><span>■◆</span><span>▲●</span><span>■●</span><span>◆●</span><span>★■</span><span>?</span></span>",
   "options": [
    "●★",
    "●■",
    "◆★",
    "◆■"
   ],
   "key": 3,
   "reason": "Kotak kiri terakhir dimulai ◆. Kotak tengah berakhir ■. Gabungkan keduanya menjadi ◆■.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 7 baris dan 9 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "15",
    "16",
    "13",
    "14"
   ],
   "key": 3,
   "reason": "Tidak perlu menghitung petak awal. Turun 6 kali dan ke kanan 8 kali, total 14 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 7 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "49",
    "42",
    "50",
    "56"
   ],
   "key": 0,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 13 kubus. Rata-ratanya 7, dikalikan 7 tingkat menjadi 49.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>G</span><span>P</span><span>F</span><span>K</span><span>B</span><span>S</span><span>V</span><span>U</span><span>M</span></span>",
   "options": [
    "SBK",
    "PBU",
    "UBP",
    "KBS"
   ],
   "key": 1,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas P berpindah ke kiri dan ujung bawah U ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah F?<span class=\"psMatrix\"><span>G</span><span>P</span><span>F</span><span>K</span><span>B</span><span>S</span><span>V</span><span>U</span><span>M</span></span>",
   "options": [
    "BSM",
    "KBS",
    "SMU",
    "SBK"
   ],
   "key": 3,
   "reason": "Dari F turun ke S, lalu ke kiri melewati B dan K.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>G</span><span>P</span><span>F</span><span>K</span><span>B</span><span>S</span><span>V</span><span>U</span><span>M</span></span>",
   "options": [
    "VSP",
    "VBF",
    "USG",
    "GBM"
   ],
   "key": 0,
   "reason": "Baris baru ialah VMU, KSB, dan GFP. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 8 kali sebelum berganti. Jika urutannya → ↓ ← ↑ lalu berulang, apa panah ke-25?",
   "options": [
    "→",
    "←",
    "↓",
    "↑"
   ],
   "key": 3,
   "reason": "Sesudah 3 kelompok penuh, panah berikutnya memulai kelompok ke-4. Arahnya ↑.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 8 × 9 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "56",
    "72",
    "42",
    "85"
   ],
   "key": 2,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 6 × 7 × 1, sehingga ada 42 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di G dan bergerak 11 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>G</span><span>P</span><span>F</span><span>K</span><span>B</span><span>S</span><span>V</span><span>U</span><span>M</span></span>",
   "options": [
    "F",
    "M",
    "B",
    "S"
   ],
   "key": 3,
   "reason": "Lintasannya G → P → F → S → M → U → V → K lalu kembali ke G. Sisa pembagian 11 dengan 8 adalah 3, sehingga posisi akhir S.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>●▲</span><span>◆▲</span><span>▲</span><span>■◆</span><span>◆★</span><span>◆</span><span>★●</span><span>▲★</span><span>?</span></span>",
   "options": [
    "▲",
    "●",
    "★",
    "◆"
   ],
   "key": 2,
   "reason": "Bandingkan ★● dan ▲★. Hanya ★ muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>●▲</span><span>◆■</span><span>●■</span><span>★◆</span><span>●▲</span><span>★▲</span><span>◆▲</span><span>■★</span><span>?</span></span>",
   "options": [
    "◆★",
    "◆■",
    "▲★",
    "▲■"
   ],
   "key": 0,
   "reason": "Kotak kiri terakhir dimulai ◆. Kotak tengah berakhir ★. Gabungkan keduanya menjadi ◆★.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 8 baris dan 10 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "18",
    "16",
    "15",
    "17"
   ],
   "key": 1,
   "reason": "Tidak perlu menghitung petak awal. Turun 7 kali dan ke kanan 9 kali, total 16 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 8 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "56",
    "64",
    "72",
    "65"
   ],
   "key": 1,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 15 kubus. Rata-ratanya 8, dikalikan 8 tingkat menjadi 64.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>P</span><span>A</span><span>G</span><span>S</span><span>E</span><span>K</span><span>U</span><span>R</span><span>T</span></span>",
   "options": [
    "SEK",
    "KES",
    "AER",
    "REA"
   ],
   "key": 2,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas A berpindah ke kiri dan ujung bawah R ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah G?<span class=\"psMatrix\"><span>P</span><span>A</span><span>G</span><span>S</span><span>E</span><span>K</span><span>U</span><span>R</span><span>T</span></span>",
   "options": [
    "EKT",
    "KTR",
    "KES",
    "SEK"
   ],
   "key": 2,
   "reason": "Dari G turun ke K, lalu ke kiri melewati E dan S.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>P</span><span>A</span><span>G</span><span>S</span><span>E</span><span>K</span><span>U</span><span>R</span><span>T</span></span>",
   "options": [
    "UKA",
    "UEG",
    "PET",
    "RKP"
   ],
   "key": 0,
   "reason": "Baris baru ialah UTR, SKE, dan PGA. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 9 kali sebelum berganti. Jika urutannya ↓ → ↑ ← lalu berulang, apa panah ke-10?",
   "options": [
    "↑",
    "→",
    "↓",
    "←"
   ],
   "key": 1,
   "reason": "Sesudah 1 kelompok penuh, panah berikutnya memulai kelompok ke-2. Arahnya →.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 9 × 10 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "90",
    "72",
    "113",
    "56"
   ],
   "key": 3,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 7 × 8 × 1, sehingga ada 56 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di P dan bergerak 12 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>P</span><span>A</span><span>G</span><span>S</span><span>E</span><span>K</span><span>U</span><span>R</span><span>T</span></span>",
   "options": [
    "K",
    "E",
    "R",
    "T"
   ],
   "key": 3,
   "reason": "Lintasannya P → A → G → K → T → R → U → S lalu kembali ke P. Sisa pembagian 12 dengan 8 adalah 4, sehingga posisi akhir T.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>◆▲</span><span>★▲</span><span>▲</span><span>■★</span><span>★●</span><span>★</span><span>●◆</span><span>▲●</span><span>?</span></span>",
   "options": [
    "●",
    "◆",
    "▲",
    "★"
   ],
   "key": 0,
   "reason": "Bandingkan ●◆ dan ▲●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>◆▲</span><span>★■</span><span>◆■</span><span>●★</span><span>◆▲</span><span>●▲</span><span>★▲</span><span>■●</span><span>?</span></span>",
   "options": [
    "▲■",
    "★●",
    "▲●",
    "★■"
   ],
   "key": 1,
   "reason": "Kotak kiri terakhir dimulai ★. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ★●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 9 baris dan 11 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "17",
    "18",
    "20",
    "19"
   ],
   "key": 1,
   "reason": "Tidak perlu menghitung petak awal. Turun 8 kali dan ke kanan 10 kali, total 18 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 9 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "81",
    "90",
    "82",
    "72"
   ],
   "key": 0,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 17 kubus. Rata-ratanya 9, dikalikan 9 tingkat menjadi 81.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>M</span><span>K</span><span>B</span><span>D</span><span>V</span><span>H</span><span>S</span><span>L</span><span>E</span></span>",
   "options": [
    "DVH",
    "HVD",
    "KVL",
    "LVK"
   ],
   "key": 2,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas K berpindah ke kiri dan ujung bawah L ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah B?<span class=\"psMatrix\"><span>M</span><span>K</span><span>B</span><span>D</span><span>V</span><span>H</span><span>S</span><span>L</span><span>E</span></span>",
   "options": [
    "DVH",
    "HEL",
    "HVD",
    "VHE"
   ],
   "key": 2,
   "reason": "Dari B turun ke H, lalu ke kiri melewati V dan D.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>M</span><span>K</span><span>B</span><span>D</span><span>V</span><span>H</span><span>S</span><span>L</span><span>E</span></span>",
   "options": [
    "SHK",
    "MVE",
    "LHM",
    "SVB"
   ],
   "key": 0,
   "reason": "Baris baru ialah SEL, DHV, dan MBK. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 10 kali sebelum berganti. Jika urutannya ← ↑ → ↓ lalu berulang, apa panah ke-21?",
   "options": [
    "↑",
    "→",
    "←",
    "↓"
   ],
   "key": 1,
   "reason": "Sesudah 2 kelompok penuh, panah berikutnya memulai kelompok ke-3. Arahnya →.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 10 × 11 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "110",
    "145",
    "90",
    "72"
   ],
   "key": 3,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 8 × 9 × 1, sehingga ada 72 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di M dan bergerak 13 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>M</span><span>K</span><span>B</span><span>D</span><span>V</span><span>H</span><span>S</span><span>L</span><span>E</span></span>",
   "options": [
    "V",
    "L",
    "S",
    "E"
   ],
   "key": 1,
   "reason": "Lintasannya M → K → B → H → E → L → S → D lalu kembali ke M. Sisa pembagian 13 dengan 8 adalah 5, sehingga posisi akhir L.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>★◆</span><span>■◆</span><span>◆</span><span>▲■</span><span>■●</span><span>■</span><span>●★</span><span>◆●</span><span>?</span></span>",
   "options": [
    "◆",
    "★",
    "●",
    "■"
   ],
   "key": 2,
   "reason": "Bandingkan ●★ dan ◆●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>★◆</span><span>■▲</span><span>★▲</span><span>●■</span><span>★◆</span><span>●◆</span><span>■◆</span><span>▲●</span><span>?</span></span>",
   "options": [
    "◆▲",
    "◆●",
    "■▲",
    "■●"
   ],
   "key": 3,
   "reason": "Kotak kiri terakhir dimulai ■. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ■●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 10 baris dan 12 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "20",
    "22",
    "21",
    "19"
   ],
   "key": 0,
   "reason": "Tidak perlu menghitung petak awal. Turun 9 kali dan ke kanan 11 kali, total 20 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 10 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "110",
    "100",
    "101",
    "90"
   ],
   "key": 1,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 19 kubus. Rata-ratanya 10, dikalikan 10 tingkat menjadi 100.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>K</span><span>R</span><span>L</span><span>A</span><span>T</span><span>E</span><span>D</span><span>M</span><span>U</span></span>",
   "options": [
    "ATE",
    "ETA",
    "MTR",
    "RTM"
   ],
   "key": 3,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas R berpindah ke kiri dan ujung bawah M ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah L?<span class=\"psMatrix\"><span>K</span><span>R</span><span>L</span><span>A</span><span>T</span><span>E</span><span>D</span><span>M</span><span>U</span></span>",
   "options": [
    "TEU",
    "ATE",
    "EUM",
    "ETA"
   ],
   "key": 3,
   "reason": "Dari L turun ke E, lalu ke kiri melewati T dan A.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>K</span><span>R</span><span>L</span><span>A</span><span>T</span><span>E</span><span>D</span><span>M</span><span>U</span></span>",
   "options": [
    "KTU",
    "DER",
    "DTL",
    "MEK"
   ],
   "key": 1,
   "reason": "Baris baru ialah DUM, AET, dan KLR. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 11 kali sebelum berganti. Jika urutannya ↑ ← ↓ → lalu berulang, apa panah ke-34?",
   "options": [
    "←",
    "↓",
    "→",
    "↑"
   ],
   "key": 2,
   "reason": "Sesudah 3 kelompok penuh, panah berikutnya memulai kelompok ke-4. Arahnya →.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 11 × 12 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "90",
    "110",
    "132",
    "181"
   ],
   "key": 0,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 9 × 10 × 1, sehingga ada 90 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di K dan bergerak 14 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>K</span><span>R</span><span>L</span><span>A</span><span>T</span><span>E</span><span>D</span><span>M</span><span>U</span></span>",
   "options": [
    "A",
    "M",
    "T",
    "D"
   ],
   "key": 3,
   "reason": "Lintasannya K → R → L → E → U → M → D → A lalu kembali ke K. Sisa pembagian 14 dengan 8 adalah 6, sehingga posisi akhir D.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>◆★</span><span>■★</span><span>★</span><span>▲■</span><span>■●</span><span>■</span><span>●◆</span><span>★●</span><span>?</span></span>",
   "options": [
    "◆",
    "★",
    "●",
    "■"
   ],
   "key": 2,
   "reason": "Bandingkan ●◆ dan ★●. Hanya ● muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>◆★</span><span>■▲</span><span>◆▲</span><span>●■</span><span>◆★</span><span>●★</span><span>■★</span><span>▲●</span><span>?</span></span>",
   "options": [
    "■●",
    "★●",
    "■▲",
    "★▲"
   ],
   "key": 0,
   "reason": "Kotak kiri terakhir dimulai ■. Kotak tengah berakhir ●. Gabungkan keduanya menjadi ■●.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 11 baris dan 13 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "21",
    "24",
    "23",
    "22"
   ],
   "key": 3,
   "reason": "Tidak perlu menghitung petak awal. Turun 10 kali dan ke kanan 12 kali, total 22 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 11 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "132",
    "110",
    "121",
    "122"
   ],
   "key": 2,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 21 kubus. Rata-ratanya 11, dikalikan 11 tingkat menjadi 121.",
   "group": "lanjut-3-9"
  },
  {
   "topic": 3,
   "prompt": "Papan diputar 90° berlawanan arah jarum jam. Baca baris tengah hasilnya dari kiri ke kanan.<span class=\"psMatrix\"><span>D</span><span>R</span><span>K</span><span>H</span><span>U</span><span>B</span><span>P</span><span>G</span><span>T</span></span>",
   "options": [
    "RUG",
    "GUR",
    "HUB",
    "BUH"
   ],
   "key": 0,
   "reason": "Kolom tengah menjadi baris tengah. Ujung atas R berpindah ke kiri dan ujung bawah G ke kanan.",
   "group": "lanjut-3-0"
  },
  {
   "topic": 3,
   "prompt": "Baca papan seperti ular. Mulai di kiri atas, baris kedua dibaca dari kanan, lalu baris ketiga dari kiri. Apa tiga huruf tepat setelah K?<span class=\"psMatrix\"><span>D</span><span>R</span><span>K</span><span>H</span><span>U</span><span>B</span><span>P</span><span>G</span><span>T</span></span>",
   "options": [
    "HUB",
    "UBT",
    "BTG",
    "BUH"
   ],
   "key": 3,
   "reason": "Dari K turun ke B, lalu ke kiri melewati U dan H.",
   "group": "lanjut-3-1"
  },
  {
   "topic": 3,
   "prompt": "Tukar baris pertama dengan ketiga, lalu tukar kolom kedua dengan ketiga. Apa isi diagonal dari kiri atas ke kanan bawah?<span class=\"psMatrix\"><span>D</span><span>R</span><span>K</span><span>H</span><span>U</span><span>B</span><span>P</span><span>G</span><span>T</span></span>",
   "options": [
    "GBD",
    "DUT",
    "PUK",
    "PBR"
   ],
   "key": 3,
   "reason": "Baris baru ialah PTG, HBU, dan DKR. Ambil huruf pertama, kedua, lalu ketiga dari baris masing-masing.",
   "group": "lanjut-3-2"
  },
  {
   "topic": 3,
   "prompt": "Panah bergerak memutar pada empat arah. Setiap arah diulang 12 kali sebelum berganti. Jika urutannya → ↓ ← ↑ lalu berulang, apa panah ke-13?",
   "options": [
    "↑",
    "→",
    "↓",
    "←"
   ],
   "key": 2,
   "reason": "Sesudah 1 kelompok penuh, panah berikutnya memulai kelompok ke-2. Arahnya ↓.",
   "group": "lanjut-3-3"
  },
  {
   "topic": 3,
   "prompt": "Balok berukuran 12 × 13 × 3 kubus kecil. Seluruh permukaan luar dicat. Berapa kubus kecil tanpa cat?",
   "options": [
    "132",
    "156",
    "110",
    "221"
   ],
   "key": 2,
   "reason": "Buang satu lapis pada tiap sisi. Bagian dalam berukuran 10 × 11 × 1, sehingga ada 110 kubus tanpa cat.",
   "group": "lanjut-3-4"
  },
  {
   "topic": 3,
   "prompt": "Mulai di D dan bergerak 15 langkah searah jarum jam menyusuri tepi papan. Satu langkah berpindah satu kotak. Di mana kamu berhenti?<span class=\"psMatrix\"><span>D</span><span>R</span><span>K</span><span>H</span><span>U</span><span>B</span><span>P</span><span>G</span><span>T</span></span>",
   "options": [
    "H",
    "D",
    "U",
    "P"
   ],
   "key": 0,
   "reason": "Lintasannya D → R → K → B → T → G → P → H lalu kembali ke D. Sisa pembagian 15 dengan 8 adalah 7, sehingga posisi akhir H.",
   "group": "lanjut-3-5"
  },
  {
   "topic": 3,
   "prompt": "Kotak ketiga memuat simbol yang sama-sama ada di dua kotak sebelumnya. Lengkapi baris terakhir.<span class=\"psMatrix\"><span>▲◆</span><span>■◆</span><span>◆</span><span>●■</span><span>■★</span><span>■</span><span>★▲</span><span>◆★</span><span>?</span></span>",
   "options": [
    "■",
    "◆",
    "★",
    "▲"
   ],
   "key": 2,
   "reason": "Bandingkan ★▲ dan ◆★. Hanya ★ muncul di kedua kotak.",
   "group": "lanjut-3-6"
  },
  {
   "topic": 3,
   "prompt": "Di setiap baris, ambil simbol pertama dari kotak kiri dan simbol terakhir dari kotak tengah. Lengkapi matriks.<span class=\"psMatrix\"><span>▲◆</span><span>■●</span><span>▲●</span><span>★■</span><span>▲◆</span><span>★◆</span><span>■◆</span><span>●★</span><span>?</span></span>",
   "options": [
    "■●",
    "■★",
    "◆●",
    "◆★"
   ],
   "key": 1,
   "reason": "Kotak kiri terakhir dimulai ■. Kotak tengah berakhir ★. Gabungkan keduanya menjadi ■★.",
   "group": "lanjut-3-7"
  },
  {
   "topic": 3,
   "prompt": "Petak persegi panjang terdiri dari 12 baris dan 14 kolom. Dari kiri atas ke kanan bawah hanya boleh melangkah satu petak ke kanan atau ke bawah. Berapa langkah yang diperlukan?",
   "options": [
    "25",
    "26",
    "24",
    "23"
   ],
   "key": 2,
   "reason": "Tidak perlu menghitung petak awal. Turun 11 kali dan ke kanan 13 kali, total 24 langkah.",
   "group": "lanjut-3-8"
  },
  {
   "topic": 3,
   "prompt": "Susunan kubus memiliki 12 tingkat. Tingkat paling atas berisi 1 kubus. Setiap tingkat di bawahnya berisi 2 kubus lebih banyak daripada tingkat tepat di atasnya. Berapa jumlah seluruh kubus?",
   "options": [
    "156",
    "145",
    "144",
    "132"
   ],
   "key": 2,
   "reason": "Tiap tingkat memuat 1, 3, 5, hingga 23 kubus. Rata-ratanya 12, dikalikan 12 tingkat menjadi 144.",
   "group": "lanjut-3-9"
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
  },
  {
   "topic": 4,
   "prompt": "Saya menyiapkan contoh dokumen sebelum menjelaskan proses baru kepada rekan.",
   "reason": "Kapan contoh konkret membantumu menjelaskan sesuatu dengan lebih jelas?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-0"
  },
  {
   "topic": 4,
   "prompt": "Saya menunda membalas pesan jika belum bisa memberi jawaban lengkap.",
   "reason": "Bagaimana kamu menentukan kapan perlu memberi kabar sementara?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-1"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta rekan menyebutkan kembali kesepakatan setelah rapat.",
   "reason": "Apa cara yang kamu gunakan untuk menemukan perbedaan pemahaman?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-2"
  },
  {
   "topic": 4,
   "prompt": "Saya sering mengira rekan sudah memahami singkatan yang biasa saya pakai.",
   "reason": "Ingat situasi saat kamu berbicara dengan orang di luar tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-3"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih mudah menyampaikan keberatan secara tertulis daripada langsung.",
   "reason": "Apa yang memengaruhi pilihanmu ketika topiknya sensitif?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-4"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya menanyakan alasan di balik perubahan pembagian tugas.",
   "reason": "Seberapa banyak konteks yang kamu perlukan sebelum beradaptasi?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-5"
  },
  {
   "topic": 4,
   "prompt": "Saya menyisihkan waktu untuk mempelajari pekerjaan bagian lain.",
   "reason": "Bagaimana pengalaman itu memengaruhi kerja sama sehari-hari?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-6"
  },
  {
   "topic": 4,
   "prompt": "Saya sering terlambat menyadari bahwa beban tugas antaranggota tidak merata.",
   "reason": "Tanda apa yang biasanya kamu perhatikan ketika bekerja bersama?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-7"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa canggung memberi arahan kepada rekan yang lebih senior.",
   "reason": "Ingat bagaimana kamu menyampaikan informasi penting dalam kondisi itu.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-8"
  },
  {
   "topic": 4,
   "prompt": "Saya memilih membicarakan konflik kecil segera setelah terjadi.",
   "reason": "Dalam situasi apa jeda justru membantu percakapan?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-9"
  },
  {
   "topic": 4,
   "prompt": "Saya menyiapkan rencana alternatif bila peralatan utama tidak tersedia.",
   "reason": "Seberapa sering kamu menggunakan rencana itu dalam pekerjaan nyata?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-10"
  },
  {
   "topic": 4,
   "prompt": "Saya sulit menentukan kapan pencarian informasi tambahan perlu dihentikan.",
   "reason": "Apa tanda bahwa data yang kamu punya sudah cukup untuk mengambil keputusan?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-11"
  },
  {
   "topic": 4,
   "prompt": "Saya nyaman mengerjakan tugas dengan hasil akhir yang jelas meski caranya belum ditentukan.",
   "reason": "Bagaimana kamu menyusun langkah awal saat memiliki keleluasaan?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-12"
  },
  {
   "topic": 4,
   "prompt": "Saya mengalokasikan waktu cadangan ketika membuat janji penyelesaian.",
   "reason": "Apa pengalaman yang paling memengaruhi perkiraan waktumu?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-13"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung membuka beberapa pekerjaan sekaligus meski tidak mendesak.",
   "reason": "Apa dampaknya pada jumlah pekerjaan yang benar-benar selesai?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-14"
  },
  {
   "topic": 4,
   "prompt": "Saya menentukan batas waktu untuk mencoba cara baru sebelum mengevaluasinya.",
   "reason": "Bagaimana kamu membandingkan hasil cara lama dan baru?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-15"
  },
  {
   "topic": 4,
   "prompt": "Saya sering mengandalkan ingatan untuk tindak lanjut yang dijanjikan secara lisan.",
   "reason": "Ingat kembali janji kecil yang terakhir kamu buat dan cara melacaknya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-16"
  },
  {
   "topic": 4,
   "prompt": "Saya meninjau kembali daftar tugas saat ada pekerjaan mendadak.",
   "reason": "Bagaimana kamu memutuskan pekerjaan mana yang dapat digeser?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-17"
  },
  {
   "topic": 4,
   "prompt": "Saya sulit memulai tugas bila ruang kerja belum tertata.",
   "reason": "Apa yang benar-benar kamu perlukan agar dapat mulai bekerja?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-18"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih suka menyusun target harian sendiri daripada mendapat rincian per jam.",
   "reason": "Seberapa rinci arahan yang paling membantumu menjaga ritme kerja?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-19"
  },
  {
   "topic": 4,
   "prompt": "Saya menelusuri asal angka yang tampak terlalu bagus untuk dipercaya.",
   "reason": "Ceritakan dalam hati bagaimana kamu memeriksa satu angka yang meragukan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-20"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa enggan menyampaikan hasil sementara yang masih mengandung ketidakpastian.",
   "reason": "Bagaimana kamu menjelaskan batas keyakinan atas suatu hasil?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-21"
  },
  {
   "topic": 4,
   "prompt": "Saya membedakan catatan pengamatan langsung dari informasi yang saya dengar.",
   "reason": "Pikirkan contoh ketika sumber informasi memengaruhi keputusan tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-22"
  },
  {
   "topic": 4,
   "prompt": "Saya sering menerima hasil pertama yang terlihat masuk akal.",
   "reason": "Dalam kondisi apa kamu mencari penjelasan lain?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-23"
  },
  {
   "topic": 4,
   "prompt": "Saya mencatat asumsi yang dipakai saat menyusun perkiraan.",
   "reason": "Seberapa mudah kamu mengubah perkiraan ketika data baru masuk?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-24"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta orang lain meninjau langkah saya ketika hasil dua cara berbeda.",
   "reason": "Kapan sudut pandang kedua paling berguna bagimu?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-25"
  },
  {
   "topic": 4,
   "prompt": "Saya suka mencari contoh pengecualian ketika belajar suatu aturan.",
   "reason": "Apakah contoh yang tidak biasa mempermudah atau memperlambat belajarmu?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-26"
  },
  {
   "topic": 4,
   "prompt": "Saya terkadang mengubah beberapa langkah sekaligus saat mencoba memperbaiki masalah.",
   "reason": "Bagaimana kamu mengenali langkah mana yang sebenarnya berpengaruh?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-27"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih percaya pada tabel daripada uraian panjang saat membuat perbandingan.",
   "reason": "Apa yang sering terlewat dari bentuk informasi yang kamu sukai?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-28"
  },
  {
   "topic": 4,
   "prompt": "Saya bisa mengakui bahwa dugaan awal saya keliru di depan tim.",
   "reason": "Bagaimana responsmu terakhir kali bukti baru mengubah kesimpulan?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-29"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menunggu orang lain memulai percakapan dengan pengguna layanan.",
   "reason": "Apa yang membuatmu mengambil inisiatif ketika seseorang tampak bingung?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-30"
  },
  {
   "topic": 4,
   "prompt": "Saya menyesuaikan pilihan kata dengan seberapa akrab orang lain pada prosedur.",
   "reason": "Pikirkan satu istilah teknis yang pernah kamu jelaskan kepada pemula.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-31"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa tidak sabar jika seseorang menceritakan masalah secara tidak berurutan.",
   "reason": "Bagaimana kamu memperoleh kronologi tanpa kehilangan informasi penting?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-32"
  },
  {
   "topic": 4,
   "prompt": "Saya menanyakan hasil yang diharapkan orang sebelum menawarkan bantuan.",
   "reason": "Kapan jawaban orang berbeda dari dugaan awalmu?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-33"
  },
  {
   "topic": 4,
   "prompt": "Saya berusaha menutup percakapan dengan merangkum langkah berikutnya.",
   "reason": "Apa yang membantu pihak lain mengingat tindak lanjut yang disepakati?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-34"
  },
  {
   "topic": 4,
   "prompt": "Saya sulit menjaga nada bicara setelah berulang kali menjelaskan hal serupa.",
   "reason": "Tanda apa yang membuatmu menyadari perubahan nada bicara?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-35"
  },
  {
   "topic": 4,
   "prompt": "Saya mengingat nama orang lebih mudah daripada rincian pertanyaannya.",
   "reason": "Apa yang kamu lakukan untuk mencatat bagian percakapan yang sulit diingat?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-36"
  },
  {
   "topic": 4,
   "prompt": "Saya nyaman mengatakan bahwa suatu keputusan berada di luar wewenang saya.",
   "reason": "Bagaimana kamu membantu orang menemukan pihak yang tepat?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-37"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih suka menyelesaikan antrean satu per satu tanpa menyela untuk memberi pengumuman.",
   "reason": "Kapan informasi untuk seluruh antrean dapat membantu?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-38"
  },
  {
   "topic": 4,
   "prompt": "Saya menanyakan apakah penjelasan saya sudah menjawab kebutuhan orang tersebut.",
   "reason": "Ingat percakapan terakhir ketika pemahaman orang ternyata berbeda.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-39"
  },
  {
   "topic": 4,
   "prompt": "Saya mengecek siapa saja yang hadir sebelum membahas pekerjaan melalui panggilan bersama.",
   "reason": "Apa yang membantumu memilih rincian yang sesuai bagi peserta?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-40"
  },
  {
   "topic": 4,
   "prompt": "Saya memisahkan catatan pribadi dan catatan tim saat bekerja bersama.",
   "reason": "Bagaimana kamu menentukan informasi apa yang perlu tersedia bagi pengganti?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-41"
  },
  {
   "topic": 4,
   "prompt": "Saya sering merasa bertanggung jawab atas tugas yang sebenarnya sudah saya serahkan.",
   "reason": "Apa tanda bahwa kamu sudah bisa mempercayakan tindak lanjut kepada orang lain?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-42"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi tahu tim jika ada hubungan pribadi yang mungkin memengaruhi penugasan.",
   "reason": "Situasi apa yang menurutmu perlu dikomunikasikan sebelum menerima tugas?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-43"
  },
  {
   "topic": 4,
   "prompt": "Saya membutuhkan waktu sendiri setelah menghadapi banyak percakapan beruntun.",
   "reason": "Perhatikan jenis tugas yang paling cocok untukmu setelah periode pelayanan ramai.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-44"
  },
  {
   "topic": 4,
   "prompt": "Saya mencoba mengulang keterampilan baru tanpa melihat contoh terlebih dahulu.",
   "reason": "Bagaimana kamu mengetahui bagian yang masih perlu dipelajari?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-45"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung memakai format lama meski tim sudah menyediakan pilihan baru.",
   "reason": "Faktor apa yang memengaruhi keputusanmu beralih ke format lain?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-46"
  },
  {
   "topic": 4,
   "prompt": "Saya mencari kesempatan bertukar peran dalam latihan kelompok.",
   "reason": "Keterampilan apa yang baru terlihat ketika kamu menjalankan peran berbeda?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-47"
  },
  {
   "topic": 4,
   "prompt": "Saya menilai kemajuan berdasarkan berkurangnya jenis kesalahan tertentu.",
   "reason": "Ukuran apa yang menurutmu paling berguna selain jumlah tugas selesai?",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-48"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih mudah konsisten jika ada rekan yang ikut memantau target saya.",
   "reason": "Bandingkan kebiasaan bekerja mandiri dengan bekerja bersama pendamping.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "group": "work-extra-49"
  },
  {
   "topic": 4,
   "prompt": "Saya menilai akibat keterlambatan sebelum memilih tugas pertama.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Prioritas. Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?",
   "group": "refleksi-0"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung mengikuti permintaan orang yang paling sering mengingatkan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Prioritas. Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?",
   "group": "refleksi-0"
  },
  {
   "topic": 4,
   "prompt": "Saya menyisihkan waktu cadangan untuk menangani pekerjaan mendadak.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Prioritas. Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?",
   "group": "refleksi-0"
  },
  {
   "topic": 4,
   "prompt": "Saya menunda pekerjaan sulit sampai daftar tugas ringan habis.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Prioritas. Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?",
   "group": "refleksi-0"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta kejelasan urutan kerja ketika dua tenggat bertabrakan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Prioritas. Apa yang kamu dahulukan saat dua tugas sama-sama mendesak?",
   "group": "refleksi-0"
  },
  {
   "topic": 4,
   "prompt": "Saya butuh waktu untuk menerima koreksi yang disampaikan di depan tim.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koreksi. Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?",
   "group": "refleksi-1"
  },
  {
   "topic": 4,
   "prompt": "Saya menelusuri pekerjaan lain yang mungkin terkena kesalahan serupa.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koreksi. Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?",
   "group": "refleksi-1"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa lega ketika ada rekan yang bersedia mengoreksi hasil saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koreksi. Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?",
   "group": "refleksi-1"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya menjelaskan alasan saya sebelum mendengar seluruh masukan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koreksi. Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?",
   "group": "refleksi-1"
  },
  {
   "topic": 4,
   "prompt": "Saya menuliskan langkah pencegahan setelah memperbaiki kesalahan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Koreksi. Bagaimana tanggapanmu terhadap kesalahan yang sudah diketahui orang lain?",
   "group": "refleksi-1"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi kesempatan kepada pengunjung untuk merangkum langkah berikutnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelayanan. Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?",
   "group": "refleksi-2"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa canggung saat harus mengulangi petunjuk sederhana.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelayanan. Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?",
   "group": "refleksi-2"
  },
  {
   "topic": 4,
   "prompt": "Saya mengganti istilah teknis dengan contoh yang dekat dengan keseharian.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelayanan. Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?",
   "group": "refleksi-2"
  },
  {
   "topic": 4,
   "prompt": "Saya memakai urutan penjelasan yang sama untuk setiap pengunjung.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelayanan. Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?",
   "group": "refleksi-2"
  },
  {
   "topic": 4,
   "prompt": "Saya sering mengira orang sudah paham ketika mereka berhenti bertanya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pelayanan. Apa yang kamu perhatikan dari orang yang belum memahami penjelasan?",
   "group": "refleksi-2"
  },
  {
   "topic": 4,
   "prompt": "Saya menandai baris terakhir sebelum menjawab panggilan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan perhatian. Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?",
   "group": "refleksi-3"
  },
  {
   "topic": 4,
   "prompt": "Saya sering membuka pesan baru di tengah proses pencocokan data.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan perhatian. Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?",
   "group": "refleksi-3"
  },
  {
   "topic": 4,
   "prompt": "Saya membutuhkan suasana tenang ketika membaca deretan angka panjang.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan perhatian. Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?",
   "group": "refleksi-3"
  },
  {
   "topic": 4,
   "prompt": "Saya bisa kembali ke pekerjaan sebelumnya tanpa membaca ulang catatan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan perhatian. Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?",
   "group": "refleksi-3"
  },
  {
   "topic": 4,
   "prompt": "Saya mengelompokkan tugas yang membutuhkan konsentrasi pada jam tertentu.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pengelolaan perhatian. Kapan konsentrasimu paling mudah terputus dan bagaimana kamu memulihkannya?",
   "group": "refleksi-3"
  },
  {
   "topic": 4,
   "prompt": "Saya menuliskan keberatan sebelum mengambil giliran bicara.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Sikap dalam rapat. Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?",
   "group": "refleksi-4"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih nyaman menyampaikan pandangan berbeda setelah rapat selesai.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Sikap dalam rapat. Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?",
   "group": "refleksi-4"
  },
  {
   "topic": 4,
   "prompt": "Saya mengajukan pertanyaan ketika alasan suatu keputusan belum jelas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Sikap dalam rapat. Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?",
   "group": "refleksi-4"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya mengubah usulan setelah mendengar pendapat orang yang lebih senior.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Sikap dalam rapat. Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?",
   "group": "refleksi-4"
  },
  {
   "topic": 4,
   "prompt": "Saya senang merangkum titik temu ketika diskusi mulai berulang.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Sikap dalam rapat. Ingat kapan terakhir kali pendapatmu berbeda dari mayoritas. Bagaimana kamu menyampaikannya?",
   "group": "refleksi-4"
  },
  {
   "topic": 4,
   "prompt": "Saya mencatat asumsi yang masih perlu dikonfirmasi.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketidakpastian. Bagaimana kamu membedakan informasi yang cukup dari dugaan?",
   "group": "refleksi-5"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa kurang nyaman mengakui bahwa saya belum tahu jawabannya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketidakpastian. Bagaimana kamu membedakan informasi yang cukup dari dugaan?",
   "group": "refleksi-5"
  },
  {
   "topic": 4,
   "prompt": "Saya mencari contoh terdahulu sebelum menghadapi pekerjaan yang asing.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketidakpastian. Bagaimana kamu membedakan informasi yang cukup dari dugaan?",
   "group": "refleksi-5"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menunggu semua informasi tersedia sebelum membuat rencana awal.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketidakpastian. Bagaimana kamu membedakan informasi yang cukup dari dugaan?",
   "group": "refleksi-5"
  },
  {
   "topic": 4,
   "prompt": "Saya memisahkan bagian tugas yang sudah jelas dari bagian yang masih perlu ditanyakan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Ketidakpastian. Bagaimana kamu membedakan informasi yang cukup dari dugaan?",
   "group": "refleksi-5"
  },
  {
   "topic": 4,
   "prompt": "Saya memilih tugas berdasarkan pengalaman terakhir saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian kerja. Apa pertimbanganmu ketika membagi beban kerja dengan rekan?",
   "group": "refleksi-6"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih suka memegang bagian yang hasilnya paling mudah terlihat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian kerja. Apa pertimbanganmu ketika membagi beban kerja dengan rekan?",
   "group": "refleksi-6"
  },
  {
   "topic": 4,
   "prompt": "Saya menanyakan kesibukan rekan sebelum mengalihkan pekerjaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian kerja. Apa pertimbanganmu ketika membagi beban kerja dengan rekan?",
   "group": "refleksi-6"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa sulit menyerahkan tahap akhir kepada anggota tim lain.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian kerja. Apa pertimbanganmu ketika membagi beban kerja dengan rekan?",
   "group": "refleksi-6"
  },
  {
   "topic": 4,
   "prompt": "Saya bersedia bergantian mengerjakan tugas rutin yang kurang diminati.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pembagian kerja. Apa pertimbanganmu ketika membagi beban kerja dengan rekan?",
   "group": "refleksi-6"
  },
  {
   "topic": 4,
   "prompt": "Saya membandingkan cara saya dengan cara rekan yang lebih berpengalaman.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Belajar dari pengalaman. Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?",
   "group": "refleksi-7"
  },
  {
   "topic": 4,
   "prompt": "Saya sering mengingat solusi tanpa mencatat penyebab masalah.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Belajar dari pengalaman. Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?",
   "group": "refleksi-7"
  },
  {
   "topic": 4,
   "prompt": "Saya menguji pemahaman dengan menjelaskan proses kepada rekan baru.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Belajar dari pengalaman. Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?",
   "group": "refleksi-7"
  },
  {
   "topic": 4,
   "prompt": "Saya jarang membuka catatan evaluasi setelah sebuah kegiatan selesai.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Belajar dari pengalaman. Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?",
   "group": "refleksi-7"
  },
  {
   "topic": 4,
   "prompt": "Saya mengumpulkan contoh pekerjaan yang sulit sebagai bahan latihan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Belajar dari pengalaman. Kebiasaan mana yang benar-benar membantu saat kamu mengulang tugas serupa?",
   "group": "refleksi-7"
  },
  {
   "topic": 4,
   "prompt": "Saya berbicara lebih cepat ketika antrean mulai panjang.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menghadapi antrean. Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?",
   "group": "refleksi-8"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi perkiraan waktu tunggu jika informasinya tersedia.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menghadapi antrean. Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?",
   "group": "refleksi-8"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa terdesak ketika orang di belakang memperhatikan pekerjaan saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menghadapi antrean. Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?",
   "group": "refleksi-8"
  },
  {
   "topic": 4,
   "prompt": "Saya tetap menyisakan waktu untuk pertanyaan terakhir setiap pengunjung.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menghadapi antrean. Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?",
   "group": "refleksi-8"
  },
  {
   "topic": 4,
   "prompt": "Saya memantau titik yang paling sering memperlambat alur pelayanan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menghadapi antrean. Apa yang berubah pada caramu bekerja ketika orang mulai menunggu lama?",
   "group": "refleksi-8"
  },
  {
   "topic": 4,
   "prompt": "Saya membagi tumpukan besar menjadi beberapa kelompok kecil.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Rutinitas. Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?",
   "group": "refleksi-9"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih mudah melewatkan detail ketika hampir selesai.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Rutinitas. Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?",
   "group": "refleksi-9"
  },
  {
   "topic": 4,
   "prompt": "Saya menikmati tugas yang memiliki langkah tetap setiap hari.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Rutinitas. Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?",
   "group": "refleksi-9"
  },
  {
   "topic": 4,
   "prompt": "Saya mengubah urutan pemeriksaan untuk mengurangi rasa bosan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Rutinitas. Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?",
   "group": "refleksi-9"
  },
  {
   "topic": 4,
   "prompt": "Saya membandingkan beberapa hasil awal dan akhir untuk memeriksa konsistensi.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Rutinitas. Bagaimana kamu menjaga mutu pada bagian akhir pekerjaan berulang?",
   "group": "refleksi-9"
  },
  {
   "topic": 4,
   "prompt": "Saya memeriksa ruang lingkup tugas sebelum memberi kepastian kepada orang lain.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas peran. Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?",
   "group": "refleksi-10"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menerima permintaan tambahan meski belum memahami tanggung jawabnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas peran. Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?",
   "group": "refleksi-10"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa tidak nyaman menolak permintaan dari kenalan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas peran. Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?",
   "group": "refleksi-10"
  },
  {
   "topic": 4,
   "prompt": "Saya menjelaskan alasan saat meneruskan pertanyaan kepada petugas lain.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas peran. Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?",
   "group": "refleksi-10"
  },
  {
   "topic": 4,
   "prompt": "Saya mencari tahu siapa yang berwenang ketika tanggung jawab dua tim tumpang tindih.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Batas peran. Bagaimana kamu membedakan bantuan yang bisa langsung diberikan dari keputusan yang memerlukan arahan?",
   "group": "refleksi-10"
  },
  {
   "topic": 4,
   "prompt": "Saya memeriksa kegiatan lain yang ikut terdampak perubahan jadwal.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pergantian rencana. Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?",
   "group": "refleksi-11"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya memerlukan waktu sendiri untuk menyusun ulang prioritas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pergantian rencana. Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?",
   "group": "refleksi-11"
  },
  {
   "topic": 4,
   "prompt": "Saya mudah kesal ketika persiapan yang panjang tidak jadi digunakan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pergantian rencana. Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?",
   "group": "refleksi-11"
  },
  {
   "topic": 4,
   "prompt": "Saya menawarkan beberapa pilihan waktu pengganti kepada rekan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pergantian rencana. Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?",
   "group": "refleksi-11"
  },
  {
   "topic": 4,
   "prompt": "Saya menunggu jadwal baru benar-benar pasti sebelum memberitahukan perubahan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pergantian rencana. Apa langkah pertamamu saat jadwal yang sudah disusun tiba-tiba berubah?",
   "group": "refleksi-11"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi nama berkas berdasarkan tanggal dan jenis pekerjaan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keteraturan berkas. Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.",
   "group": "refleksi-12"
  },
  {
   "topic": 4,
   "prompt": "Saya mengandalkan daftar berkas terbaru untuk mencari dokumen.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keteraturan berkas. Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.",
   "group": "refleksi-12"
  },
  {
   "topic": 4,
   "prompt": "Saya menandai versi yang sudah disetujui agar mudah dikenali.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keteraturan berkas. Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.",
   "group": "refleksi-12"
  },
  {
   "topic": 4,
   "prompt": "Saya sering menyimpan draf di beberapa tempat sekaligus.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keteraturan berkas. Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.",
   "group": "refleksi-12"
  },
  {
   "topic": 4,
   "prompt": "Saya mengatur folder bersama berdasarkan cara tim mencari dokumen.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Keteraturan berkas. Coba bayangkan rekan perlu menemukan dokumen saat kamu tidak berada di tempat.",
   "group": "refleksi-12"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta contoh hasil akhir yang diharapkan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menerima tugas baru. Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?",
   "group": "refleksi-13"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya langsung mencoba sebelum bertanya tentang tujuan tugas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menerima tugas baru. Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?",
   "group": "refleksi-13"
  },
  {
   "topic": 4,
   "prompt": "Saya mengulangi instruksi penting dengan bahasa saya sendiri.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menerima tugas baru. Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?",
   "group": "refleksi-13"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa ragu meminta penjelasan kedua dari pemberi tugas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menerima tugas baru. Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?",
   "group": "refleksi-13"
  },
  {
   "topic": 4,
   "prompt": "Saya memeriksa apakah semua alat yang dibutuhkan sudah tersedia.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menerima tugas baru. Bagian apa yang kamu pastikan lebih dulu ketika menerima arahan singkat?",
   "group": "refleksi-13"
  },
  {
   "topic": 4,
   "prompt": "Saya memberi kabar lebih awal bila ada risiko terlambat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menjaga komitmen. Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?",
   "group": "refleksi-14"
  },
  {
   "topic": 4,
   "prompt": "Saya sering memperkirakan waktu selesai berdasarkan kondisi paling lancar.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menjaga komitmen. Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?",
   "group": "refleksi-14"
  },
  {
   "topic": 4,
   "prompt": "Saya mencatat janji kecil yang muncul di sela percakapan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menjaga komitmen. Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?",
   "group": "refleksi-14"
  },
  {
   "topic": 4,
   "prompt": "Saya menunggu ditanya sebelum melaporkan kemajuan tugas yang panjang.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menjaga komitmen. Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?",
   "group": "refleksi-14"
  },
  {
   "topic": 4,
   "prompt": "Saya menyepakati waktu pemeriksaan bersama sebelum tenggat akhir.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Menjaga komitmen. Bagaimana kamu mengelola harapan orang yang menunggu hasil kerjamu?",
   "group": "refleksi-14"
  },
  {
   "topic": 4,
   "prompt": "Saya membiarkan rekan baru mencoba sambil saya amati.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pendampingan. Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?",
   "group": "refleksi-15"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung mengambil alih saat rekan membutuhkan waktu lebih lama.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pendampingan. Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?",
   "group": "refleksi-15"
  },
  {
   "topic": 4,
   "prompt": "Saya menanyakan bagian mana yang paling membingungkan selama latihan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pendampingan. Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?",
   "group": "refleksi-15"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih nyaman memberi petunjuk tertulis daripada memperagakan langsung.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pendampingan. Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?",
   "group": "refleksi-15"
  },
  {
   "topic": 4,
   "prompt": "Saya menyesuaikan banyaknya bantuan dengan pengalaman rekan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Pendampingan. Bagaimana kamu mengetahui apakah rekan sudah siap bekerja sendiri?",
   "group": "refleksi-15"
  },
  {
   "topic": 4,
   "prompt": "Saya berusaha mengulang sudut pandang pihak lain sebelum menanggapi.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perbedaan pendapat. Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?",
   "group": "refleksi-16"
  },
  {
   "topic": 4,
   "prompt": "Saya cenderung menghindari percakapan dengan orang yang baru berselisih dengan saya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perbedaan pendapat. Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?",
   "group": "refleksi-16"
  },
  {
   "topic": 4,
   "prompt": "Saya mencari data yang bisa diperiksa bersama ketika pendapat berbeda.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perbedaan pendapat. Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?",
   "group": "refleksi-16"
  },
  {
   "topic": 4,
   "prompt": "Saya sulit melepaskan usulan yang sudah lama saya persiapkan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perbedaan pendapat. Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?",
   "group": "refleksi-16"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta bantuan pihak ketiga ketika pembicaraan tidak lagi menghasilkan kemajuan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Perbedaan pendapat. Apa yang membuatmu mengubah sikap ketika terjadi perselisihan?",
   "group": "refleksi-16"
  },
  {
   "topic": 4,
   "prompt": "Saya mencoba menemukan letak masalah sebelum menghubungi rekan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Dalam situasi apa kamu merasa perlu meminta bantuan?",
   "group": "refleksi-17"
  },
  {
   "topic": 4,
   "prompt": "Saya sering menunggu persetujuan untuk pekerjaan rutin yang biasa saya tangani.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Dalam situasi apa kamu merasa perlu meminta bantuan?",
   "group": "refleksi-17"
  },
  {
   "topic": 4,
   "prompt": "Saya menetapkan batas waktu untuk mencoba sendiri sebelum mencari bantuan.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Dalam situasi apa kamu merasa perlu meminta bantuan?",
   "group": "refleksi-17"
  },
  {
   "topic": 4,
   "prompt": "Saya menikmati kesempatan merancang urutan kerja sendiri.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Dalam situasi apa kamu merasa perlu meminta bantuan?",
   "group": "refleksi-17"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa lebih yakin jika hasil sementara diperiksa orang lain.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Kemandirian. Dalam situasi apa kamu merasa perlu meminta bantuan?",
   "group": "refleksi-17"
  },
  {
   "topic": 4,
   "prompt": "Saya menyebutkan alasan suatu pekerjaan tertunda saat pergantian petugas.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?",
   "group": "refleksi-18"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih sering membahas pekerjaan selesai daripada tindak lanjut yang masih terbuka.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?",
   "group": "refleksi-18"
  },
  {
   "topic": 4,
   "prompt": "Saya mengecek apakah pengganti mengetahui lokasi berkas pendukung.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?",
   "group": "refleksi-18"
  },
  {
   "topic": 4,
   "prompt": "Saya merasa sulit merangkum kejadian panjang dalam beberapa kalimat.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?",
   "group": "refleksi-18"
  },
  {
   "topic": 4,
   "prompt": "Saya menyepakati siapa yang akan menghubungi pihak yang masih menunggu kabar.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Serah terima. Informasi apa yang menurutmu paling dibutuhkan petugas berikutnya?",
   "group": "refleksi-18"
  },
  {
   "topic": 4,
   "prompt": "Saya membandingkan waktu pengerjaan tugas yang tingkat kesulitannya serupa.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?",
   "group": "refleksi-19"
  },
  {
   "topic": 4,
   "prompt": "Saya lebih mengingat satu kesalahan daripada beberapa keberhasilan hari itu.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?",
   "group": "refleksi-19"
  },
  {
   "topic": 4,
   "prompt": "Saya mengubah target setelah meninjau penyebab hasil sebelumnya.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?",
   "group": "refleksi-19"
  },
  {
   "topic": 4,
   "prompt": "Saya biasanya menilai hasil kerja dari banyaknya pujian yang diterima.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?",
   "group": "refleksi-19"
  },
  {
   "topic": 4,
   "prompt": "Saya meminta masukan khusus tentang satu kebiasaan yang ingin saya perbaiki.",
   "options": [
    "Sangat tidak sesuai",
    "Tidak sesuai",
    "Netral",
    "Sesuai",
    "Sangat sesuai"
   ],
   "key": null,
   "reason": "Evaluasi diri. Bukti apa yang kamu gunakan untuk menilai perkembanganmu dari waktu ke waktu?",
   "group": "refleksi-19"
  }
 ]
];
