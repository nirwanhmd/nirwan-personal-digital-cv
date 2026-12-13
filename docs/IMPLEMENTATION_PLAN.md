# Implementation Plan

Rencana turunan dari [master context](../PORTFOLIO_MASTER_CONTEXT.md) v1.7, terutama Bagian 7, 9, 10, 12, dan 13. Rincian CMS berada di [CMS Architecture](CMS_ARCHITECTURE.md). Hasil aktual tercatat di [PROGRESS.md](../PROGRESS.md).

| Milestone | Pekerjaan | Kriteria review |
|---|---|---|
| **1. Foundation & Planning** | Fondasi React/Vite JSX, Lucide, Motion, ESLint, lockfile, smoke test, dan dokumentasi. Prompt 1.1 menyiapkan JSON dan loader awal serta merancang editor Decap, skema, autentikasi, dan publikasi. | Lint, build, serta smoke test fondasi berjalan. Pemilik meninjau arsitektur CMS sebelum Prompt 2. |
| **2. Complete Website Development** | Bangun seluruh section tugas, tema, navigasi, filter, dialog, kontak, serta indikator scroll. Implementasikan Decap lokal, skema, render dari JSON, media, dan metadata build. | Section tugas tetap tersedia. Pengujian lokal menunjukkan CRUD, urutan, visibilitas, media, dan kategori baru bekerja dari editor tanpa perubahan kode. |
| **3. Visual Refinement & Responsive Design** | Periksa tampilan aktual di dua tema. Rapikan tipografi, komposisi, gambar, dialog, serta kondisi konten CMS pendek, panjang, dan kosong. Prioritaskan 390, 768, dan 1440 px. | Pemilik melakukan review visual tahap ini. Navigasi dan dialog berfungsi di mobile. Ukuran yang diuji bebas dari overflow horizontal yang mengganggu. |
| **4. Personal Content Integration** | Isi data serta aset yang terverifikasi melalui CMS lokal atau seed JSON awal. Periksa AIGENTA, AI Case Challenge, sertifikat, kontak, dan CV. | Pemilik mengonfirmasi fakta, izin, dan akurasi. Lint/build dan render desktop/mobile lulus. Pengelolaan rutin dapat dicoba via editor lokal. |
| **5. Final QA & Deployment Preparation** | Matriks website/CMS, lint, build, production preview, inventaris publik, dan dokumentasi. | QA lokal selesai pada cakupan tercatat. Temuan konten dan privasi tetap terbuka. |
| **5.1 — Premium Visual Enhancement & Personalization** | Terapkan Premium Editorial Engineering Portfolio, aksen coral, dan Hobbies & Interests opsional melalui Decap. | Implementasi dan QA terdokumentasi. Pemilik meminta revisi melalui 5.1R. |
| **5.1R — Reference-driven visual redesign** | Checkpoint dan screenshot awal → token, navbar dan hero → pemeriksaan Chrome → timeline, carousel, kredensial dan Contact → QA dua tema, CMS, dokumentasi. | Mockup disetujui sebagai arah visual. Build lokal dan bukti tersedia untuk review pemilik. |
| **5.1R.1 — Advanced Visual Polishing & Motion Enhancement** | Tinjau render baseline, perhalus hero, variasikan layout, tambahkan toolkit interaktif, thumbnail dan motion, lalu verifikasi di browser. | Hasil tersedia untuk review lokal dalam dua tema. |
| **5.1R.1 — Revisi terarah setelah handover** | Rapikan komposisi About, seragamkan galeri sertifikat dan preview, lalu tuntaskan peta navigasi PCB yang mengikuti section CMS. | Tinjau tiga bagian dan navigasi di desktop serta ponsel pada kedua tema. |
| **Bilingual EN/ID** | Tambahkan pilihan bahasa, terjemahan antarmuka dan konten, serta field opsional Decap. Uji kedua bahasa, tema, dan fallback lokal. | Pemilik meninjau terjemahan dan tampilan pada preview lokal. |
| **5.2 — Final Regression Testing & Owner Review** | Uji ulang website, CMS, dan fitur hobi setelah 5.1. Audit konten, media, privasi, dan kesiapan rilis. | Menunggu instruksi pemilik setelah review fitur bilingual. Catat hasil regresi dan minta persetujuan akhir visual pemilik. |
| **Final GitHub Publication & Vercel Deployment** | Siapkan repository Public, branch, Vercel, dan Decap Turbo. Uji akses publik, izin editor, serta publish sampai update terlihat di Vercel. | Menunggu hasil 5.2, penyelesaian penghalang rilis, dan izin publikasi eksplisit. |

Tinjau antarmuka dan konten bilingual pada build lokal. Milestone 5.2 mengikuti instruksi pemilik. Persetujuan akhir dan izin rilis masih tertunda. [Session handover](../SESSION_HANDOVER.md)

Gunakan `src/content/` sebagai sumber konten publik dan `src/data/portfolio.js` sebagai loader. Komponen React menangani komposisi dan interaksi. Materi privat disimpan di luar repository. Catat hasil aktual dan tunggu review pemilik pada tiap gate sebelum melanjutkan.
