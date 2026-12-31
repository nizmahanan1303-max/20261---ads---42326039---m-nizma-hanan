import React from "react";

const Pertemuan6 = () => {
  // membuat fungsi aritmatika
  function tambah(angka1: number, angka2: number) {
    const hasil = angka1 + angka2;
    return hasil;
  }

  const tambah1 = function (angka1: number, angka2: number) {
    const hasil = angka1 + angka2;
    return hasil;
  };

  const tambah2 = (angka1: number, angka2: number) => {
    //  const hasil = angka1 + angka2;
    //  return hasil;
    return angka1 + angka2;
  };

  const tambah3 = (angka1: number, angka2: number) => angka1 + angka2;

  function kurang() {}

  function bagi() {}

  function kali() {}

  // cara memanggil/memakai fungsi
  const a = 4;
  const b = 5;
  const hasilPenjumlahan = tambah(a, b);
  console.log(`1. Penjumlahan ${a} + ${b} = ${hasilPenjumlahan}`);
  console.log(`2. Penjumlahan ${a} + ${b} = ${tambah(a, b)}`);
  console.log(`3. Penjumlahan ${a} + ${b} = ${tambah1(a, b)}`);
  console.log(`4. Penjumlahan ${a} + ${b} = ${tambah2(a, b)}`);
  console.log(`5. Penjumlahan ${a} + ${b} = ${tambah3(a, b)}`);

  return (
    <div>
      <h1>Pertemuan 6</h1>
    </div>
  );
};

export default Pertemuan6;
