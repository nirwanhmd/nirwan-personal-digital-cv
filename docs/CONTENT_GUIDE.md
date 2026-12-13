# Content Guide

Panduan turunan dari [master context](../PORTFOLIO_MASTER_CONTEXT.md), terutama Bagian 7–8. [CMS Architecture](CMS_ARCHITECTURE.md) memuat nama field dan pemetaan file. Gunakan `CONTENT_DATA.md` hanya sebagai catatan persiapan lokal di luar repository atau di lokasi yang diabaikan Git.

## Menyiapkan konten

| Bagian | Data yang perlu disiapkan |
|---|---|
| Profile dan About | Nama Nirwan Hamid, bahasa English, tagline IoT & AI Enthusiast, pengantar awal, dan empat minat telah dikonfirmasi. Tinjau data tambahan, karakter, tujuan karier, dan izin potret. |
| Education | Institusi, program, periode yang diketahui, status berjalan, deskripsi, dan logo jika diizinkan. |
| Skills | Keahlian teknis dan nonteknis yang dapat dikonfirmasi. Ketik kategori baru di editor saat diperlukan. |
| Experience | Organisasi, peran, kategori, periode, tanggung jawab, kontribusi, dan gambar pendukung jika publik. |
| Projects | Judul, status, ringkasan, detail, latar belakang, tujuan, kontribusi, kategori, stack aktual atau rencana, hasil terverifikasi, visual asli, dan tautan publik bila tersedia. |
| Certificates | Judul, penerbit, tanggal terbit, tanggal kedaluwarsa jika ada, gambar yang aman, dan tautan verifikasi. Section memakai empty state saat kosong. |
| Achievements | Pencapaian nyata serta bukti publik jika ada. Section muncul saat tersedia entri terlihat dan pengaturannya aktif. |
| Contact dan CV | Email profesional, URL GitHub/LinkedIn, tautan tambahan, deskripsi kontak, dan PDF publik serta tanggal pembaruan bila tersedia. |
| Site Settings | Judul situs, deskripsi, gambar berbagi, teks footer, dan visibilitas Achievements. |

**AIGENTA** tetap featured project berstatus **In Development**. Konfirmasi peran, teknologi, aset, dan hasil yang boleh dibagikan. Labeli mockup serta data dummy dan bedakan kemampuan yang direncanakan dari pengukuran aktual. Untuk **AI Case Challenge**, konfirmasi dataset, model, metrik, hasil, peran, dan izin visual.

## Konten personal yang direncanakan

Hobbies & Interests akan menjadi area personal opsional pada Milestone 5.1. Saat ini pemilik dapat menyiapkan informasi hobi yang faktual dan aman dibagikan. Opsi tambah, edit, hapus, urut, serta pengaturan visibilitas akan muncul setelah koleksi baru diimplementasikan. Minat akademik dan profesional tetap dikelola melalui About. [Rencana CMS](CMS_ARCHITECTURE.md#rencana-hobbies--interests-milestone-51)

## Mengisi kedua bahasa

1. Buka entri di `/admin/`. Simpan isi sumber pada field **(EN)** seperti **Deskripsi lengkap (EN)**, **Latar belakang (EN)**, atau **Tujuan karier (EN)**. Field sumber mempertahankan penulisan aslinya.
2. Buka grup **Terjemahan Bahasa Indonesia (ID)** pada entri yang sama. Terjemahan untuk isi yang sudah tersedia telah diisi. Field **(ID)** yang kosong memakai isi sumber. Untuk daftar tanggung jawab, tujuan, atau minat, masukkan daftar terjemahan lengkap.
3. Untuk kategori proyek, isi **Kategori sumber (EN)** dengan kategori yang sudah ada pada entri, lalu isi **Label kategori (ID)**. Gunakan pasangan yang sama untuk kategori yang dipakai beberapa proyek. Nama teknologi dan judul resmi dapat dibiarkan pada bahasa sumber.
4. Gunakan **Teks alternatif (ID)** atau **Label tautan (ID)** pada item media atau tautan jika diperlukan. Gambar, URL, tanggal, slug, dan status visibilitas dikelola sekali pada entri yang sama.
5. Simpan, lalu periksa hasil melalui tombol globe **EN/ID** pada navbar. Coba kedua bahasa di desktop dan ponsel. [Kontrak CMS](CMS_ARCHITECTURE.md#konten-bilingual-enid)

## Mengedit dan memublikasikan setelah CMS aktif

1. Untuk editor lokal, jalankan `npm run dev` dan `npm run cms:proxy` pada terminal terpisah jika server berhenti. Buka `/admin/` dan pilih **Login**. Pada produksi setelah diaktifkan, gunakan akun editor yang disetujui.
2. Di **Pengaturan portofolio → Profil**, perbarui nama, tagline, pengantar, dan foto. Di **Pengaturan portofolio → Tentang Saya → Minat (EN)**, kelola item dan urutannya. Hero dan About membaca daftar minat yang sama.
3. Pada koleksi lain, tambahkan, edit, atau hapus entri sesuai kebutuhan. Angka urutan yang lebih kecil menempatkan entri lebih awal. Ubah visibilitas atau isi kategori proyek melalui field di editor. Sebelum menghapus entri, periksa dampaknya pada daftar, proyek unggulan, dan referensi aset.
4. Pilih aset publik yang sudah diperiksa. Gunakan alt text informatif, tanggal sesuai ketelitian yang diketahui, dan tautan HTTPS yang valid. Aktifkan unduhan CV setelah PDF publik diperiksa.
5. Periksa perubahan lalu pilih **Publish → Publish now**. Editor lokal menyimpan perubahan ke workspace. Untuk produksi, cek situs setelah build Vercel berhasil. Koreksi bisa dilakukan melalui editor yang sama.

## Memeriksa privasi dan aset

Periksa izin, isi, dan metadata sebelum upload. Redaksi nomor identitas, alamat rumah, NIM, lokasi sensitif, dan kredensial dari versi publik. Gunakan WebP atau format efisien yang sesuai, kompres PDF, dan periksa sertifikat pada ukuran layar kecil.

Entri tersembunyi hanya dikeluarkan dari tampilan. File JSON maupun media yang sudah di-commit dapat dibaca dari repository Public atau riwayatnya. Simpan draf privat dan aset mentah di luar repository. Biarkan data yang belum disetujui kosong.
