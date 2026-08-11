import { useState } from "react";
import "./App.css";

const produkList = [
  {
    nama: "Latiao Pedas",
    harga: "Rp 5.000",
    gambar: "https://m.media-amazon.com/images/I/811lWKfrjlL._AC_UF894,1000_QL80_.jpg",
    berat: "26 gram",
    deskripsi: "Camilan kenyal pedas khas Cina, favorit anak muda karena rasanya yang nagih.",
    bahan: ["Tepung terigu", "Cabai bubuk", "Minyak nabati", "Bumbu rempah", "Gula", "Garam"],
  },
  {
    nama: "White Rabbit Candy",
    harga: "Rp 10.000",
    gambar: "https://image.made-in-china.com/2f0j00RKOkmcywSTbQ/Famous-Brand-White-Rabbit-Milk-Creamy-Candy-Very-Popular.webp",
    berat: "180 gram (isi 20 pcs)",
    deskripsi: "Permen susu legendaris dari Cina dengan tekstur kenyal dan rasa creamy khas.",
    bahan: ["Gula", "Sirup glukosa", "Susu bubuk", "Mentega", "Perisa vanila"],
  },
  {
    nama: "Want Want Rice Cracker",
    harga: "Rp 8.000",
    gambar: "https://down-id.img.susercontent.com/file/id-11134207-8224s-mh0ot6clu7t725",
    berat: "112 gram",
    deskripsi: "Kerupuk beras renyah dengan rasa gurih ringan, cocok untuk camilan santai.",
    bahan: ["Tepung beras", "Minyak nabati", "Garam", "Gula", "Perisa alami"],
  },
  {
    nama: "Haw Flakes (Manisan Haw)",
    harga: "Rp 4.000",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx2Su4aVpkf4acroIu2NgyPREaBfs0DHB9QXDxNtcdFm_BLfcxVlylv8M&s=10",
    berat: "20 gram",
    deskripsi: "Manisan tradisional dari buah haw (hawthorn), rasa asam manis, bentuk koin kecil.",
    bahan: ["Buah haw (hawthorn)", "Gula", "Pati"],
  },
  {
    nama: "Yan Yan Biscuit Stick",
    harga: "Rp 9.000",
    gambar: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//106/MTA-85534369/meiji_meiji_yan_yan_topping_choco_30gr_pak_full01_mcerd2nq.jpg",
    berat: "50 gram",
    deskripsi: "Stik biskuit renyah dengan saus cokelat celup, favorit anak-anak.",
    bahan: ["Tepung terigu", "Cokelat bubuk", "Gula", "Minyak nabati", "Susu bubuk"],
  },
  {
    nama: "Permen Susu Melon",
    harga: "Rp 6.000",
    gambar: "https://japan-shop-okawa.com/cdn/shop/products/Screenshot2023-03-0414.42.36_2048x.png?v=1677908693",
    berat: "100 gram",
    deskripsi: "Permen susu dengan rasa melon manis segar, tekstur lembut di mulut.",
    bahan: ["Gula", "Susu bubuk", "Sirup glukosa", "Perisa melon", "Pewarna makanan"],
  },
];

