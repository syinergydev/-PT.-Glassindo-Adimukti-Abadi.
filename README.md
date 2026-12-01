# Website PT Glassindo Adimukti Abadi

Website statis (HTML, CSS, JavaScript). Tidak memerlukan build tool atau server khusus.

## Menjalankan secara lokal
Cara paling mudah: buka `index.html` langsung di browser.
Atau jalankan server lokal:

    python3 -m http.server 8000

lalu buka http://localhost:8000

## Struktur
- `index.html`, `tentang.html`, `produk.html`, `galeri.html`, `layanan-custom.html`, `kontak.html`
- `produk/` — halaman kategori: `cermin-dekorasi`, `cermin-dinding`, `cermin-custom`, `kaca-bening-polos`
- `assets/css/style.css` — seluruh gaya (token warna di `:root`)
- `assets/js/main.js` — menu mobile, filter, lightbox, animasi
- `assets/img/` — foto dari dokumentasi perusahaan
- `assets/prod/` — foto produk (diambil dari katalog PDF)

## Mengubah konten
- Nomor WhatsApp dan pesan otomatis: didefinisikan sebagai `WA_NUM` dan `MSG_*` di sumber generator (jika memakai `build.py`). Pada HTML, cari `wa.me/6281234574523`.
- Alamat dan sosial media: cari "Jl. Kartini" dan URL sosial di setiap halaman, atau gunakan footer dan `kontak.html`.

## Sebelum publikasi
1. Isi domain final: tambahkan `<link rel="canonical">` dan `og:image` absolut di tiap halaman.
2. Buat `sitemap.xml` berisi 10 URL halaman (`index`, `tentang`, `produk`, 4 kategori, `layanan-custom`, `galeri`, `kontak`) dengan domain final.
3. Tambahkan baris `Sitemap: https://DOMAIN/sitemap.xml` di `robots.txt`.
4. Selesaikan item di `OWNER-VERIFICATION.md`.

## Catatan
- Font dimuat dari Google Fonts dan GSAP dari cdnjs. Butuh koneksi internet untuk tampilan dan animasi penuh.
- Lightbox galeri memakai `src` kosong sampai gambar dibuka. Ini disengaja.
