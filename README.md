# 🥐 ATE Cake Delights — Modern Halal Patisserie & Concierge Web App

[![Production Deployment](https://img.shields.io/badge/Production-Live%20on%20Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://atedelights.vercel.app)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2%20(App%20Router)-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

A luxury digital lookbook, boutique patisserie showcase, and concierge ordering web application for **ATE Cake Delights** (@atedelights.co), crafted with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

🌐 **Live URL:** [https://atedelights.vercel.app](https://atedelights.vercel.app)  
🔐 **Admin Portal:** [https://atedelights.vercel.app/admin](https://atedelights.vercel.app/admin)

---

## ✨ Fitur Utama (Key Features)

### 🛍️ Etalase Pelanggan (Customer Experience)
- **Desain Editorial & Quiet Luxury:** Tampilan visual berkelas terinspirasi dari butik patisserie Prancis dengan palet warna biru kobalt signature ATE dan *Material 3 design tokens*.
- **Dual-Language Switcher (Bilingual ID / EN):** Pengalih bahasa interaktif *(Bahasa Indonesia & English)* dengan respons instan tanpa reload halaman.
- **Katalog Pilihan & Detail Kue (Product Drawer):**
  - Pop-up laci interaktif menampilkan foto HD, profil rasa (*tasting notes*), dan jaminan 100% bahan halal.
  - **Pilihan Porsi / Varian Ukuran:** Pilih kemasan individual, kotak isi 4, kotak isi 6, atau loyang utuh (*whole cake*).
  - **Saran Penyajian & Penyimpanan (*Serving Guide*):** Petunjuk suhu dan daya tahan kue agar dinikmati dalam kondisi terbaik.
  - **Checkout WhatsApp Otomatis:** Menghasilkan template pesan WhatsApp yang sudah terisi detail pesanan secara otomatis untuk concierge.
- **Halaman Cerita Brand (`/about`):**
  - Dedikasi seni memanggang klasik Prancis disesuaikan dengan standar halal Indonesia.
  - Kisah cetakan tembaga asli Bordeaux dengan lilin lebah alami (*pure food-grade beeswax*).
  - 3 Janji Utama (*Guiding Pillars*): 100% Halal Tanpa Kompromi, Presisi Arsitektural, dan Kesegaran Harian Jabodetabek.
  - Kurasi bahan baku murni (Vanila Bourbon Madagaskar, AOP grass-fed butter, cream cheese bersertifikat halal).
  - Seksi bingkisan hampers korporat & perayaan spesial.
- **Ulasan Terverifikasi & Bukti Chat WhatsApp (`/testimonials`):**
  - Format kartu dual-foto: 1 foto asli produk dari pelanggan + 1 screenshot percakapan WhatsApp otentik.
- **Visual Lookbook Journal:** Grid foto gaya hidup editorial Instagram.
- **Responsif Mobile-First:** Tampilan optimal di smartphone (iPhone/Android), tablet, dan laptop/desktop.

---

### 👑 Portal Pengelolaan Owner & Admin (`/admin`)
- **Keamanan Berbasis PIN / Password:** Akses admin instan tanpa perlu registrasi rumit, dengan sesi cookie terenkripsi yang bertahan selama 7 hari.
- **Dashboard Operasional (`/admin`):**
  - Metrik statistik: Total kue aktif, stok harian, ulasan aktif, dan jam buka toko.
  - **Indikator Status Database:** Menampilkan indikator lampu hijau `🟢 Supabase` saat terhubung ke cloud, atau `Lokal JSON` sebagai cadangan.
- **Kelola Produk & Stok (`/admin/products`):**
  - Tambah, edit, dan hapus menu kue dengan dukungan upload foto produk.
  - **Tombol Sekali Klik Status Stok:** Mengubah status ketersediaan kue (`Tersedia` / `Habis`) secara langsung tanpa perlu masuk ke form edit.
  - Pengaturan varian ukuran/porsi dinamis dan saran penyajian.
- **Manajemen Konten Web Dinamis (`/admin/content`):**
  - **Hero Section:** Upload foto hero utama dan ubah kalimat copywriting promosi harian.
  - **Panduan Pemesanan:** Edit 3 langkah pemesanan harian Jabodetabek.
  - **Cerita Brand (About Us):** Upload foto studio dan kelola narasi filosofi, kisah dapur, serta pesan hampers.
  - **Tombol Safety Reset:** Mengembalikan seluruh foto & teks ke rekomendasi default dengan satu klik.
- **Kelola Ulasan & Chat WhatsApp (`/admin/testimonials`):**
  - Tambah testimoni baru dengan foto kue dan bukti chat WhatsApp pelanggan.
  - Sakelar *toggle* untuk menampilkan atau menyembunyikan ulasan dari etalase web.
- **Pengaturan Toko & Concierge (`/admin/settings`):**
  - Mengubah nomor WhatsApp tujuan pesanan pelanggan.
  - Mengubah jadwal jam operasional toko di footer.

---

## 🗄️ Arsitektur Data & Supabase

Aplikasi dirancang dengan sistem **dual-layer storage** yang tangguh (*resilient*):
1. **Supabase Cloud (Utama):**
   - **Database PostgreSQL:** Tabel `products`, `testimonials`, `journal_items`, dan `store_settings`.
   - **Storage Bucket:** Bucket `bakes-media` untuk upload foto kue dan bukti chat berkecepatan tinggi.
   - **Row Level Security (RLS):** Akses baca publik dan akses tulis terlindungi.
   - Skrip inisialisasi lengkap & idempotent tersedia di [supabase_schema.sql](supabase_schema.sql).
2. **Local JSON Fallback (Cadangan Otomatis):**
   - Jika kredensial Supabase belum diisi atau server offline, aplikasi tetap berjalan 100% normal menggunakan file penyimpanan lokal (`src/data/store.json`).

---

## 📂 Struktur Proyek (Project Structure)

```text
atedelights_project/
├── public/
│   ├── images/                # Aset gambar resmi (logo, hero, background)
│   └── uploads/               # Folder penyimpanan media lokal fallback
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Setup font Playfair Display & Inter, SEO Meta Tags
│   │   ├── page.tsx           # Halaman utama (Hero, Menu, Ritual, Testimoni, Journal)
│   │   ├── globals.css        # Directives Tailwind CSS & Material Symbols
│   │   ├── about/
│   │   │   └── page.tsx       # Halaman "Cerita Kami" (Filosofi & Kisah Dapur)
│   │   ├── admin/
│   │   │   ├── page.tsx       # Dashboard ringkasan operasional
│   │   │   ├── login/         # Halaman login PIN/Password admin
│   │   │   ├── products/      # Halaman manajemen produk & stok
│   │   │   ├── content/       # Halaman CMS foto hero & copywriting
│   │   │   ├── testimonials/  # Halaman manajemen ulasan WhatsApp
│   │   │   └── settings/      # Halaman pengaturan toko & panduan Supabase
│   │   └── api/               # Rute backend API Next.js (REST endpoints)
│   │       ├── auth/          # Endpoint login, logout, dan verifikasi sesi
│   │       ├── products/      # Endpoint CRUD produk kue
│   │       ├── content/       # Endpoint ambil & simpan konten halaman
│   │       ├── settings/      # Endpoint pengaturan toko
│   │       ├── testimonials/  # Endpoint manajemen ulasan
│   │       └── upload/        # Endpoint unggah media (Supabase / Lokal)
│   ├── components/
│   │   ├── Navbar.tsx         # Header tetap dengan logo ATE, menu, dan switcher bahasa
│   │   ├── Hero.tsx           # Seksi Hero responsif dengan bingkai lengkung
│   │   ├── CuratedSelection.tsx # Grid katalog kue dengan tombol editorial
│   │   ├── ProductDrawer.tsx  # Pop-up laci detail kue & checkout WhatsApp
│   │   ├── AtelierRitual.tsx  # Panduan alur pemesanan 3 langkah
│   │   ├── ConciergeLogs.tsx  # Seksi testimoni & chat verified order
│   │   ├── JournalGrid.tsx    # Grid foto lifestyle lookbook
│   │   └── Footer.tsx         # Footer elegan warna biru kobalt
│   ├── context/
│   │   └── LanguageContext.tsx # Context provider pengalih bahasa dinamis (ID / EN)
│   ├── data/
│   │   ├── translations.ts    # Kamus kamus bilingual lengkap
│   │   ├── products.ts        # Data produk bawaan
│   │   ├── testimonials.ts    # Data ulasan bawaan
│   │   └── journal.ts         # Data galeri foto bawaan
│   ├── lib/
│   │   ├── dataStore.ts       # Layer abstraksi data (Supabase Cloud + JSON Fallback)
│   │   └── supabaseClient.ts  # Inisialisasi client Supabase dengan auto-clean URL
│   └── types/
│       ├── index.ts           # Definisi interface TypeScript produk & testimoni
│       └── content.ts         # Definisi skema konten halaman & nilai default
├── .env.example               # Template environment variables untuk tim/deploy
├── .env.local                 # Konfigurasi environment lokal (diabaikan oleh git)
├── .gitignore                 # Aturan pengabaian file rahasia, build, dan OS
├── supabase_schema.sql        # Skrip skema database & seed data Supabase lengkap
├── tailwind.config.ts         # Konfigurasi tema warna, tipografi, dan spasi
└── next.config.mjs            # Konfigurasi remote domain gambar Next.js
```

---

## ⚙️ Variabel Lingkungan (Environment Variables)

Salin file `.env.example` menjadi `.env.local` lalu lengkapi nilainya:

```bash
cp .env.example .env.local
```

| Variabel | Deskripsi | Wajib? | Contoh Nilai |
| :--- | :--- | :---: | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL REST project Supabase Anda | Ya | `https://kmjaealjbqeerusbaotm.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Anon Key Supabase | Ya | `eyJhbGciOiJIUzI...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret Service Role Key Supabase | Ya | `eyJhbGciOiJIUzI...` |
| `ADMIN_PASSWORD` | Password / PIN akses Portal Admin | Opsional | `atedelights2026` *(bawaan)* |

---

## 🚀 Panduan Memulai (Getting Started)

### 1. Kloning & Pasang Dependensi
```bash
git clone https://github.com/USERNAME-ANDA/atedelights.git
cd atedelights
npm install
```

### 2. Setup Database Supabase
1. Buka [Supabase Dashboard](https://supabase.com/dashboard) -> pilih project Anda.
2. Buka menu **SQL Editor** (`>_`).
3. Copy dan paste seluruh isi file [supabase_schema.sql](supabase_schema.sql) lalu klik **RUN**.
4. Isi kredensial API ke file `.env.local`.

### 3. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Build untuk Produksi
```bash
npm run build
npm run start
```

---

## 🚢 Panduan Deploy ke Vercel

1. Push kode ke repositori GitHub Anda.
2. Buka [vercel.com](https://vercel.com) dan klik **Add New...** -> **Project**.
3. Import repositori GitHub proyek ini.
4. Di bagian **Environment Variables**, tambahkan 4 variabel sesuai tabel di atas.
5. Klik **Deploy**. Website Anda langsung aktif di `https://nama-project.vercel.app`!

---

## 🧁 Lisensi & Hak Cipta

Dibuat dengan penuh dedikasi untuk **ATE Cake Delights** (@atedelights.co). Seluruh hak cipta dilindungi undang-undang.
