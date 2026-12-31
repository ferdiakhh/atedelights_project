-- ==============================================================================
-- ATE CAKE DELIGHTS (@atedelights.bks) — SUPABASE DATABASE SCHEMA & STORAGE SETUP
-- ==============================================================================
-- Panduan Eksekusi:
-- 1. Buka Supabase Dashboard (https://supabase.com/dashboard)
-- 2. Pilih Project Anda -> Buka menu "SQL Editor" di bilah kiri
-- 3. Klik "New Query", paste seluruh skrip SQL ini, lalu klik "RUN" (Ctrl+Enter)
-- 4. Skrip ini bersifat idempotent (aman dijalankan ulang untuk migrasi & hardening RLS).
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL PRODUK KUE (PRODUCTS)
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    image_url TEXT NOT NULL,
    images JSONB DEFAULT '[]'::jsonb,
    image_alt TEXT DEFAULT '',
    description_en TEXT DEFAULT '',
    description_id TEXT DEFAULT '',
    full_description_en TEXT DEFAULT '',
    full_description_id TEXT DEFAULT '',
    tasting_notes_en JSONB DEFAULT '[]'::jsonb,
    tasting_notes_id JSONB DEFAULT '[]'::jsonb,
    ingredients_en JSONB DEFAULT '[]'::jsonb,
    ingredients_id JSONB DEFAULT '[]'::jsonb,
    serving_guide_en TEXT DEFAULT '',
    serving_guide_id TEXT DEFAULT '',
    options JSONB DEFAULT '[]'::jsonb,
    is_available BOOLEAN DEFAULT true,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Migrasi idempotent untuk database yang sudah berjalan sebelum fitur arsip (Opsi A) & multi-foto
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS is_visible BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]'::jsonb;

-- 3. TABEL ULASAN PELANGGAN (TESTIMONIALS / CONCIERGE LOGS)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id TEXT PRIMARY KEY,
    location_en TEXT NOT NULL,
    location_id TEXT NOT NULL,
    image_url TEXT NOT NULL,
    image_alt TEXT DEFAULT '',
    chat_image_url TEXT NOT NULL,
    chat_image_alt TEXT DEFAULT '',
    customer_review_en TEXT DEFAULT '',
    customer_review_id TEXT DEFAULT '',
    concierge_reply_en TEXT DEFAULT '',
    concierge_reply_id TEXT DEFAULT '',
    order_details_en TEXT DEFAULT '',
    order_details_id TEXT DEFAULT '',
    is_published BOOLEAN DEFAULT true,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. TABEL DOKUMENTASI VISUAL (JOURNAL ITEMS)
