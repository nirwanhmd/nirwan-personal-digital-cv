# PORTFOLIO MASTER CONTEXT
## Nirwan Hamid — Personal Digital CV & Portfolio

| Metadata | Keterangan |
|---|---|
| Versi | 1.7 |
| Tanggal penyusunan | 10 Desember 2026 |
| Revisi arsitektur CMS | 11 Desember 2026 |
| Implementasi Milestone 5.1 | 12 Desember 2026 |
| Revisi terarah 5.1R.1 | 13 Desember 2026 |
| Fitur bilingual EN/ID | 13 Desember 2026 |
| Pemilik proyek | Nirwan Hamid |
| Jenis proyek | Personal Digital CV dan professional portfolio |
| Mata kuliah | Manajemen Jaringan Telekomunikasi |
| Metode | Vibe Coding / AI-Assisted Development |
| AI Coding Agent utama (rencana) | OpenAI Codex, ekstensi Visual Studio Code |
| AI Coding Agent cadangan (rencana) | Google Antigravity Desktop |
| Status | Desain keseluruhan disetujui pemilik. Decap telah diperbaiki dan audit kelengkapan EN/ID selesai untuk review lokal. Milestone 5.2 dan publikasi menunggu instruksi pemilik. |

> **Fungsi dokumen:** sumber acuan utama (single source of truth) untuk seluruh proses perancangan, implementasi, revisi, pengujian, dokumentasi, dan deployment. Gunakan dokumen ini ketika membuka percakapan baru atau berganti AI Coding Agent. Jangan mengubah keputusan yang telah ditetapkan tanpa alasan teknis yang jelas dan persetujuan pemilik proyek.

---

## 1. Konteks dan ketentuan tugas

### 1.1 Latar belakang

Proyek merupakan tugas Personal Digital CV — Build Your Own Digital Identity pada mata kuliah Manajemen Jaringan Telekomunikasi. Mahasiswa diminta membuat website CV pribadi dengan bantuan AI Coding Agent. Website harus menarik, profesional, interaktif, responsif, dan mencerminkan kreativitas serta identitas masing-masing mahasiswa.

Website Nirwan Hamid direncanakan bukan sekadar CV yang dipindahkan ke halaman web, melainkan personal portfolio yang memperkenalkan profil, kompetensi, pengalaman, pendidikan, karya, dan tujuan karier. Arah personal branding yang direncanakan adalah mahasiswa dengan ketertarikan pada IoT, Artificial Intelligence, telekomunikasi, dan engineering technology. Tagline awal telah dikonfirmasi. Rincian kompetensi tetap mengikuti data yang diverifikasi pemilik.

### 1.2 Persyaratan wajib dari lembar tugas

Sumber: `Tugas_Kuliah_CV_Webbase.pdf`, halaman 1 (deskripsi, ketentuan, penilaian) dan halaman 2 (lampiran teknis).

| Konten wajib | Cakupan |
|---|---|
| Personal Profile | Nama, foto, dan deskripsi singkat |
| About Me | Minat, karakter, dan tujuan karier |
| Education | Riwayat pendidikan |
| Skills | Kemampuan teknis dan nonteknis |
| Experience | Pengalaman organisasi, kepanitiaan, atau pekerjaan |
| Projects | Hasil karya, proyek, atau praktikum |
| Certificates | Sertifikat kompetensi/pelatihan jika ada |
| Contact | Kontak profesional yang aman dipublikasikan |

Ketentuan teknis:

- HTML5, CSS3, dan JavaScript wajib digunakan; framework/library merupakan tambahan opsional.
- Website front-end, berjalan di browser. Backend dan database tidak diwajibkan.
- Menggunakan AI Coding Agent yang benar-benar digunakan selama pengembangan.
- Seluruh source code proyek yang layak dipublikasikan diunggah ke repository GitHub **Public**.
- Website di-deploy melalui Vercel dan dapat diakses publik tanpa login.
- README.md memuat deskripsi proyek dan teknologi.
- Responsif pada desktop dan smartphone, navigasi berfungsi, tautan tidak rusak, konten terbaca, serta tidak terdapat error utama.
- Jangan memublikasikan alamat rumah, NIM pada website, nomor identitas, password, API key, token, atau dokumen pribadi yang sensitif.

### 1.3 Rubrik penilaian

| Komponen | Bobot | Strategi pemenuhan |
|---|---:|---|
| Kreativitas dan originalitas desain | 25% | Identitas visual khas, editorial typography, asymmetric composition, visual proyek asli |
| Fungsionalitas dan interaktivitas | 20% | Tema, navigasi, filter proyek, modal, kontak, animasi relevan |
| Kelengkapan konten CV | 15% | Seluruh kategori konten, data asli, informasi terstruktur |
| Responsivitas website | 10% | Layout yang sengaja dirancang untuk desktop, tablet, mobile |
| Implementasi Vibe Coding | 10% | Penggunaan coding agent, dokumentasi tahapan, Git checkpoint |
| GitHub dan dokumentasi | 10% | Repository publik, README, struktur kode rapi |
| Deployment Vercel | 10% | URL publik berfungsi dan diuji |
| **Total** | **100%** | |

Desain dan interaktivitas berjumlah 45%; keduanya merupakan prioritas, tanpa mengabaikan persyaratan lain.

### 1.4 Berkas pengumpulan

1. Nama lengkap dan NIM (pada berkas/form pengumpulan, bukan website publik).
2. URL website Vercel.
3. URL repository GitHub Public.
4. Nama aplikasi AI Coding yang benar-benar digunakan.

---

## 2. Keputusan proyek dan mekanisme perubahan

Gunakan empat status berikut dalam dokumentasi:

- **WAJIB:** berasal dari lembar tugas atau batasan privasi; tidak boleh dihilangkan.
- **BASELINE:** arah perancangan yang telah dibahas dan dipilih sebagai acuan kerja; dipertahankan sampai pemilik meminta perubahan.
- **OPSIONAL:** peningkatan yang boleh ditambahkan jika tidak menurunkan kualitas, performa, atau menghabiskan kuota secara tidak perlu.
- **KONFIRMASI:** data atau keputusan yang belum tersedia; tidak boleh diisi dengan asumsi sebagai fakta.

| Keputusan | Status |
|---|---|
| Website single-page CV + portfolio | BASELINE |
| Immersive Interactive Engineering & Technology Portfolio | Arah visual disetujui melalui referensi 5.1R. Hasil implementasi menunggu review pemilik. |
| Dark navy/electric blue, cyan sebagai aksen, light mode tersedia | BASELINE |
| React + Vite + JavaScript JSX + custom CSS | BASELINE |
| Lucide React dan Motion | BASELINE |
| Codex VS Code sebagai agent utama; Antigravity cadangan | BASELINE workflow, dapat diganti bila limit |
| Lima milestone awal, diikuti 5.1, 5.2, dan tahap publikasi | Roadmap v1.2 yang diminta pemilik |
| GitHub Public dan Vercel | WAJIB |
| Pengelolaan konten melalui browser tanpa mengubah kode atau menjalankan Git secara manual | WAJIB, dikonfirmasi pemilik pada v1.1 |
| Decap CMS di `/admin/` dengan JSON yang disimpan di GitHub | BASELINE v1.1 |
| Decap Turbo untuk autentikasi produksi | BASELINE pilihan utama. Ketersediaan akun, batas paket, dan izin masih KONFIRMASI. |
| Portofolio publik statis tanpa database, backend kustom, atau layanan berbayar tanpa persetujuan | BASELINE |
| Playwright sebagai alat pengujian browser bila tersedia | BASELINE pengujian, alternatif manual Chrome bila terhambat |
| Bahasa website English dan Bahasa Indonesia | Bahasa Inggris sebagai default. Pengunjung dapat beralih ke Bahasa Indonesia dari navbar. Konten mengikuti profil dan terjemahan yang ada di CMS. |
| Data pribadi susulan, review visual akhir, dan izin rilis | KONFIRMASI |
| AIGENTA sebagai featured project utama; AI Case Challenge sebagai proyek tambahan | BASELINE; rincian konten KONFIRMASI |
| Foto, CV PDF, sertifikat, tautan sosial, aset proyek | KONFIRMASI |
| Skor Lighthouse 90+/95+ | Target optimasi, bukan persyaratan nilai dosen atau hasil aktual |

### 2.1 Hierarki instruksi

1. Ketentuan tugas dan keamanan/privasi.
2. Instruksi terbaru yang secara eksplisit diberikan pemilik proyek.
3. Dokumen master ini, termasuk perubahan baseline yang telah disetujui.
4. Design system, rencana implementasi, dan catatan progres turunannya.
5. Kode yang sudah ada dan saran agent.

Jika ada konflik, laporkan konflik; jangan diam-diam memilih pendekatan baru. Perbaikan bug, aksesibilitas, atau responsivitas yang tidak mengubah identitas visual boleh dilakukan. Pergantian framework, layout utama, palet, tipografi, penghapusan fitur, dan perubahan konten faktual harus disetujui pemilik.

### 2.2 Non-goals

Portofolio publik tetap menjadi situs pribadi yang dapat dibuka tanpa login. Login hanya berlaku untuk penyuntingan melalui Decap CMS di `/admin/`. Dashboard admin kustom, akun pengunjung, database, chatbot, pembayaran, dan backend kustom berada di luar baseline. AIGENTA tetap menjadi salah satu karya dalam portofolio pribadi.

---

## 3. Personal branding dan tujuan pengalaman pengguna

**Nama:** Nirwan Hamid.

**Tagline yang dikonfirmasi** — IoT & AI Enthusiast.

**Working brand statement:** Building intelligent solutions through technology and innovation. Ini adalah usulan copy, bukan klaim pencapaian.

Target pengunjung: dosen penilai, rekan akademik, calon recruiter/magang, dan calon kolaborator. Pengunjung harus dapat memahami siapa pemilik, bidang minat, karya, dan cara menghubungi dalam waktu singkat.

Karakter yang ingin dibangun: modern, engineering-oriented, sophisticated, bersih, profesional, kreatif tetapi tidak berlebihan. Isi CV harus tetap menjadi pusat perhatian; ornamen hanya mendukung komunikasi.

Gunakan Bahasa Inggris sebagai default dan sediakan Bahasa Indonesia melalui tombol globe di navbar. Pilihan bahasa disimpan tersendiri dari preferensi tema. Konten Bahasa Indonesia berasal dari field opsional di Decap. Field yang kosong memakai isi aslinya, sedangkan nama resmi, aset, tautan, tanggal, dan identitas entri dibagi antarbahasa.

---

## 4. Design system (baseline visual)

### 4.1 Arah desain

**Immersive Interactive Engineering & Technology Portfolio** mengikuti mockup yang disetujui pemilik. Potret asli berwarna, torus 3D, timeline horizontal, carousel, kredensial berpasangan dan penutup atmosferik menjadi acuan implementasi. [Mockup](docs/references/approved-design-reference.png) · [Sistem desain](docs/DESIGN_SYSTEM.md)

