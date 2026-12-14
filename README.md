# Kala — Daily Routine, Work Shift & Countdown Dashboard

**Kala** adalah aplikasi web progresif (*Progressive Web App* / PWA) berarsitektur *single-page* yang dirancang sebagai ruang waktu harian untuk memantau hitung mundur hari besar Islam, jadwal sholat otomatis berbasis lokasi, progres jam kerja (*shift*), agenda harian (*to-do list*), serta pengingat kustom dalam satu antarmuka *glassmorphism* yang bersih dan responsif.

---

## Fitur Utama

### 1. Header Waktu, Lokasi & Ibadah Harian
* **Jam Real-Time WIB & Kalender Ganda:** Menampilkan jam digital zona waktu Indonesia Barat (`UTC+7`), tanggal Masehi lengkap dalam bahasa Indonesia, serta konversi tanggal Hijriah otomatis.
* **Jadwal Sholat Otomatis (Standar Kemenag RI):** Mengambil jadwal Subuh, Dzuhur, Ashar, Maghrib, dan Isya menggunakan API Aladhan (`method=20`) berdasarkan koordinat GPS perangkat (dengan *fallback* otomatis ke zona waktu perangkat jika izin lokasi ditolak) serta dilengkapi hitung mundur menuju waktu sholat berikutnya.
* **Kutipan Ayat Al-Qur'an Acak:** Mengambil ayat Al-Qur'an beserta terjemahan bahasa Indonesia secara acak dari API AlQuran Cloud lengkap dengan teks Arab (`Amiri`), nomor surah, dan tombol acak ulang.
* **Generator Instagram Story (9:16):** Merender kartu gambar beresolusi penuh (`1080×1920`) berisi kutipan ayat terpilih, tanggal Masehi/Hijriah, dan hitung mundur Ramadhan/Syawal yang siap dibagikan langsung melalui *Web Share API* atau diunduh sebagai file PNG.

### 2. Sorotan Utama & Kalender Interaktif
* **Hero Countdown Ramadhan & Syawal 1448H:** Hitung mundur presisi (Hari, Jam, Menit, Detik) menuju 1 Ramadhan dan 1 Syawal 1448H dengan bilah progres perjalanan serta tombol penyesuaian tanggal manual (`± hari`) untuk mengikuti ketetapan sidang isbat.
* **Ringkasan 4 Metrik Utama:** Menampilkan sisa hari menuju Ramadhan, sisa hari menuju Syawal, total *event* & tugas aktif, serta target jam pulang hari ini.
* **Kalender Nasional & Custom:** Kalender bulanan interaktif yang menandai **Hari Libur Nasional** (2026–2027), **Hari Peringatan Nasional**, tanggal target Ramadhan/Syawal, serta jadwal *custom timer* pengguna.

### 3. Pelacak Aktivitas & Jadwal Kerja (*Shift*)
* **Status Kehadiran Dinamis:** Lencana status kerja interaktif (**WFO**, **WFH**, **Day Off**, dan **Off Duty**) yang dapat diatur polanya per hari dalam seminggu maupun di-*override* khusus untuk hari ini.
* **Hitung Mundur Jam Pulang:** Menghitung sisa waktu secara *real-time* hingga jam selesai kerja.
* **Gauge Progres Shift:** Indikator busur setengah lingkaran berbasis SVG yang memvisualisasikan persentase waktu kerja yang telah berjalan (mendukung *shift* normal maupun *overnight* lintas tengah malam) beserta sisa durasi kerja.

### 4. Agenda & Pengingat (*To-Do List* & *Custom Timers*)
* **To-Do List dengan Tenggat Waktu:** Manajemen tugas harian dengan indikator status selesai, pengurutan otomatis berdasarkan tenggat waktu terdekat, dan penanda status *overdue* (terlewat).
* **Custom Timers (Sekali Waktu & Harian Berulang):** Mendukung pembuatan pengingat untuk tanggal/jam spesifik maupun rutinitas harian berulang (format 24 jam), dilengkapi fitur pencarian cepat (*live search*) dan kartu sorotan **Event Terdekat**.

