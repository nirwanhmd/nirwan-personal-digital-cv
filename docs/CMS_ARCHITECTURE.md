# CMS Architecture

Spesifikasi turunan dari [PORTFOLIO_MASTER_CONTEXT.md](../PORTFOLIO_MASTER_CONTEXT.md) v1.7, khususnya Bagian 2, 7, 10, 12, dan 13. Dokumen ini mencatat kontrak aktif termasuk Hobbies & Interests serta konfigurasi yang perlu diverifikasi sebelum produksi. Status aktual tercatat di [PROGRESS.md](../PROGRESS.md).

## Arsitektur

- `/` melayani portofolio React/Vite. Editor Decap terpisah berjalan di `/admin/` pada Vite dev melalui proxy loopback. Pada production preview, halaman admin statis menjelaskan status aktivasi. Hosting Vercel dan autentikasi editor produksi menunggu gate rilis.
- Pemilik menyunting konten melalui browser. Decap menulis JSON ke `src/content/` dan media yang disetujui ke `public/uploads/` pada repository GitHub proyek. Setelah commit masuk ke branch produksi, integrasi Git Vercel memicu build. Situs publik hanya membaca data yang ikut dalam build tersebut. [Vercel Git integration](https://vercel.com/docs/git)
- Decap CMS menggunakan file collections untuk dokumen yang jumlahnya tetap dan folder collections untuk daftar yang dapat bertambah. Decap Turbo adalah pilihan autentikasi terkelola untuk produksi. Proxy lokal digunakan untuk QA awal. [File collections](https://decapcms.org/docs/collection-file/) · [Folder collections](https://decapcms.org/docs/collection-folder/) · [Decap Proxy](https://decapcms.org/docs/decap-proxy/)

## Kontrak koleksi JSON

Path relatif terhadap root proyek. Singleton di bawah sudah memiliki file JSON awal. Kolom field wajib berlaku saat entri siap diterbitkan di editor, sedangkan seed boleh kosong saat data belum dikonfirmasi. Gunakan widget `string` untuk teks pendek, `text` untuk teks panjang, `list` untuk daftar, `object` untuk kelompok field, `number` untuk urutan, dan `boolean` untuk sakelar. Field URL menggunakan string dengan validasi. [Decap widgets](https://decapcms.org/docs/widgets/)

| Singleton | File | Field |
|---|---|---|
| Profile | `src/content/profile.json` | `name` (wajib), `tagline`, `summary` (introduksi), `portrait` (image), `portraitAlt`, `location` (opsional, kota saja), `socialLinks[]` berupa `{ label, url }`. |
| About | `src/content/about.json` | `background`, `interests[]`, `characteristics[]`, `careerGoals`. |
| Contact | `src/content/contact.json` | `email` profesional, `linkedin`, `github`, `links[]` berupa `{ label, url }`, dan `description`. Hero dan Contact memakai nilai GitHub dan LinkedIn yang sama dari file ini. |
| CV Document | `src/content/cv.json` | `file` (widget file, PDF), `updatedDate`, dan `showDownload` (default `false`). |
| Site Settings | `src/content/settings.json` | `siteTitle`, `metaDescription`, `socialImage` (image), `footerText`, dan `showAchievements` (default `false`). |

Untuk folder collections, gunakan `create: true`, `delete: true`, `extension: json`, dan `format: json`. Gunakan `slug: "{{slug}}"` dengan identifier yang tercantum di bawah. Nama file tanpa `.json` menjadi ID yang stabil di React. Saat mengubah judul, pertahankan nama file yang sudah ada. Pastikan pembuatan entri dengan judul serupa menghasilkan ID berbeda atau ditolak dengan jelas. [Opsi koleksi Decap](https://decapcms.org/docs/configuration-options/#collections)

| Koleksi | Folder di `src/content/` | Identifier dan field |
|---|---|---|
| Education | `education/` | `institution` (identifier, wajib), `program` (wajib), `startDate`, `endDate`, `current`, `description`, `logo` (opsional), `logoAlt`. |
| Skills | `skills/` | `name` (identifier, wajib), `category` (teks bebas, wajib), `description`, `iconKey` (opsional). Ikon yang belum dipetakan memakai fallback atau dihilangkan. |
| Experience | `experience/` | `organization` (identifier, wajib), `role` (wajib), `category`, `startDate`, `endDate`, `ongoing`, `responsibilities[]`, `contributions[]`, `images[]`. |
| Projects | `projects/` | `title` (identifier, wajib), `summary` (ringkasan), `description` (detail), `background`, `objectives[]`, `contribution`, `categories[]`, `stack[]`, `cover` dan `coverAlt`, `gallery[]`, `status`, `date`, `repositoryUrl`, `demoUrl`, `documentationUrl`, `featured` (default `false`), `results` (opsional, terverifikasi). |
| Certificates | `certificates/` | `title` (identifier, wajib), `issuer` (wajib), `issueDate`, `expirationDate` (opsional), `image` dan `imageAlt`, `credentialUrl`, `category`, `description`. |
| Hobbies & Interests | `hobbies/` | `name` (identifier, wajib), `summary` (wajib), `description`, `category`, `cover` dan `coverAlt`, `gallery[]`, `iconKey`. |
| Achievements | `achievements/` | `title` (identifier, wajib), `issuer`, `date`, `category`, `description`, `image` dan `imageAlt`, `url`. Opsional untuk keseluruhan situs. |

Semua entri berulang memiliki `order` (bilangan bulat nonnegatif, default 1000, angka lebih kecil tampil lebih dulu dalam daftar. Satu proyek featured ditempatkan di depan daftar proyek biasa) dan `visible` (boolean, default `true`). `images[]` dan `gallery[]` berisi `{ image, alt }`. Untuk tanggal, simpan tingkat ketelitian yang diketahui sebagai `YYYY`, `YYYY-MM`, atau `YYYY-MM-DD`. Validasi tanggal kalender dan urutan periode, serta perlakukan tanggal akhir sebagai opsional saat `current` atau `ongoing` aktif. Biarkan URL dan field faktual yang belum dikonfirmasi kosong.

## Konten bilingual EN/ID

Field tingkat atas tetap menjadi konten asli dan default Bahasa Inggris. Singleton Profile, About, Contact, Site Settings serta seluruh koleksi konten berulang memiliki grup **Terjemahan Bahasa Indonesia (ID)** opsional. Di JSON, grup ini disimpan sebagai objek `indonesian` dengan nama field yang sesuai. Loader menggunakan terjemahan yang terisi lalu memakai field asli jika terjemahannya kosong, tidak ada, atau bertipe keliru. Daftar seperti Minat, Tanggung jawab, Kontribusi, dan Tujuan diterjemahkan sebagai satu daftar lengkap. Label `(EN)` menunjukkan field sumber dan `(ID)` menunjukkan terjemahan yang dapat diedit. Decap 3.19.0 memakai kontrol bawaan berbahasa Inggris, dengan nama koleksi, label dan petunjuk proyek berbahasa Indonesia.

| Koleksi | Field pada `indonesian` |
|---|---|
| Profile | `tagline`, `summary`, `portraitAlt`, `location` |
| About | `background`, `interests`, `characteristics`, `careerGoals` |
| Contact | `description` |
| Site Settings | `siteTitle`, `metaDescription`, `footerText` |
| Education | `program`, `description`, `logoAlt` |
| Skills | `name`, `category`, `description` |
| Experience | `role`, `category`, `responsibilities`, `contributions` |
| Projects | `title`, `summary`, `description`, `background`, `objectives`, `contribution`, `categories`, `coverAlt`, `status`, `results` |
| Certificates | `category`, `description`, `imageAlt` |
| Hobbies & Interests | `name`, `summary`, `description`, `category`, `coverAlt` |
| Achievements | `title`, `category`, `description`, `imageAlt` |

- `indonesian.categories` pada Projects menyimpan pasangan `{ source, label }`. Field `source` merujuk nama kategori asli dan tetap menjadi dasar identitas filter saat bahasa berubah. Gunakan terjemahan yang konsisten jika kategori dipakai beberapa proyek. Pengelompokan Skills tetap menggunakan kategori sumber.
- Setiap gambar pendukung atau galeri dapat memiliki `altId` di samping `alt`. Setiap tautan sosial atau kontak dapat memiliki `labelId` di samping `label`. Berkas gambar, URL, institusi, penerbit, judul sertifikat resmi, teknologi, tanggal, slug, visibilitas, dan urutan tetap dipakai bersama.
- React menyimpan pilihan bahasa di `portfolio-language` dan mengubah atribut `lang`, judul dokumen, serta deskripsi halaman. HTML awal dan metadata berbagi tetap memakai pengaturan default Bahasa Inggris. Editor lokal tetap satu halaman dan satu entri per item. [Panduan pengisian](CONTENT_GUIDE.md)

## Hobbies & Interests

Buka **Hobbies & Interests** di `/admin/` untuk membuat, mengedit, atau menghapus entri. Judul awal menjadi slug JSON dan mengedit namanya mempertahankan nama file. Isi **Display order** untuk menempatkan angka yang lebih kecil lebih dulu dan **Visible on portfolio** untuk mengatur tampilan. Unggah cover dan galeri melalui pemilih media dan isi alt text yang menjelaskan gambar. Ikon opsional dipilih melalui dropdown. Loader menggunakan ikon kompas bila pilihan kosong atau tidak dikenali.

**Beyond Engineering** tampil sebelum Contact jika ada entri yang terlihat. Kartu dengan deskripsi tambahan atau galeri dapat dibuka dalam dialog. Entri teks tetap bisa ditampilkan saat tidak ada gambar. Saat koleksi kosong atau semua entri tersembunyi, section dan tautannya hilang dari navbar, footer, serta peta section. Minat akademik tetap dikelola melalui About. Simpan draf privat di luar source dan media publik.

## Loader dan perilaku situs

- `src/data/portfolio.js` mengimpor singleton dan memakai glob literal `../content/*/*.json` untuk entri folder. File baru pada folder koleksi yang didukung ikut pada build berikutnya. Loader menurunkan ID dari nama file, menyiapkan urutan deterministik berdasarkan `order` lalu ID, serta mengecualikan `visible: false`. Validasi isi setiap entri, fallback field, dan rendering adalah bagian Prompt 2. [Vite glob imports](https://vite.dev/guide/features.html#glob-import)
- Gunakan entri Projects yang sama untuk featured showcase, kartu, dan detail dialog. Filter All menampilkan semua proyek terlihat. Daftar kategori berasal dari `categories[]` pada proyek terlihat. Rapikan spasi, hilangkan label kosong, dan satukan label yang hanya berbeda kapitalisasi. Gunakan aturan yang sama untuk pengelompokan skill dari `category`. Nilai kategori baru langsung tersedia melalui konten.
- Gunakan kartu, timeline, dialog, dan empty state yang dapat dipakai ulang. Anchor dan section wajib tetap tersedia. Navbar dan peta section menggunakan daftar tujuan yang sama. Achievements ditampilkan saat `showAchievements` aktif dan ada entri yang terlihat. Galeri sertifikat memakai cover, judul, penerbit, dan tahun yang tersedia. Preview menampilkan detail dari field CMS yang sudah ada. Tampilkan unduhan CV hanya saat `showDownload` aktif dan PDF disetujui serta valid.
- Gunakan Site Settings pada tahap build untuk menghasilkan title, meta description, dan Open Graph pada HTML awal. Escape nilai HTML dan gunakan origin produksi yang disetujui untuk URL absolut. `footerText` dirender sebagai teks.
- Tampilkan hanya tautan HTTPS profesional yang lolos validasi serta `mailto:` yang dibentuk dari alamat email valid. Batasi path media ke direktori publik yang disetujui. Tolak path traversal, URL protocol-relative, dan skema seperti `javascript:` dan `data:`. Render teks panjang sebagai teks React dengan paragraf. Jika rich text dibutuhkan kemudian, gunakan rendering Markdown dengan HTML mentah dinonaktifkan dan penyaringan tautan. Hindari `dangerouslySetInnerHTML`.

## Media

Rencana konfigurasi global menggunakan `media_folder: public/uploads` dan `public_folder: /uploads`. Widget image menangani potret, logo, cover dan galeri proyek atau hobi, sertifikat, gambar pendukung, dan gambar berbagi. Widget file menangani PDF CV. Aset yang sudah disetujui dapat tetap memakai `/images/` atau `/documents/` bila tersedia. Vite menyalin isi `public/` ke root output build. [Pemetaan media Decap](https://decapcms.org/docs/configuration-options/#media-and-public-folders) · [Vite public directory](https://vite.dev/guide/assets.html#the-public-directory)

- Kompres gambar sebelum upload. Utamakan WebP untuk foto, gunakan PNG jika transparansi atau keterbacaan membutuhkan, dan ekspor PDF yang cukup kecil untuk diunduh. Pilih dimensi sesuai ukuran tampilan dan periksa keterbacaan sertifikat di mobile.
- Gunakan nama konsisten dengan huruf kecil serta tanda hubung, alt text yang menjelaskan fungsi gambar, dan nama file baru untuk pembaruan aset jika perlu menghindari cache lama. Hapus metadata lokasi serta redaksi materi sensitif sebelum upload.
- Uji setiap path di dev dan preview produksi. Terima PDF publik yang valid untuk field CV. Periksa referensi sebelum mengganti atau menghapus media karena satu berkas dapat dipakai beberapa entri.

## Pemuatan konfigurasi editor

`public/admin/index.html` menunjuk ke `/admin/config.yml` menggunakan tautan konfigurasi absolut. Sebelumnya tebakan relatif Decap mengarah ke `/config.yml` pada URL `/admin`. Fallback SPA Vite merespons dengan HTML portofolio dan validasi Decap memperlakukan konfigurasi YAML sebagai tidak tersedia. `/admin`, `/admin/` dan `/admin/index.html` kini memakai file YAML yang sama. [Decap Configuration Options](https://decapcms.org/docs/configuration-options/#configuration-file)

YAML menyediakan `media_folder: public/uploads`, `public_folder: /uploads`, dan delapan koleksi. Bootstrap menggabungkannya dengan pengaturan backend filesystem loopback khusus dev. Medan `indonesian` tetap opsional dan tersimpan dalam JSON entri yang sama. [Decap manual initialization](https://decapcms.org/docs/manual-initialization/) · [Decap Proxy](https://decapcms.org/docs/decap-proxy/)

## Setup dan uji lokal

1. Jalankan `npm run dev` dan `npm run cms:proxy` dari root pada terminal terpisah. Buka `http://127.0.0.1:5173/admin/` dan pilih **Login**. Bootstrap menambahkan konfigurasi proxy hanya ketika editor dilayani lewat loopback oleh Vite. Proxy memakai mode filesystem dan menyimpan perubahan langsung ke workspace, sehingga Git dan akun eksternal belum diperlukan. Gunakan materi yang disetujui. [Decap Proxy](https://decapcms.org/docs/decap-proxy/)
2. Konfigurasi koleksi ada di `public/admin/config.yml`. Vite melayani bundle Decap 3.19.0 dari dependensi dev. Proxy Decap Server 3.12.0 menggunakan loopback pada 8081. Output build menyertakan halaman informasi editor. Bundle lokal dan akses tulis hanya dilayani Vite dev. `vite.config.js` menetapkan `preview.proxy` kosong agar production preview tidak mewarisi proxy Decap.
3. Jalankan `npm run test:e2e` setelah memasang Chromium untuk Playwright, atau atur `PORTFOLIO_CHROME_PATH` ke executable Chrome. Pengujian membuat salinan kerja sementara untuk entri dan upload QA. Artefak Milestone 5.1 ada di `test-results/milestone-5-1/`. Seluruh hasil yang telah dijalankan dicatat di [PROGRESS.md](../PROGRESS.md).
4. Untuk metadata sosial yang memerlukan URL absolut, atur `PORTFOLIO_SITE_ORIGIN` ke origin HTTPS produksi yang disetujui. Nilai tersebut bersifat publik. Canonical URL dan gambar sosial absolut mengikuti origin tersebut.

## Autentikasi dan konfigurasi produksi

Setelah gate Milestone 5.2 dan persetujuan eksplisit untuk publikasi, hubungkan Decap Turbo ke repository yang tepat melalui GitHub App yang dibatasi pada repository ini. Buat site, ambil site ID dari dashboard, setujui origin produksi yang tepat, dan beri akses site hanya kepada editor yang berwenang. Situs dan editor dapat dilayani dari origin Vercel yang sama. Dokumentasi menyatakan backend Turbo tersedia di Decap CMS stabil sejak 3.17.0. Verifikasi versi dan paket saat setup. [Turbo getting started](https://decapcms.org/docs/turbo-getting-started/) · [Connecting a site](https://decapcms.org/docs/turbo-connecting-a-site/) · [Site roles](https://decapcms.org/docs/turbo-roles-and-members/)

Ganti nilai contoh pada konfigurasi produksi berikut setelah setup disetujui.

```yaml
backend:
  name: turbo-github
  turbo_site_id: "<site-uuid>"
  branch: main
publish_mode: simple
media_folder: public/uploads
public_folder: /uploads
```

Turbo menentukan repository dari dashboard. Gunakan branch aktual yang sama untuk tujuan publish CMS dan Production Branch Vercel. Mode simple direncanakan untuk pemilik tunggal dan memerlukan izin commit yang sesuai dengan aturan branch. Jika aturan branch mengharuskan review, persetujuan diperlukan untuk alur publikasi kompatibel yang tetap dapat dijalankan dari browser. Hosting Vercel sendiri tidak memberi autentikasi GitHub untuk Decap. [Turbo backend settings](https://decapcms.org/docs/turbo-connecting-a-site/) · [Decap GitHub](https://decapcms.org/docs/github-backend/) · [Vercel production branch](https://vercel.com/docs/git#production-branch)

Konfirmasi integrasi Vercel dengan repository, preset Vite, `npm run build`, direktori `dist`, dan pemicu deployment branch produksi. Uji akses publik, akun editor terotorisasi, penolakan akun tanpa izin, dan satu publikasi aman dari browser hingga commit, build, dan konten di URL produksi. Rekam CMS-05 dan CMS-06 hanya setelah diuji. [Vercel builds](https://vercel.com/docs/builds)

## Privasi dan pemeliharaan

- Repository bersifat publik. Entri tersembunyi, draft yang terlanjur di-commit, branch lain, riwayat, unggahan yang belum ditautkan, dan data yang ikut dalam bundle dapat diakses publik. Visibilitas hanya mengatur tampilan. Simpan draf privat, NIM, file mentah, kredensial, dan rahasia OAuth di luar repository. Jangan menaruh rahasia di `public/admin/config.yml`, JSON, atau variabel Vite yang dikirim ke browser.
- Pemilik mengedit dari `/admin/`, memeriksa materi, lalu memublikasikan. Cek tampilan setelah build selesai, termasuk status, tanggal, alt text, dan tautan. Gunakan kembali editor untuk membetulkan isi atau urutan. Perubahan skema, fitur, dan desain melalui pengembangan dan review.
- Decap Turbo, GitHub, serta Vercel adalah dependensi eksternal. Kuota Turbo dan aturan paket, batas ukuran file, kebijakan branch, dan build Vercel memengaruhi alur. Periksa paket dan ketersediaan aktual menggunakan akun pemilik. Jika pilihan utama terhambat, laporkan sebelum mengaktifkan alternatif. Layanan berbayar dan backend kustom memerlukan persetujuan. [Paket Decap Turbo](https://decapcms.org/turbo/) · [Vercel Git settings](https://vercel.com/docs/project-configuration/git-configuration)
