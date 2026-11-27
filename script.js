import { supabase } from './supabase.js';


/* =========================================
   1. DATA PRODUK
========================================= */

let produk = [

    {
        nama: "Kalung",
        variasi: ["Y2K", "Aesthetic"],
        harga: 15000,
        foto: "image/kalung.jpeg"
    },

    {
        nama: "Gelang",
        variasi: ["Tangan", "Kaki"],
        harga: 10000,
        foto: "image/gelang.jpeg"
    },

    {
        nama: "Anting",
        variasi: ["Besar", "Kecil"],
        harga: 12000,
        foto: "image/anting.jpeg"
    },

    {
        nama: "Piercing",
        variasi: [],
        harga: 8000,
        foto: "image/piercing.jpeg"
    },

    {
        nama: "Cincin Metalik",
        variasi: [],
        harga: 10000,
        foto: "image/cincin.jpeg"
    },

    {
        nama: "Bando",
        variasi: ["Kain", "Plastik"],
        harga: 12000,
        foto: "image/bandana.jpeg"
    },

    {
        nama: "Scarft",
        variasi: [],
        harga: 20000,
        foto: "image/scraf.jpeg"
    },

    {
        nama: "Tie Belt",
        variasi: [],
        harga: 18000,
        foto: "image/scrafpinggang.jpeg"
    },

    {
        nama: "Gantungan Carbiner",
        variasi: [],
        harga: 10000,
        foto: "image/keychain.jpeg"
    },

    {
        nama: "Aksesoris Sepatu",
        variasi: [],
        harga: 8000,
        foto: "image/sepatu.jpeg"
    },

    {
        nama: "Jepit Rambut",
        variasi: [],
        harga: 7000,
        foto: "image/jedai.jpeg"
    }

];


/* =========================================
   2. DAFTAR FOTO LOKAL
========================================= */

const fotoLokal = {

    "Kalung": "image/kalung.jpeg",
    "Gelang": "image/gelang.jpeg",
    "Anting": "image/anting.jpeg",
    "Piercing": "image/piercing.jpeg",
    "Cincin Metalik": "image/cincin.jpeg",
    "Bando": "image/bandana.jpeg",
    "Scarft": "image/scraf.jpeg",
    "Tie Belt": "image/scrafpinggang.jpeg",
    "Gantungan Carbiner": "image/keychain.jpeg",
    "Aksesoris Sepatu": "image/sepatu.jpeg",
    "Jepit Rambut": "image/jedai.jpeg"

};


/* =========================================
   3. SINKRONISASI PRODUK SUPABASE
========================================= */

async function sinkronkanProduk() {

    const { data, error } = await supabase
        .from("produk")
        .select("*")
        .eq("aktif", true)
        .order("id", { ascending: true });

    if (error) {

        console.error("Gagal mengambil produk:", error);
        return;

    }

    if (data && data.length > 0) {

        const variasiLokal = new Map(
            produk.map(item => [item.nama, item.variasi])
        );

        produk = data.map(item => ({

            id: item.id,

            nama: item.nama_produk,

            variasi:
                variasiLokal.get(item.nama_produk) || [],

            harga: Number(item.harga),

            foto:
                fotoLokal[item.nama_produk] ||
                item.gambar_url ||
                "https://placehold.co/500x400",

            stok: item.stok

        }));

    }

    console.log("Produk berhasil disinkronkan:", produk);

}


/* =========================================
   4. FORMAT HARGA
========================================= */

function formatHarga(harga) {

    return "Rp" + Number(harga).toLocaleString("id-ID");

}


/* =========================================
   5. MENAMPILKAN PRODUK
========================================= */

function tampilkanProduk() {

    const daftarProduk =
        document.getElementById("daftar-produk");

    if (!daftarProduk) return;

    daftarProduk.innerHTML = produk.map((item, index) => {

        let pilihan = "";

        if (item.variasi.length > 0) {

            pilihan = `
                <label for="variasi-${index}">
                    Pilihan:
                </label>

                <select id="variasi-${index}">
                    ${item.variasi.map(v => `
                        <option value="${v}">
                            ${v}
                        </option>
                    `).join("")}
                </select>
            `;

        }

        return `
            <div class="product-card">

                <img
                    src="${item.foto}"
                    alt="${item.nama}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://placehold.co/500x400';"
                >

                <h3>${item.nama}</h3>

                ${pilihan}

                <p class="harga">
                    ${formatHarga(item.harga)}
                </p>

                <button
                    type="button"
                    onclick="pilihProduk(${index})"
                >
                    Pilih Produk
                </button>

            </div>
        `;

    }).join("");

}


