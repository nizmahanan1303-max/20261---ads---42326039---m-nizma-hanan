// Meng-impor fungsi yang berada pada berkas lain
import { tambah, kurang } from "./math-module";

const Pertemuan6A = () => {
  // cara memanggil/memakai fungsi
  const a = 4;
  const b = 5;
  const hasilPenjumlahan = tambah(a, b);
  console.log(`1. Penjumlahan ${a} + ${b} = ${hasilPenjumlahan}`);
  console.log(`2. Penjumlahan ${a} + ${b} = ${tambah(a, b)}`);
  console.log(`3. Pengurangan ${a} - ${b} = ${kurang(a, b)}`);

  return <div>Pertemuan 6A - Modularitas</div>;
};

export default Pertemuan6A;
