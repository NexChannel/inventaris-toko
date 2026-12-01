import { Plus, Trash2 } from "lucide-react";
import Tombol from "@/components/Tombol";

export default function UjiTombol() {
  return (
    <main className="flex gap-3 p-8">
      <Tombol ikon={Plus}>Tambah barang</Tombol>
      <Tombol varian="garis">Batal</Tombol>
      <Tombol varian="bahaya" ikon={Trash2} type="button">
        Hapus
      </Tombol>
    </main>
  );
}