CREATE TABLE IF NOT EXISTS public.journal_items (
    id TEXT PRIMARY KEY,
    image_url TEXT NOT NULL,
    image_alt TEXT DEFAULT '',
    caption TEXT DEFAULT '',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. TABEL PENGATURAN TOKO & KONTEN HALAMAN (STORE SETTINGS)
CREATE TABLE IF NOT EXISTS public.store_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 6. ROW LEVEL SECURITY (RLS) — LOCKED DOWN (PUBLIC READ-ONLY)
-- ==============================================================================
-- PENTING:
-- - Publik (anon key) HANYA boleh melakukan SELECT (baca katalog, ulasan, pengaturan).
-- - Seluruh operasi tulis (INSERT / UPDATE / DELETE) pada tabel maupun upload media
--   dilakukan SECARA EKSKLUSIF melalui Next.js API Routes yang dilindungi sesi admin
--   terverifikasi HMAC-SHA256 menggunakan SUPABASE_SERVICE_ROLE_KEY (server-side only).
-- ==============================================================================

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

-- 6.1. Policies untuk Tabel Products (Public SELECT only; drop semua policy tulis publik)
DROP POLICY IF EXISTS "Public read products" ON public.products;
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert products" ON public.products;
DROP POLICY IF EXISTS "Public update products" ON public.products;
DROP POLICY IF EXISTS "Public delete products" ON public.products;

-- 6.2. Policies untuk Tabel Testimonials (Public SELECT only; drop semua policy tulis publik)
DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public update testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public delete testimonials" ON public.testimonials;

-- 6.3. Policies untuk Tabel Journal Items (Public SELECT only; drop semua policy tulis publik)
DROP POLICY IF EXISTS "Public read journal" ON public.journal_items;
CREATE POLICY "Public read journal" ON public.journal_items FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert journal" ON public.journal_items;
DROP POLICY IF EXISTS "Public update journal" ON public.journal_items;
DROP POLICY IF EXISTS "Public delete journal" ON public.journal_items;

-- 6.4. Policies untuk Tabel Store Settings (Public SELECT only; drop semua policy tulis publik)
DROP POLICY IF EXISTS "Public read settings" ON public.store_settings;
CREATE POLICY "Public read settings" ON public.store_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public upsert settings" ON public.store_settings;

-- ==============================================================================
-- 7. STORAGE BUCKET UNTUK FOTO & SCREENSHOT WA (PUBLIC READ-ONLY)
-- ==============================================================================
-- Upload/update/hapus file di bucket 'bakes-media' hanya melalui Next.js API Route
-- (/api/upload) dengan autentikasi admin + SUPABASE_SERVICE_ROLE_KEY.
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('bakes-media', 'bakes-media', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies (Public SELECT only; drop semua policy tulis publik)
DROP POLICY IF EXISTS "Public read media" ON storage.objects;
CREATE POLICY "Public read media" ON storage.objects
FOR SELECT USING (bucket_id = 'bakes-media');

DROP POLICY IF EXISTS "Allow public upload media" ON storage.objects;
DROP POLICY IF EXISTS "Allow public update media" ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete media" ON storage.objects;

-- ==============================================================================
-- 8. INITIAL SEED DATA — KATALOG RESMI @atedelights.bks (BERLAKU 30 NOV 2026)
-- ==============================================================================

-- 8.1. Pengaturan Toko ('general') & Konten Halaman ('page_content')
INSERT INTO public.store_settings (key, value) VALUES
('general', '{
  "storeName": "Ate Cake Delights",
  "whatsappNumber": "6282125212260",
  "instagramHandle": "@atedelights.bks",
  "operatingHours": {
    "en": "PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
    "id": "PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu"
  },
  "activeBatch": {
    "enabled": true,
    "name": "PO BATCH 4",
    "status": "closed",
    "orderWindow": "Senin – Rabu (08.00 – 19.00 WIB)",
    "deliveryWindow": "Jumat & Sabtu",
    "customNote": "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛"
  },
  "announcement": {
    "enabled": true,
    "text": {
      "en": "💛 PO BATCH 4 is resting this week. Custom Cakes remain open via WhatsApp!",
      "id": "💛 Minggu ini PO sedang istirahat dulu ya Sobat Manis. Custom Cake tetap buka via WhatsApp!"
    }
  }
}'::jsonb),
('page_content', '{
  "hero": {
    "tag": {
      "en": "WEEKLY PRE-ORDER · 100% HALAL · BEKASI & JABODETABEK",
      "id": "PRE-ORDER MINGGUAN · 100% HALAL · BEKASI & JABODETABEK"
    },
    "titleLine1": { "en": "The Art of", "id": "Seni di Setiap" },
    "titleLine2": { "en": "Honest Sweetness.", "id": "Potongan." },
    "desc": {
      "en": "Freshly baked Basque cheesecakes, lemon bars, cookies pies, and halal tiramisu crafted in small weekly batches from Bekasi for Jabodetabek.",
      "id": "Basque cheesecake, lemon bars, cookies pie, dan tiramisu halal yang dipanggang segar dalam batch mingguan dari Bekasi untuk seluruh Jabodetabek."
    },
    "exploreBtn": { "en": "EXPLORE CATALOG", "id": "LIHAT KATALOG" },
    "chatBtn": { "en": "Chat with Us →", "id": "Chat Pemesanan →" },
    "socialProof": {
      "en": "50+ Batch 1 Orders Sold Out",
      "id": "50+ Order Batch 1 Sold Out"
    },
    "imageUrl": "/images/products/slice-cheesecake.jpg",
    "imageAlt": "Slice Basque Cheesecake dengan lapisan karamel khas dan bagian tengah creamy lumer dari Ate Cake Delights Bekasi."
  },
  "howToOrder": {
    "badge": { "en": "WEEKLY PO RITUAL", "id": "PANDUAN PRE-ORDER" },
    "quote": {
      "en": "“Halal, honest, and baked fresh for every Friday & Saturday drop.”",
      "id": "“Bahan halal berkualitas, dipanggang segar khusus untuk pengiriman Jumat & Sabtu.”"
    },
    "step1Title": { "en": "Choose Your Menu", "id": "Pilih Menu Favorit" },
    "step1Desc": {
      "en": "Browse our active catalog of Basque Cheesecake, Slice Lemon Bars, Baby Cheesecake Box, Classic Tiramisu, and Cookies Pie.",
      "id": "Pilih Basque Cheesecake, Slice Lemon Bars, Baby Cheesecake Box, Classic Tiramisu, atau Cookies Pie favorit Sobat Manis."
    },
    "step2Title": { "en": "Order Mon–Wed (08:00–19:00)", "id": "Pesan Senin–Rabu (08.00–19.00)" },
    "step2Desc": {
      "en": "Send your pre-filled WhatsApp order during our open batch window and confirm payment via BSI, GoPay, or ShopeePay.",
      "id": "Kirim format pesanan otomatis via WhatsApp saat batch dibuka, lalu konfirmasi pembayaran via BSI, GoPay, atau ShopeePay."
    },
    "step3Title": { "en": "Delivery Fri & Sat", "id": "Pengiriman Jumat & Sabtu" },
    "step3Desc": {
      "en": "Freshly baked and delivered chilled from Bekasi across Jabodetabek via Gojek or Grab.",
      "id": "Dipanggang segar dan diantar dengan kemasan aman dari Bekasi ke seluruh Jabodetabek via Gojek atau Grab."
    },
    "cta": {
      "en": "Chat @atedelights.bks on WhatsApp →",
      "id": "Chat @atedelights.bks via WhatsApp →"
    },
    "imageUrl": "/images/products/baby-cheesecake-box.jpg",
    "imageAlt": "Ate Cake Delights freshly baked weekly pre-order bakes",
    "paymentMethods": ["BSI (Bank Syariah Indonesia)", "GoPay", "ShopeePay"]
  },
  "customCake": {
    "enabled": true,
    "tag": {
      "en": "BESPOKE CELEBRATION CAKES",
      "id": "CUSTOM CAKE & PERAYAAN SPESIAL"
    },
    "title": {
      "en": "Custom Cake for Your Sweetest Moments",
      "id": "Custom Cake untuk Momen Terindah Sobat Manis"
    },
    "subtitle": {
      "en": "Celebrating a birthday, Mother''s Day, or gifting someone special? Consult your custom Basque cheesecake anytime via WhatsApp—even when our weekly PO is resting.",
      "id": "Merayakan ulang tahun, Hari Ibu, atau berbagi bingkisan spesial? Konsultasikan custom Basque cheesecake Anda kapan saja via WhatsApp—tetap bisa pesan walau PO mingguan sedang libur."
    },
    "note": {
      "en": "Open for consultation anytime via WhatsApp · Delivery Bekasi & Jabodetabek via Gojek/Grab",
      "id": "Bisa konsultasi kapan saja via WhatsApp · Kirim Bekasi & Jabodetabek via Gojek/Grab"
    },
    "cta": {
      "en": "Consult Custom Cake via WhatsApp →",
      "id": "Konsultasi Custom Cake via WhatsApp →"
    },
    "items": [
      {
        "id": "basque-strawberry-d12",
        "name": {
          "en": "Basque Strawberry Cheesecake",
          "id": "Basque Strawberry Cheesecake"
        },
        "size": "D12 cm",
        "desc": {
          "en": "Whole 12cm creamy Basque cheesecake topped with fresh strawberries, luscious strawberry jam, satin ribbon, and signature ATE topper.",
          "id": "Basque cheesecake utuh diameter 12cm dengan stroberi segar, selai stroberi lembut, pita satin manis, dan topper khas ATE."
        },
        "badge": {
          "en": "BESTSELLER GIFT",
          "id": "FAVORIT KADO"
        },
        "imageUrl": "/images/about_hampers.jpg"
      },
      {
        "id": "cookies-cream-d10",
        "name": {
          "en": "Cookies & Cream Basque Burnt Cheesecake",
          "id": "Cookies & Cream Basque Burnt Cheesecake"
        },
        "size": "D10 cm",
        "desc": {
          "en": "Whole 10cm caramelized Basque burnt cheesecake crowned with creamy cookies & cream, slate-blue ribbon, and signature ATE topper.",
          "id": "Basque burnt cheesecake diameter 10cm dengan crown cookies & cream creamy, pita biru slate elegan, dan topper khas ATE."
        },
        "badge": {
          "en": "INTIMATE CELEBRATION",
          "id": "PERAYAAN INTIM"
        },
        "imageUrl": "/images/products/slice-cheesecake.jpg"
      },
      {
        "id": "special-edition-box",
        "name": {
          "en": "Special Edition Celebration Box",
          "id": "Special Edition Celebration Box"
        },
        "size": "Bento / Gift",
        "desc": {
          "en": "Lotus Biscoff Basque slice adorned with fresh strawberries—thoughtfully curated for Mother''s Day, birthdays, and meaningful gifting.",
          "id": "Slice Basque Lotus Biscoff spesial dengan stroberi segar—cocok untuk Hari Ibu, ulang tahun, dan kado manis."
        },
        "badge": {
          "en": "LIMITED GIFT BOX",
          "id": "EDISI SPESIAL"
        },
        "imageUrl": "/images/products/baby-cheesecake-box.jpg"
      }
    ]
  },
  "about": {
    "tag": {
      "en": "ATE CAKE DELIGHTS · BEKASI HALAL BOUTIQUE",
      "id": "ATE CAKE DELIGHTS · BUTIK KUE HALAL BEKASI"
    },
    "title": {
      "en": "The Art of Sweetness, Born from Precision and Honest Ingredients.",
      "id": "Seni Meracik Manis, Lahir dari Ketelitian dan Kejujuran Rasa."
    },
    "lead": {
      "en": "We believe the finest desserts are born from honest ingredients, meticulous small-batch care, and an unwavering commitment to 100% halal integrity.",
      "id": "Kami percaya dessert terbaik lahir dari bahan-bahan jujur, ketelitian di setiap batch kecil, dan komitmen penuh pada kehalalan 100%."
    },
    "heroImage": "/images/about_hero.jpg",
    "heroImageAlt": "Suasana dapur butik halal Ate Cake Delights Bekasi dengan bahan-bahan berkualitas pilihan.",
    "ingredientsImage": "/images/about_ingredients.jpg",
    "hampersImage": "/images/about_hampers.jpg",
    "quote": {
      "en": "“Dessert is not merely something sweet, but a warm celebration shared with the people you love.”",
      "id": "“Kue bukan sekadar camilan manis, melainkan perayaan hangat yang dibagi bersama orang tersayang.”"
    },
    "originTitle": {
      "en": "From Our Bekasi Kitchen to Your Celebration Table",
      "id": "Dari Dapur Bekasi ke Meja Perayaan Anda"
    },
    "originText1": {
      "en": "Ate Cake Delights (@atedelights.bks) started with a simple dream: bringing boutique-grade Basque cheesecakes, zesty lemon bars, crisp cookies pies, and alcohol-free tiramisu to Sobat Manis across Bekasi and Jabodetabek.",
      "id": "Ate Cake Delights (@atedelights.bks) lahir dari mimpi sederhana: menghadirkan Basque cheesecake creamy, lemon bars segar, cookies pie renyah, dan tiramisu bebas alkohol berkualitas butik untuk Sobat Manis di Bekasi dan Jabodetabek."
    },
    "originText2": {
      "en": "Every bake is prepared with a strict ''no shortcuts'' philosophy—100% halal ingredients, Belgian Callebaut chocolate, Lotus Biscoff, fresh cream cheese, and zero alcohol—baked fresh in limited weekly batches so every box arrives at peak flavor.",
      "id": "Setiap kue kami buat dengan prinsip tanpa jalan pintas—100% bahan halal, cokelat Callebaut, Lotus Biscoff, cream cheese pilihan, dan 100% bebas alkohol—dipanggang segar dalam batch mingguan terbatas agar setiap kotak sampai dengan cita rasa terbaik."
    },
    "hampersTitle": {
      "en": "Custom Cakes & Thoughtful Gifting",
      "id": "Custom Cake & Hampers untuk Momen Spesial"
    },
    "hampersDesc": {
      "en": "Celebrating a birthday, Mother''s Day, or heartfelt gifting? Consult our custom Basque Strawberry Cheesecake, Cookies & Cream Basque Cake, or Special Edition Celebration Boxes anytime via WhatsApp.",
      "id": "Ingin merayakan ulang tahun, Hari Ibu, atau mengirim bingkisan manis? Konsultasikan Basque Strawberry Cheesecake, Cookies & Cream Basque Cake, atau Special Edition Celebration Box kapan saja via WhatsApp."
    }
  },
  "atelier": {
    "badge": { "en": "OUR KITCHEN", "id": "CERITA KAMI" },
    "title": { "en": "Crafting Honest Sweetness", "id": "Seni Meracik Manis Penuh Makna" },
    "quote": {
      "en": "“Dessert is not merely something sweet, but a warm celebration shared with the people you love.”",
      "id": "“Kue bukan sekadar camilan manis, melainkan perayaan hangat yang dibagi bersama orang tersayang.”"
    },
    "desc": {
      "en": "From our Bekasi kitchen, every weekly batch is baked fresh to order using 100% halal quality ingredients—proudly trusted by 50+ orders sold out since Batch 1.",
      "id": "Dari dapur kami di Bekasi, setiap batch mingguan dipanggang segar sesuai pesanan dengan 100% bahan halal berkualitas—dipercaya 50+ pesanan ludes sejak Batch 1."
    }
  }
}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = timezone('utc'::text, now());

-- 8.2. Seed Data Produk Kue (5 Menu Aktif + 2 Menu Arsip Opsi A — Katalog Resmi 30 Nov 2026)
INSERT INTO public.products (
    id, name, price, image_url, image_alt,
    description_en, description_id, full_description_en, full_description_id,
    tasting_notes_en, tasting_notes_id, ingredients_en, ingredients_id,
    serving_guide_en, serving_guide_id, options, is_available, is_visible
) VALUES
(
    'slice-cheesecake',
    'Slice Basque Cheesecake',
    'IDR 34,000',
    '/images/products/slice-cheesecake.jpg',
    'Slice Basque Cheesecake dengan lapisan karamel khas dan tengah creamy lumer khas Ate Cake Delights',
    'Signature burnt Basque cheesecake with caramelized crust and rich creamy center.',
    'Basque cheesecake signature dengan lapisan atas karamel khas dan tekstur tengah creamy lumer.',
    'Handcrafted Basque cheesecake slice baked fresh for our weekly pre-order batch in Bekasi. Choose from three favorite flavors: Cheesecake Original (IDR 34,000), Cheesecake Iceberg Choco (IDR 40,000), and Cheesecake Lotus Biscoff (IDR 40,000).',
    'Potongan Basque Cheesecake yang dipanggang segar untuk batch pre-order mingguan di Bekasi. Tersedia 3 varian favorit: Cheesecake Original (IDR 34,000), Cheesecake Iceberg Choco (IDR 40,000), dan Cheesecake Lotus Biscoff (IDR 40,000).',
    '["Smoky Caramelized Crust", "Silky Creamy Center", "Balanced Sweetness", "100% Halal Cream Cheese"]'::jsonb,
    '["Lapisan Karamel Smoky", "Tengah Creamy Lumer", "Manis Pas Tidak Enek", "100% Cream Cheese Halal"]'::jsonb,
    '["Halal Cream Cheese", "Pure Dairy Heavy Cream", "Fresh Farm Eggs", "Vanilla Extract", "Iceberg Chocolate / Lotus Biscoff Toppings"]'::jsonb,
    '["Cream Cheese Halal Pilihan", "Heavy Cream Murni", "Telur Segar", "Ekstrak Vanila", "Topping Iceberg Choco / Lotus Biscoff"]'::jsonb,
    'Best enjoyed chilled straight from the fridge, or rest 10 minutes at room temperature for a silkier melt. Keeps fresh refrigerated up to 4 days.',
    'Paling nikmat disantap dingin dari kulkas, atau diamkan 10 menit di suhu ruang agar makin lumer. Tahan hingga 4 hari di dalam kulkas.',
    '[{"name": {"en": "Cheesecake Original", "id": "Cheesecake Original"}, "price": "IDR 34,000", "description": {"en": "Classic burnt Basque cheesecake slice", "id": "Rasa original klasik dengan karamel lembut"}}, {"name": {"en": "Cheesecake Iceberg Choco", "id": "Cheesecake Iceberg Choco"}, "price": "IDR 40,000", "description": {"en": "Creamy Basque slice crowned with rich iceberg chocolate", "id": "Cheesecake creamy dengan topping cokelat iceberg melimpah"}}, {"name": {"en": "Cheesecake Lotus Biscoff", "id": "Cheesecake Lotus Biscoff"}, "price": "IDR 40,000", "description": {"en": "Topped with authentic caramelized Lotus Biscoff spread & crumble", "id": "Topping selai dan remah biskuit karamel Lotus Biscoff otentik"}}]'::jsonb,
    true,
    true
),
(
    'lemon-bars',
    'Slice Lemon Bars',
    'IDR 45,000',
    '/images/products/slice-cheesecake.jpg',
    'Slice Lemon Bars berlapis Lemon Custard, Crushed Biscuit, dan Lemon Cheesecake dari Ate Cake Delights',
    'Bright, refreshing triple-layer bar of Lemon Custard, Crushed Biscuit, and Lemon Cheesecake.',
    'Dessert segar tiga lapis: Lemon Custard lembut, Crushed Biscuit renyah, dan Lemon Cheesecake creamy.',
    'A refreshing harmony of tangy and creamy in every bite. Built in three distinct layers—velvety fresh Lemon Custard, buttery Crushed Biscuit base, and smooth Lemon Cheesecake—crafted 100% halal.',
    'Perpaduan segar asam-manis dan creamy yang pas di setiap gigitan. Terdiri dari tiga lapisan istimewa: Lemon Custard lembut, Crushed Biscuit gurih, dan Lemon Cheesecake halus. 100% halal.',
    '["Zesty Fresh Lemon Custard", "Buttery Crushed Biscuit", "Creamy Lemon Cheesecake", "Light & Refreshing Finish"]'::jsonb,
    '["Lemon Custard Segar", "Crushed Biscuit Gurih", "Lemon Cheesecake Creamy", "Ringan & Menyegarkan"]'::jsonb,
    '["Fresh Lemon Juice & Zest", "Halal Cream Cheese", "Butter Crushed Biscuit", "Farm Eggs", "Pure Dairy Cream"]'::jsonb,
    '["Perasan & Parutan Lemon Segar", "Cream Cheese Halal", "Biskuit Mentega Renyah", "Telur Segar", "Dairy Cream Murni"]'::jsonb,
    'Serve chilled for the cleanest slice and brightest citrus aroma. Store refrigerated for up to 3–4 days.',
    'Sajikan dingin dari kulkas untuk potongan rapi dan aroma lemon paling segar. Simpan di kulkas hingga 3–4 hari.',
    '[{"name": {"en": "Slice Lemon Bars", "id": "Slice Lemon Bars"}, "price": "IDR 45,000", "description": {"en": "Layered Lemon Custard, Crushed Biscuit & Lemon Cheesecake", "id": "Lapisan Lemon Custard, Crushed Biscuit & Lemon Cheesecake"}}]'::jsonb,
    true,
    true
),
(
    'baby-cheesecake-box',
    'Baby Cheesecake (Box of 4)',
    'IDR 60,000',
    '/images/products/baby-cheesecake-box.jpg',
    'Baby Cheesecake Box of 4 isi aneka topping pilihan khas Ate Cake Delights',
    'Sharing box of 4 mini Basque cheesecakes with assorted toppings including plain & cookies and cream.',
    '1 Box isi 4 mini Basque cheesecake lembut dengan aneka topping favorit termasuk plain & cookies and cream.',
    'Perfect for sharing with family, friends, or gifting! Each box holds 4 bite-sized Basque cheesecakes featuring assorted gourmet toppings such as classic plain and cookies & cream.',
    'Pilihan paling pas untuk dinikmati bersama keluarga, teman, atau dijadikan bingkisan manis! 1 box berisi 4 mini Basque cheesecake lumer dengan aneka topping favorit termasuk original plain dan cookies & cream.',
    '["4 Mini Cheesecakes per Box", "Assorted Plain & Cookies & Cream", "Silky Melty Texture", "Great for Sharing & Gifting"]'::jsonb,
    '["Isi 4 Mini Cheesecake", "Aneka Topping Plain & Cookies & Cream", "Tekstur Lumer Lembut", "Cocok untuk Berbagi & Hadiah"]'::jsonb,
    '["Halal Cream Cheese", "Pure Heavy Cream", "Fresh Farm Eggs", "Cookies & Cream & Assorted Toppings"]'::jsonb,
    '["Cream Cheese Halal Pilihan", "Heavy Cream Murni", "Telur Segar", "Topping Cookies & Cream & Pilihan Lainnya"]'::jsonb,
    'Keep chilled before serving. Ideal paired with iced coffee or afternoon tea.',
    'Simpan di kulkas dan sajikan dingin. Cocok dinikmati bersama es kopi atau teh sore.',
    '[{"name": {"en": "Baby Cheesecake (Box of 4)", "id": "Baby Cheesecake (Box of 4)"}, "price": "IDR 60,000", "description": {"en": "1 box containing 4 mini Basque cheesecakes with assorted toppings", "id": "1 box isi 4 mini Basque cheesecake dengan aneka topping"}}]'::jsonb,
    true,
    true
),
(
    'tiramisu',
    'Classic Tiramisu (Halal)',
    'IDR 32,000',
    '/images/products/tiramisu.jpg',
    'Classic Tiramisu Halal dengan krim keju lembut, kopi hitam pekat, dan bubuk kakao murni',
    'Soft & light halal cream cheese tiramisu with rich black-coffee soaked ladyfinger and pure cocoa.',
    'Tiramisu halal dengan krim keju lembut nan ringan, ladyfinger kopi hitam pekat, dan taburan kakao murni.',
    'Crafted with soft, airy halal cream cheese layers, delicate ladyfingers dipped in aromatic black coffee, and dusted generously with pure cocoa powder. 100% alcohol-free and freshly assembled.',
    'Diracik dari lapisan krim keju halal yang lembut dan ringan, ladyfinger yang dicelup kopi hitam aromatik, serta taburan bubuk kakao murni. 100% bebas alkohol dan dirakit segar.',
    '["Rich Black Coffee Aroma", "Soft & Light Cream Cheese", "Pure Cocoa Dusting", "100% Halal & Alcohol-Free"]'::jsonb,
    '["Aroma Kopi Hitam Pekat", "Krim Keju Lembut & Ringan", "Taburan Kakao Murni", "100% Halal & Bebas Alkohol"]'::jsonb,
    '["Halal Cream Cheese & Whipped Cream", "Fresh Brewed Black Coffee", "Ladyfinger Biscuits", "Pure Cocoa Powder", "100% Alcohol-Free"]'::jsonb,
    '["Cream Cheese Halal & Whipped Cream", "Seduhan Kopi Hitam Segar", "Biskuit Ladyfinger", "Bubuk Kakao Murni", "100% Bebas Alkohol"]'::jsonb,
    'Enjoy chilled directly from the refrigerator. Keeps fresh for 3–4 days.',
    'Paling nikmat disantap langsung saat dingin dari kulkas. Tahan 3–4 hari di dalam kulkas.',
    '[{"name": {"en": "Regular Box", "id": "Regular Box"}, "price": "IDR 32,000", "description": {"en": "Individual dessert box portion", "id": "Porsi dessert box personal"}}]'::jsonb,
    true,
    true
),
(
    'cookies-pie',
    'Cookies Pie',
    'IDR 28,000',
    '/images/products/baby-cheesecake-box.jpg',
    'Cookies Pie renyah dengan isian lumer Chocolate Callebaut, Lotus Biscoff, dan Cream Cheese',
    'Buttery soft-baked cookie pie with indulgent fillings: Chocolate Callebaut, Lotus Biscoff, or Cream Cheese.',
    'Cookies pie renyah-lembut dengan isian melimpah pilihan: Chocolate Callebaut, Lotus Biscoff, atau Cream Cheese.',
    'Golden buttery cookie crust filled generously with your choice of Belgian Chocolate Callebaut, caramelized Lotus Biscoff, or creamy tangy Cream Cheese. Freshly baked for every batch.',
    'Kulit cookies mentega yang harum renyah di luar dan lembut di dalam, diisi melimpah pilihan Chocolate Callebaut, Lotus Biscoff karamel, atau Cream Cheese gurih. Dipanggang segar di setiap batch.',
    '["Golden Buttery Cookie Crust", "Generous Melty Filling", "Premium Callebaut & Biscoff", "100% Halal"]'::jsonb,
    '["Kulit Cookies Mentega Harum", "Isian Lumer Melimpah", "Cokelat Callebaut & Biscoff Asli", "100% Halal"]'::jsonb,
    '["Halal Butter & Pastry Flour", "Belgian Callebaut Chocolate", "Lotus Biscoff Spread", "Halal Cream Cheese", "Brown Sugar & Vanilla"]'::jsonb,
    '["Mentega Halal & Tepung Pilihan", "Cokelat Callebaut Belgia", "Selai Lotus Biscoff", "Cream Cheese Halal", "Gula Palem & Vanila"]'::jsonb,
    'Delicious at room temperature, or warm gently for 15–20 seconds in a microwave/oven for an extra gooey center.',
    'Nikmat disantap di suhu ruang, atau hangatkan 15–20 detik di microwave/oven agar isiannya makin lumer.',
    '[{"name": {"en": "Chocolate Callebaut", "id": "Chocolate Callebaut"}, "price": "IDR 28,000", "description": {"en": "Filled with rich Belgian Callebaut dark-milk chocolate", "id": "Isian cokelat Callebaut Belgia yang pekat dan lumer"}}, {"name": {"en": "Lotus Biscoff", "id": "Lotus Biscoff"}, "price": "IDR 28,000", "description": {"en": "Filled with authentic caramelized Lotus Biscoff spread", "id": "Isian selai karamel Lotus Biscoff otentik"}}, {"name": {"en": "Cream Cheese", "id": "Cream Cheese"}, "price": "IDR 28,000", "description": {"en": "Filled with sweet-savory smooth halal cream cheese", "id": "Isian cream cheese halal lembut manis-gurih"}}]'::jsonb,
    true,
    true
),
(
    'banana-pudding',
    'Banana Pudding',
    'IDR 25,000',
    '/images/products/banana-pudding.jpg',
    'Banana Pudding dengan cream custard lembut, egg drop cookies, dan pisang Sunpride',
    'Creamy vanilla custard pudding layered with egg drop cookies and fresh Sunpride bananas (archived seasonal menu).',
    'Pudding dengan cream custard lembut, egg drop cookies, dan potongan pisang Sunpride segar (menu arsip musiman).',
    'A comforting dessert box crafted with silky cream custard, tender egg drop cookies, and fresh Sunpride banana slices. Currently resting in our archive and ready to return on special batches.',
    'Dessert box lembut berisi cream custard harum, egg drop cookies yang menyatu lembut, dan potongan pisang Sunpride segar. Saat ini sedang diarsipkan dan siap dibuka kembali pada batch spesial.',
    '["Fresh Sunpride Bananas", "Velvety Cream Custard", "Soft Egg Drop Cookies", "Balanced Sweetness"]'::jsonb,
    '["Pisang Sunpride Segar", "Cream Custard Lembut", "Egg Drop Cookies Menyatu", "Manis Pas Tidak Enek"]'::jsonb,
    '["Fresh Sunpride Bananas", "Cream Custard", "Egg Drop Cookies", "Fresh Milk & Heavy Cream"]'::jsonb,
    '["Pisang Sunpride Segar", "Cream Custard Lembut", "Egg Drop Cookies", "Susu Segar & Heavy Cream"]'::jsonb,
    'Keep refrigerated and enjoy chilled within 2–3 days.',
    'Simpan di kulkas dan nikmati dingin dalam 2–3 hari.',
    '[{"name": {"en": "Regular Box", "id": "Regular Box"}, "price": "IDR 25,000", "description": {"en": "Individual dessert box portion", "id": "Porsi dessert box personal"}}]'::jsonb,
    false,
    false
),
(
    'signature-drinks',
    'Signature Drinks (Thai Tea & Ice Choco)',
    'IDR 15,000',
    '/images/products/signature-drinks.jpg',
    'Minuman segar Thai Tea dan Ice Chocolate khas Ate Cake Delights',
    'Refreshing chilled Thai Tea or rich Ice Chocolate (archived seasonal menu).',
    'Minuman dingin segar pilihan Thai Tea otentik atau Ice Chocolate pekat (menu arsip musiman).',
    'The refreshing drink companion to our cheesecakes and pies. Choose between aromatic brewed Thai Tea (IDR 15,000) or decadent Ice Chocolate (IDR 22,000). Currently archived and can be re-enabled anytime from Admin.',
    'Minuman pendamping segar untuk cheesecake dan cookies pie Ate. Tersedia pilihan Thai Tea seduh harum (IDR 15,000) dan Ice Chocolate pekat (IDR 22,000). Saat ini diarsipkan dan dapat diaktifkan kembali kapan saja dari Admin.',
    '["Refreshing & Cold", "Aromatic Thai Tea Brew", "Rich Dark Cocoa", "100% Halal"]'::jsonb,
    '["Segar & Dingin", "Aroma Teh Thailand Wangi", "Cokelat Pekat Legit", "100% Halal"]'::jsonb,
    '["Fresh Milk", "Authentic Thai Tea Leaves", "Dark Cocoa", "Natural Sugar"]'::jsonb,
    '["Susu Segar", "Daun Teh Thailand Asli", "Cokelat Pekat", "Gula Alami"]'::jsonb,
    'Shake well before drinking and enjoy chilled over ice.',
    'Kocok sebelum diminum dan nikmati dingin dengan es batu.',
    '[{"name": {"en": "Thai Tea", "id": "Thai Tea"}, "price": "IDR 15,000", "description": {"en": "Authentic aromatic brewed Thai Tea", "id": "Seduhan teh Thailand otentik beraroma harum"}}, {"name": {"en": "Ice Chocolate", "id": "Ice Chocolate"}, "price": "IDR 22,000", "description": {"en": "Rich and decadent iced chocolate", "id": "Cokelat dingin kental dan pekat"}}]'::jsonb,
    false,
    false
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    price = EXCLUDED.price,
    image_url = EXCLUDED.image_url,
    image_alt = EXCLUDED.image_alt,
    description_en = EXCLUDED.description_en,
    description_id = EXCLUDED.description_id,
    full_description_en = EXCLUDED.full_description_en,
    full_description_id = EXCLUDED.full_description_id,
    tasting_notes_en = EXCLUDED.tasting_notes_en,
    tasting_notes_id = EXCLUDED.tasting_notes_id,
    ingredients_en = EXCLUDED.ingredients_en,
    ingredients_id = EXCLUDED.ingredients_id,
    serving_guide_en = EXCLUDED.serving_guide_en,
    serving_guide_id = EXCLUDED.serving_guide_id,
    options = EXCLUDED.options,
    is_available = EXCLUDED.is_available,
    is_visible = EXCLUDED.is_visible,
    updated_at = timezone('utc'::text, now());

-- 8.3. Seed Data Ulasan & Bukti WhatsApp (@atedelights.bks — Bekasi & Jabodetabek)
INSERT INTO public.testimonials (
    id, location_en, location_id, image_url, image_alt, chat_image_url, chat_image_alt,
    customer_review_en, customer_review_id, concierge_reply_en, concierge_reply_id,
    order_details_en, order_details_id, is_published, display_order
) VALUES
(
    'bekasi-cheesecake-order',
    'VERIFIED ORDER · WEST BEKASI',
    'PESANAN TERVERIFIKASI · BEKASI BARAT',
    '/images/products/slice-cheesecake.jpg',
    'Slice Basque Cheesecake Ate Cake Delights Bekasi',
    '/images/chat_testi.jpg',
    'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights',
    'The Basque Cheesecake Lotus Biscoff and Original are unbelievably creamy! Scorched top smells amazing, not overly sweet, and arrived nicely chilled via Gojek in Bekasi.',
    'Min, Basque Cheesecake Lotus Biscoff sama Original-nya beneran lumer banget! Wangi karamel atasnya pas, manisnya ga bikin enek, nyampe Bekasi masih dingin rapi.',
    'Thank you so much Sobat Manis! So happy our Basque Cheesecake hit the spot 💛',
    'Terima kasih banyak Sobat Manis! Senang sekali Basque Cheesecake-nya cocok di lidah Kakak 💛',
    'Ordered: 2x Slice Basque Cheesecake (Original & Lotus Biscoff) · Friday Drop (West Bekasi)',
    'Pesanan: 2x Slice Basque Cheesecake (Original & Lotus Biscoff) · Kirim Jumat (Bekasi Barat)',
    true,
    1
),
(
    'jakarta-baby-box-order',
    'VERIFIED ORDER · EAST JAKARTA',
    'PESANAN TERVERIFIKASI · JAKARTA TIMUR',
    '/images/products/baby-cheesecake-box.jpg',
    'Baby Cheesecake Box of 4 dan Cookies Pie Ate Cake Delights',
    '/images/chat_testi.jpg',
    'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights',
    'Ordered the Baby Cheesecake Box of 4 and Callebaut Cookies Pie for family weekend coffee. Everyone loved it—the Callebaut filling melts so nicely when warmed!',
    'Pesen Baby Cheesecake isi 4 sama Cookies Pie Callebaut buat ngopi weekend bareng keluarga. Semua suka banget, isian cokelat Callebaut-nya lumer pas dihangatkan!',
    'Alhamdulillah! Thank you for sharing Ate Cake Delights with your family—see you in the next batch!',
    'Alhamdulillah! Terima kasih sudah berbagi manis bareng keluarga, ditunggu di batch berikutnya ya Kak!',
    'Ordered: 1x Baby Cheesecake (Box of 4) & 2x Cookies Pie (Callebaut) · Saturday Drop (East Jakarta)',
    'Pesanan: 1x Baby Cheesecake (Box of 4) & 2x Cookies Pie (Callebaut) · Kirim Sabtu (Jakarta Timur)',
    true,
    2
),
(
    'bekasi-lemon-tiramisu-order',
    'VERIFIED ORDER · GALAXY BEKASI',
    'PESANAN TERVERIFIKASI · GALAXY BEKASI',
    '/images/products/tiramisu.jpg',
    'Classic Tiramisu Halal dan Slice Lemon Bars Ate Cake Delights',
    '/images/chat_testi.jpg',
    'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights',
    'Finally found a 100% halal Tiramisu with bold black coffee flavor and super light cream! Paired it with Slice Lemon Bars—the tangy lemon custard layer is so refreshing!',
    'Akhirnya nemu Tiramisu 100% halal yang rasa kopi hitamnya berasa dan krimnya ringan! Dicoba bareng Slice Lemon Bars juga juara, lapisan lemon custard-nya seger banget!',
    'Thank you for the lovely review Kak! Lemon Bars and Halal Tiramisu are definitely a dream combo 💛',
    'Terima kasih banyak ulasannya Kak! Lemon Bars dan Tiramisu Halal memang pasangan favorit Sobat Manis 💛',
    'Ordered: 1x Classic Tiramisu (Halal) & 1x Slice Lemon Bars · Friday Drop (Galaxy Bekasi)',
    'Pesanan: 1x Classic Tiramisu (Halal) & 1x Slice Lemon Bars · Kirim Jumat (Galaxy Bekasi)',
    true,
    3
),
(
    'south-jakarta-custom-order',
    'VERIFIED ORDER · SOUTH JAKARTA',
    'PESANAN TERVERIFIKASI · JAKARTA SELATAN',
    '/images/about_hampers.jpg',
    'Custom Cake Basque Strawberry Cheesecake Ate Cake Delights',
    '/images/chat_testi.jpg',
    'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights',
    'Ordered a Custom Basque Strawberry Cheesecake D12 for my mom''s birthday. The ribbon, ATE topper, and fresh strawberries looked gorgeous and tasted divine!',
    'Pesen Custom Basque Strawberry Cheesecake D12 buat ulang tahun Ibu. Pita, topper ATE, dan stroberi segarnya cantik banget, rasanya juga lembut pol!',
    'Happy birthday to your mom! Truly honored to be part of such a warm family celebration 💛',
    'Selamat ulang tahun untuk Ibu ya Kak! Senang sekali bisa ikut merayakan momen hangat keluarga Kakak 💛',
    'Ordered: 1x Custom Basque Strawberry Cheesecake (D12 cm) · Chilled Instant Delivery (South Jakarta)',
    'Pesanan: 1x Custom Basque Strawberry Cheesecake (D12 cm) · Kurir Instan (Jakarta Selatan)',
    true,
    4
)
ON CONFLICT (id) DO NOTHING;

-- 8.4. Seed Data Visual Journal (@atedelights.bks Lookbook)
INSERT INTO public.journal_items (id, image_url, image_alt, caption, display_order) VALUES
('journal-1', '/images/products/slice-cheesecake.jpg', 'Slice Basque Cheesecake baru keluar dari oven untuk pengiriman batch mingguan', 'Freshly baked Basque Cheesecake for Friday & Saturday drops', 1),
('journal-2', '/images/products/baby-cheesecake-box.jpg', 'Baby Cheesecake Box of 4 dengan aneka topping favorit', 'Assorted Baby Cheesecake Box of 4 ready for Sobat Manis', 2),
('journal-3', '/images/products/tiramisu.jpg', 'Classic Tiramisu halal dengan taburan bubuk kakao murni', '100% Halal Classic Tiramisu dusted with pure cocoa', 3),
('journal-4', '/images/about_hampers.jpg', 'Custom Basque Strawberry Cheesecake lengkap dengan pita dan topper ATE', 'Custom celebration cakes crafted to order via WhatsApp', 4)
ON CONFLICT (id) DO NOTHING;