Gabungkan hierarki tipografi editorial, split hero, grid asimetris, komposisi kartu beragam, dan visual proyek yang besar. Website harus terasa seperti portofolio personal, bukan dashboard admin atau template SaaS yang dipenuhi kartu identik.

Gunakan latar gelap sebagai default pada kunjungan pertama. Sediakan light mode yang dirancang dengan baik. Preferensi pengunjung disimpan secara lokal.

### 4.2 Design tokens

| Token | Dark | Light | Fungsi |
|---|---|---|---|
| `--bg` | `#0B1120` | `#F2F6F8` | Latar utama |
| `--surface` | `#151E2E` | `#FFFFFF` | Permukaan konten |
| `--primary` | `#3B82F6` | `#2563EB` | Identitas biru |
| `--accent` | `#22D3EE` | `#0E7490` | Aksen teknis dan fokus |
| `--text` | `#F1F5F9` | `#0F172A` | Teks utama |
| `--muted` | `#A5B3C8` | `#475569` | Teks pendukung |
| `--border` | `#294355` | `#BCCADD` | Garis pemisah |
| `--coral` | `#FF5C5C` | `#FF5C5C` | Detail grafis |
| `--coral-ink` | `#FF8B86` | `#A52F35` | Bingkai dan penanda |

CSS custom properties menyimpan palet. Tombol hero memakai cyan atau teal sesuai tema. Contact memakai lapisan kontur. Kontras ditargetkan 4,5:1 untuk teks normal dan 3:1 untuk teks besar. [Spesifikasi palet](docs/DESIGN_SYSTEM.md)

### 4.3 Tipografi

- Heading: **Space Grotesk**; fallback `system-ui, sans-serif`.
- Body: **Inter**; fallback `system-ui, sans-serif`.
- Nama hero berskala fluid hingga sekitar 118 px di desktop. CSS menyesuaikan ukuran dan pemenggalan baris pada layar sempit.
- Judul section berskala fluid sekitar 32–52 px. Isi 16–18 px dan caption 12–14 px.
- Body line-height sekitar 1.6; heading lebih rapat sekitar 1.1–1.25.
- Gunakan satu H1 (nama/profil), H2 per section, H3 untuk subbagian/kartu. Jangan menggunakan heading hanya sebagai dekorasi.
- Gunakan font yang lisensinya mengizinkan penggunaan web. Self-host bila praktis; sediakan fallback dan `font-display: swap` jika relevan.

Angka ukuran merupakan pedoman implementasi, bukan batas kaku yang mengalahkan keterbacaan.

### 4.4 Layout, spacing, bentuk

- Max content width sekitar 1280 px, terpusat; padding horizontal responsif (sekitar 16–20 px mobile, 24–40 px desktop).
- Gunakan CSS Grid/Flexbox; desktop menggunakan konsep grid 12 kolom bila membantu.
- Spacing konsisten berbasis 4/8 px. Contoh: 8, 16, 24, 32, 48, 64, 96 px.
- Section memakai padding vertikal sekitar 30–52 px per sisi dan pemisah horizontal.
- Bingkai teknis memakai sudut 0–12 px. Gunakan garis dan bidang yang membedakan timeline, karya, dan penutup.
- Thin borders, subtle shadows, background grid halus dan radial gradient yang tidak mengganggu teks.
- Jangan membuat seluruh section menjadi kotak besar identik; selingi area terbuka, timeline, dan project showcase.
- Gunakan ikon Lucide dengan ukuran dan stroke yang konsisten. Ikon dekoratif tidak perlu dibaca screen reader.

### 4.5 Elemen visual khas

1. Monogram `NH.` sebagai identitas navbar/footer (dapat diganti logo pribadi jika tersedia).
2. Hero dengan tipografi dominan dan potret berbingkai modern.
3. Decorative grid/circuit-inspired lines/orbital shapes yang subtil; tidak perlu Three.js atau video background.
4. Gunakan judul section langsung dan label singkat. Seluruh section tampil tanpa nomor dekoratif.
5. Featured project besar dengan mockup/dashboard/visual karya asli.
6. Skill tags dan ikon berdasarkan kategori, bukan grafik persentase kemampuan tanpa bukti.
7. Timeline untuk pendidikan dan pengalaman.
8. Contact section dengan CTA yang jelas dan komposisi penutup yang kuat.

### 4.6 Hal yang harus dihindari

Neon berlebihan, glassmorphism di semua elemen, gradient agresif, animasi persisten tanpa kontrol jeda, typing effect yang memperlambat informasi, parallax berat, layout monoton, stock photos yang diklaim sebagai dokumentasi asli, foto profil palsu, fake achievement, fake statistic, progress bar persentase skill tanpa dasar, serta dark mode yang sulit dibaca.

---

## 5. Information architecture dan wireframe

### 5.1 Struktur halaman

Single-page portfolio di `/` dengan dialog detail proyek, sertifikat, dan hobi bila tersedia. Gunakan anchor section ID yang stabil. Editor CMS di `/admin/` menggunakan halaman statis terpisah. React Router tidak diperlukan untuk versi dasar.

```text
Navbar (sticky/floating)
  #home          Hero / Personal Profile
  #about         About Me
  #education     Education
  #skills        Skills
  #experience    Experience
  #projects      Featured Projects
  #certificates  Certificates
  #achievements  Achievements, opsional jika aktif dan ada entri terlihat
  #hobbies       Beyond Engineering, opsional jika ada entri terlihat
  #contact       Contact
Footer
```

Menu desktop tidak harus memuat seluruh anchor bila menjadi terlalu padat. Baseline menu ringkas: Home, About, Skills, Experience, Projects, Contact; Education dan Certificates dapat diakses melalui menu yang sesuai atau footer. Peta section bergaya PCB memakai anchor yang sama dengan navbar. Node mengikuti section wajib dan section opsional yang dirender dari CMS. Navbar dan peta berbagi indikator section aktif. Ponsel mendapat kontrol Section map dengan tujuan berlabel. Gunakan offset gulir agar heading tetap tampak di bawah navbar.

### 5.2 Wireframe desktop awal (historis)

Acuan komposisi aktif ialah [mockup 5.1R](docs/references/approved-design-reference.png). Wireframe awal di bawah mendokumentasikan perencanaan terdahulu.

```text
+-------------------------------------------------------------------+
| NH.    Home  About  Skills  Experience  Projects  Contact   Theme |
+-------------------------------------------------------------------+
| HELLO, I'M                      |                                 |
| Nirwan Hamid.                   |     Portrait with technical     |
| IoT & AI Enthusiast             |     framing / subtle grid       |
| Short introduction              |                                 |
| [Explore Projects] [Download CV]|                                 |
| GitHub   LinkedIn   Email       |                                 |
+-------------------------------------------------------------------+
| IoT interest        | AI interest          | Telecommunication  |
+-------------------------------------------------------------------+
| ABOUT ME — asymmetric bento     | Interests / Career Goals        |
| Personal introduction           | Characteristics / Focus         |
+-------------------------------------------------------------------+
| EDUCATION — timeline                                             |
+-------------------------------------------------------------------+
| SKILLS — grouped technical toolkit + soft skills                 |
+-------------------------------------------------------------------+
| EXPERIENCE — role / period / contributions timeline               |
+-------------------------------------------------------------------+
| SELECTED PROJECTS              All / IoT / AI-ML / Networking    |
| +-----------------------------+--------------------------------+ |
| | AIGENTA — Featured cover    | Summary / status / stack / CTA | |
| +-----------------------------+--------------------------------+ |
| | AI Case Challenge          | Additional real projects later | |
| +----------------------------+--------------------------------+ |
+-------------------------------------------------------------------+
| CERTIFICATES — verified certificate gallery / honest empty state  |
+-------------------------------------------------------------------+
| CONTACT — Let's connect.       Email / GitHub / LinkedIn          |
+-------------------------------------------------------------------+
| NH.    Copyright / Navigation / Back to top                      |
+-------------------------------------------------------------------+
```

Wireframe ini merupakan pedoman komposisi, bukan mockup piksel final. Jangan menambahkan kartu proyek palsu untuk memenuhi ruang kosong. Pada mobile, gunakan urutan baca yang logis, hero stacked, kartu 1–2 kolom sesuai lebar, dan timeline satu kolom.

### 5.3 Spesifikasi per section

| Section | Isi dan visual | Perilaku |
|---|---|---|
| Navbar | Monogram NH., menu ringkas, theme toggle; floating/sticky dengan border halus | Active section, anchor scroll, hamburger mobile, menutup menu setelah memilih |
| Hero | Greeting, nama, tagline, deskripsi, potret, CTA, social links, dan daftar area minat dari CMS | Explore My Work menuju #projects; Download CV hanya aktif jika PDF tersedia; social links valid |
| About | Judul dan lanskap, narasi utama, Areas of Focus, dan panel Career Goals | Micro-interaction ringan; tidak semua kartu harus dapat diklik |
| Education | Institusi, program studi, periode, deskripsi; timeline horizontal responsif dan vertikal di ponsel | Urutan kronologis konsisten, keterbacaan mobile |
| Skills | Programming, IoT/Embedded, AI/ML, Networking, Engineering Tools, Soft Skills; hanya skill yang dikonfirmasi | Tag/ikon; tanpa persentase penguasaan palsu |
| Experience | Organisasi/perusahaan, jabatan, periode, kontribusi; timeline | Informasi nyata, deskripsi berorientasi kontribusi |
| Projects | Featured project AIGENTA, AI Case Challenge, dan proyek tambahan nyata; cover, kategori, status, stack, ringkasan | Filter kategori, carousel, pemilih proyek, keyboard, drag/swipe dan detail modal |
| Certificates | Cover dengan proporsi utuh, judul lengkap, dan metadata ringkas dalam grid kartu seragam | Detail, gambar, dan tautan yang tersedia di preview; empty state jika koleksi kosong |
| Contact | Email profesional, GitHub, LinkedIn; CTA penutup | Copy email + feedback, link valid; tidak memerlukan form/backend |
| Footer | Monogram, copyright, shortcut link, back-to-top | Navigasi dan kembali ke awal |

Jika diaktifkan melalui Site Settings dan punya entri yang terlihat, Achievements ditampilkan sebelum Contact. Semua section tugas tetap dapat ditemukan. Certificates menggunakan empty state jika belum tersedia.

Hero dan Projects menjadi dua highlight visual. Education dan Experience harus tetap mudah dibaca tanpa animasi atau dekorasi yang mengaburkan kronologi.

---

## 6. Interaktivitas, animasi, dan aksesibilitas

### 6.1 Fitur baseline dan kriteria perilaku