const metodePembayaran = [
  { nama: "GoPay", icon: "💚" },
  { nama: "OVO", icon: "💜" },
  { nama: "DANA", icon: "💙" },
  { nama: "ShopeePay", icon: "🧡" },
  { nama: "Transfer Bank", icon: "🏦" },
  { nama: "Bayar di Tempat (COD)", icon: "💵" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleProduk = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <h1 className="logo">🏮 Ghazy Fortune Snacks</h1>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a></li>
          <li><a href="#produk" onClick={() => setMenuOpen(false)}>Produk</a></li>
          <li><a href="#cara-beli" onClick={() => setMenuOpen(false)}>Cara Beli</a></li>
          <li><a href="#kontak" onClick={() => setMenuOpen(false)}>Kontak</a></li>
        </ul>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <span className="badge">恭喜发财 · Jajanan Cina Kekinian</span>
        <h2>Setiap Gigitan <span className="highlight">Membawa Keberuntungan</span></h2>
        <p>
          Ghazy Fortune Snacks menghadirkan aneka jajanan Cina favorit warung —
          dari Latiao pedas hingga permen legendaris, lengkap dan selalu tersedia.
        </p>
        <div className="hero-buttons">
          <a href="#produk" className="btn btn-primary">Lihat Produk</a>
          <a href="#kontak" className="btn btn-outline">Hubungi Kami</a>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="tentang">
        <span className="section-label">Kisah Kami</span>
        <h2>Tentang Ghazy</h2>
        <p>
          Ghazy Fortune Snacks berdiri sejak 2018, menyediakan aneka jajanan
          dan snack Cina yang biasa ditemukan di warung-warung — mulai dari
          Latiao, permen legendaris, hingga biskuit beras favorit semua kalangan.
        </p>
        <div className="stats">
          <div className="stat-card">
            <p className="stat-number">7+</p>
            <p className="stat-label">Tahun Berdiri</p>
          </div>
          <div className="stat-card">
            <p className="stat-number">500+</p>
            <p className="stat-label">Pelanggan Puas</p>
          </div>
          <div className="stat-card">
            <p className="stat-number">30+</p>
            <p className="stat-label">Varian Jajanan</p>
          </div>
        </div>
      </section>

      {/* PRODUK */}
      <section id="produk" className="produk">
        <span className="section-label">Katalog Kami</span>
        <h2>Jajanan Favorit Ghazy</h2>
        <p className="produk-hint">Klik produk untuk melihat komposisi & detail</p>

        <div className="produk-grid">
          {produkList.map((p, i) => (
            <div key={i} className="produk-wrapper">
              <div
                className={`produk-card ${openIndex === i ? "active" : ""}`}
                onClick={() => toggleProduk(i)}
              >
                <img src={p.gambar} alt={p.nama} />
                <div className="produk-info">
                  <h3>{p.nama}</h3>
                  <p className="harga">{p.harga}</p>
                  <button
                    className="btn btn-primary btn-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Pesan Sekarang
                  </button>
                </div>
              </div>

              {openIndex === i && (
                <div className="produk-detail">
                  <p className="detail-deskripsi">{p.deskripsi}</p>
                  <div className="detail-row">
                    <span className="detail-label">Berat Bersih:</span>
                    <span>{p.berat}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Komposisi:</span>
                  </div>
                  <ul className="detail-bahan">
                    {p.bahan.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CARA PEMBELIAN */}
      <section id="cara-beli" className="cara-beli">
        <span className="section-label">Panduan Belanja</span>
        <h2>Cara Pembelian</h2>

        <div className="cara-beli-grid">
          {/* BELI ONLINE */}
          <div className="cara-beli-card">
            <div className="cara-beli-icon">🛒</div>
            <h3>Belanja Online</h3>
            <ol className="cara-beli-steps">
              <li>Pilih produk yang diinginkan dan klik "Pesan Sekarang"</li>
              <li>Hubungi kami via WhatsApp untuk konfirmasi pesanan</li>
              <li>Lakukan pembayaran sesuai metode yang tersedia</li>
              <li>Kirim bukti pembayaran ke WhatsApp/Email kami</li>
              <li>Pesanan diproses & dikirim (2-4 jam pengiriman area Magelang)</li>
            </ol>
            <a href="https://wa.me/6281234567890" className="btn btn-primary btn-full">
              Order via WhatsApp
            </a>
          </div>

          {/* BELI OFFLINE */}
          <div className="cara-beli-card">
            <div className="cara-beli-icon">🏬</div>
            <h3>Belanja Langsung di Toko</h3>
            <p className="cara-beli-desc">
              Kunjungi langsung toko kami untuk melihat & membeli produk secara langsung.
            </p>
            <div className="detail-row">
              <span className="detail-label">Alamat:</span>
              <span>Jl. Pecinan No. 88, Magelang</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Jam Buka:</span>
              <span>Setiap Hari, 08.00 - 21.00 WIB</span>
            </div>
            <div className="detail-row">
            </div>
          </div>
        </div>

        {/* METODE PEMBAYARAN */}
        <div className="pembayaran-section">
          <h3 className="pembayaran-title">Metode Pembayaran yang Tersedia</h3>
          <div className="pembayaran-grid">
            {metodePembayaran.map((m, i) => (
              <div key={i} className="pembayaran-card">
                <span className="pembayaran-icon">{m.icon}</span>
                <span>{m.nama}</span>
              </div>
            ))}
          </div>
          <p className="pembayaran-note">
            *Untuk pembayaran e-wallet & transfer bank, nomor tujuan akan diinformasikan
            saat konfirmasi pesanan via WhatsApp.
          </p>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="kontak">
        <span className="section-label">Kontak</span>
        <h2>Hubungi Ghazy</h2>
        <div className="kontak-grid">
          <div className="kontak-card">
            <div className="icon">📍</div>
            <p className="label">Alamat</p>
            <p className="value">Jl. Suryodinigratan, No. 12, Yogyakarta</p>
          </div>
          <div className="kontak-card">
            <div className="icon">📞</div>
            <p className="label">Telepon / WhatsApp</p>
            <p className="value">0897-4432-1443</p>
          </div>
          <div className="kontak-card">
            <div className="icon">✉️</div>
            <p className="label">Email</p>
            <p className="value">Ghazyfortunesnacks@gmail.com</p>
          </div>
          <div className="kontak-card">
            <div className="icon">🕐</div>
            <p className="label">Jam Operasional</p>
            <p className="value">Setiap Hari, 08.00 - 21.00 WIB</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer-logo">🏮 Ghazy Fortune Snacks</p>
        <p className="footer-text">© {new Date().getFullYear()} — Setiap Gigitan Membawa Keberuntungan</p>
      </footer>
    </div>
  );
}