/* =========================================
   6. MEMILIH PRODUK
========================================= */

function pilihProduk(index) {

    const produkDipilih = produk[index];

    if (!produkDipilih) {

        alert("Produk tidak ditemukan!");
        return;

    }

    const variasiElement =
        document.getElementById("variasi-" + index);

    const dataPilihan = {

        ...produkDipilih,

        variasi: variasiElement
            ? variasiElement.value
            : ""

    };

    sessionStorage.setItem(
        "produkDipilih",
        JSON.stringify(dataPilihan)
    );

    window.location.href = "pembayaran.html";

}

window.pilihProduk = pilihProduk;


/* =========================================
   7. TOMBOL LIHAT PRODUK
========================================= */

function aktifkanTombolProduk() {

    const tombol =
        document.querySelectorAll('a[href="#produk"]');

    tombol.forEach(link => {

        link.addEventListener("click", function(event) {

            const bagianProduk =
                document.getElementById("produk");

            if (bagianProduk) {

                event.preventDefault();

                bagianProduk.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

}


/* =========================================
   8. SUARA POP
========================================= */

let audioContext = null;

function suaraPop() {

    try {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!audioContext) {

            audioContext = new AudioContextClass();

        }

        if (audioContext.state === "suspended") {

            audioContext.resume();

        }

        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            650,
            audioContext.currentTime
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            220,
            audioContext.currentTime + 0.12
        );

        gain.gain.setValueAtTime(
            0.15,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.12
        );

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + 0.12
        );

    } catch (error) {

        console.log("Suara tidak dapat diputar:", error);

    }

}


function aktifkanSuaraMenu() {

    document.querySelectorAll("nav a").forEach(link => {

        link.addEventListener("click", suaraPop);

    });

}


/* =========================================
   9. FORM PEMBAYARAN DAN CHECKOUT
========================================= */

async function aktifkanPembayaran() {

    const form =
        document.getElementById("formPembayaran");

    if (!form) return;


    // Mengisi otomatis produk yang dipilih

    const produkDipilih =
        sessionStorage.getItem("produkDipilih");

    if (produkDipilih) {

        try {

            const data = JSON.parse(produkDipilih);

            const inputProduk =
                document.getElementById("produk");

            if (inputProduk) {

                inputProduk.value =
                    data.nama + " - " +
                    (data.variasi || "-") + " - " +
                    formatHarga(data.harga);

            }

        } catch (error) {

            console.error("Data produk tidak terbaca:", error);

        }

    }


    // Proses checkout

    form.addEventListener("submit", async function(event) {

        event.preventDefault();

        const tombol =
            document.getElementById("tombolKonfirmasi");

        const nama =
            document.getElementById("nama").value.trim();

        const nomor =
            document.getElementById("nomor").value.trim();

        const alamat =
            document.getElementById("alamat").value.trim();

        const namaProduk =
            document.getElementById("produk").value.trim();

        const metode =
            document.getElementById("metode").value;


        // Validasi

        if (!nama || !nomor || !alamat || !namaProduk || !metode) {

            alert("Mohon lengkapi semua data!");
            return;

        }

        if (!["ShopeePay", "COD"].includes(metode)) {

            alert("Pilih ShopeePay atau COD!");
            return;

        }


        let dataProduk = null;

        try {

            const rawProduk =
                sessionStorage.getItem("produkDipilih");

            if (rawProduk) {

                dataProduk = JSON.parse(rawProduk);

            }

        } catch (error) {

            console.warn("Data produk tidak valid:", error);

        }


        const namaProdukDicari =
            dataProduk && dataProduk.nama
                ? dataProduk.nama
                : namaProduk.split(" - ")[0].trim();


        let tahap = "Memulai checkout";


        // Mencegah klik berulang

        tombol.disabled = true;
        tombol.textContent = "Memproses Pesanan...";


        try {

            // 1. MENCARI PRODUK

            tahap = "Mencari produk";

            const {
                data: produkDB,
                error: errorProduk
            } = await supabase
                .from("produk")
                .select("id, nama_produk, harga")
                .ilike("nama_produk", namaProdukDicari)
                .eq("aktif", true)
                .limit(1)
                .maybeSingle();

            if (errorProduk) throw errorProduk;

            if (!produkDB) {

                throw new Error(
                    `Produk "${namaProdukDicari}" tidak ditemukan di database.`
                );

            }


            const hargaProduk = Number(produkDB.harga);


            // 2. MENYIMPAN PELANGGAN

            tahap = "Menyimpan pelanggan";

            const {
                data: pelanggan,
                error: errorPelanggan
            } = await supabase
                .from("pelanggan")
                .insert({

                    nama_pelanggan: nama,
                    no_telepon: nomor,
                    alamat: alamat

                })
                .select("id")
                .single();

            if (errorPelanggan) throw errorPelanggan;


            // 3. MENYIMPAN PESANAN

            tahap = "Menyimpan pesanan";

            const nomorPesanan =
                "ORD-" + Date.now();

            const {
                data: pesanan,
                error: errorPesanan
            } = await supabase
                .from("pesanan")
                .insert({

                    pelanggan_id: pelanggan.id,
                    nomor_pesanan: nomorPesanan,
                    total_harga: hargaProduk,
                    status_pesanan: "Menunggu",
                    alamat_pengiriman: alamat

                })
                .select("id")
                .single();

            if (errorPesanan) throw errorPesanan;


            // 4. MENYIMPAN DETAIL PESANAN

            tahap = "Menyimpan detail pesanan";

            const {
                error: errorDetail
            } = await supabase
                .from("detail_pesanan")
                .insert({

                    pesanan_id: pesanan.id,
                    produk_id: produkDB.id,
                    jumlah: 1,
                    harga_satuan: hargaProduk

                });

            if (errorDetail) throw errorDetail;


            // 5. MENYIMPAN PEMBAYARAN

            tahap = "Menyimpan pembayaran";

            const {
                error: errorPembayaran
            } = await supabase
                .from("pembayaran")
                .insert({

                    pesanan_id: pesanan.id,
                    metode_pembayaran: metode,
                    jumlah_bayar: hargaProduk,
                    status_pembayaran: "Menunggu"

                });

            if (errorPembayaran) throw errorPembayaran;


            // CHECKOUT BERHASIL

            alert(

                "PESANAN BERHASIL DISIMPAN!\n\n" +

                "Nomor Pesanan: " + nomorPesanan +
                "\nNama: " + nama +
                "\nWhatsApp: " + nomor +
                "\nAlamat: " + alamat +
                "\nProduk: " + namaProduk +
                "\nMetode Pembayaran: " + metode +
                "\nTotal: " + formatHarga(hargaProduk)

            );


            sessionStorage.removeItem("produkDipilih");

            form.reset();


        } catch (error) {

            console.error("TAHAP YANG GAGAL:", tahap);

            console.error("DETAIL ERROR:", error);


            let pesanTambahan = "";

            if (error.code === "42501") {

                pesanTambahan =
                    "\nAkses database ditolak oleh Row Level Security (RLS).";

            }


            alert(

                "Checkout gagal pada tahap: " + tahap +
                "\nPenyebab: " + error.message +
                pesanTambahan

            );

        } finally {

            tombol.disabled = false;

            tombol.textContent = "Konfirmasi Pesanan";

        }

    });

}


/* =========================================
   10. MENAMPILKAN DATA DATABASE
========================================= */

function tampilkanDatabase() {

    const tabel =
        document.getElementById("isiDatabase");

    if (!tabel) return;

    tabel.innerHTML = produk.map((item, index) => {

        return `

            <tr>

                <td>${index + 1}</td>

                <td>${item.nama}</td>

                <td>
                    ${item.variasi.length > 0
                        ? item.variasi.join(", ")
                        : "-"
                    }
                </td>

                <td>${formatHarga(item.harga)}</td>

            </tr>

        `;

    }).join("");

}


/* =========================================
   11. MENJALANKAN SEMUA FITUR
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    async function() {

        await sinkronkanProduk();

        tampilkanProduk();

        tampilkanDatabase();

        aktifkanTombolProduk();

        aktifkanSuaraMenu();

        aktifkanPembayaran();

        console.log(
            "Website AKSESORIS berhasil dijalankan!"
        );

    }
);