# INVENTARIS TOKO
### Sistem Informasi Manajemen Inventaris dan Kasir Berbasis Web

<p align="center">
  **Aplikasi Pengelolaan Inventaris Toko yang Modern, Efisien, dan Terintegrasi**
</p>

**Aplikasi Pengelolaan Inventaris Toko yang Modern, Efisien, dan Terintegrasi**

\<p align="center">   \<img src="[https://img.shields.io/badge/Next.js-Framework-black?logo=next.js](https://img.shields.io/badge/Next.js-Framework-black?logo=next.js)" alt="Next.js" />   \<img src="[https://img.shields.io/badge/React-Library-61DAFB?logo=react](https://img.shields.io/badge/React-Library-61DAFB?logo=react)" alt="React" />   \<img src="[https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)" alt="JavaScript" />   \<img src="[https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest)" alt="Testing" />   \<img src="[https://img.shields.io/badge/License-MIT-blue.svg](https://img.shields.io/badge/License-MIT-blue.svg)" alt="MIT License" /> \</p>

---

## 1. Tentang Proyek

**Inventaris Toko** merupakan aplikasi berbasis web yang dikembangkan untuk membantu proses pengelolaan data barang, pemantauan stok, serta aktivitas transaksi penjualan dalam sebuah toko.

Aplikasi ini dirancang dengan antarmuka yang sederhana, modern, dan responsif agar memudahkan pengguna dalam melakukan pengelolaan inventaris secara lebih terstruktur.

Selain menyediakan fitur manajemen barang, aplikasi ini juga dilengkapi dengan modul kasir yang mendukung proses transaksi, pengelolaan keranjang belanja, dan pembuatan struk transaksi.

Proyek ini dikembangkan menggunakan teknologi web modern dengan pendekatan komponen agar kode program lebih terorganisasi, mudah dipelihara, dan dapat dikembangkan lebih lanjut.

## 2. Tujuan Pengembangan

Tujuan pengembangan aplikasi ini adalah:

- Mempermudah pengelolaan data barang dalam toko.
- Membantu pemantauan ketersediaan dan perubahan stok.
- Mempercepat proses transaksi penjualan.
- Mengurangi kesalahan dalam pencatatan data barang.
- Menyediakan sistem pengelolaan inventaris yang terstruktur.
- Meningkatkan efisiensi operasional toko melalui sistem digital.

## 3. Fitur Utama

### Manajemen Inventaris
- Menampilkan daftar barang.
- Menambahkan data barang baru.
- Mengubah informasi barang.
- Menghapus data barang.
- Melihat detail informasi barang.
- Mengelola kategori barang.
- Melakukan pencarian dan penyaringan data.

### Monitoring Stok
- Menampilkan informasi jumlah stok.
- Menampilkan status ketersediaan barang.
- Memberikan indikator kondisi stok.
- Menyediakan ringkasan statistik inventaris.

### Sistem Kasir
- Memilih barang untuk transaksi.
- Menambahkan barang ke keranjang.
- Mengatur jumlah pembelian.
- Menghitung total pembayaran.
- Mengelola proses pembayaran.
- Menampilkan ringkasan transaksi.
- Menghasilkan tampilan struk pembelian.

### ⚙️ Fitur Pendukung
- Navigasi antarmuka.
- Komponen dialog konfirmasi.
- Validasi data.
- Pengelolaan format angka dan mata uang.
- Penyimpanan data menggunakan mekanisme yang tersedia pada aplikasi.
- Paginasi daftar data.
- Pengujian fungsi dan komponen.

## 4. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Next.js | Framework pengembangan aplikasi web |
| React.js | Pembuatan antarmuka berbasis komponen |
| JavaScript | Bahasa pemrograman utama |
| CSS | Pengaturan tampilan aplikasi |
| Vitest | Pengujian unit dan fungsi |
| Node.js | Lingkungan eksekusi JavaScript |
| npm | Manajemen dependensi proyek |
| Git | Version control |
| GitHub | Penyimpanan dan kolaborasi kode sumber |

## 5. Struktur Direktori

# Struktur Folder Proyek Inventaris Toko

Dokumen ini menjelaskan struktur sumber proyek `inventaris-toko`. Folder hasil build dan dependensi seperti `.next/`, `node_modules/`, dan `coverage/` tidak termasuk struktur sumber utama.

