<div align="center">
  <img src="./cat-header.png" alt="Kala Logo" width="76" />
  <h1>Kala</h1>
  <p><strong>Daily Routine, Work Shift & Countdown Dashboard</strong></p>
  <p>
    <img src="https://img.shields.io/badge/PWA-Offline_Ready-3ea494?style=flat-square&logo=pwa&logoColor=white" alt="PWA" />
    <img src="https://img.shields.io/badge/Vanilla_JS-ES6+-4f82a0?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Theme-Glassmorphism-162436?style=flat-square" alt="Glassmorphism" />
  </p>
</div>

**Kala** adalah aplikasi web progresif (*Progressive Web App*) berbasis *single-page* yang dirancang sebagai ruang waktu harian. Seluruh kebutuhan waktu—mulai dari hitung mundur hari besar Islam, jadwal sholat otomatis berbasis lokasi, pelacak *shift* kerja, hingga agenda harian—dirangkum dalam satu antarmuka *glassmorphism* yang ringan dan adaptif.

---

## ✨ Fitur Utama

* 🕌 **Ibadah & Lokasi Otomatis**
  * **Jadwal Sholat Kemenag RI:** Otomatis menyesuaikan koordinat GPS perangkat (`Aladhan API method=20`) lengkap dengan hitung mundur menuju waktu sholat berikutnya.
  * **Ayat Al-Qur'an Acak & Story Generator:** Menampilkan kutipan ayat beserta terjemahan bahasa Indonesia, serta fitur ekspor gambar ukuran **Instagram Story (`1080×1920`)** yang siap dibagikan.
* 🌙 **Sorotan Utama & Kalender Interaktif**
  * **Countdown Ramadhan & Syawal 1448H:** Hitung mundur presisi lengkap dengan bilah progres dan tombol koreksi tanggal manual (`± hari`) untuk menyesuaikan sidang isbat.
  * **Kalender Nasional & Custom:** Menandai hari libur nasional (2026–2027), hari peringatan, serta pengingat pribadi.
* 💼 **Pelacak Aktivitas & Shift Kerja**
  * **Status Kehadiran Dinamis:** Lencana interaktif (**WFO**, **WFH**, **Day Off**, **Off Duty**) dengan pengaturan jadwal mingguan maupun *override* harian.
  * **Hitung Mundur Pulang & Gauge Shift:** Visualisasi busur SVG untuk memantau persentase durasi kerja (mendukung *shift* normal maupun lintas tengah malam).
* 📝 **Agenda & Pengingat**
  * **To-Do List & Custom Timers:** Manajemen tugas dengan tenggat waktu (*overdue indicator*), pengingat harian berulang, serta pencarian cepat.
* 💾 **Offline-Ready & Privasi Penuh**
  * **100% Penyimpanan Lokal:** Data tersimpan aman di peramban (`localStorage`) tanpa perlu *login*, didukung fitur **Ekspor / Impor JSON** untuk pencadangan data.

---

## 🛠️ Teknologi & API

| Kategori | Teknologi / Layanan |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Custom Properties & Glassmorphism), Vanilla JS (ES6+) |
| **Animasi** | GSAP, ScrollTrigger, Lenis (`./vendor/`) |
| **Tipografi** | Space Grotesk, Inter, Amiri |
| **API Data** | Aladhan Prayer Times, AlQuran Cloud, BigDataCloud Geocoding |

---

## 📁 Struktur Proyek

```text
kala/
├── index.html          # Struktur utama, styling CSS, dan logika aplikasi
├── manifest.json       # Konfigurasi Progressive Web App (PWA)
├── sw.js               # Service Worker untuk caching & mode offline
├── motion.js           # Konfigurasi animasi GSAP & Lenis
├── icon-512.png        # Ikon aplikasi utama
├── cat-header.png      # Ikon maskot header & watermark Story
└── vendor/             # Pustaka GSAP, ScrollTrigger, & Lenis lokal
```

---

## 🚀 Cara Menjalankan Lokal

Karena menggunakan *Service Worker* dan *Geolocation API*, jalankan melalui *local HTTP server*:

```bash
# 1. Masuk ke folder proyek
cd kala

# 2. Jalankan server lokal (pilih salah satu)
python -m http.server 8080
# atau
npx serve .
```
Buka `http://localhost:8080` melalui peramban.

---

## 📌 Ketentuan Penggunaan & Kontak

Proyek ini dibuat dan dikembangkan oleh **Ghibran Esa Anugrah**.
Jika ingin menggunakan ulang, memodifikasi, atau mengembangkan proyek ini lebih lanjut, harap **mencantumkan nama pembuat asli** atau **meminta izin terlebih dahulu** melalui salah satu kontak berikut:

<p>
  <a href="mailto:ghibranesa71576@gmail.com">
    <img src="https://img.shields.io/badge/Email-ghibranesa71576%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
  <a href="https://linkedin.com/in/ghibranesa">
    <img src="https://img.shields.io/badge/LinkedIn-Ghibran_Esa_Anugrah-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://instagram.com/ghibraines">
    <img src="https://img.shields.io/badge/Instagram-%40ghibraines-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" />
  </a>
</p>