| Fitur | Implementasi yang direncanakan | Kriteria berhasil |
|---|---|---|
| Theme toggle | React state + CSS variables + localStorage | Dark/light berubah konsisten dan preferensi bertahan setelah refresh; fallback jika storage gagal |
| Smooth scroll | Anchor + CSS/JS seperlunya | Tujuan tepat, navbar tidak menutup heading; reduced motion dihormati |
| Active navigation | IntersectionObserver atau teknik yang setara | Menu mengikuti section aktif; tidak berkedip ketika scroll |
| Mobile menu | Tombol hamburger dengan state | Terbuka/tertutup, dapat digunakan dengan keyboard, menutup setelah memilih link |
| Project filtering | Filter berdasarkan kategori dari data | All menampilkan semua; kategori menampilkan proyek yang sesuai; tidak ada kategori kosong yang membingungkan |
| Project modal | Dialog accessible, data proyek, gallery jika tersedia | Open/close, Escape, fokus kembali, background scroll lock, muat pada mobile |
| Certificate preview | Modal/lightbox untuk sertifikat aktual | Gambar dapat dibaca; close/Escape berfungsi |
| Download CV | Link aset PDF lokal valid | Mengunduh/membuka CV yang disanitasi; jangan membuat link palsu |
| Copy email | Clipboard API + handling kegagalan | Feedback sukses hanya setelah penyalinan berhasil; fallback pesan yang jelas |
| Scroll progress | Progress berdasarkan posisi scroll | Nilai sesuai panjang halaman; tidak mengganggu navbar |
| Back to top | Tombol/link saat relevan | Kembali ke atas, dapat diakses keyboard |
| Scroll reveal | Motion / IntersectionObserver | Konten tidak hilang jika animasi dinonaktifkan atau gagal |

Untuk proyek lintas kategori (contoh AIGENTA), gunakan array kategori seperti `['IoT', 'AI / ML']`. Filter dibentuk dari data yang nyata. Networking tidak perlu ditampilkan sebagai filter jika belum ada proyek dalam kategori tersebut.

### 6.2 Aturan motion

- Library: `motion`, import React dari `motion/react` sesuai versi yang dipasang.
- Hero entrance berupa opacity dan translate pendek; stagger secukupnya.
- Scroll reveal satu kali per area bila sesuai.
- Hover berupa lift kecil, perubahan border atau ikon; jangan bergantung pada hover untuk membuka konten pada mobile.
- Durasi awal 150–250 ms untuk micro-interactions, 300–600 ms untuk reveal/modal; sesuaikan secara proporsional.
- Tidak menggunakan loop berat atau animasi yang memicu layout shift.
- Hormati `prefers-reduced-motion`. Semua konten dan fungsi tetap dapat digunakan tanpa animasi.

### 6.3 Aksesibilitas

Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link bila sesuai, focus-visible yang jelas, alt text bermakna pada foto/proyek/sertifikat, label tombol ikon, heading hierarchy, keyboard navigation, dialog dengan nama yang dapat diakses, focus management, Escape, target sentuh memadai (sekitar 44 px bila memungkinkan), kontras warna yang teruji, dan tidak mengandalkan warna saja untuk status. Jangan menghapus outline fokus tanpa pengganti.

---

## 7. Teknologi dan arsitektur kode

| Komponen | Pilihan |
|---|---|
| IDE utama | Visual Studio Code |
| Coding agent utama | OpenAI Codex extension |
| Coding agent cadangan | Google Antigravity Desktop |
| Runtime/tooling | Node.js LTS kompatibel, npm |
| UI | React + Vite + JavaScript JSX |
| Markup | Semantic HTML5 melalui JSX |
| Styling | Custom CSS3, CSS variables, Grid/Flexbox |
| Icon | lucide-react |
| Animation | motion |
| Lint | ESLint dari template Vite atau konfigurasi kompatibel |
| Testing | Playwright bila tersedia; Chrome DevTools/manual sebagai alternatif |
| Version control | Git |
| Repository | GitHub Public untuk source, konten JSON publik, dan media yang disetujui |
| CMS | Decap CMS di `/admin/` |
| Autentikasi editorial | Decap Turbo sebagai pilihan produksi, bergantung pada verifikasi akun, paket, izin, dan origin |
| Hosting | Vercel untuk portofolio dan editor statis. Git integration membangun ulang situs dari branch produksi. |

Baseline front-end tetap menggunakan JavaScript JSX dan custom CSS. Pemakaian TypeScript, Tailwind, Next.js, database, backend kustom, dan layanan berbayar memerlukan persetujuan. Gunakan versi package yang kompatibel dengan environment dan simpan `package-lock.json`. Build publik tidak membutuhkan kredensial CMS atau environment variable rahasia.

### 7.1 Struktur folder target

```text
personal-digital-cv/
├── AGENTS.md                       # Instruksi persisten agent
├── PORTFOLIO_MASTER_CONTEXT.md     # Dokumen ini, sumber utama
├── PROGRESS.md                     # Status, checkpoint, handover
├── README.md
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js                # Sesuai versi tooling
├── playwright.config.js            # Jika automated testing dipasang
├── docs/
│   ├── DESIGN_SYSTEM.md            # Ringkasan turunan dari master
│   ├── IMPLEMENTATION_PLAN.md      # Task checklist aktual
│   ├── CONTENT_GUIDE.md            # Panduan pengisian dan publikasi konten
│   ├── CMS_ARCHITECTURE.md         # Spesifikasi turunan untuk CMS
│   └── TEST_REPORT.md              # Hasil pengujian aktual
├── public/
│   ├── admin/                     # Editor dan config.yml, target Milestone 2
│   ├── uploads/                   # Media yang diunggah melalui CMS
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile.webp
│   │   ├── projects/
│   │   └── certificates/
│   └── documents/
│       └── CV-Nirwan-Hamid.pdf     # Jika tersedia dan aman
├── src/
│   ├── components/                 # Navbar, SectionHeading, Dialog, Toast, dll.
│   ├── sections/                   # Hero, About, Education, Skills, dll.
│   ├── content/
│   │   ├── profile.json, about.json, contact.json, settings.json, cv.json
│   │   └── education/, skills/, experience/, projects/, certificates/, achievements/
│   ├── data/
│   │   └── portfolio.js            # Loader dan normalisasi konten publik
│   ├── hooks/                      # Theme, active section, dll. jika diperlukan
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
└── tests/                          # Jika automated testing dipasang
```

Nama file komponen dan pembagian CSS dapat disesuaikan tanpa mengubah arsitektur utama. Hindari abstraksi berlebihan. Master ini menggantikan kebutuhan `PROJECT_CONTEXT.md` terpisah; apabila agent sudah membuat file tersebut, ubah menjadi pointer/ringkasan yang merujuk master, bukan sumber keputusan kedua.


### 7.2 Aturan komponen dan data

- `App.jsx` mengatur komposisi section. Gunakan ulang komponen kartu, timeline, daftar, empty state, dan dialog jika perilakunya sama. State UI tetap lokal untuk tema, modal, filter, menu, dan toast.
- **Superseded sejak v1.1:** pengisian konten portofolio secara manual di `src/data/portfolio.js`. JSON dalam `src/content/` kini menjadi sumber konten publik, dikelola pemilik melalui Decap setelah CMS tersedia. `portfolio.js` berfungsi sebagai loader dan lapisan normalisasi untuk React.
- Gunakan impor JSON untuk singleton dan `import.meta.glob` untuk entri folder. Entri baru masuk build berikutnya melalui pola glob tanpa perubahan kode. Beri setiap entri ID stabil dari nama file, urutkan berdasarkan `order` lalu ID, dan sembunyikan entri dengan `visible: false`.
- Validasi field, URL, tanggal, dan media di batas data. Gunakan teks aman di React dan fallback untuk field/aset opsional. Jaga dimensi gambar untuk mengurangi layout shift dan lakukan lazy loading gambar di bawah fold. Jika potret hero menjadi LCP, muat tanpa lazy loading.
- Bentuk grup skill dan filter proyek dari data yang tampil. Untuk Projects, turunkan kartu, detail dialog, featured showcase, dan filter dari entri yang sama. Pertahankan AIGENTA sebagai featured utama dalam konten yang disetujui pemilik.
- Semua file yang masuk repository Public harus layak dibaca publik, termasuk entri tersembunyi, aset yang belum ditautkan, branch, dan riwayat. Simpan materi mentah serta data sensitif di luar repository.

### 7.3 Model konten dan pengelolaan CMS

Decap menggunakan file collections untuk Profile, About, Contact, CV Document, dan Site Settings. Education, Skills, Experience, Projects, Certificates, dan Achievements menggunakan folder collections dengan satu file JSON per entri. Kontrak field, tipe, nilai default, dan batasan koleksi dirinci dalam [CMS Architecture](docs/CMS_ARCHITECTURE.md) sebagai turunan bagian ini.

Pemilik dapat menambah, mengubah, menghapus, mengurutkan, dan memperbarui konten rutin dari browser. Kategori skill dan proyek berasal dari konten. Site Settings hanya dapat mengatur visibilitas section opsional. Section tugas dan anchor tetap tersedia bersama empty state yang sesuai. Tombol CV memerlukan PDF publik yang valid dan pengaturan unduhan aktif.

### 7.4 Alur editor dan publikasi

