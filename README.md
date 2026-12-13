# Personal Digital CV & Portfolio

Portofolio satu halaman Nirwan Hamid untuk tugas Manajemen Jaringan Telekomunikasi. Situs tersedia dalam Bahasa Inggris dan Bahasa Indonesia serta menampilkan profil, latar belakang, pendidikan, keterampilan, pengalaman, proyek, sertifikat, serta kontak. AIGENTA — AIoT Smart Irrigation System ditampilkan sebagai proyek unggulan berstatus **In Development**, bersama AI Case Challenge — Machine Learning Project.

- **Penulis** — Nirwan Hamid
- **URL GitHub Public** — menunggu persetujuan dan pengaturan repository
- **URL Vercel** — menunggu deployment yang disetujui

## Fitur

- Bahasa Inggris dan Bahasa Indonesia dapat dipilih melalui tombol globe di navbar. Preferensi bahasa disimpan terpisah dari tema gelap atau terang.
- Navbar responsif, peta section bergaya PCB, indikator gulir, dan tombol kembali ke atas.
- Timeline pendidikan dan pengalaman, keterampilan per kategori, filter proyek dari CMS, serta dialog detail proyek dan preview sertifikat.
- Salin email, tautan profesional, dan unduhan CV sesuai ketersediaan konten. Achievements muncul saat diaktifkan dan berisi entri terlihat.
- Editor Decap lokal di `/admin/`. Metadata HTML dihasilkan dari Site Settings saat build.

## Teknologi

React dan JavaScript JSX, Vite, HTML5 semantik, CSS3 dengan custom properties, Lucide React, Motion, serta font lokal Space Grotesk dan Inter. Konten dikelola dengan Decap CMS 3.19.0, Decap Server 3.12.0 untuk proxy lokal, dan JSON. ESLint dan Playwright digunakan untuk pemeriksaan kode dan browser.

## Menjalankan secara lokal

Gunakan Node.js yang memenuhi `engines.node` di `package.json`. QA menggunakan Node.js 22.20.0 dan npm 10.9.3. Jalankan perintah berikut dari root proyek.

```bash
npm ci
npm run dev
```

Buka alamat loopback yang dicetak Vite, biasanya `http://127.0.0.1:5173/`. Untuk membuka editor, jalankan `npm run cms:proxy` di terminal kedua, buka `/admin/` pada server dev, lalu pilih **Login**. Simpan konten yang telah diverifikasi pemilik. Lihat [panduan pengisian konten](docs/CONTENT_GUIDE.md).

```bash
npm run lint
npm run build
npm run preview
```

Playwright memakai Chromium yang telah disiapkan atau Chrome terpasang melalui variabel `PORTFOLIO_CHROME_PATH`. Gunakan perintah berikut untuk menyimpan hasil pengujian secara terpisah.

```bash
npm run test:e2e -- --output test-results/milestone-5/e2e
```

## Struktur

| Path | Isi |
|---|---|
| `src/sections/` dan `src/components/` | Section situs dan komponen bersama |
| `src/styles/` | Design tokens, layout responsif, dan gaya komponen |
| `src/content/` dan `src/data/` | Konten JSON, loader, dan validasi |
| `public/admin/` | Skema editor dan bootstrap Decap lokal |
| `public/uploads/` | Media yang disertakan dalam output statis |
| `scripts/` dan `tests/` | Plugin Vite, proxy lokal, dan pengujian dengan fixture sintetis |
| `docs/` | Design system, arsitektur CMS, panduan konten, rencana, dan laporan pengujian |

## Pengembangan dan verifikasi

Proyek dikembangkan bersama **OpenAI Codex** dan **Google Antigravity** melalui Vibe Coding. Pemilik menetapkan baseline, memeriksa hasil tiap milestone, dan memberi umpan balik atas tampilan lokal. Codex mengimplementasikan perubahan terarah, menguji hasil dan mencatat keputusan serta kendala dalam PROGRESS.md. Repository dan checkpoint Git masih menunggu persetujuan dan inisialisasi. [Master context](PORTFOLIO_MASTER_CONTEXT.md) · [Progress](PROGRESS.md)

Laporan QA mencatat hasil lint, build, Playwright, dan pengujian browser untuk navigasi, tema, dialog, serta Decap lokal. Bukti visual revisi About, Certificates, dan navigator tersedia di `test-results/antigravity-handover/` pada workspace. [Laporan QA](docs/TEST_REPORT.md)

## Publikasi dan pengelolaan konten

Revisi 5.1R.1 tersedia untuk review visual pemilik. Milestone 5.2 dan tahap publikasi menunggu persetujuan masing-masing. [Session handover](SESSION_HANDOVER.md)

Setelah Milestone 5.2, review visual akhir, dan persetujuan eksplisit untuk rilis, gunakan repository GitHub Public dan konfigurasi Vercel dengan preset **Vite**, build `npm run build`, serta output `dist`. Pengaktifan editor produksi mengikuti konfigurasi Decap Turbo yang disetujui dan pengujian izin tulis. Setelah tersambung, pemilik mengelola konten lewat `/admin/`. Perubahan yang dipublikasikan editor masuk ke branch produksi GitHub dan memicu build Vercel melalui integrasi Git. [Panduan setup dan verifikasi produksi](docs/CMS_ARCHITECTURE.md#autentikasi-dan-konfigurasi-produksi)
