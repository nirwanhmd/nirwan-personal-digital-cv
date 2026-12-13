# Design System

Fitur bilingual mempertahankan arah **Immersive Interactive Engineering & Technology Portfolio** yang telah disetujui pemilik. Antarmuka dan konten EN/ID tersedia untuk review lokal. [Referensi visual](references/approved-design-reference.png) · [Master v1.7](../PORTFOLIO_MASTER_CONTEXT.md)

## Komposisi

Pada desktop, identitas dan dua aksi berada di kiri hero. Potret asli berwarna menempati bagian tengah. Torus berada di kanan, dengan sebagian mesh di belakang bingkai. Cahaya tepi diterapkan melalui CSS. Pada ponsel, teks dan aksi diikuti satu komposisi potret dan torus. Panel fokus mendapat ruang tersendiri di sisi kiri bingkai desktop dan disembunyikan sampai lebar 1050 px. Daftar minat lengkap tersedia di About.

Navbar sticky menggunakan monogram, garis coral untuk anchor aktif, tema, jeda animasi, dan unduhan PDF bila tersedia. Tombol globe **EN/ID** berada di samping tema dan mengikuti token tombol navbar. Menu ringkas memakai label yang dilokalkan, dan unduhan CV memakai ikon pada lebar ponsel terkecil. Judul section memakai H2 dan label pendek. Space Grotesk dan Inter dilayani dari proyek. Lebar konten maksimum 1280 px, dengan latar dan garis pemisah selebar viewport.

| Bagian | Perilaku desain |
|---|---|
| About | Pada desktop, judul dan punggung gunung berada di kiri, narasi di tengah, serta Areas of Focus dan Career Goals berbagi satu panel di kanan. Setiap zona mengikuti tinggi kontennya. Di tablet dan ponsel, narasi mendahului panel pendukung. Ringkasan Profile tampil di hero. |
| Education dan Experience | Education menggunakan rel horizontal dengan node per entri dan logo berproporsi utuh. Di ponsel rel mengikuti kolom vertikal. Experience menata identitas, kontribusi dan dokumentasi di satu baris pada desktop. Tanggal kalender mempertahankan presisi input CMS, misalnya 2024, Apr 2024, atau 17 Apr 2024. |
| Skills | Ilustrasi stasiun radio isometrik besar bersebelahan dengan grup CMS. Tombol disclosure native menampilkan deskripsi jika tersedia. Fokus atau hover pada skill menyorot komponen ilustrasi. Marquee dekoratif memakai judul skill teknis bila tersedia minimal dua judul berbeda. |
| Selected work | Judul dan filter mendahului panggung lebar dengan cover bersudut potong dan copy proyek. Navigasi memakai strip thumbnail yang bergulir di dalam section. Setiap proyek tetap dapat dipilih lewat judul, keyboard, drag dan swipe. Media kosong memakai ikon atau diagram. |
| Certificates dan Achievements | Cover utuh dan judul lengkap memimpin kartu. Cover memakai rasio 16:10 dan grid menjaga ukuran kartu serta posisi tombol Preview. Deskripsi dan metadata lengkap tersedia di dialog. Section dapat berpasangan jika masing-masing maksimal dua entri. |
| Beyond Engineering | Kartu mengikuti cover, ikon, ringkasan dan galeri CMS. Koleksi kosong menyembunyikan section dan tautannya. |
| Section journey map | Peta PCB menghubungkan node dan menyorot rute hingga section aktif. Hover dan fokus menampilkan nama tujuan di desktop. Pada lebar sampai 930 px, tombol Section map membuka daftar berlabel dengan target sentuh minimal 44 px. Escape menutup daftar dan pilihan memindahkan fokus ke section tujuan. Peta dan navbar berbagi status aktif. |
| Contact | Judul besar dan kelompok CTA berada di atas panorama SVG berlapis. Aksi email dan salin alamat mengikuti CMS. Footer menyatukan identitas dengan anchor. |

## Palet

| Token | Gelap | Terang | Penggunaan |
|---|---|---|---|
| `--bg` | `#0B1120` | `#F2F6F8` | Latar halaman |
| `--surface` | `#151E2E` | `#FFFFFF` | Permukaan dan dialog |
| `--accent` | `#22D3EE` | `#0E7490` | Fokus, ikon, dan jalur teknis |
| `--beam` | `#38D9EE` | `#006B82` | Nama hero dan node |
| `--coral` | `#FF5C5C` | `#FF5C5C` | Bingkai, garis aktif dan tombol proyek |
| `--text` | `#F1F5F9` | `#0F172A` | Teks utama |
| `--muted` | `#A5B3C8` | `#475569` | Isi sekunder |

Tema terang memakai permukaan porselen, tekstur biru abu-abu dan tinta teal. Lanskap dan cahaya hero mengikuti token tema. Kontras sasaran ialah 4,5 banding 1 untuk teks normal dan 3 banding 1 untuk teks besar.

## Gerak dan aksesibilitas

- Canvas 2D memproyeksikan mesh torus tiga dimensi. Pointer mengubah orientasi, drag dan sentuhan mengendalikan rotasi, dan tombol panah serta reset tersedia. Area ini mendukung scroll vertikal. SVG menjadi cadangan ketika konteks Canvas gagal.
- Gelombang partikel memiliki filamen penghubung dan SVG sirkuit mengirim titik coral. Pencahayaan torus dihitung dari normal permukaan. Detail mesh menyesuaikan lebar canvas. Renderer Canvas berhenti menggambar ketika keluar viewport atau tab tersembunyi. Resolusi internal dibatasi mengikuti ukuran layar.
- Typewriter mengambil urutan `about.interests` dari Decap. Ruang teks disediakan untuk frasa terpanjang. Pembaca layar mendapat daftar minat yang utuh.
- Jeda di navbar tersimpan antar-kunjungan. Preferensi reduced motion mengutamakan frasa utuh, orientasi diam, dan kontrol manual. Fokus keyboard, Escape pada dialog, dan pengembalian fokus tetap tersedia.
- Rel timeline dan parallax gunung mengikuti scroll pada browser yang mendukung view timeline. Pergantian proyek memakai reveal bidang sampul dan gerak copy. Sudut sampul berubah saat hover. Kontrol jeda dan preferensi perangkat mencakup marquee serta sinyal ilustrasi. Hasil uji browser tercatat di [laporan QA](TEST_REPORT.md).

Referensi tersimpan dalam dokumentasi. Aset publik dan fakta personal yang ditampilkan berasal dari loader JSON. [Arsitektur CMS](CMS_ARCHITECTURE.md)
