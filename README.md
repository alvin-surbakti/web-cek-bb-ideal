<div align="center">

<img src="./logo.png" alt="Logo Cek BB Ideal" width="84" />

# Cek BB Ideal

Aplikasi web progresif (PWA) ringan dan *offline-first* untuk menghitung rentang berat badan ideal, Indeks Massa Tubuh (IMT), estimasi lemak tubuh, kebutuhan kalori beserta makronutrisi, asupan air harian, dan zona detak jantung.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Offline_Ready-066a41?style=flat-square)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

[Fitur](#fitur) • [Metodologi Perhitungan](#metodologi-perhitungan) • [Mulai Cepat](#mulai-cepat) • [Struktur Proyek](#struktur-proyek) • [PWA dan Deployment](#pwa-dan-deployment)

</div>

---

**Cek BB Ideal** dibangun dengan HTML, CSS, dan JavaScript murni tanpa *framework* maupun *build step*. Seluruh perhitungan dan data pelacakan diproses langsung di browser perangkat pengguna sehingga tetap dapat digunakan tanpa koneksi internet.

> [!IMPORTANT]
> Hasil perhitungan yang ditampilkan aplikasi ini bersifat estimasi kebugaran umum dan **bukan** merupakan diagnosis medis. Untuk anak dan remaja di bawah 18 tahun, estimasi lemak tubuh menggunakan persamaan dewasa dan hanya berfungsi sebagai arahan umum.

## Fitur

### 1. Kalkulator BB & Kalori (`Hitung`)
- **Rentang Berat Badan Ideal (Broca)** berdasarkan tinggi badan dan jenis kelamin.
- **Indeks Massa Tubuh (IMT / BMI)** lengkap dengan penunjuk posisi visual pada rentang *Kurus*, *Normal*, *Berlebih*, dan *Obesitas*.
- **Estimasi Lemak Tubuh** menggunakan persamaan Deurenberg.
- **BMR & Target Kalori Harian** dengan 4 tingkat aktivitas dan 3 pilihan tujuan (*Turun berat*, *Jaga berat*, *Naik berat*) disertai proporsi visual serta rincian gram **Protein**, **Karbohidrat**, dan **Lemak**.
- **Kebutuhan Air Harian** dalam liter dan ekuivalen gelas (`250 ml`).
- **Ringkasan Saran Kontekstual** yang menyesuaikan status IMT, rentang Broca, dan usia.
- **Bagikan / Salin Ringkasan** melalui Web Share API dengan *fallback* otomatis ke clipboard.

### 2. Pelacak Harian & Riwayat (`Pelacak`)
- **Target Berat Badan**: simpan target berat (`20–250 kg`) dan pantau progres persentase serta selisih dari pengukuran terakhir.
- **Pelacak Asupan Air**: catat konsumsi air harian (`+250 ml`, `-1`, atau `Reset`) dengan target gelas yang tersinkronisasi dari hasil kalkulasi terakhir dan reset otomatis setiap pergantian hari.
- **Grafik Tren Berat Badan**: grafik garis SVG dinamis untuk hingga 10 pengukuran terakhir lengkap dengan perubahan total (`+/- kg`), tampil otomatis saat terdapat minimal 2 entri.
- **Riwayat Pengukuran Offline**: menyimpan hingga 20 entri terbaru di perangkat dengan opsi hapus per entri maupun hapus semua.

### 3. Zona Latihan & Referensi (`Zona`)
- **Zona Detak Jantung**: kalkulasi otomatis dari usia terakhir (`HR maks = 220 - usia`) ke dalam 4 zona: *Warm Up*, *Fat Burn*, *Cardio*, dan *Peak / HIIT*.
- **Tabel Standar IMT & Panduan**: referensi kategori IMT yang dipakai aplikasi beserta tips kebugaran praktis.

### 4. Antarmuka & Pengalaman Pengguna
- **Dwibahasa (ID / EN)**: pergantian Bahasa Indonesia dan Bahasa Inggris secara instan.
- **Tema Terang & Gelap**: mengikuti preferensi sistem (`prefers-color-scheme`) dengan tombol ubah manual.
- **Aksesibel & Responsif**: mendukung *skip link*, atribut ARIA (`tablist`, `radiogroup`, `aria-live`), `prefers-reduced-motion`, dan tata letak responsif untuk perangkat seluler maupun desktop.

## Metodologi Perhitungan

| Metrik | Rumus / Aturan | Keterangan |
| --- | --- | --- |
| **BB Ideal (Broca)** | Pria: `(TB - 100) - 10% × (TB - 100)`<br>Wanita: `(TB - 100) - 15% × (TB - 100)` | Rentang ditampilkan dari `ceil(Broca)` hingga `ceil(Broca) + 4` kg |
| **IMT (BMI)** | `BB / (TB_m)²` | Kurus `< 18.5` · Normal `18.5–25.0` · Berlebih `25.1–27.0` · Obesitas `> 27.0` |
| **Lemak Tubuh** | `1.2 × IMT + 0.23 × Usia - 10.8 × S - 5.4` | `S = 1` (Pria), `S = 0` (Wanita); dibatasi pada rentang `3%–60%` |
| **BMR (Mifflin-St Jeor)** | Pria: `10×BB + 6.25×TB - 5×Usia + 5`<br>Wanita: `10×BB + 6.25×TB - 5×Usia - 161` | Kalori pemeliharaan = `BMR × Faktor Aktivitas` (`1.2` / `1.375` / `1.55` / `1.725`) |
| **Target Kalori & Makro** | Turun: `max(1200, Maint - 450)` (`35P / 40K / 25L`)<br>Jaga: `Maint` (`25P / 50K / 25L`)<br>Naik: `Maint + 350` (`25P / 55K / 20L`) | Konversi: Protein `4 kcal/g`, Karbo `4 kcal/g`, Lemak `9 kcal/g` |
| **Kebutuhan Air** | `BB × 0.033 L` | Target gelas: `max(6, round((BB × 33) / 250))` gelas (`250 ml`/gelas) |
| **Detak Jantung Maks.** | `220 - Usia` bpm | Warm Up `50–60%` · Fat Burn `60–70%` · Cardio `70–80%` · Peak/HIIT `80–90%` |

**Batasan validasi input:** Usia `5–110` tahun · Tinggi `105–230` cm · Berat `15–250` kg · Target berat `20–250` kg.

## Mulai Cepat

Proyek ini tidak memerlukan instalasi dependensi atau proses *build*.

1. **Clone repositori**

   ```bash
   git clone https://github.com/alvin-surbakti/web-cek-bb-ideal.git
   cd web-cek-bb-ideal
   ```

2. **Jalankan melalui server statis lokal**

   Pilih salah satu cara berikut:

   ```bash
   # Menggunakan Python 3
   python -m http.server 8000
   ```

   ```bash
   # Atau menggunakan Node.js (serve)
   npx serve .
   ```

   Buka alamat lokal yang ditampilkan (misalnya `http://localhost:8000`) di browser.

> [!TIP]
> Anda tetap dapat membuka `index.html` secara langsung di browser, namun jalankan melalui `localhost` atau HTTPS agar **Service Worker**, *caching offline*, dan fitur instalasi **PWA** dapat aktif sepenuhnya.

## Struktur Proyek

```text
.
├── .well-known/
│   └── assetlinks.json   # Digital Asset Links untuk Android TWA layar penuh
├── favicon.svg           # Ikon vektor tab browser
├── index.html            # Struktur halaman utama (3 tab: Hitung, Pelacak, Zona)
├── logo.png              # Ikon aplikasi PWA & Apple Touch Icon (1024×1024)
├── manifest.json         # Manifest PWA (standalone, portrait)
├── netlify.toml          # Konfigurasi header JSON & CORS untuk assetlinks.json
├── script.js             # Logika kalkulasi, i18n (ID/EN), tema, pelacak, SVG tren, & registrasi SW
├── style.css             # Token desain terang/gelap, tata letak responsif, & gaya komponen
└── sw.js                 # Service Worker (cache bb-ideal-v2, strategi network-first)
```

## Penyimpanan Lokal

Seluruh data pengguna disimpan secara lokal di browser menggunakan `localStorage` dan tidak dikirim ke server mana pun:

| Kunci | Fungsi |
| --- | --- |
| `bb_lang` | Preferensi bahasa aktif (`id` atau `en`) |
| `bb_theme` | Preferensi tema (`light` atau `dark`) |
| `bb_history` | Daftar riwayat pengukuran (maksimal 20 entri terbaru) |
| `bb_goal` | Berat awal, berat terkini, dan target berat badan |
| `bb_water` | Catatan gelas air harian dan target gelas (reset otomatis tiap tanggal lokal baru) |
| `bb_last_age` | Usia terakhir yang dimasukkan untuk kalkulasi zona detak jantung |

## PWA dan Deployment

### Service Worker & Mode Offline
- `sw.js` melakukan *precache* pada seluruh aset inti (`index.html`, `style.css`, `script.js`, `manifest.json`, `logo.png`, `favicon.svg`) dengan kunci cache `bb-ideal-v2`.
- Permintaan `GET` menggunakan strategi **network-first** dengan pembaruan cache otomatis dan *fallback* ke cache saat offline.

> [!NOTE]
> Saat memodifikasi aset statis (`index.html`, `style.css`, atau `script.js`), tingkatkan versi `CACHE_NAME` di `sw.js` agar cache lama pada perangkat pengguna otomatis dibersihkan saat aktivasi Service Worker baru.

### Deploy ke Netlify & Dukungan Android TWA
Repositori ini siap dideploy langsung sebagai situs statis di **Netlify** tanpa perintah *build* (direktori publish: `.`).

- `netlify.toml` secara otomatis menyajikan `/.well-known/assetlinks.json` dengan header `Content-Type: application/json` dan `Access-Control-Allow-Origin: *`.
- `.well-known/assetlinks.json` memverifikasi paket Android TWA (`app.netlify.cek_bb_ideal.twa`) agar aplikasi dapat berjalan dalam mode layar penuh tanpa bilah alamat browser.
