const menu = [
    { id: 1, nama:"Nasi Goreng", harga: 17000, gambar: "gambar/Nasgor.jpg"},
    { id: 2, nama:"Es teh", harga: 5500, gambar: "gambar/esteh.jpg" },
    { id: 3, nama:"Kerupuk", harga: 1000, gambar: "gambar/kerupuk.jpg"},
    { id: 4, nama:"Ayam goreng", harga: 15000, gambar: "gambar/ayam-goreng.jpg"},
];

let keranjang = [];

//formatting angka harga
function formatHarga(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

const daftarMenu = document.querySelector(".daftar-menu");

//tambah menu
menu.forEach(function (item) {
    daftarMenu.innerHTML += `
        <div class="kartu">
       <img src="${item.gambar}" alt="${item.nama}">     
            <h3>${item.nama}</h3>
            <p>${formatHarga(item.harga)}</p>
            <button onclick="tambah(${item.id})">+ Tambah</button>
        </div>
    `;
});


//tambah harga
function tambah(id) {
  const SudahAda = keranjang.find(function (k) {
    return k.id === id;
  });

  if (SudahAda) {
    SudahAda.jumlah += 1;
  } else {
    const item = menu.find(function (m) {
      return m.id === id;
    });
    keranjang.push({
      id: item.id,
      nama: item.nama,
      harga: item.harga,
      jumlah: 1,
    });
  }

  tampilkanKeranjang();
}

//keranjang
function tampilkanKeranjang() {
  const wadah = document.querySelector("#keranjang");
  wadah.innerHTML = "";
  let total = 0;

  keranjang.forEach(function (item) {
    const subtotal = item.harga * item.jumlah;
    wadah.innerHTML += `
      <div class="baris-keranjang">
        <div class="info-item">
          <span class="nama-item">${item.nama}</span>
          <span class="subtotal-item">${formatHarga(subtotal)}</span>
        </div>
        <div class="kontrol-item">
          <button class="btn-qty" onclick="kurang(${item.id})">−</button>
          <span class="jumlah-item">${item.jumlah}</span>
          <button class="btn-qty" onclick="tambah(${item.id})">+</button>
          <button class="btn-hapus" onclick="hapus(${item.id})">Hapus</button>
        </div>
      </div>
    `;
    total += subtotal;
  });

  if (keranjang.length === 0) {
    wadah.innerHTML = "<p>Keranjang masih kosong</p>";
  }

  const formPemesan = document.querySelector("#data-pemesan");
  const tombolPesan = document.querySelector("#btn-pesan");
  if (keranjang.length > 0) {
    formPemesan.classList.remove("hide");
    tombolPesan.classList.remove("hide");
  } else {
    formPemesan.classList.add("hide");
    tombolPesan.classList.add("hide");
  }

  document.querySelector("#total").textContent = "Total: " + formatHarga(total);
}

//kurangi jumlah
function kurang(id) {
  const item = keranjang.find(function (k) {
    return k.id === id;
  });

  if (item) {
    item.jumlah -= 1;

    if (item.jumlah <= 0) {
      hapus(id);
      return;
    }
  }

  tampilkanKeranjang();
}

//hapus / batalkan item
function hapus(id) {
  keranjang = keranjang.filter(function (k) {
    return k.id !== id;
  });

  tampilkanKeranjang();
}

//pop up dan kirim pesenan
function kirimPesanan() {
  const nama = document.querySelector("#nama-pemesan").value.trim();
  const meja = document.querySelector("#nomor-meja").value.trim();

  if (nama === "" || meja === "") {
    alert("Nama pemesan dan nomor meja wajib diisi!");
    return;
  }

  document.querySelector("#popup-teks").textContent =
    "Pesanan atas nama " + nama + " (meja " + meja + ") sedang diproses. Mohon ditunggu.";
  document.querySelector("#popup").classList.remove("hide");

  keranjang = [];
  document.querySelector("#nama-pemesan").value = "";
  document.querySelector("#nomor-meja").value = "";
  tampilkanKeranjang();
}

//tutup pop up
function tutupPopup() {
  document.querySelector("#popup").classList.add("hide");
}