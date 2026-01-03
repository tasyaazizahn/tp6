try {
    let angka1 = 10;
    let angka2 = 0;

    bagiAngka(angka1, angka2);

    function bagiAngka(a, b) {
        if (b === 0) {
            console.log("Error : Tidak bisa membagi dengan nol");
        }
        let hasil = a / b;
        console.log("Hasil pembagian : ", hasil);
    
    }
} catch (error) {
        if (error.message === "Error: Tidak bisa membagi dengan nol") {
            console.log(error.message);
        } else if (error instanceof ReferenceError) {
            console.log("Terjadi kesalahan lain: ", error.message);
        } else {
            console.log("Error: Variabel tidak dikenali.");
        }
    }
console.log("Program selesai.");