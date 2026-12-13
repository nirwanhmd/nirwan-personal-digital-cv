# Session Handover — Perbaikan Decap dan migrasi bilingual

**13 Desember 2026 (Asia/Jakarta).** Decap lokal dan konten EN/ID siap ditinjau. Buka [portofolio](http://127.0.0.1:4175/) atau [editor](http://127.0.0.1:5173/admin/). Editor memakai **EN** untuk isi sumber dan grup **Terjemahan Bahasa Indonesia (ID)** untuk padanan Indonesia. Server dev dan proxy lokal dapat dijalankan melalui `npm run dev` dan `npm run cms:proxy`.

Browser sebelumnya mengambil HTML portofolio dari `/config.yml` saat admin dibuka tanpa slash. Tautan absolut sekarang mengarahkan ketiga bentuk URL admin ke `/admin/config.yml`. Audit aktual membuka 38 entri pada delapan koleksi. Sebanyak 20 isian dilengkapi di 10 entri, sehingga semua 113 field sumber yang terisi memiliki nilai Indonesia. Semua unggahan cocok dengan checksum cadangan. [QA](docs/TEST_REPORT.md#perbaikan-decap-dan-migrasi-bilingual) · [Panduan konten](docs/CONTENT_GUIDE.md#mengisi-kedua-bahasa)

Backup dengan struktur direktori yang sama dan manifest SHA-256 berada di `private/cms-repair-2026-12-13T08-03-24-608Z`. Ini salinan isi sebelum perbaikan. Pekerjaan berhenti di review lokal. [Manifest privat](private/cms-repair-2026-12-13T08-03-24-608Z/manifest.sha256.json)

## Arsip handover bilingual EN/ID

**13 Desember 2026 (Asia/Jakarta).** Desain keseluruhan telah disetujui dan fitur bilingual tersedia untuk review lokal. Buka [preview portofolio](http://127.0.0.1:4175/) dan gunakan tombol globe di sebelah tema. Buka [editor Decap lokal](http://127.0.0.1:5173/admin/) untuk melihat grup **Terjemahan Bahasa Indonesia (ID)** pada entri. Jika server berhenti, jalankan `npm run preview -- --host 127.0.0.1 --port 4175` untuk build lokal atau jalankan `npm run dev` dan `npm run cms:proxy` untuk editor.

Urutan, visibilitas, identitas entri, aset, dan media tetap memakai data yang sama untuk kedua bahasa. Field terjemahan kosong mengikuti isi aslinya. [Progres](PROGRESS.md) · [Hasil QA](docs/TEST_REPORT.md#fitur-bilingual-enid) · [Panduan konten](docs/CONTENT_GUIDE.md#mengisi-kedua-bahasa)

## Arsip handover revisi terarah 5.1R.1

**13 Desember 2026 (Asia/Jakarta).** About, Certificates, dan Section Navigator siap untuk review visual pemilik pada build lokal. Gate aktif **Pending Owner Visual Approval**. Milestone 5.2 dan tahap publikasi menunggu persetujuan masing-masing.

## Review lokal

Buka [production preview](http://127.0.0.1:4175/#about). Jika server berhenti, jalankan `npm run preview -- --host 127.0.0.1 --port 4175` dari workspace. Server dev dapat dijalankan melalui `npm run dev`. Jalankan `npm run cms:proxy` di terminal kedua untuk membuka editor lokal melalui `/admin/`. [Mockup acuan](docs/references/approved-design-reference.png)

- Di About, tinjau hubungan judul dan ilustrasi dengan narasi, Areas of Focus, dan Career Goals. Di tablet narasi berada di atas kedua panel. [Desktop gelap](test-results/antigravity-handover/after/1440-dark-about.png) · [Ponsel terang](test-results/antigravity-handover/after/390-light-about.png)
- Di Certificates, tinjau cover dan judul untuk kelima kartu, lalu buka Preview untuk membaca rincian. [Grid desktop](test-results/antigravity-handover/after/1440-dark-certificates.png) · [Preview ponsel](test-results/antigravity-handover/after/390-light-certificate-preview.png)
- Coba node peta pada desktop, atau buka **Section map** di ponsel. Pilih tujuan, gulir halaman, lalu cocokkan indikator aktif dengan navbar. [Desktop](test-results/antigravity-handover/after/1440-dark-navigator.png) · [Ponsel](test-results/antigravity-handover/after/390-dark-navigator.png)

## Kondisi workspace

Antigravity menyiapkan komposisi About, grid kartu dengan preview dan peta PCB yang terhubung ke daftar anchor. Codex menyelesaikan penempatan dan ukuran panel About, cover serta judul sertifikat, jejak dan status aktif peta, daftar tujuan di ponsel, serta regresi keyboard dan visibilitas CMS. Hasil QA dan inventaris berkas ada di [PROGRESS.md](PROGRESS.md) dan [laporan QA](docs/TEST_REPORT.md#revisi-tiga-bagian).

Konten dan media aktual dipakai pada preview. Hash isi file di `src/content/` dan `public/` cocok dengan kondisi awal sesi. Workspace belum memiliki Git, sehingga atribusi perubahan awal memakai source dan waktu modifikasi. [Arsip source pra-polish terdahulu](test-results/milestone-5-1r-1/source-before-20261212-220925.zip)

Setelah pemilik meninjau tiga revisi, gunakan hasil review untuk menetapkan gate berikutnya. Audit fakta, materi publik, akses produksi, dan izin publikasi tercatat sebagai pekerjaan tahap rilis. [Rencana implementasi](docs/IMPLEMENTATION_PLAN.md)
