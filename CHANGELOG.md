# CHANGELOG

## v2 — Revisi Premium Corporate

### Perubahan visual dan konten
- Beranda: ditambahkan section "Contoh Penerapan" (3 foto asli) dan "Cara Pesan" (3 langkah, tautan ke layanan custom).
- Halaman detail kategori (`produk/*.html`): ditambahkan "Produk Terkait" dari kategori lain.
- Halaman kaca bening polos: section ketebalan diperbaiki path gambarnya.

### Aksesibilitas dan kontras
- Warna tombol WhatsApp diubah dari `#1f8f4e` ke `#17773f` (kontras teks putih lebih dari 4.5:1). Hover ke `#125f33`.
- Tetap mendukung `prefers-reduced-motion`, focus-visible, dan label ikon.

### Animasi
- GSAP 3.12.5 + ScrollTrigger (cdnjs) untuk reveal elemen.
- Jika GSAP gagal dimuat, fallback ke IntersectionObserver. Konten tetap tampil.

### Teknis dan SEO
- Dihapus: canonical dengan placeholder `GANTI-DOMAIN.com`.
- Dihapus: `og:image` dengan domain placeholder. Open Graph lain tetap ada.
- Dihapus: `sitemap.xml` dan baris Sitemap di `robots.txt` karena domain belum final.
- Dihapus: semua komentar TODO dari HTML publik. Pindahkan ke `OWNER-VERIFICATION.md`.
- Dihapus: produk dan konten yang tidak didukung materi (klaim "paling murah", "Kaca Bening Polos (Tebal)" duplikat).
- Ditambahkan: `robots.txt` (Allow all).

### Tidak diubah
- Seluruh aset di `assets/img/` dan `assets/prod/` tetap dipertahankan.
- Semua nama produk, spesifikasi, dan URL sosial media dari v1 tetap sama.
