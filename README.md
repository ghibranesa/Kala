<div align="center">
  <img src="./cat-header.png" alt="Kala Logo" width="76" />
  <h1>Kala</h1>
  <p><strong>Daily Routine, Work Shift & Countdown Dashboard</strong></p>
  <p>
    <img src="https://img.shields.io/badge/PWA-Offline_Ready-3ea494?style=flat-square&logo=pwa&logoColor=white" alt="PWA" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Theme-Glassmorphism-162436?style=flat-square" alt="Glassmorphism" />
  </p>
</div>

**Kala** adalah aplikasi web progresif (*Progressive Web App*) berbasis *single-page* yang berfungsi sebagai ruang manajemen waktu harian. Aplikasi ini menyatukan fitur hitung mundur hari besar Islam, jadwal sholat otomatis berbasis lokasi, pelacak jadwal kerja (*shift*), serta agenda harian dalam satu antarmuka *glassmorphism* yang ringan dan responsif.

---

## Fitur Utama

### Ibadah dan Lokasi Otomatis
* **Jadwal Sholat Kemenag RI:** Menyesuaikan waktu ibadah secara otomatis berdasarkan koordinat GPS perangkat (`Aladhan API method=20`), lengkap dengan hitung mundur menuju waktu sholat berikutnya.
* **Ayat Al-Qur'an Acak dan Story Generator:** Menampilkan kutipan ayat beserta terjemahan bahasa Indonesia, dilengkapi fitur ekspor gambar beresolusi **Instagram Story (`1080×1920`)** yang siap dibagikan.

### Sorotan Utama dan Kalender Interaktif
* **Countdown Ramadhan dan Syawal 1448H:** Menghitung mundur waktu secara presisi dengan bilah progres serta tombol koreksi tanggal manual (`± hari`) untuk menyesuaikan hasil sidang isbat.
* **Kalender Nasional dan Kustom:** Menandai hari libur nasional (2026 hingga 2027), hari peringatan, serta catatan pengingat pribadi.

### Pelacak Aktivitas dan Shift Kerja
* **Status Kehadiran Dinamis:** Lencana interaktif (**WFO**, **WFH**, **Day Off**, dan **Off Duty**) dengan pengaturan jadwal mingguan maupun penyesuaian harian (*override*).
* **Hitung Mundur Pulang dan Gauge Shift:** Visualisasi busur SVG untuk memantau persentase durasi kerja, mendukung perhitungan *shift* normal maupun lintas tengah malam.

### Agenda dan Pengingat
* **Daftar Tugas dan Timer Kustom:** Manajemen tugas dengan indikator tenggat waktu (*overdue indicator*), pengingat harian berulang, serta fitur pencarian cepat.

### Offline-Ready dan Privasi Penuh
* **100% Penyimpanan Lokal:** Seluruh data disimpan secara aman di peramban menggunakan `localStorage` tanpa memerlukan akun maupun proses masuk (*login*), didukung fitur **Ekspor / Impor JSON** untuk pencadangan data.

---

## Teknologi dan API

| Kategori | Teknologi / Layanan |
| :--- | :--- |
| **Frontend** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **Penyimpanan Lokal** | ![LocalStorage](https://img.shields.io/badge/Web_Storage-LocalStorage-4A5568?style=flat-square&logo=googlechrome&logoColor=white) |
| **Animasi & Scroll** | ![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black) ![ScrollTrigger](https://img.shields.io/badge/ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black) ![Lenis](https://img.shields.io/badge/Lenis_Smooth_Scroll-000000?style=flat-square) |
| **Tipografi** | ![Google Fonts](https://img.shields.io/badge/Space_Grotesk,_Inter_&_Amiri-4285F4?style=flat-square&logo=googlefonts&logoColor=white) |
| **API Eksternal** | ![Aladhan API](https://img.shields.io/badge/Aladhan_Prayer_Times-API-3ea494?style=flat-square&logo=json&logoColor=white) ![AlQuran Cloud](https://img.shields.io/badge/AlQuran_Cloud-API-0f7a5f?style=flat-square&logo=json&logoColor=white) ![BigDataCloud](https://img.shields.io/badge/BigDataCloud_Geocoding-API-4f82a0?style=flat-square&logo=json&logoColor=white) |

---

## Struktur Proyek

```text
kala/
├── index.html          # Struktur utama, styling CSS, dan logika aplikasi
├── manifest.json       # Konfigurasi Progressive Web App (PWA)
├── sw.js               # Service Worker untuk caching dan mode offline
├── motion.js           # Konfigurasi animasi GSAP dan Lenis
├── icon-512.png        # Ikon aplikasi utama
├── cat-header.png      # Ikon maskot header dan watermark Story
└── vendor/             # Pustaka GSAP, ScrollTrigger, dan Lenis lokal
```

---

## Cara Menjalankan Lokal

Karena aplikasi ini menggunakan *Service Worker* dan *Geolocation API*, jalankan proyek melalui *local HTTP server* alih-alih membuka file HTML secara langsung:

```bash
# 1. Masuk ke direktori proyek
cd kala

# 2. Jalankan server lokal (pilih salah satu perintah berikut)
python -m http.server 8080
# atau
npx serve .
```

Setelah server berjalan, akses alamat `http://localhost:8080` melalui peramban.

---

## Ketentuan Penggunaan dan Kontak

Proyek ini dibuat dan dikembangkan oleh **Ghibran Esa Anugrah**.
Apabila ingin menggunakan ulang, memodifikasi, atau mengembangkan proyek ini lebih lanjut, harap **mencantumkan nama pembuat asli** atau **meminta izin terlebih dahulu** melalui salah satu kontak berikut:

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
