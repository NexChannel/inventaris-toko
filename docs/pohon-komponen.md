```mermaid
flowchart TD
  B[Beranda · app/page.js] --> N["Navbar · namaToko"]
  B --> S["KartuStatistik ×4 · label, nilai, ikon, peringatan"]
  B --> G1["Bagian · id, judul, keterangan, children"]
  G1 --> KB["KartuBarang ×12 · barang"]
  KB --> LS1["LabelStok · stok"]
  B --> G2["Bagian · id, judul, children"]
  G2 --> T["TabelData · kolom, data"]
  T --> LS2["LabelStok · stok"]
  B --> F["Footer · namaToko, tahun"]
```