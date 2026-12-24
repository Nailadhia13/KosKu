# 💰 KosKu — Pencatat Keuangan Harian Anak Kos

**KosKu** adalah aplikasi web berbasis **Progressive Web App (PWA)** sederhana untuk membantu anak kos mencatat pemasukan, pengeluaran, dan memantau sisa saldo harian dengan cepat. Aplikasi ini dibangun menggunakan HTML, CSS, dan JavaScript murni (*vanilla*) tanpa *framework*, serta mendukung instalasi langsung ke layar utama (*Home Screen*) di HP maupun desktop.

## ✨ Fitur Utama
- **Ringkasan Saldo Real-Time**: Menampilkan Total Saldo, Total Pemasukan, dan Total Pengeluaran secara otomatis dalam format Rupiah (`Rp`).
- **Tambah Transaksi**: Input jenis transaksi (Pemasukan/Pengeluaran), keterangan, nominal, kategori (*Makan & Minum, Transport, Kebutuhan Kos, Hiburan, Uang Bulanan, Lainnya*), dan tanggal.
- **Filter & Hapus Riwayat**: Filter daftar transaksi berdasarkan jenis (*Semua / Pemasukan / Pengeluaran*) serta tombol hapus per item.
- **Penyimpanan Lokal (`localStorage`)**: Data tetap tersimpan di browser meskipun halaman di-*refresh* atau ditutup.
- **Dukungan PWA & Offline**: Dilengkapi `manifest.json` dan *Service Worker* (`sw.js`) sehingga dapat di-install layaknya aplikasi native dan tetap dapat diakses saat koneksi internet terbatas.
- **Desain Dark Mode & Responsif**: Nyaman dipandang di layar HP (*mobile-first*) maupun laptop.

## 📁 Struktur File
```text
web-keuangan/
├── index.html      # Struktur utama halaman & registrasi Service Worker
├── style.css       # Styling tema gelap (dark mode) & layout responsif
├── script.js       # Logika transaksi, filter, perhitungan saldo, & localStorage
├── manifest.json   # Konfigurasi identitas & tampilan PWA (standalone)
├── sw.js           # Service Worker untuk caching aset secara offline
├── icon-192.png    # Ikon aplikasi ukuran 192x192 px
└── icon-512.png    # Ikon aplikasi ukuran 512x512 px