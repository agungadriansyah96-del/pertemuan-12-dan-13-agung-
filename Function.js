function hitungTotal(harga, jumlah) {
    let total = harga * jumlah;
    let diskon = 0;

    if (total >= 100000) {
        diskon = total * 0.1;
    }

    let bayar = total - diskon;

    return {
        total: total,
        diskon: diskon,
        bayar: bayar
    };
}

let hasil = hitungTotal(25000, 5);

console.log("Total:", hasil.total);
console.log("Diskon:", hasil.diskon);
console.log("Bayar:", hasil.bayar);