```text
inventaris-toko/
├── app/                              # Route dan halaman Next.js App Router
│   ├── api/                          # Route handler API
│   │   ├── barang/
│   │   │   ├── route.js              # GET/POST barang
│   │   │   └── [id]/route.js         # GET/PUT/DELETE barang berdasarkan id
│   │   └── transaksi/route.js        # Route transaksi kasir
│   ├── barang/                       # Halaman daftar dan detail barang
│   │   ├── page.js
│   │   └── [id]/                      # Detail barang dinamis
│   │       ├── page.js
│   │       ├── loading.js
│   │       └── not-found.js
│   ├── kasir/page.js                  # Halaman kasir
│   ├── latihan/page.js                # Halaman latihan
│   ├── tentang/page.js                # Halaman tentang
│   ├── uji-tombol/page.js             # Halaman uji tombol
│   ├── layout.js                      # Layout root aplikasi
│   ├── page.js                        # Halaman beranda
│   ├── globals.css                    # Gaya global
│   ├── error.js                       # Error boundary
│   ├── not-found.js                   # Halaman 404
│   └── icon.svg                       # Ikon aplikasi
│
├── components/                       # Komponen React yang dapat digunakan ulang
│   ├── kasir/                         # Komponen khusus fitur kasir
│   │   ├── Kasir.js
│   │   ├── HalamanKasir.js
│   │   ├── PilihBarang.js
│   │   ├── Keranjang.js
│   │   ├── RingkasanBelanja.js
│   │   ├── FormPembayaran.js
│   │   └── Struk.js
│   ├── Navbar.js
│   ├── Footer.js
│   ├── Bagian.js
│   ├── HalamanBarang.js
│   ├── FormBarang.js
│   ├── KartuBarang.js
│   ├── KartuStatistik.js
│   ├── TabelData.js
│   ├── KontrolDaftar.js
│   ├── Paginasi.js
│   ├── LabelStok.js
│   ├── DialogKonfirmasi.js
│   ├── Tombol.js
│   ├── TombolKembali.js
│   ├── NavLink.js
│   ├── Penghitung.js
│   ├── Jam.js
│   └── UjiDebounce.js
│
├── context/
│   └── KeranjangContext.js            # State global keranjang kasir
│
├── hooks/                             # Custom React hooks
│   ├── useDebounce.js
│   ├── useFetch.js
│   └── useLocalStorage.js
│
├── lib/                               # Logika bisnis, data access, dan utilitas
│   ├── barang.js                      # Operasi barang dan stok (fungsi murni)
│   ├── algoritma.js                   # Algoritma pengolahan data
│   ├── keranjang.js                   # Operasi keranjang
│   ├── kueri.js                       # Penyaringan dan pengurutan data
│   ├── repo-barang.js                 # Akses repository barang
│   ├── klien-api.js                   # Client untuk API
│   ├── data-barang.js                 # Tipe/konstanta data barang
│   ├── data-barang-server.js          # Pembacaan data di server
│   ├── skema.js                       # Skema validasi
│   ├── validasi.js                    # Validasi input
│   ├── respons.js                     # Pembentukan respons API
│   ├── format.js                      # Format angka dan tampilan
│   └── toko.js                        # Data/configurasi toko
│
├── data/                              # Data aplikasi yang disimpan lokal
│   ├── barang-awal.json               # Data awal untuk reset
│   └── barang.json                    # Data barang aktif
│
├── public/                            # Asset statis yang dapat diakses publik
│   └── gambar/
│       └── kategori/
│           ├── alat-tulis.png
│           ├── kebersihan.png
│           ├── makanan.png
│           └── minuman.png
│
├── __tests__/                         # Unit dan component test
├── latihan/                           # Eksperimen dan latihan terpisah
├── docs/                              # Dokumentasi proyek
├── barang.json                        # Data legacy/compatibility di root
├── package.json                       # Dependensi dan script npm
├── next.config.mjs                    # Konfigurasi Next.js
├── jsconfig.json                      # Alias dan konfigurasi JavaScript
├── eslint.config.mjs                  # Konfigurasi lint
├── vitest.config.mjs                  # Konfigurasi test
├── vitest.setup.js                    # Setup test
├── AGENTS.md                          # Instruksi untuk agent
└── README.md                          # Dokumentasi utama proyek
```

## Peran `lib/barang.js`

File `lib/barang.js` menjadi pusat logika domain barang dan stok. Isinya tidak mengakses database, browser, atau komponen React, sehingga mudah diuji dan dapat dipakai oleh halaman, API, maupun komponen.

Fungsi utamanya:

- `statusStok`: menentukan status `habis`, `menipis`, atau `tersedia`.
- `kelompokkanPerKategori`: mengelompokkan daftar barang berdasarkan kategori.
- `ringkasanStok`: menghitung statistik persediaan.
- `rapikanBarang`: mengubah nilai form menjadi tipe data barang.
- `tambahBarang`, `ubahBarang`, `hapusBarang`, dan `ubahStok`: operasi immutable pada daftar barang.
- `cariBarang` dan `barangSekategori`: pencarian barang dan rekomendasi kategori.

Aturan pemakaian yang disarankan:

- Komponen React berada di `components/`.
- Route halaman dan API berada di `app/`.
- Logika yang tidak bergantung pada UI berada di `lib/`.
- Data JSON lokal berada di `data/`.
- Pengujian untuk fungsi pada `lib/` berada di `__tests__/`.


## 6. Instalasi dan Menjalankan Aplikasi

Ikuti langkah berikut untuk menjalankan proyek di komputer lokal.

