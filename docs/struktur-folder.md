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
