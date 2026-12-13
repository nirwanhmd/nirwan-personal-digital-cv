# Laporan QA lokal

## Perbaikan Decap dan migrasi bilingual

**13 Desember 2026 (Asia/Jakarta).** Verifikasi lokal memakai Windows, Node.js 22.20.0, Chrome 159.0.8154.58, Decap CMS 3.19.0 dan Decap Server 3.12.0.

| Cakupan | Hasil aktual |
|---|---|
| Akar masalah | Sebelum perbaikan, URL relatif `config.yml` di `/admin` meminta `/config.yml`. Vite mengembalikan HTML portofolio dengan HTTP 200, dan Decap melaporkan field konfigurasi tidak ditemukan. Tautan konfigurasi absolut mengarahkan semua URL admin ke YAML di `/admin/config.yml`. |
| Dashboard aktual dan media | Ketiga URL admin terbuka di Chrome. Delapan koleksi dan 38 entri dapat dibuka. Form asli dan nilai teks Indonesia yang tersedia cocok dengan JSON. Semua 22 unggahan berhasil diambil melalui HTTP dan SHA-256 cocok dengan backup. |
| Perlindungan konten | 38 JSON diperiksa terhadap backup. Nilai sumber dan terjemahan sebelumnya cocok. Sebanyak 20 field di 10 entri dilengkapi dan hasil audit adalah 113 dari 113 field sumber terisi. Placeholder sumber dipertahankan verbatim. |
| Situs aktual EN/ID | Dua bahasa dan dua tema diperiksa pada lebar 320, 768 dan 1440 px. Chrome mengonfirmasi preferensi setelah reload, posisi gulir, filter kategori yang diterjemahkan, detail proyek, preview sertifikat dan hobi, serta typewriter dan torus. Dua alur interaksi lulus dengan nol error halaman. |
| Regresi dan build | Lint dan production build lulus. Sepuluh dari sepuluh tes Playwright lulus. Fixture Decap menyimpan judul, ringkasan, dan label kategori Indonesia pada proyek uji, memverifikasi render publik, lalu menyelesaikan siklus edit dan hapus pada fixture. |

Achievement aktual yang tersembunyi tetap dapat diedit di CMS. Regresi menguji tampilan pencapaian pada fixture ketika setting dan visibilitasnya aktif. Field sumber yang belum berisi data mempertahankan fallback.

[Audit data](../test-results/cms-repair/data-audit.json) · [Audit editor aktual](../test-results/cms-repair/admin-live.json) · [Audit situs](../test-results/cms-repair/public-live.json) · [Status regresi](../test-results/cms-repair/e2e/.last-run.json)

## Fitur bilingual EN/ID

**13 Desember 2026 (Asia/Jakarta).** QA lokal memakai Windows, Playwright dan Chrome 159.0.8154.58 dengan preview build di port 4175 serta fixture Decap terisolasi.

| Cakupan | Hasil |
|---|---|
| Lint dan build | `npm run lint` dan `npm run build` exit 0. |
| Layout | 28 kombinasi bahasa, tema dan lebar (320, 390, 768, 1021, 1100, 1440 dan 1920 px). Navbar dan teks utama muat. Pemeriksaan tambahan menyertakan satu label nav opsional pada batas desktop dan 12 pemeriksaan ulang pada build akhir, termasuk indikator globe satu baris serta jarak dari logo di ponsel. |
| Preferensi, animasi dan interaksi | Bahasa dan tema tersimpan terpisah, bahasa dokumen berubah, typewriter beralih tanpa remount torus, dan peta section tetap berfungsi. Carousel, dialog proyek, preview sertifikat, Escape dan pengembalian fokus berhasil pada preview Bahasa Indonesia. Tidak ada error halaman atau konsol. |
| Regresi publik dan Decap | 10 dari 10 tes lulus. Lima tes publik mencakup preferensi bahasa, tema, scroll, filter, dialog dan navigasi. Lima tes Decap mencakup penyimpanan terjemahan, fallback, serta regresi CRUD dan media. |