### Persyaratan Sistem

Pastikan perangkat sudah memiliki:

- Node.js
- npm
- Git
- Visual Studio Code (disarankan)

### Langkah 1 — Clone Repository

```bash
git clone https://github.com/NexChannel/inventaris-toko.git
```

### Langkah 2 — Masuk ke Direktori

```bash
cd inventaris-toko
```

### Langkah 3 — Instal Dependensi

```bash
npm install
```

### Langkah 4 — Jalankan Development Server

```bash
npm run dev
```

### Langkah 5 — Buka Aplikasi

Buka browser dan akses alamat:

```text
http://localhost:3000
```

Aplikasi akan berjalan pada lingkungan pengembangan lokal.

## 7. Pengujian Aplikasi

Proyek ini menggunakan Vitest sebagai alat pengujian untuk memeriksa fungsi, logika aplikasi, dan komponen.

Menjalankan pengujian:

```bash
npx vitest run
```

Menjalankan pengujian dalam mode interaktif:

```bash
npx vitest
```

Pengujian mencakup beberapa bagian, antara lain:

- Pengujian algoritma.
- Pengujian pengelolaan barang.
- Pengujian keranjang belanja.
- Pengujian hooks.
- Pengujian validasi.
- Pengujian komponen antarmuka.

## 8. Pengembangan Selanjutnya

Beberapa pengembangan yang dapat dipertimbangkan untuk meningkatkan kemampuan aplikasi:

- Integrasi database untuk penyimpanan data permanen.
- Sistem autentikasi dan manajemen pengguna.
- Pengaturan hak akses berdasarkan peran pengguna.
- Laporan transaksi harian, mingguan, dan bulanan.
- Ekspor laporan inventaris ke PDF atau Excel.
- Integrasi pembayaran digital.
- Notifikasi stok minimum.
- Dashboard analitik penjualan.
- Fitur pencadangan dan pemulihan data.

## 9. Kontribusi

Kontribusi terhadap pengembangan proyek ini sangat terbuka.

Jika ingin melakukan pengembangan:

1. Fork repository ini.
2. Buat branch baru untuk perubahan.

```bash
git checkout -b fitur-baru
```

3. Lakukan perubahan kode.
4. Simpan perubahan menggunakan commit.

```bash
git add .
git commit -m "Menambahkan fitur baru"
```

5. Push branch ke GitHub.

```bash
git push origin fitur-baru
```

6. Buat Pull Request untuk mengajukan perubahan.

## 10. Lisensi dan Hak Cipta

**Inventaris Toko** merupakan perangkat lunak yang dikembangkan sebagai bagian dari proyek pengembangan sistem informasi berbasis web.

### Hak Cipta

Copyright © 2026 NexChannel. All Rights Reserved.

Seluruh kode sumber, struktur aplikasi, dokumentasi, desain antarmuka, serta komponen yang dikembangkan dalam proyek ini merupakan bagian dari karya intelektual pengembang, kecuali komponen pihak ketiga yang tunduk pada lisensi masing-masing.

### Jenis Lisensi

Proyek ini direncanakan menggunakan **MIT License**, yaitu lisensi perangkat lunak sumber terbuka yang memungkinkan penggunaan, penyalinan, modifikasi, penggabungan, publikasi, distribusi, pemberian sublisensi, dan penjualan salinan perangkat lunak dengan tetap memenuhi ketentuan lisensi.

### Ketentuan Penggunaan

Penggunaan dan distribusi perangkat lunak ini tunduk pada ketentuan berikut:

1. Pemberitahuan hak cipta dan teks lisensi wajib disertakan pada salinan atau bagian substansial perangkat lunak.
2. Pengguna diperbolehkan melakukan modifikasi dan pengembangan lebih lanjut.
3. Pengguna diperbolehkan mendistribusikan perangkat lunak sesuai ketentuan MIT License.
4. Perangkat lunak disediakan tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat.
5. Pengembang tidak bertanggung jawab atas klaim, kerusakan, atau kewajiban yang timbul dari penggunaan perangkat lunak, sejauh diizinkan oleh hukum yang berlaku.

### Dokumen Lisensi

Teks lengkap lisensi dapat ditemukan pada file `LICENSE` di direktori utama repository.

---

<p align="center">
  **INVENTARIS TOKO**
  
  Developed by NexChannel · 2026
</p>

## 11. Informasi Repository

| Keterangan | Informasi |
|---|---|
| Nama Proyek | Inventaris Toko |
| Tahun Pengembangan | 2026 |
| Platform | Web Application |
| Repository | NexChannel/inventaris-toko |
| Framework | Next.js |
| Bahasa | JavaScript |
| Version Control | Git & GitHub |

---

<p align="center">
  **INVENTARIS TOKO**
  
  *Digitalisasi Pengelolaan Inventaris untuk Operasional yang Lebih Efisien.*
  
  Developed with ❤️ using Next.js and React.
</p>