### 5. Manajemen Data Lokal & Dukungan PWA Offline
* **100% Client-Side Storage:** Seluruh data jadwal, tugas, dan pengaturan disimpan secara lokal di peramban (`localStorage`) tanpa memerlukan akun atau *backend*.
* **Ekspor & Impor JSON:** Fitur pencadangan (*backup*) dan pemulihan (*restore*) seluruh data pengguna ke dalam file `.json`.
* **Installable PWA & Offline-Ready:** Dilengkapi *Service Worker* (`sw.js`), *Web App Manifest*, serta aset lokal sehingga dapat dipasang di layar utama Android, iOS, maupun Desktop.
* **Adaptif Light & Dark Mode:** Menyesuaikan tema terang/gelap sistem secara otomatis dengan palet warna *frosted glass* dan dukungan aksesibilitas (`prefers-reduced-transparency` & `prefers-reduced-motion`).

---

## Teknologi & Pustaka yang Digunakan

* **Core:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, Glassmorphism), Vanilla JavaScript (ES6+)
* **Animasi & Smooth Scroll (Lokal/Offline):** GSAP, ScrollTrigger, dan Lenis (`./vendor/`)
* **Tipografi:** Google Fonts (`Space Grotesk`, `Inter`, dan `Amiri`)
* **API Eksternal:**
  * [Aladhan Prayer Times API](https://aladhan.com/prayer-times-api) — Jadwal sholat harian metode Kemenag RI (`method=20`)
  * [AlQuran Cloud API](https://alquran.cloud/api) — Teks Uthmani & terjemahan bahasa Indonesia (`id.indonesian`)
  * [BigDataCloud Reverse Geocoding API](https://www.bigdatacloud.com/) — Deteksi nama wilayah/kota dari koordinat GPS

---

## Struktur Proyek

```text
kala/
├── index.html              # Struktur utama aplikasi, gaya CSS, dan logika inti JS
├── manifest.json           # Konfigurasi PWA (nama, ikon, warna tema, mode tampilan)
├── sw.js                   # Service Worker untuk caching aset dan dukungan offline
├── motion.js               # Pengaturan animasi GSAP, ScrollTrigger, dan Lenis
├── icon-512.png            # Ikon aplikasi utama (512x512)
├── cat-header.png          # Ikon maskot header dan watermark Story Generator
└── vendor/
    ├── gsap.min.js         # Pustaka animasi GSAP lokal
    ├── ScrollTrigger.min.js# Plugin ScrollTrigger lokal
    ├── lenis.min.js        # Pustaka smooth scrolling Lenis lokal
    └── lenis.css           # Stylesheet bawaan Lenis
```

---

## Cara Menjalankan Secara Lokal

Karena aplikasi ini menggunakan *Service Worker* dan *Geolocation API*, jalankan proyek melalui *local HTTP server* (bukan membuka file `file://` secara langsung):

1. **Kloning atau unduh repositori ini:**
   ```bash
   git clone https://github.com/username/kala.git
   cd kala
   ```
2. **Jalankan server lokal** (pilih salah satu):
   * Menggunakan Python:
     ```bash
     python -m http.server 8080
     ```
   * Menggunakan Node.js (`npx serve`):
     ```bash
     npx serve .
     ```
   * Atau gunakan ekstensi **Live Server** di Visual Studio Code.
3. Buka `http://localhost:8080` di peramban.

---

## Lisensi & Kontak Pengembang

Hak Cipta © 2026 **Ghibran Esa Anugrah**. Dirilis di bawah lisensi **MIT License**.

* **Email:** [ghibranesa71576@gmail.com](mailto:ghibranesa71576@gmail.com)
* **Instagram:** [@ghibraines](https://instagram.com/ghibraines)