Editor dan portofolio menggunakan situs Vercel yang sama. Editor menulis JSON dan media yang telah disetujui ke repository GitHub Public. Publikasi ke branch produksi memicu build dan deployment melalui integrasi Vercel. Gunakan Decap Proxy di loopback untuk pengujian lokal sebelum konfigurasi produksi. Decap Turbo adalah pilihan utama untuk autentikasi produksi, sesuai ketersediaan, paket yang disetujui, koneksi repository, akses editor, dan origin admin. Persetujuan diperlukan sebelum membuat akun, memasang integrasi eksternal, mengatur OAuth, atau mengaktifkan layanan berbayar. Rujuk [konfigurasi Decap](https://decapcms.org/docs/configuration-options/), [Decap Turbo](https://decapcms.org/docs/turbo-connecting-a-site/), dan [integrasi Git Vercel](https://vercel.com/docs/git).

---

## 8. Konten pribadi dan aset proyek

### 8.1 Data awal yang dapat digunakan

| Informasi | Keterangan / status |
|---|---|
| Nama | Nirwan Hamid |
| Arah personal branding | IoT, AI, telekomunikasi, dan engineering technology. Empat minat dan pengantar awal telah disetujui untuk digunakan. |
| Proyek utama | AIGENTA — AIoT Smart Irrigation System, masih dalam pengembangan |
| Proyek tambahan | AI Case Challenge — Machine Learning Project |
| Pendidikan, periode, pengalaman, skill spesifik | Entri lokal sudah ada. Pemilik masih perlu mengonfirmasi fakta dan mengoreksi data uji. |
| Sertifikat | Entri lokal dan preview tersedia. Verifikasi kredensial serta izin publikasi tetap diperlukan. |
| Foto, email, LinkedIn, GitHub, CV PDF | Foto, email, dan PDF sudah tersimpan lokal. Konfirmasi izin penggunaan aset tetap tertunda. Field tautan sosial masih kosong saat QA Milestone 5. |

### 8.2 Featured project: AIGENTA

AIGENTA adalah proyek tugas akhir mengenai sistem irigasi pintar berbasis AIoT-Agent, yang dirancang untuk memantau parameter tanah, mengendalikan pompa air, dan menyediakan asisten AI interaktif. Status publik yang direncanakan: **In Development**. Jangan menyatakan perangkat sudah terpasang, beroperasi, atau telah lulus pengujian jika belum ada bukti.

Ringkasan case study yang boleh dikembangkan setelah dikonfirmasi:

- Problem: irigasi konvensional kurang efisien ketika data tanah tidak memadai.
- Proposed solution: integrasi monitoring IoT, pengendalian irigasi, dan Agentic AI.
- Planned capabilities: pemantauan parameter tanah, dashboard, pengendalian pompa melalui penjadwalan/manual/AI, dan asisten AI.
- Visual yang disarankan: mockup dashboard, rancangan perangkat, diagram arsitektur, poster, atau foto prototipe jika telah tersedia.
- Teknologi kandidat sesuai konteks tugas akhir: ESP32-S3, sensor tanah, web dashboard, Gemini, dan RAG. Periksa kembali teknologi aktual sebelum menulis stack final; bedakan yang dirancang dan yang sudah digunakan.
- Kontribusi pribadi, tautan repo, hasil pengujian, dan dokumentasi final: harus dikonfirmasi.
- Mockup dan data dummy harus diberi label sebagai ilustrasi/rancangan, bukan hasil pengukuran nyata.

Jangan menyalin seluruh proposal tugas akhir ke website publik. Gunakan ringkasan case study yang telah diizinkan dan aset yang aman. Jangan membuka kredensial, skema jaringan privat, atau informasi instansi yang tidak boleh dipublikasikan.

### 8.3 Proyek tambahan: AI Case Challenge

Proyek akademik yang berkaitan dengan analisis dataset, implementasi model machine learning, dan evaluasi hasil. Gunakan visual hasil eksperimen, grafik evaluasi, atau screenshot yang berasal dari proyek tersebut. Model, dataset, metrik, hasil, status penyelesaian, dan kontribusi pribadi harus sesuai dokumen asli dan dikonfirmasi sebelum ditampilkan. Jangan mengarang akurasi, ukuran dataset, atau dampak bisnis.

### 8.4 Checklist konten yang harus diberikan pemilik

- [ ] Foto profesional yang boleh dipublikasikan.
- [ ] Tagline, deskripsi singkat, dan tujuan karier.
- [ ] Bahasa final website (Indonesia atau Inggris).
- [ ] Institusi pendidikan, program studi, dan periode.
- [ ] Technical skills aktual (misalnya programming, IoT, AI/ML, networking, engineering tools jika relevan).
- [ ] Soft skills aktual.
- [ ] Pengalaman organisasi, kepanitiaan, kerja/magang, periode, peran, kontribusi.
- [ ] Aset AIGENTA beserta keterangan status dan peran.
- [ ] Aset AI Case Challenge beserta informasi dataset/model/hasil yang boleh dipublikasikan.
- [ ] Proyek tambahan apabila ada.
- [ ] Sertifikat yang boleh ditampilkan (hapus/redaksi informasi sensitif bila perlu).
- [ ] Email profesional dan URL GitHub/LinkedIn yang valid.
- [ ] CV PDF versi publik tanpa data sensitif, jika tersedia.

Siapkan `CONTENT_DATA.md` secara lokal di luar repository atau di lokasi yang diabaikan Git. Setelah disanitasi dan diizinkan untuk publikasi, masukkan data melalui Decap CMS. Seed awal dan uji lokal dapat menggunakan JSON di `src/content/` sesuai skema. `src/data/portfolio.js` memuat dan menormalisasi JSON tersebut.

### 8.5 Template isi `CONTENT_DATA.md` (lokal, bukan untuk publikasi)

```markdown
# Public Portfolio Content

## Profile
- Name: Nirwan Hamid
- Tagline:
- Summary:
- Public location (optional, city only):
- Portrait filename:

## About
- Background:
- Interests:
- Characteristics:
- Career goals:

## Education (repeat per item)
- Institution:
- Program:
- Period:
- Description:

## Skills
- Programming:
- IoT and embedded systems:
- AI / ML:
- Networking:
- Engineering tools:
- Soft skills:

## Experience (repeat per item)
- Organization:
- Role:
- Period:
- Contributions:

## Project (repeat per item)
- Title:
- Categories:
- Status:
- Summary:
- Problem / background:
- Objectives:
- Personal contribution:
- Actual or planned tech stack (distinguish):
- Results (if verified):
- Cover image:
- Gallery images:
- Public links (optional):

## Certificate (repeat per item)
- Name:
- Issuer:
- Year:
- Public-safe image filename:
- Public verification link (optional):

## Contact
- Professional email:
- GitHub URL:
- LinkedIn URL:
- CV PDF filename:
```

### 8.6 Aset visual

CMS menempatkan media yang disetujui di `public/uploads/` dan menyimpan URL berawalan `/uploads/` di JSON. Gambar dan PDF yang sebelumnya disiapkan secara manual dapat tetap memakai path publik yang valid. Contoh struktur di bawah menggambarkan opsi penempatan manual. Lihat [CMS Architecture](docs/CMS_ARCHITECTURE.md) untuk pemetaan dan validasi upload.

Simpan file dengan nama lowercase, tanpa spasi, dan format efisien (WebP/JPEG/PNG sesuai kebutuhan; SVG untuk dekorasi orisinal). Contoh:

```text
public/images/profile.webp
public/images/projects/aigenta-cover.webp
public/images/projects/aigenta-dashboard.webp
public/images/projects/aigenta-architecture.webp
public/images/projects/ai-case-cover.webp
public/images/projects/ai-case-result.webp
public/images/certificates/certificate-01.webp
public/documents/CV-Nirwan-Hamid.pdf
```

File di atas adalah contoh nama, bukan pernyataan bahwa aset sudah ada. Jangan membuat referensi ke file yang tidak tersedia. Gunakan placeholder lokal (misalnya SVG abstrak dengan label) selama development. Hindari menggunakan stock photo sebagai pengganti dokumentasi karya tanpa keterangan. Hapus metadata lokasi/foto dan informasi identitas yang tidak ingin dipublikasikan; periksa kembali isi PDF dan sertifikat. Semua file di `public/` dapat diakses publik setelah deployment.

---

## 9. Workflow AI Coding Agent dan manajemen kuota

### 9.1 Strategi agent

Codex di VS Code direncanakan sebagai primary agent. Antigravity Desktop adalah backup bila kuota/akses Codex terhambat atau bila dibutuhkan pemeriksaan visual dengan browser yang didukung. Keduanya bekerja pada **folder proyek lokal yang sama secara bergantian**, bukan membuat dua proyek terpisah.

Jangan menjalankan kedua agent untuk mengedit file yang sama secara bersamaan. Simpan checkpoint Git dan perbarui `PROGRESS.md` sebelum handover. Jangan mengandalkan percakapan agent sebagai penyimpan konteks utama.

Pemilik mengelola konten rutin lewat browser setelah CMS aktif. Agent digunakan untuk pengembangan kode, perubahan skema, dan perbaikan terarah.

Jumlah prompt bukan ukuran pasti penggunaan kuota. Konsumsi bergantung pada model, panjang konteks, kompleksitas pekerjaan, eksekusi tools, dan batas akun. Tidak ada jaminan lima prompt cukup sampai deployment. Pantau kuota aktual dan gunakan prompt kecil yang spesifik ketika diperlukan. Gunakan reasoning lebih tinggi hanya untuk tugas yang membutuhkannya; revisi teks/CSS sederhana tidak perlu audit seluruh codebase.

### 9.2 Aturan kerja persisten: `AGENTS.md`

Buat `AGENTS.md` di root repository pada awal pekerjaan. Isi minimal berikut dapat disalin. File master ini menjadi sumber desain; AGENTS.md adalah aturan perilaku agent, bukan sumber desain baru.

```markdown
# Agent Instructions — Personal Digital CV

## Source of truth
- Read PORTFOLIO_MASTER_CONTEXT.md before implementing a new milestone.
- Read PROGRESS.md and inspect the existing code before making changes.
- Follow the latest explicit owner decisions and task requirements.
- Do not silently change the approved visual direction, stack, content architecture, or feature scope.
- Treat unconfirmed personal data as missing; never fabricate it.

## Development
- Use React + Vite + JSX, semantic HTML, custom CSS, Lucide React, and Motion.
- Treat src/content/ JSON as the source of approved public content. Use src/data/portfolio.js for loading and normalization, and Decap CMS for routine editing.
- Preserve working components and features; prefer targeted edits over rewriting.
- Use shared CSS tokens and responsive layouts; preserve dark and light mode.
- Keep accessibility and reduced motion support.
- Add dependencies only when needed. Obtain explicit owner approval before adding a custom backend, connecting an external integration, or enabling a paid service.

## Quality and safety
- Run npm run lint and npm run build when relevant.
- Use Playwright or available browser tools for visual and functional verification.
- Do not claim a test passed unless it was actually executed.
- Never expose credentials, NIM, private documents, or sensitive personal information. Treat all tracked content, hidden entries, uploads, branches, and history as public.
- Do not push, publish, delete files, or perform destructive Git operations without owner approval.
- Do not overwrite unrelated user changes.

## Handover
- Update PROGRESS.md after meaningful changes.
- Record changed files, test results, pending issues, and the next task.
- Report actual limitations, failed tests, and unresolved decisions.
- Stop at each milestone gate and wait for the owner before proceeding.
- Keep the response focused; avoid reprinting the entire project context.
```

Jika menggunakan Antigravity, instruksikan agent untuk membaca `AGENTS.md` secara eksplisit; bila perlu buat project rule singkat yang merujuk kedua file ini. Jangan menggandakan keseluruhan isi master di berbagai file yang rawan bertentangan.

### 9.3 Template `PROGRESS.md`

```markdown
# Project Progress

- Last updated:
- Active milestone: 1 / 2 / 3 / 4 / 5
- Agent used:
- Git checkpoint (commit hash, if available):

## Completed
- ...

## In progress
- ...

## Pending / blockers
- ...

## Owner-approved decisions or changes
- Date | Decision | Reason | Owner approval

## Changed files
- Path | Change summary

## Verification
- Command/test | Actual result | Pass / Fail / Not run / Blocked

## Next action
- ...
```

Setiap perubahan baseline yang disetujui harus dicatat dalam changelog master (Bagian 14), bukan hanya pada chat. Jangan menyimpan informasi pribadi sensitif di catatan progres yang nantinya dipublikasikan.

### 9.4 Checkpoint Git

Sebelum commit, periksa perubahan dan file yang akan dipublikasikan. Jangan memasukkan data pribadi mentah, private assets, `.env`, `node_modules`, output build, atau screenshot yang memuat informasi sensitif. Memasukkan file ke `.gitignore` tidak otomatis menghapus file yang sudah terlacak dalam riwayat Git.

```bash
git status
git diff
git add .
git diff --cached --stat
# Inspect staged content as needed before committing.
git commit -m "Complete milestone 1: project foundation"
```

Contoh checkpoint lain:

- `Build complete portfolio layout and interactions`
- `Refine visual design and responsive layouts`
- `Integrate verified personal portfolio content`
- `Complete QA and deployment documentation`

Jika terdapat perubahan manual oleh pemilik, agent tidak boleh mereset atau menimpanya. Review diff sebelum menerima revisi yang besar.

---

## 10. Roadmap pengembangan

Lima milestone awal mencakup fondasi hingga QA lokal dan persiapan deployment. Setelah Milestone 5, pemilik menetapkan peningkatan visual dan personalisasi, regresi akhir beserta review pemilik, lalu publikasi. Gunakan hasil dan source dari milestone terdahulu sebagai acuan untuk melanjutkan.

| Milestone | Fokus | Output utama | Gate |
|---|---|---|---|
| 1 | Foundation & Planning, termasuk revisi 1.1 | Fondasi React/Vite, dokumentasi, JSON awal, kontrak CMS dan rencana autentikasi | Build dan smoke test berjalan. Pemilik meninjau rancangan CMS sebelum Prompt 2. |
| 2 | Complete Website Development | Seluruh section dan interaksi, loader JSON, konfigurasi Decap lokal, koleksi dan media | UI menerima entri baru dan filter dinamis. CRUD, urutan, visibilitas, serta upload dapat diuji di localhost. |
| 3 | Visual Refinement & Responsive | Refinement berbasis screenshot dan layout dengan kondisi data CMS yang beragam | Review visual tahap ini dan uji navigasi mobile, kartu, dialog, serta empty state. |
| 4 | Personal Content Integration | Data, foto, karya, sertifikat, kontak, dan PDF terverifikasi melalui CMS lokal atau seed awal | Pemilik mengonfirmasi fakta dan izin. Penyuntingan dan pembaruan aset dapat dilakukan dari editor lokal. |
| 5 | Final QA & Deployment Preparation | QA website dan CMS lokal, laporan, README, checklist akun GitHub/Vercel/Turbo | Hasil QA lokal serta temuan konten dan privasi tercatat. |
| 5.1 | Premium Visual Enhancement & Personalization | Peningkatan art direction, kualitas layout dan interaksi, serta Hobbies & Interests melalui CMS | Tampilan dan fitur baru tersedia untuk review lokal dalam dua tema, pada layar kecil dan besar, dengan variasi data CMS. |
| 5.1R | Reference-driven visual redesign | Potret warna, torus interaktif, gelombang dan carousel | Pengujian lokal dan review pemilik sebelum 5.2. |
| 5.1R.1 | Advanced Visual Polishing & Motion Enhancement, termasuk revisi terarah setelah handover | Toolkit interaktif, timeline, thumbnail, lanskap, About, galeri sertifikat dan peta section PCB | Review tiga revisi pada build lokal sebelum 5.2. |
| 5.2 | Final Regression Testing & Owner Review | Regresi website dan CMS terbaru, audit materi publik, dan review pemilik | Pemilik menyetujui tampilan final. Penghalang konten dan privasi diselesaikan sebelum publikasi. |
| Final | GitHub Publication & Vercel Deployment | Repository GitHub Public, deployment Vercel, dan verifikasi alur Decap Turbo | Izin publikasi eksplisit dari pemilik, lalu uji akses publik, otorisasi CMS, dan publish hingga perubahan tampil di Vercel. |

Checkpoint pasca-Milestone 5 tersimpan di [SESSION_HANDOVER.md](SESSION_HANDOVER.md). Persetujuan untuk melanjutkan pengembangan atau review visual pada tahap sebelumnya belum mencakup persetujuan visual final maupun izin publikasi.

### 10.1 Persiapan lokal (sebelum milestone 1)

Sumber daya yang telah dimiliki pemilik: Antigravity Desktop, Node.js, Git, Google Chrome. VS Code + ekstensi Codex merupakan pilihan workflow terbaru; pastikan ekstensi resmi sudah terpasang dan login/akses akun tersedia sebelum memulai. Jangan mengasumsikan kuota tertentu.

1. Buat folder lokal `personal-digital-cv` dan buka melalui VS Code (File > Open Folder).
2. Letakkan file `PORTFOLIO_MASTER_CONTEXT.md` ini di root folder. Jangan meletakkannya di `public/`.
3. Buka terminal dan verifikasi:

```bash
node -v
npm -v
git --version
```

4. Buka panel Codex dan gunakan workspace yang sama. Agent harus meminta/menunggu persetujuan yang diperlukan untuk eksekusi di luar izin lingkungan.
5. Gunakan master prompt 1 di bawah. Jika agent tidak bisa menjalankan npm karena environment/izin, jalankan perintah yang telah diperiksa secara manual.

Catatan: template Vite pada direktori yang sudah berisi file master dapat meminta pilihan karena folder tidak kosong. Jangan memilih penghapusan file. Scaffold di direktori sementara lalu pindahkan file yang diperlukan dengan aman, atau gunakan pilihan yang mempertahankan file jika tersedia. Jangan membuat nested project yang tidak diperlukan.

### 10.2 Master Prompt 1 — Foundation & Planning

Prompt historis untuk fondasi awal v1.0. Pada workspace yang sudah memiliki fondasi, gunakan revisi di Bagian 10.2.1 sebelum melanjutkan ke Prompt 2.

```text
Act as a senior front-end engineer and UI/UX architect.

Read PORTFOLIO_MASTER_CONTEXT.md in the current workspace. It is the single source of truth for this project. Respect mandatory assignment requirements, the approved baseline, and all unconfirmed-data restrictions.

MILESTONE 1: PROJECT FOUNDATION AND PLANNING.

1. Inspect the workspace and verify Node.js, npm, Git, and existing files.
2. Initialize React + Vite with JavaScript JSX in the current project root. Preserve existing files, especially PORTFOLIO_MASTER_CONTEXT.md. Do not create an unnecessary nested project or delete existing documents.
3. Install only required compatible dependencies: lucide-react and motion. Keep ESLint configured. Do not add a backend, TypeScript, Tailwind, or paid services.
4. Prepare the folder structure described in the master, .gitignore, and a minimal React smoke-test page. Do not implement the final portfolio yet.
5. Create AGENTS.md using the master rules, PROGRESS.md using its template, docs/DESIGN_SYSTEM.md as a concise derivative, docs/IMPLEMENTATION_PLAN.md with the five milestones and acceptance gates, and docs/CONTENT_GUIDE.md. Avoid duplicating or contradicting the master context.
6. Protect private content files and sensitive data from Git from the beginning.
7. Run npm run lint and npm run build, and start the dev server if possible. Report the actual commands/results and localhost URL. Do not claim unexecuted checks passed.
8. Update PROGRESS.md and report remaining blockers. Stop after milestone 1 so I can review the foundation and design direction.

Do not push or deploy. Do not change the agreed concept. Keep your final report concise and actionable.
```

**Review setelah prompt 1:** cek folder, `package.json`, dokumen aturan, hasil lint/build, dan halaman localhost. Jika sudah benar, buat checkpoint Git lokal (jika belum diinisialisasi, jalankan `git init` setelah memeriksa `.gitignore`).

### 10.2.1 Master Prompt 1.1 — CMS Architecture Revision & Scalability

```text
Read the master, AGENTS.md, PROGRESS.md, planning docs, and existing foundation. Review Git status. Verify the official Decap docs.
Revise the approved architecture to browser-based Decap CMS, structured JSON, local proxy testing, and a conditional hosted Turbo authentication path. Preserve the visual baseline and frontend stack.
Update the master, derivative docs, roadmap, later prompts, testing, and release requirements. Keep implementation to foundation-level content wiring. Run lint and build if source changes.
Record the results and stop for owner review before Master Prompt 2.
```

### 10.3 Master Prompt 2 — Complete Website Development

```text
Act as a professional creative front-end developer and interaction designer.

Read AGENTS.md, PORTFOLIO_MASTER_CONTEXT.md, PROGRESS.md, docs/DESIGN_SYSTEM.md, and docs/CMS_ARCHITECTURE.md. Verify the owner review gate in PROGRESS.md. Continue from the existing foundation.

MILESTONE 2: COMPLETE WEBSITE DEVELOPMENT.

Implement the complete single-page Personal Digital CV & Portfolio based on the section specifications, wireframe, visual tokens, typography, and interaction requirements in the master.

- Build the floating navbar, split hero with portrait framing, three interest cards, asymmetric About bento grid, Education timeline, categorized Skills, Experience timeline, featured Projects, Certificates, Contact, and Footer.
- Use dark navy/electric blue/cyan, Space Grotesk and Inter, clean editorial composition, subtle technical decorations, varied layout, and a coherent light theme. Hero and Projects must be the visual highlights.
- Read src/content/ JSON through the centralized loader. Render projects, details, and filters from visible records and derive skill groups from content. Test new entries and categories without editing source. Use development placeholders only when clearly labeled and preserve factual accuracy.
- Implement the Decap editor at /admin/ with the documented JSON collections, field validation, and local-only proxy. Verify create, edit, delete, order, visibility, and image and PDF uploads locally. Record the selected compatible Decap versions. Defer external account setup and live authentication until approved.
- Keep mandatory sections and anchors present. Render Achievements only when enabled and populated. Apply CMS settings to generated HTML metadata for crawlers. Escape CMS text and validate URLs and asset paths.
- Set up AIGENTA as the main featured project (In Development) and AI Case Challenge as the secondary project. Use local placeholders rather than pretending stock images are original project evidence.
- Implement theme persistence, navigation and active section, responsive menu, scroll progress, project filtering, accessible detail dialog, certificate preview when data exists, copy email, CV download when actual assets are present, and back to top.
- Use Motion for subtle entrance, scroll reveal, hover, and dialog transitions. Respect reduced-motion and keyboard accessibility. All content must be usable without animation.
- Use modular components, CSS custom properties, semantic HTML, responsive grids, and valid local asset paths. Do not add unnecessary libraries.
- Implement accessible empty states for missing data, hide/disable unavailable external links, and do not show fake success notifications.

Run lint and build. Use available browser tools or Playwright to verify the public page, local editor, and a content edit through to the local render or rebuilt preview. Capture screenshots if supported and record actual results.

Update PROGRESS.md with changed files, actual verification results, and blockers. Stop after milestone 2. Do not publish the website.
```

**Review setelah prompt 2:** buka localhost di Chrome. Periksa seluruh section, konsep visual, palet, typography, dan fitur dasar. Simpan checkpoint sebelum revisi visual. Tidak perlu menunggu aset asli untuk menguji layout dan theme.

### 10.4 Master Prompt 3 — Visual Refinement & Responsive Design

```text
Act as a senior UI/UX art director and responsive web design specialist.

Read AGENTS.md, PORTFOLIO_MASTER_CONTEXT.md, PROGRESS.md, and the existing code. Preserve the working architecture and approved visual identity.

MILESTONE 3: VISUAL REFINEMENT AND RESPONSIVE DESIGN.

Do not rebuild the website from scratch. Inspect the actual rendered site through Playwright or available browser tools. If screenshots cannot be captured or inspected, explain the limitation and request manual screenshots for the affected views rather than claiming a visual review.

Refine the following aspects where necessary:
- Hero composition, portrait framing, type hierarchy, CTA hierarchy.
- Section transitions, whitespace, alignment, and asymmetric bento proportions.
- Project showcase with strong featured composition and coherent image framing.
- Icon consistency, border contrast, surface depth, subtle technical accents.
- Timeline readability, skill tags, certificate gallery, contact CTA, and empty states with varied CMS entry lengths, optional sections, and media.
- Both dark and light themes, including text contrast and focus states.
- Motion consistency and reduced-motion behavior.

Test widths 320, 360, 390, 768, 1024, 1280, 1440, and 1920 CSS px when tools allow. Prioritize 390, 768, and 1440 for visual review, then check edge cases. Avoid horizontal overflow; use intentional mobile layouts, comfortable touch targets, correct dialog sizing, and stable image proportions.

Use Playwright as a dev dependency if needed and allowed; avoid expensive repeated full-site audits for small changes. If browser setup is blocked, provide exact manual Chrome testing steps and mark those checks pending.

Perform focused changes only. Keep content architecture, palette, and key features unless the owner requests a change. Run lint and build. Record actual viewport tests and screenshots where available. Update PROGRESS.md and stop for owner review.
```

**Review setelah prompt 3:** nilai tampilan pada desktop dan smartphone. Untuk perbaikan tertentu, kirim screenshot dan prompt revisi terarah (lihat Bagian 11). Jangan lanjut ke integrasi konten jika komposisi utama belum sesuai.

### 10.5 Master Prompt 4 — Personal Content Integration

```text
Act as a careful portfolio content editor and front-end developer.

Read AGENTS.md, PORTFOLIO_MASTER_CONTEXT.md, PROGRESS.md, docs/CONTENT_GUIDE.md, and verified owner-supplied data. Inspect approved assets relevant to this milestone.

MILESTONE 4: PERSONAL CONTENT INTEGRATION.

- Enter verified owner-provided data through the local CMS. For the initial seed, JSON under src/content/ may be prepared directly against the same schemas. Keep the loader separate from personal records.
- Replace placeholders with approved images, profile information, education, skills, experience, project content, and certificates.
- Keep AIGENTA clearly labeled as In Development; distinguish planned capabilities, mockups, and dummy data from implemented features and actual measurements.
- Describe AI Case Challenge using verified model/dataset/results and the owner's actual role.
- Use a consistent language and tone according to owner preference. Do not silently decide missing factual information.
- Connect actual professional email, GitHub, LinkedIn, and public-safe CV PDF when available.
- Use honest empty states for absent certificates or other optional assets. Never fabricate or retain fake sample credentials.
- Optimize image sizes, aspect ratios, meaningful alt text, and asset paths. Check that sensitive documents, NIM, credentials, private notes, and raw content are not exposed or staged for Git.

Preserve approved visuals and interactions. Verify new content on desktop and mobile and confirm routine CMS edits in the local editor. Run lint/build and list missing content explicitly. Update PROGRESS.md and stop for owner confirmation of factual accuracy.
```

**Review setelah prompt 4:** periksa semua data sebagai pemilik CV. Uji tautan sosial dan buka PDF yang benar-benar akan dipublikasikan. Jangan menyamakan ketersediaan aset dengan izin publikasi.

### 10.6 Master Prompt 5 — Final QA & Deployment Preparation

```text
Act as a senior front-end QA engineer, accessibility reviewer, and technical documentation writer.

Read AGENTS.md, PORTFOLIO_MASTER_CONTEXT.md, PROGRESS.md, and the actual current source. Use the acceptance criteria and test matrix from the master.

MILESTONE 5: FINAL TESTING AND DEPLOYMENT PREPARATION.

1. Confirm all required CV sections, real content, and assignment requirements. Detect broken links, missing assets, fake placeholders, privacy issues, and inaccurate project claims.
2. Run npm run lint and npm run build. Test the actual production output with npm run preview.
3. Run available Playwright/browser functional tests for navigation, theme persistence, mobile menu, filters, dialogs, certificate preview, contact, PDF, and responsive behavior. Mark missing-data-dependent tests N/A with reasons.
4. Inspect console errors and failed asset requests. Test keyboard navigation, focus management, reduced-motion behavior, and color contrast where possible.
5. Evaluate performance and SEO. Use Lighthouse only if it can actually be executed. Targets are performance >=90, accessibility >=95, best practices >=90, SEO >=90, not guaranteed results. Do not invent scores.
6. Fix blocking issues with minimal changes, preserving the approved design. Avoid unnecessary dependency installation and unrelated rewrites.
7. Create docs/TEST_REPORT.md with test IDs, expected and actual results, environment, pass/fail/not-run/N/A status, evidence where available, and unresolved issues.
8. Create README.md covering overview, features, stack, setup commands, project structure, actual Vibe Coding methodology, agent(s) actually used, verified tests, screenshots if available, and deployment URL placeholder until deployed.
9. Verify .gitignore. Audit content JSON, hidden entries, media, public configuration, staged files, and relevant branches and history for sensitive material. Report issues and request approval for destructive remediation.
10. Run the local CMS test matrix, including CRUD, new skills and project categories, order, media, optional visibility, and production-format output. Record unrun tests with reasons.
11. Confirm Vercel-ready Vite output. Prepare the owner-approved GitHub, Vercel, and Decap Turbo setup and verification steps. Record production authentication, permission, and automatic deployment checks as pending until the external setup is available.

Update PROGRESS.md. Report the actual results, remaining blockers, and files changed. Do not create a remote repository, push, or deploy without owner approval. Stop for final review.
```

**Gate setelah Prompt 5** — simpan QA lokal sebagai acuan dan lanjutkan ke Milestone 5.1 pada sesi pengembangan berikutnya. Temuan konten, privasi, dan verifikasi produksi tetap tercatat. Hasil aktual ada di [laporan QA](docs/TEST_REPORT.md).

### 10.7 Milestone 5.1 — Premium Visual Enhancement & Personalization

Status — diterapkan dan menunggu persetujuan visual pemilik. QA lokal dan tautan screenshot tercatat di [PROGRESS.md](PROGRESS.md).

Implementasi memakai potret monokrom dalam bingkai SVG rangkaian, coral `#FF5C5C` untuk garis dan titik, indeks section dan proyek, timeline berbaris, etalase unggulan berskala besar, serta panel penutup biru. Motion mencakup entrance hero, jejak rangkaian satu kali, dan reveal media unggulan. Beyond Engineering berada sebelum Contact. Koleksi JSON mengelola nama/slug, ringkasan, detail, kategori, cover dan alt, galeri, ikon, urutan, serta visibilitas. [Design system](docs/DESIGN_SYSTEM.md) · [CMS](docs/CMS_ARCHITECTURE.md)

1. Gunakan tampilan aktual sebagai titik awal. Tinjau komposisi di desktop, tablet, dan ponsel dalam dark mode serta light mode. Kembangkan art direction yang lebih khas dengan hierarki visual, ritme layout, tipografi, dan cara penyajian konten yang bervariasi.
2. Prioritaskan hero dan project showcase. Perbaiki komposisi About, Education, Experience, Skills, Certificates, Contact, serta Footer dan section opsional yang aktif. Pertahankan keterbacaan dan uji konten kosong, sedikit, banyak, dan panjang.
3. Eksplorasi grafis yang relevan dengan engineering, IoT, AI, serta telecommunication. Pertimbangkan technical patterns, geometric shapes, circuit lines, network nodes, dan dekorasi sesuai isi. Gunakan Motion untuk animasi dan micro-interactions yang membantu navigasi atau pemahaman. Pertahankan akses keyboard dan reduced motion.
4. Eksplorasi merah atau coral sebagai secondary accent pada kedua tema. Pertahankan navy/electric blue/cyan sebagai acuan saat ini. Warna sekunder, aturan pemakaian, dan hasil visual final menunggu review pemilik. Uji kontras dan responsivitas sebelum menetapkan token baru.
5. Tambahkan **Hobbies & Interests** untuk minat pribadi di luar akademik dan profesional. Integrasikan dengan Decap, JSON, dan loader yang ada agar pemilik dapat menambah, mengedit, menghapus, mengurutkan, dan mengatur visibilitas tanpa mengedit source. Render hanya entri terlihat yang disetujui pemilik. Saat kosong atau seluruh entri disembunyikan, sembunyikan area hobi serta tautan terkait jika ada. Pertahankan area minat akademik dan profesional dari About. Gunakan data sintetis hanya pada fixture QA.
6. Pertahankan stack, keamanan dan validasi konten, section serta anchor wajib, fitur situs dan editor yang berfungsi, dan sumber data dinamis. Tetapkan penempatan serta field koleksi hobi saat implementasi dengan mengikuti konvensi yang ada. Catat keputusan, perubahan visual, dan pemeriksaan aktual di PROGRESS.md.

### 10.7a Milestone 5.1R — Reference-driven visual redesign

Brief 5.1R menetapkan arah visual pengganti setelah review 5.1. Typewriter mengambil minat About, torus memakai Canvas 2D dengan koordinat 3D, dan navigasi menyediakan kontrol jeda. Filter, detail, CV, kontak dan Decap memakai arsitektur yang telah ada. Pemilik menerima 5.1R sebagai baseline untuk pemolesan berikutnya. Pemilik menyetujui desain keseluruhan. Gate aktif ialah review antarmuka dan terjemahan EN/ID. [Bukti review](docs/TEST_REPORT.md#fitur-bilingual-enid)

### 10.8 Milestone 5.2 — Final Regression Testing & Owner Review

Mulai setelah pemilik meninjau hasil fitur bilingual dan memberi instruksi untuk melanjutkan.

- Ulangi `npm run lint`, `npm run build`, preview, dan matriks regresi website/CMS setelah perubahan. Uji kedua tema, ukuran layar prioritas, reduced motion, keyboard, media, navigasi, filter, dialog, serta pengelolaan Hobbies & Interests sampai render, termasuk urutan, entri tersembunyi, dan kondisi kosong.
- Periksa seluruh konten, aset, PDF, dan izin publikasi. Selesaikan temuan QA yang memblokir rilis. Perbarui [laporan QA](docs/TEST_REPORT.md) dengan hasil dan batas pengujian aktual. Ambil bukti visual jika tersedia.
- Serahkan hasil visual dan fungsi kepada pemilik untuk persetujuan akhir. Aktivitas publikasi tetap memerlukan persetujuan eksplisit.

### 10.9 Final GitHub Publication & Vercel Deployment

Status checkpoint — menunggu Milestone 5.2 dan izin publikasi eksplisit pemilik.

Ikuti Bagian 13 setelah gate terpenuhi. Tinjau Git dan berkas aman untuk dipublikasikan, siapkan repository GitHub Public dan Vercel, lalu aktifkan rancangan autentikasi Decap Turbo yang disetujui. Verifikasi akses tanpa login, pembatasan izin tulis, dan publish konten hingga perubahan terlihat di Vercel. Catat URL dan bukti aktual.

---

## 11. Prompt tambahan untuk revisi hemat kuota dan handover

### 11.1 Revisi visual terarah (gunakan screenshot aktual)

```text
Read AGENTS.md and the relevant design rules in PORTFOLIO_MASTER_CONTEXT.md.
Review the attached screenshot and existing [SECTION/COMPONENT].
Issue: [DESCRIBE THE SPECIFIC VISUAL PROBLEM].
Desired result: [DESCRIBE THE SPECIFIC CHANGE].
Modify only the relevant component and styles. Preserve other sections, layout architecture, palette, functionality, and responsiveness. Check the affected viewport, report changed files, and update PROGRESS.md if the change is significant.
```

Contoh: memperbesar heading hero, memperbaiki crop foto, menambah whitespace pada project cards, menyelaraskan spacing timeline. Jangan memberi instruksi ambigu seperti "buat lebih keren" tanpa kriteria.

### 11.2 Perbaikan bug terarah

```text
Fix only the following issue: [ERROR OR REPRODUCTION STEPS].
Expected: [EXPECTED BEHAVIOR].
Actual: [OBSERVED BEHAVIOR].
Inspect relevant files, reproduce if possible, implement a minimal fix, and rerun the relevant test. Preserve working features. Do not audit or rewrite unrelated parts. Report actual verification and any remaining limitation.
```

### 11.3 Pindah agent / buka sesi baru

```text
Read AGENTS.md, PORTFOLIO_MASTER_CONTEXT.md, PROGRESS.md, and SESSION_HANDOVER.md. Inspect the current Git status and relevant source files. Review the most recent milestone, confirmed decisions, actual test results, and remaining tasks. Preserve the current project, owner changes, and approved baseline. Continue from the pending task I specify. Update PROGRESS.md with actual changes and verification.
```

### 11.4 Saat agent mendekati limit

Jika memungkinkan, minta agent menyelesaikan perubahan yang sedang berjalan atau meninggalkan catatan pekerjaan yang belum selesai. Simpan status Git, error aktual, langkah reproduksi, dan next action. Jangan meminta agent mengulangi seluruh implementasi dari awal pada sesi berikutnya. Bila pekerjaan terhenti mendadak, agent berikutnya wajib membaca diff dan memeriksa build sebelum melanjutkan.

---

## 12. Quality assurance dan acceptance criteria

### 12.1 Pengujian manual / otomatis

Playwright dapat digunakan sebagai dev dependency untuk automated browser tests. Setup opsional setelah foundation berjalan:

```bash
npm install -D @playwright/test
npx playwright install chromium
```

Bila ada test suite/configuration, jalankan `npx playwright test`. Jangan menjalankan atau menandai test suite berhasil jika belum dibuat. Browser binaries mungkin perlu izin jaringan/instalasi. Jika terhambat, gunakan Chrome manual; catat keterbatasannya.

Untuk Chrome DevTools: buka localhost, tekan F12, aktifkan device toolbar dengan Ctrl+Shift+M, pilih ukuran viewport, cek Console dan Network. Lighthouse dapat dijalankan dari panel Lighthouse bila tersedia. Pada mobile, uji juga perangkat fisik jika memungkinkan. Screenshot otomatis bukan pengganti penilaian visual oleh pemilik.

Uji editor via Decap Proxy pada loopback sebelum menguji autentikasi jarak jauh. Gunakan fixture publik yang aman pada lingkungan lokal atau verifikasi terpisah. Catat perbedaan antara hasil proxy lokal dan hasil akses, izin tulis, serta deploy produksi.

### 12.2 Matriks acuan pengujian

| ID | Skenario | Expected result |
|---|---|---|
| CV-01 | Buka halaman utama | Nama, foto/empty state yang benar, intro, dan section wajib tampil |
| CV-02 | Cek pendidikan, skills, experience | Data asli, tidak ada fake credentials |
| CV-03 | Cek status AIGENTA | In Development; mockup/dummy berlabel jelas |
| CV-04 | Cek certificate section | Aset aktual atau empty state jujur |
| NAV-01 | Klik link navbar | Scroll ke section tepat, heading tidak tertutup |
| NAV-02 | Scroll antar section | Menu aktif mengikuti section |
| NAV-03 | Buka/tutup mobile menu | Menu berfungsi dan menutup saat memilih link |
| NAV-04 | Back to top / progress | Scroll dan progress sesuai posisi |
| TH-01 | Toggle theme | Semua komponen berubah dan tetap terbaca |
| TH-02 | Refresh halaman | Preferensi theme tersimpan |
| PJ-01 | Pilih kategori proyek | Hanya proyek sesuai kategori tampil; All mereset |
| PJ-02 | Buka detail proyek | Data, cover, status, stack yang sesuai tampil |
| PJ-03 | Tutup dialog via Escape/close | Dialog tertutup, fokus kembali, scroll normal |
| CERT-01 | Buka sertifikat (jika tersedia) | Preview jelas, dialog dapat ditutup |
| CT-01 | Copy email | Alamat benar disalin; feedback sesuai hasil |
| CT-02 | Klik social links | Tujuan valid dan sesuai akun yang diberikan |
| CT-03 | Download CV (jika tersedia) | PDF benar, aman, dan bisa dibuka |
| RWD-01 | 320/360/390 px | Tidak overflow; hero, menu, grid, dialog nyaman |
| RWD-02 | 768/1024 px | Layout tablet/laptop sesuai; tidak ada tabrakan |
| RWD-03 | 1280/1440/1920 px | Lebar konten terkendali; komposisi desktop seimbang |
| A11Y-01 | Navigasi keyboard | Focus terlihat, urutan fokus logis |
| A11Y-02 | Reduced motion | Konten dan fungsi tetap tersedia tanpa animasi berat |
| A11Y-03 | Kontras, headings, alt text | Label, struktur, dan keterbacaan memadai |
| TECH-01 | Console & network | Tidak ada error utama dan request aset gagal |
| TECH-02 | ESLint | Tidak ada lint error yang memblokir |
| TECH-03 | Production build dan preview | Build sukses dan output berjalan |
| SEO-01 | Metadata | Title, description, favicon, lang, dan metadata dasar benar |
| PRIV-01 | Audit publikasi | Tidak ada rahasia, NIM, atau data sensitif di file publik/riwayat yang akan dipush |
| DEP-01 | Buka URL Vercel via incognito | Website dapat diakses tanpa login |
| DEP-02 | Uji ulang fitur di production | Tidak ada regresi akibat deployment |
| CMS-01 | Buat, ubah, dan hapus entri di editor lokal | JSON sesuai skema berubah dan UI mengikuti tanpa edit kode |
| CMS-02 | Ubah urutan dan visibilitas. Tambahkan kategori skill dan proyek. | Urutan stabil, entri tersembunyi tidak dirender, grup dan filter dibentuk dari data terlihat, dan section tugas tetap ada |
| CMS-03 | Unggah gambar, galeri, dan PDF | Path publik valid di dev dan hasil build, alt text tersedia, tombol CV mengikuti pengaturan dan aset valid |
| CMS-04 | Uji input kosong, HTML, URL, skema, dan perubahan Site Settings | Render aman, fallback jelas, metadata yang dibangun mengikuti CMS, Achievements tersedia hanya jika aktif dan berisi |
| CMS-05 | Login editor terotorisasi dan sesi tanpa izin pada produksi | Pengunjung dapat membuka situs. Tulis CMS hanya tersedia bagi akun dengan akses yang benar. |
| CMS-06 | Publikasikan perubahan aman dari editor produksi | GitHub menerima commit di branch produksi yang benar. Vercel membangun dan konten terlihat setelah deploy. |

Catat **Pass / Fail / Not Run / Blocked / N/A**, beserta expected, actual, environment, dan bukti bila ada. Tidak ada status Pass sebelum uji dijalankan. N/A hanya untuk fitur yang kondisional (misalnya certificate preview jika belum ada sertifikat), dengan alasan yang jelas. Konten yang wajib dan masih hilang merupakan item yang perlu diselesaikan atau dinyatakan secara jujur, bukan otomatis Pass.

### 12.3 Target performa dan SEO

| Aspek | Target internal |
|---|---|
| Lighthouse Performance | >=90 |
| Accessibility | >=95 |
| Best Practices | >=90 |
| SEO | >=90 |

Target dapat berubah berdasarkan hasil pengukuran aktual, device, kondisi jaringan, dan aset. Jangan mengklaim skor tanpa pengukuran. Prioritaskan layout stabil, ukuran gambar efisien, loading cepat, dan navigasi lancar.

SEO dasar mencakup title, deskripsi, `lang` sesuai bahasa, favicon NH., dan Open Graph. Gunakan Site Settings untuk title, deskripsi, dan gambar Open Graph, lalu hasilkan tag pada HTML build agar crawler dapat membacanya. Gunakan URL canonical dan Open Graph absolut setelah origin produksi diketahui. Analytics dan tracking berada di luar baseline.

### 12.4 Definition of Done

Website dinyatakan siap dikumpulkan apabila:

- [ ] Konten wajib memenuhi lembar tugas, termasuk penanganan sertifikat jika belum ada.
- [ ] Identitas visual Premium Editorial Engineering Portfolio telah direview pemilik.
- [ ] Tidak terdapat klaim, tautan, sertifikat, statistik, atau hasil proyek palsu.
- [ ] Semua fitur inti yang relevan berfungsi; fitur yang tergantung aset memiliki perilaku jujur.
- [ ] Desktop dan smartphone diuji, tidak ada horizontal overflow yang mengganggu.
- [ ] Navigasi dan dialog dapat digunakan, kontras dan reduced motion diperhatikan.
- [ ] `npm run lint` dan `npm run build` berhasil atau keterbatasan dilaporkan dan diselesaikan bila memblokir.
- [ ] Production preview berfungsi; hasil pengujian nyata didokumentasikan.
- [ ] README lengkap, Git history dan source yang akan dipublikasikan aman.
- [ ] Repository GitHub Public tersedia.
- [ ] Website Vercel dapat diakses publik dan telah diuji kembali.
- [ ] Pemilik dapat mengelola konten di `/admin/` dan perubahan terpublikasi otomatis melalui integrasi Git. Akses tulis tanpa izin telah diuji.
- [ ] Data pengumpulan siap: nama, NIM, dua URL, agent aktual.

---

## 13. Publikasi GitHub dan Vercel

Jalankan tahap ini setelah Milestone 5.2 melewati review visual akhir, konten serta aset siap dirilis, dan pemilik memberi izin publikasi eksplisit.

### 13.1 README dan Git hygiene

README harus memuat judul, overview, fitur, teknologi, screenshot aktual (bila tersedia), cara install/run/build, struktur folder, metode Vibe Coding, nama agent yang benar-benar digunakan, ringkasan hasil pengujian, author, URL deployment, dan petunjuk pemilik mengakses editor tanpa Git manual. Jangan mengklaim agent cadangan digunakan jika tidak pernah digunakan.

`.gitignore` minimal mengecualikan `node_modules/`, `dist/`, `.env*` (kecuali contoh aman bila diperlukan), `.vercel/`, file private seperti `CONTENT_DATA.md`, dan output pengujian yang tidak dimaksudkan untuk publik. Pastikan file tersebut belum terlanjur terlacak. Simpan package-lock.json, source code, dan dokumentasi publik yang telah ditinjau.

### 13.2 GitHub

Buat repository kosong pada https://github.com/new dengan nama usulan `personal-digital-cv`, visibility Public. Jangan menambahkan README/.gitignore dari GitHub jika sudah ada secara lokal.

Jalankan dari root proyek (sesuaikan jika Git sudah diinisialisasi dan sudah ada commit):

```bash
git status
# Only if the folder is not already a Git repository:
git init
git add .
git diff --cached --stat
# Inspect staged content and relevant commit history before publishing.
git commit -m "Complete personal digital CV"
git branch -M main
git remote -v
# Only if origin does not exist:
git remote add origin https://github.com/USERNAME/personal-digital-cv.git
git push -u origin main
```

Ganti USERNAME dengan akun GitHub aktual. Jika tidak ada perubahan setelah checkpoint terakhir, tidak perlu membuat commit kosong. Jika origin sudah ada, periksa tujuan yang benar sebelum push. Lakukan autentikasi melalui metode yang disediakan GitHub; jangan menaruh token dalam command yang akan dibagikan atau dalam source code.

### 13.3 Vercel

1. Masuk ke https://vercel.com/ dengan akun yang sesuai dan hubungkan GitHub.
2. Buat proyek baru dan import repository `personal-digital-cv`.
3. Periksa pengaturan; nama menu dapat berbeda menurut versi layanan.

| Pengaturan | Baseline |
|---|---|
| Framework preset | Vite |
| Root directory | `./` (root proyek) |
| Install command | Default sesuai lockfile atau `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | Build publik tidak memerlukan rahasia CMS. Pengaturan akses berada pada penyedia autentikasi yang disetujui. |

4. Deploy, buka URL hasil deployment, dan pastikan dapat diakses tanpa login melalui incognito atau perangkat lain.
5. Periksa menu, theme, dialog, filter, gambar, PDF, social links, mobile layout, dan console produksi.
6. Masukkan URL aktual ke README serta metadata canonical/Open Graph jika relevan.
7. Setelah persetujuan pemilik, publikasikan pembaruan awal. Pastikan integrasi Git Vercel mengikuti branch produksi yang sama dengan editor CMS.

### 13.4 Konfigurasi akun CMS dan verifikasi produksi

1. Setelah persetujuan, konfirmasi akun, paket Decap Turbo, dan repository target. Gunakan GitHub App Turbo yang dibatasi pada repository proyek, site ID dari dashboard, origin produksi yang tepat, dan akses site untuk editor yang berwenang. Langkah teknis dan tautan resmi tersedia di [CMS Architecture](docs/CMS_ARCHITECTURE.md).
2. Selaraskan branch editor dan branch produksi Vercel. Pastikan aturan branch mendukung alur Publish yang disetujui. Jika akses, paket, atau kebijakan branch memblokir publish, catat blocker sebelum memilih alternatif.
3. Uji akses publik, login yang berwenang, dan penolakan akses tulis tanpa izin. Publikasikan perubahan aman yang disetujui dari browser. Verifikasi commit GitHub, hasil deployment Vercel, media, dan perubahan konten pada URL produksi. Catat hasil aktual di `docs/TEST_REPORT.md`.

### 13.5 Prompt opsional post-deployment

Gunakan hanya jika perlu bantuan untuk verifikasi/fix setelah publikasi.

```text
Read AGENTS.md and PROGRESS.md. The production URL is [ACTUAL VERCEL URL]. Check the real production website with available browser tools: public access, all sections, assets, navigation, theme, project dialogs/filters, valid CV/social links, mobile behavior, and console errors. Compare against the local build. Check authorized CMS access and a verified GitHub-to-Vercel deployment from an owner-approved content update. Record actual test results in docs/TEST_REPORT.md. Fix only deployment-related issues if found and update README with the verified URL. Do not push automatically. Report any checks that were not performed.
```

Jika seluruh proses manual berjalan baik, prompt tambahan ini tidak wajib. Catat hasil uji produksi dalam laporan secara manual untuk menghemat kuota.

---

## 14. Decision log, changelog, dan aturan penggunaan master

### 14.1 Keputusan perancangan awal yang dipertahankan

| ID | Keputusan | Alasan |
|---|---|---|
| D-01 | Single-page personal portfolio | Konten CV mudah ditelusuri dengan navigasi anchor |
| D-02 | Immersive Interactive Engineering & Technology Portfolio | Arah 5.1R yang disetujui menggantikan baseline visual awal. |
| D-03 | Dark navy, blue, cyan; light mode | Konsistensi identitas dan preferensi pengguna |
| D-04 | React + Vite + custom CSS, JSX | Struktur modular tanpa kompleksitas backend |
| D-05 | Lucide dan Motion | Ikon dan interaksi konsisten, tidak berlebihan |
| D-06 | Featured projects AIGENTA dan AI Case Challenge | Menonjolkan karya akademik yang relevan; detail harus diverifikasi |
| D-07 | Codex utama, Antigravity cadangan | Memungkinkan perpindahan agent saat limit tanpa merombak proyek |
| D-08 | Lima milestone awal, lalu 5.1, 5.2, dan publikasi | Peningkatan visual dan personalisasi, lalu regresi dan review akhir sebelum rilis |
| D-09 | Project memory berbasis file | Konsistensi desain dan kelanjutan lintas sesi/agent |
| D-10 | Pengujian browser/Playwright + Chrome | Memeriksa visual, fungsi, dan responsivitas secara nyata |
| D-11 | GitHub Public + Vercel | Persyaratan tugas |
| D-12 | Decap CMS di `/admin/`, JSON melalui GitHub, dan build otomatis Vercel | Pemilik dapat mengelola konten rutin dari browser. Menggantikan pengisian data manual di `portfolio.js`. |
| D-13 | Decap Turbo sebagai pilihan autentikasi produksi dan proxy lokal untuk QA | Pengujian lokal mendahului akses produksi. Aktivasi produksi bergantung pada akun, izin, paket, dan persetujuan. |

### 14.2 Changelog

| Versi | Tanggal | Perubahan | Alasan dan persetujuan |
|---|---|---|---|
| 1.0 | 10 Desember 2026 | Konsolidasi konsep desain, arsitektur data manual, dan workflow lima milestone | Baseline awal proyek |
| 1.1 | 11 Desember 2026 | Mengganti pengisian manual di `portfolio.js` dengan Decap CMS, JSON, loader, dan rencana autentikasi serta deployment | Pemilik mengonfirmasi kebutuhan pengelolaan mandiri dari browser melalui Master Prompt 1.1 |
| 1.2 | 12 Desember 2026 | Menambahkan Milestone 5.1, Hobbies & Interests melalui CMS, Milestone 5.2, dan gate publikasi. Mencatat checkpoint QA lokal. | Permintaan pemilik pada handover pasca-Milestone 5. Arah visual final dan publikasi menunggu persetujuan. |
| 1.3 | 12 Desember 2026 | Menerapkan arah Premium Editorial Engineering Portfolio, aksen coral, dan Beyond Engineering dengan koleksi Hobbies & Interests. | Brief Milestone 5.1 mengizinkan implementasi lokal. Review visual akhir menunggu pemilik. |
| 1.4 | 12 Desember 2026 | Menetapkan mockup 5.1R, potret berwarna, torus, gelombang partikel, typewriter dan carousel. Judul langsung, grafis engineering netral, kontrol jeda. | Pemilik menyetujui arah redesign. Hasil visual dan publikasi masih menunggu pemilik. |
| 1.5 | 12 Desember 2026 | Mempertahankan mockup dan hero 5.1R, memperluas toolkit, timeline, thumbnail dan gerak section. | Brief 5.1R.1 meminta implementasi lokal. Pemilik masih perlu menilai hasil akhir. |
| 1.6 | 13 Desember 2026 | Merapikan komposisi About, menyelaraskan grid sertifikat dan detail preview, serta menambah peta section PCB yang mengikuti navigasi dan visibilitas CMS. | Brief handover mengizinkan tiga perubahan lokal dalam identitas 5.1R. Review visual dan izin rilis menunggu pemilik. |
| 1.7 | 13 Desember 2026 | Menambah antarmuka EN/ID, terjemahan konten yang dapat diedit di Decap, dan fallback per field ke isi asli. Pilihan bahasa berdiri sendiri dari pilihan tema. | Brief bilingual dari pemilik menyetujui perluasan fitur dalam desain yang telah disetujui. |
| 1.7 (revisi lokal) | 13 Desember 2026 | Perbarui pengantar Beyond Engineering dalam EN/ID dan tambahkan verifikasi PIN khusus server pengembangan loopback pada editor Decap. Autentikasi produksi direncanakan melalui GitHub dengan Decap Turbo. | Permintaan akhir pemilik untuk dua perubahan lokal sebelum publikasi. |

Untuk perubahan selanjutnya tambahkan baris dengan versi, tanggal, keputusan lama, keputusan baru, alasan, serta persetujuan pemilik. Jangan mengubah master hanya karena agent memilih implementasi yang lebih mudah.

### 14.3 Hal yang masih terbuka

- Review lokal fitur bilingual EN/ID, termasuk istilah dan terjemahan konten.
- Milestone 5.2 untuk regresi hasil implementasi berikutnya dan persetujuan akhir tampilan oleh pemilik.
- Koreksi data uji, konfirmasi rincian pribadi dan proyek, serta audit fakta, PDF, media, dan izin publikasi.
- Skor Lighthouse belum tersedia. Hasil QA lokal terdahulu ada di [laporan QA](docs/TEST_REPORT.md).
- Inisialisasi Git yang disetujui, GitHub Public, branch produksi, Vercel, paket dan site ID Decap Turbo, izin editor, serta verifikasi deployment. Persetujuan publikasi masih tertunda.

### 14.4 Cara memakai dokumen ini

Simpan file ini di root proyek. Pilih tahap yang diminta pemilik dan baca AGENTS.md, PROGRESS.md, serta SESSION_HANDOVER.md sebelum melanjutkan. Catat keputusan dan hasil aktual di dokumen proyek, lalu berhenti pada gate review yang berlaku.

Master menetapkan baseline, kriteria, dan roadmap. Status implementasi, hasil build, dan pengujian yang telah dijalankan dirujuk melalui [PROGRESS.md](PROGRESS.md) dan [laporan QA](docs/TEST_REPORT.md).

---

**Target akhir:** website CV dan portofolio Nirwan Hamid yang original, modern, profesional, responsif, interaktif, akurat, dan aman dipublikasikan; memenuhi seluruh ketentuan tugas serta layak dikembangkan menjadi portofolio karier jangka panjang.
