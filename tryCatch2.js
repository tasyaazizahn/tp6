try {
    let angka1 = 10;
    let angka2 = 0;

    bagiAngka(angka1, angka22);

    function bagiAngka(a, b) {
        let hasil = a / b;
        console.log("Hasil pembagian : ", hasil);
    
    }
} catch (error) {
        if (b === 0) {
            console.log("Error: tidak bisa membagi dengan nol");
        } else if (error instanceof ReferenceError) {
            console.log("Terjadi kesalahan lain: ", error.message);
        } else {
            console.log("Error: Variabel tidak dikenali.");
        }
    }
console.log("Program selesai.");