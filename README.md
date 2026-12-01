# 🏪 INVENTARIS TOKO
### Sistem Informasi Manajemen Inventaris dan Kasir Berbasis Web

<p align="center">
  **Aplikasi Pengelolaan Inventaris Toko yang Modern, Efisien, dan Terintegrasi**
</p>

<p align="center">
  ![Next.js](https://img.shields.io/badge/Next.js-Framework-black?logo=next.js)
  ![React](https://img.shields.io/badge/React-Library-61DAFB?logo=react)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
  ![Testing](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest)
  ![License](https://img.shields.io/badge/License-MIT-blue.svg)
</p>

---

## 📌 1. Tentang Proyek

**Inventaris Toko** merupakan aplikasi berbasis web yang dikembangkan untuk membantu proses pengelolaan data barang, pemantauan stok, serta aktivitas transaksi penjualan dalam sebuah toko.

Aplikasi ini dirancang dengan antarmuka yang sederhana, modern, dan responsif agar memudahkan pengguna dalam melakukan pengelolaan inventaris secara lebih terstruktur.

Selain menyediakan fitur manajemen barang, aplikasi ini juga dilengkapi dengan modul kasir yang mendukung proses transaksi, pengelolaan keranjang belanja, dan pembuatan struk transaksi.

Proyek ini dikembangkan menggunakan teknologi web modern dengan pendekatan komponen agar kode program lebih terorganisasi, mudah dipelihara, dan dapat dikembangkan lebih lanjut.

## 🎯 2. Tujuan Pengembangan

Tujuan pengembangan aplikasi ini adalah:

- Mempermudah pengelolaan data barang dalam toko.
- Membantu pemantauan ketersediaan dan perubahan stok.
- Mempercepat proses transaksi penjualan.
- Mengurangi kesalahan dalam pencatatan data barang.
- Menyediakan sistem pengelolaan inventaris yang terstruktur.
- Meningkatkan efisiensi operasional toko melalui sistem digital.

## ✨ 3. Fitur Utama

### 📦 Manajemen Inventaris
- Menampilkan daftar barang.
- Menambahkan data barang baru.
- Mengubah informasi barang.
- Menghapus data barang.
- Melihat detail informasi barang.
- Mengelola kategori barang.
- Melakukan pencarian dan penyaringan data.

### 📊 Monitoring Stok
- Menampilkan informasi jumlah stok.
- Menampilkan status ketersediaan barang.
- Memberikan indikator kondisi stok.
- Menyediakan ringkasan statistik inventaris.

### 🛒 Sistem Kasir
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

## 🧰 4. Teknologi yang Digunakan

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

## 📁 5. Struktur Direktori

```text
inventaris-toko/
│
├── app/
│   ├── api/
│   │   ├── barang/
│   │   └── transaksi/
│   │
│   ├── barang/
│   ├── kasir/
│   ├── latihan/
│   ├── tentang/
│   ├── uji-tombol/
│   │
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   ├── error.js
│   └── not-found.js
│
├── components/
│   ├── kasir/
│   ├── Bagian.js
│   ├── Footer.js
│   ├── Navbar.js
│   ├── FormBarang.js
│   ├── HalamanBarang.js
│   ├── KartuBarang.js
│   ├── KartuStatistik.js
│   ├── TabelData.js
│   └── ...
│
├── context/
│   └── KeranjangContext.js
│
├── data/
│   ├── barang-awal.json
│   └── barang.json
│
├── hooks/
│   ├── useDebounce.js
│   ├── useFetch.js
│   └── useLocalStorage.js
│
├── lib/
│   ├── algoritma.js
│   ├── barang.js
│   ├── format.js
│   ├── keranjang.js
│   ├── kueri.js
│   ├── skema.js
│   └── validasi.js
│
├── public/
│   └── gambar/
│
├── __tests__/
│
├── latihan/
│
├── docs/
│
├── package.json
├── package-lock.json
├── vitest.config.mjs
├── vitest.setup.js
└── README.md
```

## 🚀 6. Instalasi dan Menjalankan Aplikasi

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

## 🧪 7. Pengujian Aplikasi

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

## 🔄 8. Pengembangan Selanjutnya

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

## 👨‍💻 9. Kontribusi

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

## 📄 10. Lisensi

Proyek ini menggunakan lisensi MIT.

Penggunaan, modifikasi, dan distribusi kode dapat dilakukan sesuai ketentuan lisensi yang berlaku.

---

## 📬 11. Informasi Repository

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
