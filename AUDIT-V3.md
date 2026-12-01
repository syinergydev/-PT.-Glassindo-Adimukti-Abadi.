# Audit Kualitas Website v3 — Glassindo

Acuan: website-quality-audit (kejelasan, konsistensi, kepercayaan, aksesibilitas), ux-heuristics (navigasi dan informasi), cro-methodology (CTA dan bukti), 37signals-way (kurangi, bukan tambah).

## Temuan dan perbaikan

| Temuan | Dampak | Perbaikan v3 |
|---|---|---|
| Hero hanya separuh layar (kolom teks + foto kecil) | Kesan kurang premium, foto produk tidak terlihat | Hero full-bleed, foto memenuhi lebar layar, teks di atas gradasi gelap |
| Tidak ada logo sosial media yang jelas | Pengunjung sulit menemukan kanal kontak | Baris logo: WhatsApp, Gmail, Instagram, Facebook, Shopee, Tokopedia, Linktree |
| Testimoni `testi-1` ternyata ada stiker "TRUST ME" dan foto tempelan | Melanggar aturan "jangan ubah screenshot ulasan"; laporan v2 keliru | Testimoni dihapus dari beranda. File `testi-1` dan `testi-2` dihapus dari folder aset |
| Logo Tokopedia di katalog ternyata ikon burung hantu Duolingo | Logo salah jika dipakai | Tokopedia memakai monogram "T" sederhana, bukan logo katalog |
| Email panjang meluber di kotak tile footer | Terlihat berantakan | `overflow-wrap: anywhere` pada label tile |
| Tombol WhatsApp kontras rendah | Sulit dibaca | Warna `#17773f`, teks putih ≥ 4.5:1 |
| Testimoni hanya satu kartu kiri-kosong kanan | Tata letak tidak seimbang | Dihapus (lihat di atas) |

## Yang sengaja tidak diubah

- **Palet awwwards-ui-skills** (`#E4E4E4`, Inter, teks abu-abu) tidak dipakai. Identitas Glassindo memakai cokelat hangat dan charcoal dari katalog. Mengganti palet berisiko menghilangkan identitas merek.
- **adobe-fonts-skill** tidak dipakai. Website memakai Plus Jakarta Sans dari Google Fonts. Tidak ada Adobe Fonts kit yang tersedia.
- **anatomy** (ilustrasi isometrik) tidak relevan dengan kebutuhan website perusahaan kaca yang memakai foto asli.
- **Halaman produk per kategori** tetap dipertahankan. Menambah halaman per produk tidak meningkatkan konversi dan akan menduplikasi konten.

## Skor (kualitatif)

- Kejelasan CTA utama: tombol WhatsApp konsisten di header, hero, kartu produk, footer, dan tombol mengambang.
- Bukti: foto asli dan ulasan bersih belum tersedia. Ini kelemahan terbesar dan perlu foto asli dari owner.
- Konsistensi: satu sistem warna, radius, dan tipografi di seluruh halaman.
- Aksesibilitas: focus-visible, label ikon, reduced-motion, kontras teks dicek ulang.

## Rekomendasi berikutnya (perlu owner)

1. Berikan screenshot ulasan asli tanpa stiker, lalu tampilkan lagi di beranda.
2. Berikan foto proyek nyata yang sudah dikonfirmasi.
3. Konfirmasi status logo Tokopedia dan pasang logo resmi bila ada.