Pengujian scroll pertama memakai klik locator Playwright yang menggulir tombol sticky sebelum klik diteruskan. Uji akhir memakai koordinat tombol yang sudah terlihat untuk mereplikasi klik pengguna, dan mempertahankan posisi gulir. Preferensi bahasa dan fallback diuji dengan data aktual serta fixture Decap. Review terjemahan oleh pemilik dilakukan pada preview lokal.

[Matriks browser](../test-results/bilingual/browser-qa.json) · [Pemeriksaan build akhir](../test-results/bilingual/browser-final.json) · [Status regresi](../test-results/bilingual/e2e-complete/.last-run.json) · [Desktop ID](../test-results/bilingual/id-dark-1440.png) · [Ponsel ID](../test-results/bilingual/id-light-390.png)

## Revisi tiga bagian

**13 Desember 2026 (Asia/Jakarta).** Build lokal tersedia di [production preview](http://127.0.0.1:4175/). Pengujian memakai Windows, Chrome 159.0.8154.58, Node.js 22.20.0, npm 10.9.3, Vite 8.4.2, dan Playwright 1.66.0.

| Cakupan | Hasil aktual | Status |
|---|---|---|
| `npm run lint` dan `npm run build` | Exit 0 untuk keduanya. Build menghasilkan JS 431,32 kB dan CSS 50,86 kB sebelum gzip. | Pass |
| Regresi Playwright | 9 lulus, terdiri dari 4 tes publik dan 5 alur Decap. Satu run awal gagal karena halaman uji belum memuat entri hobi kedua setelah penyimpanan. Run final memverifikasi entri baru pada kunjungan baru setelah Decap mengonfirmasi penyimpanan. | Pass |
| Render About, Certificates dan navigator | Chrome merender data workspace di 320, 390, 768 dan 1440 px dalam dua tema. Narasi, fokus dan tujuan lengkap. Lima kartu seragam, cover tampil dan judul utuh. Preview dapat dibuka, ditutup dengan Escape dan mengembalikan fokus. Nol overflow horizontal di delapan kombinasi tersebut. | Pass |
| Interaksi navigator | Semua node desktop, label saat hover, fokus tujuan, target sentuh menu ponsel, keyboard, smooth scroll, Escape, riwayat browser, dan status aktif bersama navbar. Fixture Decap memeriksa Achievements yang berbagi posisi gulir dengan Certificates dan node Beyond Engineering yang mengikuti visibilitas koleksi. | Pass |
| Regresi fitur yang dipertahankan | Torus dan gelombang Canvas, drag dan rotasi keyboard, touch dan swipe, typewriter berbasis CMS, filter dan carousel proyek, dialog, preferensi tema/jeda, reduced motion, fallback Canvas, kontak dan unduhan PDF. Pemeriksaan layout umum mencakup 16 kombinasi viewport/tema (320–1920 px). Nol error konsol, JavaScript atau HTTP lokal pada pengujian preview tersebut. | Pass |
| Integritas konten dan media | Hash agregat file pada `src/content/` dan `public/` identik dengan sebelum perubahan Codex. Tes Decap memakai salinan kerja sintetis sementara. | Pass |
| Persetujuan pemilik dan cakupan produksi | Review visual pemilik tertunda. QA memakai Chrome desktop dan emulasi sentuh. Milestone 5.2, perangkat fisik, dan produksi berada di luar run ini. | Not Run |

[Status Playwright](../test-results/antigravity-handover/regression-final/.last-run.json) · [Data layout dan navigator](../test-results/antigravity-handover/browser-qa.json) · [Regresi fitur](../test-results/antigravity-handover/feature-regression.json) · [Perbandingan About awal](../test-results/antigravity-handover/before/1440-dark-about.png) · [About akhir](../test-results/antigravity-handover/after/1440-dark-about.png) · [Grid Certificates](../test-results/antigravity-handover/after/1440-dark-certificates.png) · [Peta di ponsel](../test-results/antigravity-handover/after/390-light-navigator.png)

## Milestone 5.1R.1

**12 Desember 2026.** Pemolesan visual lanjutan dan penguatan motion tersedia di preview lokal (`http://127.0.0.1:4175/`) dan menunggu persetujuan visual pemilik (**Pending Owner Visual Approval**). Pengujian ulang akhir dijalankan di Windows menggunakan Chrome 159.0.8154.58, Node.js 22.20.0, npm 10.9.3, Vite 8.4.2, dan Playwright 1.66.0 setelah perbaikan akhir di `src/sections/Projects.jsx` serta `tests/portfolio.spec.js`. [Galeri perbandingan](../test-results/milestone-5-1r-1/review.html)

| Cakupan | Hasil aktual | Status |
|---|---|---|
| `npm run lint` dan `npm run build` | ESLint exit 0 dengan 0 warning. Production build exit 0 menghasilkan `dist/` (JS `417,82 kB`, CSS `44,59 kB` sebelum gzip). | Pass |
| Regresi Playwright (`npm run test:e2e -- --output test-results/milestone-5-1r-1/regression`) | Seluruh 8 skenario (3 publik + 5 Decap CMS lokal) lulus pada run final. Run antara sempat gagal pada tes ke-8 akibat timing Vite HMR saat file JSON baru sedang ditulis proxy, kemudian lulus penuh saat dijalankan ulang. Mencakup uji navigasi keyboard strip thumbnail pada `320 px`. | Pass |
| QA browser preview (`browser-qa.mjs` di `http://127.0.0.1:4175/`) | Seluruh 10 pemeriksaan lulus: animasi hero/circuit/typewriter, torus & gelombang Canvas, kontrol jeda tersimpan, rotasi drag/keyboard/reset, 16 kombinasi viewport/tema (320–1920 px), filter/carousel/dialog proyek, preview sertifikat & pencapaian, clipboard/mailto/PDF, emulasi sentuh, reduced motion, fallback no-Canvas, dan 0 console/page/HTTP error. | Pass |
| Navigasi keyboard strip thumbnail saat melebihi lebar strip | Diuji pada fixture 14 proyek di empat kombinasi (`1440 px` gelap, `768 px` terang, `390 px` gelap + `reduced-motion: reduce`, dan `320 px` terang) serta pada preview workspace `http://127.0.0.1:4175/` (`390 px` gelap & terang dengan 5 proyek, `scrollWidth=782 > clientWidth=339`). `ArrowRight`/`ArrowLeft` pada `.slide-stage` dan `.project-picker`, wrap-around awal/akhir, pindah fokus `Tab` lalu `ArrowRight`/`Enter`, serta tombol `Next project` via keyboard menjaga thumbnail aktif terlihat penuh tanpa pemotongan subpiksel maupun console error. | Pass |
| Motion lanjutan & skala CMS (`polish-motion.json`, `cms-scale.json`) | Sampel frame dan skala CMS dari sesi Codex mencatat gerak rel Education, parallax gunung, marquee teknologi, sorotan komponen Skills, transisi sampul proyek, 17 proyek terlihat + 1 tersembunyi, presisi tanggal, dan penyembunyian marquee pada 1 hard skill. | Pass |
| Persetujuan visual pemilik, Lighthouse, dan rilis produksi | Menunggu review visual pemilik (gate 5.1R.1). Lighthouse, pembersihan konten uji, audit privasi/PDF final, Git init, GitHub, Vercel, dan Decap Turbo berada pada tahap berikutnya. | Not Run |

[Status suite](../test-results/milestone-5-1r-1/regression/.last-run.json) · [QA browser](../test-results/milestone-5-1r-1/browser-qa.json) · [Sampel motion](../test-results/milestone-5-1r-1/polish-motion.json) · [Skala CMS](../test-results/milestone-5-1r-1/cms-scale.json) · [Screenshot strip keyboard 390 px](../test-results/milestone-5-1r-1/after/mobile-dark-projects-keyboard.png)

## Milestone 5.1R

**12 Desember 2026.** Build lokal tersedia untuk review visual pemilik. Chrome 159.0.8154.58 merender hasil Vite 8.4.2 di Windows. Screenshot, video, dan data uji berada di folder hasil lokal. [Galeri perbandingan](../test-results/milestone-5-1r/review.html)

| Cakupan | Hasil |
|---|---|
| Lint, build, regresi Playwright | Exit 0 untuk lint/build, delapan tes publik dan Decap lulus pada run final. [Status suite](../test-results/milestone-5-1r/verified-regression/.last-run.json) |
| Interaksi dan aksesibilitas | Torus dan gelombang teramati berubah, gesture dan tombol panah berfungsi, reduced motion dan pause membuat render diam. Filter, detail, clipboard, PDF dan preview kredensial lulus. Emulasi sentuh menjaga scroll vertikal. [Catatan browser](../test-results/milestone-5-1r/browser-qa.json) |
| Motion | Perubahan transform atau warna saat scroll, hover, buka modal, ganti proyek dan tema terukur melalui computed style antar-frame. [Sampel](../test-results/milestone-5-1r/motion-qa.json) |
| Responsif dan CMS | 16 kombinasi viewport/tema bebas overflow horizontal. Fixture tambahan memeriksa empat lebar dan enam koleksi dengan konten panjang, jumlah dinamis, dan media hilang. [Hasil fixture](../test-results/milestone-5-1r/cms-scale.json) |
| Perbandingan visual | Hero dan halaman penuh tersedia untuk desktop dan ponsel pada kedua tema. Foto wajah tetap terbaca sesudah refinement ponsel. [Referensi pemilik](references/approved-design-reference.png) · [Rekaman](../test-results/milestone-5-1r/interaction.webm) |

Temuan data uji, kelayakan email dan isi PDF tetap memerlukan keputusan pemilik. Gate 5.1R, pengujian perangkat fisik, dan izin publikasi dicatat terpisah dari hasil otomatis. [Progres](../PROGRESS.md#milestone-51r)

## Arsip QA Milestone 5

**Tanggal** — 12 Desember 2026 (Asia/Jakarta)  
**Status checkpoint** — Hasil di bawah berasal dari build sebelum Milestone 5.1. Pemeriksaan teknis lokal lulus pada cakupan yang tercatat. Persetujuan visual akhir dan izin publikasi masih tertunda. Rilis juga menunggu koreksi konten uji, audit privasi, setup produksi, dan hasil Milestone 5.2.

## Lingkungan dan bukti

- Windows PowerShell, Node.js 22.20.0, npm 10.9.3, Vite 8.4.2, Playwright 1.66.0, Chrome 159.0.8154.58.
- Build workspace diuji di `http://127.0.0.1:4175/` dengan `npm run preview -- --host 127.0.0.1 --port 4175 --strictPort`. Uji tulis Decap memakai fixture sintetis terisolasi.
- `test-results/milestone-5/production-preview.json` mencatat pengujian browser terhadap build workspace. `test-results/milestone-5/cms-built-fixture.json` mencatat uji build dari editor. `test-results/milestone-5/e2e/` memuat status suite dan screenshot sintetis desktop, ponsel, dan editor.
- Status **Pass** berlaku pada pemeriksaan yang dijalankan dan cakupan yang disebutkan. Pada checkpoint, artefak QA dan respons HTTP localhost diperiksa. Suite tidak dijalankan ulang.

## Konten dan publikasi

| ID | Ekspektasi | Hasil aktual | Status |
|---|---|---|---|
| CV-01 | Profil dan semua section wajib tampil. | Satu H1, pengantar, foto terdekode, dan delapan section wajib tersedia. | Pass |
| CV-02 | Pendidikan, keterampilan, pengalaman, dan proyek memakai data final. | Deskripsi sementara terlihat di Education dan tiga entri proyek uji (`jjjjj*.json`) masih tampil. Field karakter About belum terisi. Pendidikan, keterampilan, pengalaman, dan pencapaian tambahan menunggu konfirmasi fakta. | Fail |
| CV-03 | AIGENTA ditandai **In Development** dan visual proyek sesuai perannya. | AIGENTA berstatus **In Development**. AIGENTA dan AI Case Challenge memakai cover yang sama, dengan alt teks uji pada galeri. Kepemilikan/konteks visual dan detail AI Case Challenge perlu dikonfirmasi. | Blocked |
| CV-04 | Sertifikat dapat ditampilkan dari media tersedia. | Satu entri dirender. Gambar dapat dibuka dan didekode di dialog. Akurasi, status, serta izin publikasi sertifikat menunggu pemilik. | Pass |
| PRIV-01 | JSON, media, konfigurasi, staging, dan riwayat aman dipublikasikan. | 19 JSON terurai. Path media, tanggal, dan format email yang terisi valid pada pemeriksaan lokal. Pemeriksaan pola rahasia dan label NIM/NIK pada JSON serta konfigurasi publik tidak menemukan kecocokan. Keenam upload disalin ke `dist/`. PDF dapat diunduh dan pemindaian OCR awal mengindikasikan nomor telepon serta email, sehingga izin dan redaksi tetap perlu diperiksa. Workspace belum memiliki `.git`. | Blocked |
| PRIV-02 | Aturan ignore menjaga file privat dan output lokal. | `git check-ignore --no-index` pada repo fixture dengan salinan `.gitignore` membuktikan 10 jalur privat/output diabaikan dan lima jalur publik contoh tetap dapat dilacak. | Pass |

OCR Windows merender satu halaman CV dan menghasilkan indikator di atas sebelum proses PowerShell berhenti abnormal. Hasil ini membatasi pemeriksaan pada indikator yang tercatat. Pemilik perlu meninjau seluruh isi PDF dan gambar, termasuk data yang tertanam, sebelum rilis. Sakelar `showDownload` mengatur tombol unduh. Berkas di `public/` tetap ikut build, termasuk media entri yang disembunyikan.

## Website dan aksesibilitas

| ID | Ekspektasi | Hasil aktual | Status |
|---|---|---|---|
| NAV-01 | Anchor desktop membawa pengguna ke section. | Delapan anchor diuji. Heading berada di bawah navbar. | Pass |
| NAV-02 | Nav aktif mengikuti scroll. | Status Projects dan Contact mengikuti posisi scroll. | Pass |
| NAV-03 | Menu ponsel dapat dipakai dengan keyboard dan tautan. | Pada 390 px, Enter membuka menu, Tab bergerak antar tautan, Escape mengembalikan fokus, dan memilih Certificates menutup menu serta memfokuskan section. | Pass |
| NAV-04 | Progress dan Back to top mengikuti posisi. | Progress naik hingga akhir halaman lalu scroll kembali ke nol melalui Back to top. | Pass |
| TH-01, TH-02 | Tema berubah dan tersimpan setelah reload. | Kedua tema berubah dan bertahan setelah reload. | Pass |
| PJ-01 | Filter mengelompokkan proyek dan All mereset daftar. | Filter IoT dan AI / ML cocok dengan kategori kartu. All mengembalikan lima kartu yang ada di workspace. | Pass |
| PJ-02, PJ-03 | Dialog menampilkan konten dan mengembalikan fokus. | Dialog AIGENTA menampilkan status, tujuan, dan media. Escape dan tombol tutup mengembalikan fokus dan memulihkan scroll. | Pass |
| CERT-01 | Preview sertifikat terbuka dan dapat ditutup. | Gambar sertifikat terdekode, Escape menutup dialog, dan fokus kembali ke pemicu. | Pass |
| CT-01 | Salin email memberi feedback yang sesuai. | Nilai clipboard cocok dengan alamat yang dirender. Simulasi clipboard ditolak menghasilkan pesan gagal. | Pass |
| CT-02 | Tautan sosial mengarah ke akun terkonfirmasi. | Field tautan sosial kosong dan tautan tidak tampil. | N/A |
| CT-03 | CV diunduh sebagai PDF publik yang disetujui. | Unduhan browser selesai, respons 200 dengan `application/pdf` dan header `%PDF-`. Persetujuan isi PDF masih tercatat pada PRIV-01. | Pass |
| RWD-01, RWD-02, RWD-03 | Halaman dan dialog muat pada ponsel, tablet, desktop. | Lebar 320, 360, 390, 768, 1024, 1280, 1440, dan 1920 px dalam dua tema. Tidak ada overflow horizontal dalam 16 kombinasi. Tombol tutup dialog dapat dijangkau setelah scroll. | Pass |
| A11Y-01, A11Y-02 | Fokus keyboard terlihat dan fungsi tersedia dengan reduced motion. | Skip link dan fokus target, navigasi menu, fokus dialog, dan preferensi reduced motion diuji di Chrome. | Pass |
| A11Y-03 | Heading, alt, dan pasangan warna terbaca. | Satu H1, heading section, alt terisi pada gambar yang dirender. Kontras minimum dari enam pasangan token teks terpilih 5,17:1 pada kedua tema. Accent fokus terhadap surface 9,24:1 gelap dan 5,36:1 terang. Kesesuaian alt teks faktual mengikuti review konten. | Pass |
| TECH-01 | Tidak ada error utama atau kegagalan aset. | Nol error halaman dan nol permintaan lokal gagal pada skenario yang dicatat. Dua belas elemen gambar pada halaman utama terdekode, menggunakan lima gambar unik. | Pass |
| TECH-02 | ESLint lulus. | `npm run lint` exit 0 dengan batas 0 warning. | Pass |
| TECH-03 | Vite menghasilkan dan melayani output produksi. | `npm run build` exit 0, `dist/` tersedia, dan preview melayani halaman utama. | Pass |
| TECH-04 | Proxy Decap hanya tersedia pada server dev. | Preview semula meneruskan permintaan ke proxy dev. Setelah `preview.proxy` disetel ke objek kosong, preview menampilkan informasi editor statis. Request POST lokal mendapat 404. Tes regresi konfigurasi dan tes Decap dev lulus. | Pass |
| SEO-01 | HTML awal berisi metadata dasar. | `lang="en"`, title, deskripsi, Open Graph dasar, dan favicon HTTP 200. Canonical dan OG absolut untuk origin produksi menunggu URL aktual. | Pass |
| PERF-01 | Performa build dapat diukur. | Satu pemuatan lokal pada 390×844 tanpa throttling mencatat LCP 804 ms, CLS 0,001, dan tujuh request resource sekitar 2,01 MB. Tiga PNG terbesar berukuran 2,96 MB, 1,93 MB, dan 1,33 MB. | Pass |
| PERF-02 | Skor Lighthouse diukur dengan alat yang tersedia. | Lighthouse tidak tersedia dalam tooling lokal yang diuji. Skor performance, accessibility, best practices, dan SEO belum diukur. | Not Run |

Konfigurasi Vite Preview secara bawaan mewarisi `server.proxy`. Override lokal mencegah preview meneruskan request ke proxy filesystem Decap. [Dokumentasi opsi preview Vite](https://vite.dev/config/preview-options.html#preview-proxy)

## CMS dan deployment

| ID | Ekspektasi | Hasil aktual | Status |
|---|---|---|---|
| CMS-01 | CRUD berjalan dari editor lokal hingga render. | Buat, edit dengan ID stabil, dan hapus proyek pada fixture. Ubah tagline serta kelola minat dari editor. | Pass |
| CMS-02 | Urutan, visibilitas, kategori, dan skill bersumber dari JSON. | Urutan dan visibilitas proyek berubah, kategori baru muncul dan hilang sesuai visibilitas, serta grup skill baru tampil. Section wajib tetap ada ketika koleksinya kosong. | Pass |
| CMS-03 | Gambar, galeri, dan PDF dapat dipublikasikan secara lokal dari editor. | Unggah sertifikat dan PDF di suite lokal lulus. Fixture tambahan menyimpan galeri beserta alt lewat editor, mendekode gambar di preview build, dan melayani PDF dari output statis. | Pass |
| CMS-04 | Input aman, pengaturan opsional, serta metadata mengikuti CMS. | Helper menolak tanggal kalender salah, URL non-HTTPS, email dan file yang tidak sesuai. Fixture dari editor memverifikasi escaped title/deskripsi, teks HTML yang tetap literal, canonical dan OG absolut dengan origin uji, serta Achievements mati, aktif, atau tanpa entri terlihat. | Pass |
| CMS-05 | Akses tulis produksi terbatas pada akun yang diberi izin. | Repository, akun, origin, dan site ID Turbo belum disiapkan. | Not Run |
| CMS-06 | Publish dari editor memicu commit dan deployment yang tepat. | Alur GitHub ke Vercel menunggu konfigurasi dan persetujuan. | Not Run |
| DEP-01 | URL produksi dapat dibuka publik tanpa login. | URL Vercel belum tersedia. | Not Run |
| DEP-02 | Fitur inti berjalan di URL produksi. | Tes preview lokal lulus. Tes di Vercel menunggu deployment. | Not Run |

## Regresi berikutnya (Milestone 5.2)

Setelah gate visual revisi terarah 5.1R.1 disetujui, jalankan kembali build, preview, dan uji website/editor. Tambahkan verifikasi Hobbies & Interests dari editor hingga render untuk pembuatan, edit, hapus, urutan, visibilitas, dan kondisi kosong. Uji tema, responsive layout, navigasi, fokus, reduced motion, media, dan interaksi yang terdampak. Catat hasil pengujian baru sebelum meminta persetujuan visual akhir. Pemeriksaan ini masih tertunda.

## Gate sebelum publikasi

Publikasi menunggu review visual akhir Milestone 5.2 dan izin eksplisit pemilik.

1. Koreksi atau keluarkan entri uji dari konten yang akan dipublikasikan. Tinjau fakta dan hak publikasi pada media, kontak, sertifikat, pencapaian, dan CV. Jika CV atau media memuat data pribadi yang belum disetujui, siapkan versi yang aman dan keluarkan berkas lama dari sumber rilis dengan izin pemilik.
2. Setelah pemilik menyetujui setup, inisialisasi dan tinjau staging dan riwayat sebelum commit atau push. Konfirmasi repository GitHub Public dan branch produksi. Gunakan preset Vite, perintah build `npm run build`, output `dist`, dan `PORTFOLIO_SITE_ORIGIN` yang menunjuk origin HTTPS aktual.
3. Konfirmasi paket Turbo, repository yang diizinkan GitHub App, site ID, origin, editor yang berwenang, dan kesesuaian branch CMS dengan Vercel. Terapkan konfigurasi produksi yang telah disetujui. [Panduan konfigurasi CMS](CMS_ARCHITECTURE.md#autentikasi-dan-konfigurasi-produksi)
4. Setelah persetujuan rilis, uji akses publik pada jendela privat dan otorisasi editor. Publikasikan satu perubahan yang telah disetujui, lalu cocokkan commit, build Vercel, dan hasil di URL publik. Isi URL sebenarnya di README dan perbarui hasil DEP-01, DEP-02, CMS-05, dan CMS-06.
