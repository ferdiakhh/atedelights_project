-- ==============================================================================
-- ATE CAKE DELIGHTS — SUPABASE DATABASE SCHEMA & STORAGE SETUP
-- ==============================================================================
-- Panduan Eksekusi:
-- 1. Buka Supabase Dashboard (https://supabase.com/dashboard)
-- 2. Pilih Project Anda -> Buka menu "SQL Editor" di bilah kiri
-- 3. Klik "New Query", paste seluruh skrip SQL ini, lalu klik "RUN" (Ctrl+Enter)
-- 4. Semua tabel, relasi, storage bucket, dan data awal otomatis terbentuk 100%!
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL PRODUK KUE (PRODUCTS)
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    image_url TEXT NOT NULL,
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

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

-- 6. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

-- 6.1. Policies untuk Tabel Products (Idempotent: Drop & Re-create)
DROP POLICY IF EXISTS "Public read products" ON public.products;
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert products" ON public.products;
CREATE POLICY "Public insert products" ON public.products FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public update products" ON public.products;
CREATE POLICY "Public update products" ON public.products FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Public delete products" ON public.products;
CREATE POLICY "Public delete products" ON public.products FOR DELETE USING (true);

-- 6.2. Policies untuk Tabel Testimonials
DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert testimonials" ON public.testimonials;
CREATE POLICY "Public insert testimonials" ON public.testimonials FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public update testimonials" ON public.testimonials;
CREATE POLICY "Public update testimonials" ON public.testimonials FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Public delete testimonials" ON public.testimonials;
CREATE POLICY "Public delete testimonials" ON public.testimonials FOR DELETE USING (true);

-- 6.3. Policies untuk Tabel Journal Items
DROP POLICY IF EXISTS "Public read journal" ON public.journal_items;
CREATE POLICY "Public read journal" ON public.journal_items FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public insert journal" ON public.journal_items;
CREATE POLICY "Public insert journal" ON public.journal_items FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public update journal" ON public.journal_items;
CREATE POLICY "Public update journal" ON public.journal_items FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Public delete journal" ON public.journal_items;
CREATE POLICY "Public delete journal" ON public.journal_items FOR DELETE USING (true);

-- 6.4. Policies untuk Tabel Store Settings
DROP POLICY IF EXISTS "Public read settings" ON public.store_settings;
CREATE POLICY "Public read settings" ON public.store_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public upsert settings" ON public.store_settings;
CREATE POLICY "Public upsert settings" ON public.store_settings FOR ALL USING (true);

-- 7. STORAGE BUCKET UNTUK FOTO & SCREENSHOT WA
INSERT INTO storage.buckets (id, name, public) 
VALUES ('bakes-media', 'bakes-media', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies (Idempotent)
DROP POLICY IF EXISTS "Public read media" ON storage.objects;
CREATE POLICY "Public read media" ON storage.objects 
FOR SELECT USING (bucket_id = 'bakes-media');

DROP POLICY IF EXISTS "Allow public upload media" ON storage.objects;
CREATE POLICY "Allow public upload media" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'bakes-media');

DROP POLICY IF EXISTS "Allow public update media" ON storage.objects;
CREATE POLICY "Allow public update media" ON storage.objects 
FOR UPDATE USING (bucket_id = 'bakes-media');

DROP POLICY IF EXISTS "Allow public delete media" ON storage.objects;
CREATE POLICY "Allow public delete media" ON storage.objects 
FOR DELETE USING (bucket_id = 'bakes-media');

-- ==============================================================================
-- 8. INITIAL SEED DATA (DATA AWAL LENGKAP & SIAP PAKAI)
-- ==============================================================================

-- 8.1. Pengaturan Toko ('general') & Konten Halaman ('page_content')
INSERT INTO public.store_settings (key, value) VALUES
('general', '{
  "storeName": "Ate Cake Delights",
  "whatsappNumber": "6281234567890",
  "instagramHandle": "@atedelights.co",
  "operatingHours": {
    "en": "Hours: 08:00 - 20:00 WIB",
    "id": "Buka Setiap Hari: 08.00 – 20.00 WIB"
  },
  "announcement": {
    "enabled": false,
    "text": {
      "en": "Morning delivery slot is open for Jabodetabek area.",
      "id": "Slot pengiriman pagi hari telah dibuka untuk area Jabodetabek."
    }
  }
}'::jsonb),
('page_content', '{
  "hero": {
    "tag": {
      "en": "FRESHLY BAKED · HALAL & QUALITY INGREDIENTS",
      "id": "FRESHLY BAKED · 100% HALAL & QUALITY INGREDIENTS"
    },
    "titleLine1": { "en": "The Art of", "id": "Seni di Setiap" },
    "titleLine2": { "en": "Modern Patisserie.", "id": "Potongan." },
    "desc": {
      "en": "Freshly baked handcrafted entremets and pastries made with 100% halal and premium quality ingredients. Delivering happiness across Jabodetabek.",
      "id": "Kue pilihan segar dari oven, diracik dengan 100% bahan halal berkualitas dan ketelitian tinggi. Siap diantar ke seluruh Jabodetabek."
    },
    "exploreBtn": { "en": "EXPLORE COLLECTION", "id": "LIHAT MENU" },
    "chatBtn": { "en": "Chat with Us →", "id": "Chat Pemesanan →" },
    "imageUrl": "https://lh3.googleusercontent.com/aida-public/AB6AXuCgYrms0fo2la7sdeI0_Cp_it_u9Cz1SXJyJDZ_F63NvYBTs9KiUiIbgu9hiFr-jLxOkQLp2ZDNVbxWdFwxa8h70zJfqt3BPyeaMFgdbj1beYlIlIqMxBkcUNnhkC0Ux8LmL9lQsfUmP9aLhzuGdzjhYcDX3ZkjyEP7Pfg34M1SnnbfOasV5NeH5qgcdD-RbxnSZPo-m3VQhPjvfxibPgpfJSYCqpnl21tp-NANcbr3O-fhX7RQ9spHig",
    "imageAlt": "High-end editorial food photography of a single blue-glazed entremet pastry on a minimal cream ceramic plate."
  },
  "howToOrder": {
    "badge": { "en": "ORDERING RITUAL", "id": "PANDUAN PEMESANAN" },
    "quote": {
      "en": "“Halal, honest, and crafted with uncompromising flavor.”",
      "id": "“Bahan halal berkualitas, dipanggang segar dengan sepenuh hati.”"
    },
    "step1Title": { "en": "Select Your Bakes", "id": "Pilih Menu Favorit" },
    "step1Desc": {
      "en": "Browse our fresh collection of handcrafted entremets, basque cheesecake, and canelés.",
      "id": "Pilih entremets, basque cheesecake, atau canelés segar favorit Anda dari katalog pilihan."
    },
    "step2Title": { "en": "Quick WhatsApp Order", "id": "Pesan Cepat via WhatsApp" },
    "step2Desc": {
      "en": "Click any item to prepare an instant, pre-filled WhatsApp message for our concierge.",
      "id": "Klik menu yang diinginkan, format pesanan otomatis siap dikirimkan ke concierge WhatsApp kami."
    },
    "step3Title": { "en": "Jabodetabek Delivery", "id": "Diantar ke Seluruh Jabodetabek" },
    "step3Desc": {
      "en": "Chilled instant or sameday delivery safely brought to your doorstep across Jabodetabek.",
      "id": "Pengiriman cepat via kurir instan atau sameday dengan kemasan aman berpendingin ke alamat Anda."
    },
    "cta": {
      "en": "Consult or Order via WhatsApp →",
      "id": "Konsultasi Pesanan via WhatsApp →"
    }
  },
  "about": {
    "tag": {
      "en": "ATE ATELIER · PHILOSOPHY & STORY",
      "id": "ATE ATELIER · FILOSOFI & CERITA"
    },
    "title": {
      "en": "The Art of Sweetness, Born from Precision and Honest Ingredients.",
      "id": "Seni Meracik Manis, Lahir dari Ketelitian dan Kejujuran Rasa."
    },
    "lead": {
      "en": "We believe the finest pastries are born from honest ingredients, meticulous patience, and an unwavering commitment to halal integrity.",
      "id": "Kami percaya bahwa kue terbaik lahir dari bahan-bahan yang jujur, ketelitian tanpa kompromi, dan komitmen teguh pada kehalalan."
    },
    "heroImage": "/images/about_hero.jpg",
    "heroImageAlt": "Artisanal French copper canelé molds seasoned with natural beeswax on a marble bakery counter with morning sunlight.",
    "quote": {
      "en": "“Pastry is not merely dessert, but a small celebration of life’s best moments.”",
      "id": "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”"
    },
    "originTitle": {
      "en": "From a Small Kitchen to Your Celebration Table",
      "id": "Dari Dapur Kecil ke Meja Perayaan Anda"
    },
    "originText1": {
      "en": "ATE was born out of a profound passion for classic French patisserie, reimagined for modern Indonesian dessert connoisseurs who seek authentic taste without compromising halal principles.",
      "id": "ATE lahir dari kecintaan mendalam terhadap seni patisserie klasik Prancis, yang disesuaikan secara khusus bagi penikmat manis di Indonesia yang mengutamakan rasa autentik tanpa kompromi kehalalan."
    },
    "originText2": {
      "en": "Every pastry is developed with a strict ''no shortcuts'' philosophy. From sourcing pure Madagascar Bourbon vanilla beans to using food-grade natural beeswax for canelé molds, we ensure every element is 100% alcohol-free, gelatin-free from non-halal sources, and prepared fresh daily.",
      "id": "Setiap varian kue kami dikembangkan dengan prinsip ''no shortcuts''. Mulai dari memilih vanila Bourbon Madagaskar murni hingga pelapisan cetakan canelé menggunakan malam lebah (beeswax) alami food-grade, kami memastikan 100% bebas rum/alkohol, bebas gelatin non-halal, dan selalu dipanggang segar setiap pagi."
    },
    "hampersTitle": {
      "en": "Thoughtfully Packaged for Gifting",
      "id": "Dikemas Khusus untuk Berbagi Momen Manis"
    },
    "hampersDesc": {
      "en": "Every box is designed as a luxurious gift experience, complete with signature cobalt blue wax seal, satin ribbon, and personalized card.",
      "id": "Setiap kotak dirancang sebagai pengalaman hadiah yang berkesan, lengkap dengan segel lilin biru kobalt signature, pita satin premium, dan kartu ucapan personal."
    }
  },
  "atelier": {
    "badge": { "en": "THE ATELIER", "id": "CERITA KAMI" },
    "title": { "en": "Crafting Honest Sweetness", "id": "Seni Meracik Manis Penuh Makna" },
    "quote": {
      "en": "“Pastry is not merely dessert, but a small celebration of life’s best moments.”",
      "id": "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”"
    },
    "desc": {
      "en": "Every morning in our studio, we prepare fresh batches with unhurried patience, respecting classical techniques while tailoring recipes for halal certified standards.",
      "id": "Setiap pagi di studio dapur kami, kami memanggang dengan ketelitian dan kesabaran, memadukan teknik klasik dengan bahan baku halal bersertifikat."
    }
  }
}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- 8.2. Seed Data Produk Kue (Lengkap dengan Varian & Saran Penyajian)
INSERT INTO public.products (id, name, price, image_url, image_alt, description_en, description_id, full_description_en, full_description_id, tasting_notes_en, tasting_notes_id, ingredients_en, ingredients_id, serving_guide_en, serving_guide_id, options, is_available) VALUES
('basque-cheesecake', 'Basque Cheesecake', 'IDR 75,000', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoYdwphSvFqM4SZUDOlZgZSUdsdkXrHfa959s3KMyNcxJFFWCKckRI_tdH2CHrBbdpGM8ozvCfS6ny0FR7S9S_T44O6EFymf9Pha3I2DPJ6r7Id8Twviwf9datOf2JmVmQI-rfH7pmZGMLOcCKfJik9V-HczpkCj2CftlciHErgZmwR0RtOyah_eVzvsFpht4Lq7-XPcQQ09sjg0TbO_B5Mtt8nt9fePznAZQphlsT9OcNQJB61nOW7Q', 'Single slice of Basque Cheesecake on a cream ceramic plate.', 'Classic caramelized exterior with rich, creamy molten center.', 'Luar manis terkaramelisasi, tengahnya lumer dan creamy.', 'Freshly baked daily inspired by the classic San Sebastián recipe. Made with halal premium cream cheese and fresh ingredients, achieving a signature smoky caramelized crust and a silky molten center that melts in your mouth.', 'Dipanggang segar setiap hari dengan resep klasik San Sebastián. Menggunakan bahan halal berkualitas dan cream cheese premium pilihan, menghasilkan aroma karamel smoky yang menggoda dan tekstur tengah yang lembut lumer di mulut.', '["Creamy Molten Center", "Smoky Caramelized Crust", "Pure Vanilla Infusion", "Subtle Pinch of Salt"]'::jsonb, '["Tengahnya Lumer Creamy", "Aroma Karamel Smoky", "Vanila Alami Lembut", "Sentuhan Gurih Alami"]'::jsonb, '["Halal Premium Cream Cheese", "Fresh Farm Eggs", "Pure Dairy Heavy Cream", "Madagascar Bourbon Vanilla", "Natural Sea Salt", "100% Halal & No Alcohol"]'::jsonb, '["Cream Cheese Premium Bersertifikat Halal", "Telur Segar Pilihan", "Dairy Heavy Cream Murni", "Ekstrak Vanila Madagaskar", "Garam Laut Alami", "100% Halal (Tanpa Alkohol & Tanpa Gelatin Non-Halal)"]'::jsonb, 'Best served chilled, or rest for 10-15 minutes at room temperature before enjoying for maximum creaminess. Keeps fresh in refrigerator for up to 4 days.', 'Paling nikmat dinikmati saat dingin, atau diamkan 10–15 menit di suhu ruang agar tengahnya makin lumer. Tahan hingga 4 hari di dalam kulkas.', '[{"name": {"en": "Single Slice", "id": "Per Potong (Single Slice)"}, "price": "IDR 75,000", "description": {"en": "Individually boxed in hygienic parchment packaging", "id": "Dikemas rapi & higienis dalam kotak individual"}}, {"name": {"en": "Whole Cake (16cm)", "id": "Satu Loyang Utuh (16cm)"}, "price": "IDR 380,000", "description": {"en": "Serves 6–8 portions, presented in signature ribbon gift box", "id": "Untuk 6–8 porsi, cocok untuk hampers dengan kotak pita mewah"}}]'::jsonb, true),
('classic-canele', 'Classic Canelé (Halal)', 'IDR 55,000', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBc6l7OxVjUMDiViaTq0QZ3pz4uLLPSaLeYT9uutb_jaSrrxlEEx_-Hz4k6a2HVN1B-w4ZRWFd2Hr8yhI76egOU27gxWqkscSvaqvwiToKkWHvzxVu2tuJBKbglk8-DTs1p77qmGcdeVvUeqSVo94uKGcckb-N6d5wSp-NGVGU86p2dLmsqnhcTs0QSwfHZtOr8hj-D9BuH53IocAtzvQT90kTWwwR19tygyZpLZRizkH3Mmr7z53Wmpw', 'Single golden-brown Classic Canelé on a cream ceramic plate.', 'Crisp caramelized shell with soft, vanilla custard core (100% Halal & Non-Alcohol).', 'Kulit luar renyah garing, bagian dalam lembut beraroma vanila karamel (100% Halal & Tanpa Alkohol).', 'Authentic French Bordeaux canelé baked fresh in natural beeswax-coated fluted molds. Specially crafted using 100% halal ingredients—replacing traditional alcohol with intense natural Madagascar vanilla bean and rich butterscotch custard notes.', 'Canelé klasik khas Bordeaux yang dipanggang segar dalam cetakan tembaga berlapis beeswax alami. Diformulasikan khusus dengan 100% bahan halal tanpa alkohol, menghasilkan kerak karamel yang renyah dengan isian custard wangi vanila legit.', '["Crispy Beeswax Caramel Shell", "Tender Honeycomb Custard", "Rich Madagascar Vanilla", "Zero Alcohol / 100% Halal"]'::jsonb, '["Kerak Karamel Garing Alami", "Tekstur Sarang Madu Lembut", "Aroma Vanila Madagaskar Murni", "100% Halal Tanpa Alkohol"]'::jsonb, '["French Butter", "Fresh Milk & Heavy Cream", "Madagascar Bourbon Vanilla Bean", "Pastry Flour", "Natural Organic Beeswax Coating", "100% Alcohol-Free Recipe"]'::jsonb, '["Mentega Halal Pilihan", "Susu Segar & Heavy Cream", "Biji Vanila Bourbon Madagaskar Murni", "Tepung Terigu Khusus Pastry", "Lapisan Beeswax Alami Food-Grade", "100% Bebas Rum / Alkohol"]'::jsonb, 'Best enjoyed on the day of delivery to experience the crisp contrast. Can be re-crisped in a preheated oven at 180°C for 3-4 minutes, then cooled for 10 minutes.', 'Paling nikmat dinikmati di hari pengiriman untuk merasakan kontras garingnya. Bisa dipanaskan ulang di oven suhu 180°C selama 3–4 menit lalu dinginkan 10 menit agar garing kembali.', '[{"name": {"en": "Single Piece", "id": "1 Pcs (Satuan)"}, "price": "IDR 55,000", "description": {"en": "Individually presented in protective wax wrapper", "id": "Dikemas satuan dengan kertas lilin higienis"}}, {"name": {"en": "Box of 4", "id": "Kotak Isi 4"}, "price": "IDR 210,000", "description": {"en": "Presented in elegant drawer gift box with ribbon", "id": "Kemasan kotak laci elegan berpita"}}, {"name": {"en": "Box of 6", "id": "Kotak Isi 6"}, "price": "IDR 300,000", "description": {"en": "Ideal for hampers, gifting, or family sharing", "id": "Paling pas untuk hampers dan berbagi"}}]'::jsonb, true),
('modern-canele', 'Modern Canelé (Halal)', 'IDR 60,000', 'https://lh3.googleusercontent.com/aida-public/AB6AXuABa50jnHYvYPfU2gLCaSGTaw45ScCSDhKRIgAVomvlRQmjk9h0rRJfHyxvA4KN5g8WzAWWy2BjZQW2P131SI7uj6yIiwaQ4FTzNWRQcLOTTBuLfRlEO55nKMysLvd3VPWNvGUISeknSQ5h_2TXU7cJAs5KkzwwFh5WJ34vrYYaGz3_YcYXbaq8ARQde9onwVKmEww-1WEKdlI5kIAgrBCL3f1f4VUIJoUfyFS54Y_H5jZV_woh8-SMZQ', 'Modern Canelé with purple glaze on a cream ceramic plate.', 'Signature botanical purple glaze with edible 24k gold leaf (100% Halal).', 'Canelé renyah berbalut glaze ungu signature dan sentuhan emas 24k (100% Halal).', 'A contemporary artisanal reinterpretation of the canelé. Features our crunchy caramelized shell crowned with botanical purple glaze and edible 24k gold leaf. Prepared with 100% halal ingredients.', 'Inovasi cantik canelé kontemporer. Mempertahankan tekstur renyah karamel, dipadukan lelehan glaze botani ungu signature ATE dan taburan emas murni 24k (edible). 100% Halal dan nikmat.', '["Velvety Purple Glaze", "Subtle Floral Aroma", "Crispy Caramel Shell", "Edible 24k Gold Accent"]'::jsonb, '["Glaze Ungu Lembut", "Aroma Bunga Alami Ringan", "Luar Garing Karamel", "Aksen Emas Murni 24k"]'::jsonb, '["Natural Botanical Glaze", "Certified Edible 24k Gold Leaf", "Pure Bourbon Vanilla", "Dairy Cream", "100% Alcohol-Free Halal Recipe"]'::jsonb, '["Glaze Botani Alami", "Lembaran Emas Murni 24k (Edible)", "Vanila Madagaskar Murni", "Heavy Cream Segar", "100% Bahan Halal & Bebas Alkohol"]'::jsonb, 'Enjoy chilled or at cool room temperature. Delicious alongside fresh coffee or premium tea.', 'Sajikan pada suhu ruang sejuk atau dingin. Sangat pas dinikmati bersama kopi atau teh favorit.', '[{"name": {"en": "Single Piece", "id": "1 Pcs (Satuan)"}, "price": "IDR 60,000", "description": {"en": "Gold-accented presentation box", "id": "Kemasan aksen emas individual"}}, {"name": {"en": "Duo Tasting (1 Classic + 1 Modern)", "id": "Paket Duo (1 Classic + 1 Modern)"}, "price": "IDR 110,000", "description": {"en": "Perfect pair to compare both signature flavors", "id": "Dua rasa signature untuk eksplorasi rasa"}}, {"name": {"en": "Curated Box of 6", "id": "Kotak Campur Isi 6 (3 Classic + 3 Modern)"}, "price": "IDR 340,000", "description": {"en": "3 Classic + 3 Modern in luxury presentation gift box", "id": "3 Classic + 3 Modern dalam kotak hadiah eksklusif"}}]'::jsonb, true)
ON CONFLICT (id) DO NOTHING;

-- 8.3. Seed Data Ulasan & Bukti WhatsApp
INSERT INTO public.testimonials (id, location_en, location_id, image_url, image_alt, chat_image_url, chat_image_alt, customer_review_en, customer_review_id, concierge_reply_en, concierge_reply_id, order_details_en, order_details_id, is_published, display_order) VALUES
('jakarta-order', 'VERIFIED ORDER · SOUTH JAKARTA', 'PESANAN TERVERIFIKASI · JAKARTA SELATAN', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeooMmSkBsAP8JEjkLXmXSyGpIxhTfK5xPghnhpBlQ67GMOkS85oEQ7qm_5dqBPAyUMvSIgflB-W1VIXGIx5FZQuVL-ISGWpaAij3ee3uxz1equJvkKhusT40YHHAJYbA19DE_osh9eNU-4gHPijarCkqQtfnDnwnp0RLGt9W7biTOkqxlIrcYjprhOG4JHtUHx4Xma5DveEcczyAsBAbXkKSHxkBzOH_tcMKn3pL5nquspE4dtV8ckA', 'Ate Cake Delights luxury pastry box on a rustic table', '/images/chat_testi.jpg', 'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights', 'The basque cheesecake has an incredibly molten center! Scorched crust is spot-on, fragrant cheese aroma, and feels very premium. So grateful there''s a 100% halal version.', 'Min, basque cheesecake-nya beneran melting banget tengahnya! Scorched crust-nya pas, kejunya wangi dan berasa premium. Seneng banget ada versi halalnya.', 'Thank you so much! We are thrilled our halal artisanal recipe and premium ingredients suit your taste.', 'Terima kasih banyak Kak! Senang sekali resep halal & bahan premium kami cocok di lidah Kakak.', 'Ordered: 1x Basque Cheesecake (Whole 16cm) · Chilled Instant Courier (South Jakarta)', 'Pesanan: 1x Basque Cheesecake (Whole 16cm) · Dikirim via Kurir Instan Berpendingin (Jakarta Selatan)', true, 1),
('tangerang-order', 'VERIFIED ORDER · BSD SOUTH TANGERANG', 'PESANAN TERVERIFIKASI · BSD TANGERANG SELATAN', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz_V7msqoLxG1GA6WQy3bfb7WYxXSXzBoRSs9W-NOYuVE0BqT3X_jBNTTxKYHwuImauhfYwiHR_Pit-f6yOnsiLTwCjwYW2Sv-QnETlIOXw2GSgrqwK8GlE6QgJIs8vmhRJ_56G0mGJhw38O6mthie6AZNOMGnpbR94Nk5eTxz0CMmiSE9dDeOxh5GOvc_Keo9dV0moaK5FqgsoXRcpEtNozsrAv7N7cav1lhMh6LvSFg3pCDKlzNQUA', 'Hand holding a cut-open fresh Halal Canelé', '/images/chat_testi.jpg', 'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights', 'The canelé outer crust is so perfectly caramelized and crunchy, rich natural vanilla scent even without alcohol. Definitely reordering for my office hampers in BSD!', 'Canelé-nya renyah parah kulit luarnya, wangi vanillanya berasa banget walau tanpa alkohol. Bakal repeat order buat hampers kantor di BSD nih!', 'We look forward to your repeat order! Thank you for the wonderful feedback!', 'Ditunggu repeat order-nya Kak, terima kasih banyak!', 'Ordered: Box of 6 Assorted Canelés · Sameday Chilled Courier (BSD Tangerang)', 'Pesanan: Box of 6 Assorted Canelés · Pengiriman Sameday Chilled (BSD Tangerang)', true, 2),
('bekasi-order', 'VERIFIED ORDER · WEST BEKASI', 'PESANAN TERVERIFIKASI · BEKASI BARAT', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMPy8sVzr-qtYHO1ElRfRVWE2FTJW-WWoFhfOoEMgblWj8_DOEGfLHLjSGhdKO4IC1ZCfovs1iLSIjSuT5elnhNlv4oSGNAz8HQ5CWl3kw_9vmKrbsBJPgkDVNGImAo7sGH39OzbGGzj9R_EmNyDdT0Q4p46y1-5pAlzrqJf1WfURu_peCAhvqiyCOURVAO7MFHz5g-lJgqvCVEYg5_h2Xr0DjLBGp8cLeYjHt3h77Gu6XNC1EXy-msA', 'Ate Cake Delights luxury cream pastry box with cobalt blue wax seal', '/images/chat_testi.jpg', 'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights', 'Ordered a canelé gift box for my colleague''s birthday in Bekasi. The packaging is pure luxury with wax seal, and pastries arrived crisp & fresh!', 'Pesen hampers canelé buat ultah rekan di Bekasi, box-nya mewah banget ada wax seal birunya, dan kuenya nyampe masih crispy fresh. Sangat recommended!', 'Alhamdulillah, so delighted we could be a part of your special celebratory moment!', 'Alhamdulillah, senang sekali bisa jadi bagian momen spesial Kakak di Bekasi!', 'Ordered: 2x Box of 4 Modern Canelés · Sameday Chilled Courier (West Bekasi)', 'Pesanan: 2x Box of 4 Modern Canelés · Kurir Sameday Berpendingin (Bekasi Barat)', true, 3),
('depok-order', 'VERIFIED ORDER · DEPOK', 'PESANAN TERVERIFIKASI · DEPOK', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk1Zm27LhJGHdkF4mzvmHlHq9uSZzdUn3mI_3hDNw2FTsWFfVUdp4GQ0e1YQgkE5ozPfNFtz9lpRGU-oY9M1Cwh4XLlUUuqGDuVolDIZMO-oTptFAZYgofV7Qf_8hXwPdJWFSY89Q5dzUOzINzRAsGuae0iucXYN1MjMKlU-r5-CyASYe2EpD6URZd62lMyZfXu1RW-gVE2Ywcm4ya0sf61hvALqQM1pxq_BrBzmJh7PEmG4I7nWgzzg', 'Close-up of plated Ate Cake Delights dessert with cream and delicate garnish', '/images/chat_testi.jpg', 'Screenshot chat WhatsApp testimoni pelanggan Ate Cake Delights', 'Cheesecake texture is silky smooth and sweetness is very well balanced, never overwhelming. Delivery to Depok was perfectly chilled in insulated pack!', 'Tekstur kuenya super smooth dan balance manisnya, ga bikin enek. Pengiriman ke Depok aman banget pake thermal packaging. Mantap!', 'Thank you so much! Cake freshness and chilled safety are always our highest priority.', 'Terima kasih Kak! Kesegaran dan keamanan pengiriman kue selalu jadi prioritas utama kami.', 'Ordered: 3x Basque Cheesecake (Single Slice) · Chilled Instant Delivery (Depok)', 'Pesanan: 3x Basque Cheesecake (Single Slice) · Kurir Instan (Depok)', true, 4)
ON CONFLICT (id) DO NOTHING;

-- 8.4. Seed Data Visual Journal (Instagram Lookbook)
INSERT INTO public.journal_items (id, image_url, image_alt, caption, display_order) VALUES
('journal-1', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMPy8sVzr-qtYHO1ElRfRVWE2FTJW-WWoFhfOoEMgblWj8_DOEGfLHLjSGhdKO4IC1ZCfovs1iLSIjSuT5elnhNlv4oSGNAz8HQ5CWl3kw_9vmKrbsBJPgkDVNGImAo7sGH39OzbGGzj9R_EmNyDdT0Q4p46y1-5pAlzrqJf1WfURu_peCAhvqiyCOURVAO7MFHz5g-lJgqvCVEYg5_h2Xr0DjLBGp8cLeYjHt3h77Gu6XNC1EXy-msA', 'Luxury cream pastry boxes with cobalt blue wax seals on a marble table', 'Signature gift boxes ready for morning dispatch', 1),
('journal-2', 'https://lh3.googleusercontent.com/aida-public/AB6AXuABfCzM3QGbCU8sDLhzMgxmY3th2klhT3F9goIJPC664DmNINViZJTzJqE4dqkOmiO57W1BowDRfDw-uGdM4Cd8JcrFOr1tKui6OvQ5zCFHrq6deaKcLyscWwex9Dxj1uHcdw_k-8WvGsonQIjJUoHzlklsO0sirEKtNkdzDedFSKeX4pvIdCKm5e3L4fIKVtWxThNUU3dz8rcxh1Ujn40CO55Kdtu5M2vNuzJFOCkf3tTpj1Eojp1svg', 'Refreshing iced beverage in a fluted glass on a minimalist cafe table', 'Pairing our bakes with cold brew infusion', 2),
('journal-3', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnACpB5MIUQU-Px1sQpJr06BAtOGSCrIC64C8tTw8ZBYXSVTYwaQPEf9uW2hL2WhB3PAukRqLkETr45awDdRVyqF1Y0jo2wo89s1BYLpPO1VCMzFmc8jN1VL7nv8ecm3j9_Sblirxpscs4kI-FYQuMwnPQHXFHy9y3xEYj2V2ovMT1wfwCcKwp-hsmEqkyqvgDL6prWnBSNeDjO6rv7qLtcoVBNnmC1zqEM3NykxuvUqZucpVd69WGwg', 'Minimalist luxury cafe corner with warm wood accents and cream walls', 'Quiet morning atmosphere at the studio', 3),
('journal-4', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk1Zm27LhJGHdkF4mzvmHlHq9uSZzdUn3mI_3hDNw2FTsWFfVUdp4GQ0e1YQgkE5ozPfNFtz9lpRGU-oY9M1Cwh4XLlUUuqGDuVolDIZMO-oTptFAZYgofV7Qf_8hXwPdJWFSY89Q5dzUOzINzRAsGuae0iucXYN1MjMKlU-r5-CyASYe2EpD6URZd62lMyZfXu1RW-gVE2Ywcm4ya0sf61hvALqQM1pxq_BrBzmJh7PEmG4I7nWgzzg', 'Close-up of plated dessert with delicate garnishes on a cream plate', 'Attention to the finest detail in every portion', 4)
ON CONFLICT (id) DO NOTHING;
