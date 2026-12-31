import { Language } from "@/context/LanguageContext";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedProductOption {
  name: LocalizedText;
  price: string;
  description?: LocalizedText;
}

export interface LocalizedProduct {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
  description: LocalizedText;
  fullDescription: LocalizedText;
  tastingNotes: {
    en: string[];
    id: string[];
  };
  ingredients: {
    en: string[];
    id: string[];
  };
  servingGuide: LocalizedText;
  options: LocalizedProductOption[];
}

export const translations = {
  nav: {
    collection: { en: "COLLECTION", id: "MENU" },
    howToOrder: { en: "HOW TO ORDER", id: "CARA PESAN" },
    testimonials: { en: "REVIEWS", id: "ULASAN" },
    atelier: { en: "ATELIER", id: "CERITA KAMI" },
    hours: { en: "HOURS", id: "JAM BUKA" },
    location: "JABODETABEK, ID",
    cta: { en: "ORDER NOW", id: "PESAN SEKARANG" },
    shortCta: { en: "ORDER", id: "PESAN" },
    drawerDirectory: { en: "DIRECTORY", id: "DIREKTORI" },
    drawerClose: { en: "CLOSE", id: "TUTUP" },
    drawerItems: [
      {
        num: "01.",
        href: "/#collection",
        targetId: "collection",
        title: { en: "The Bakes", id: "Pilihan Menu" },
      },
      {
        num: "02.",
        href: "/about",
        title: { en: "The Atelier", id: "Cerita Kami" },
      },
      {
        num: "03.",
        href: "/#how-to-order",
        targetId: "how-to-order",
        title: { en: "How to Order", id: "Cara Pesan" },
      },
      {
        num: "04.",
        href: "/#testimonials",
        targetId: "testimonials",
        title: { en: "Customer Reviews", id: "Ulasan Pelanggan" },
      },
      {
        num: "05.",
        href: "/#journal",
        targetId: "journal",
        title: { en: "Visual Journal", id: "Dokumentasi Visual" },
      },
    ],
  },
  hero: {
    tag: {
      en: "WEEKLY PRE-ORDER BATCH · 100% HALAL",
      id: "PRE-ORDER BATCH MINGGUAN · 100% HALAL",
    },
    titleLine1: { en: "The Art of", id: "Seni di Setiap" },
    titleLine2: { en: "Modern Patisserie.", id: "Potongan." },
    desc: {
      en: "Handcrafted Basque cheesecakes and artisanal dessert boxes made with 100% halal ingredients. Freshly baked on dispatch day across Jabodetabek.",
      id: "Kue pilihan segar dari oven, diracik dengan 100% bahan halal berkualitas dan ketelitian tinggi. Dipanggang segar saat hari pengiriman ke seluruh Jabodetabek.",
    },
    exploreBtn: { en: "EXPLORE BATCH MENU", id: "LIHAT MENU BATCH" },
    chatBtn: { en: "Join Pre-Order →", id: "Ikut Pre-Order →" },
  },
  curated: {
    title: { en: "BATCH MENU SELECTION", id: "MENU BATCH MINGGU INI" },
    subtitle: {
      en: "Handcrafted in limited weekly batches. 100% Halal & fresh on dispatch day. Click for details & order.",
      id: "Dipanggang segar dalam kuota terbatas untuk batch minggu ini. Klik menu untuk detail rasa & pemesanan.",
    },
    viewDetails: { en: "VIEW DETAILS", id: "LIHAT DETAIL" },
    inquireAction: { en: "+ Join Pre-Order via WA", id: "+ Ikut PO via WhatsApp" },
  },
  atelier: {
    badge: { en: "WEEKLY BATCH RITUAL", id: "PANDUAN PRE-ORDER MINGGUAN" },
    quote: {
      en: "“Halal, honest, and crafted fresh on dispatch day.”",
      id: "“Bahan halal berkualitas, dipanggang segar di hari pengiriman.”",
    },
    step1Tag: "01",
    step1Title: { en: "Select Batch Menu", id: "Pilih Menu Batch Ini" },
    step1Desc: {
      en: "Choose your favorite slice cheesecake, baby box, or dessert box from this week's active menu.",
      id: "Pilih varian slice cheesecake, baby cheesecake box, atau dessert box favorit Anda dari menu batch minggu ini.",
    },
    step2Tag: "02",
    step2Title: { en: "Order Window (Mon – Wed)", id: "Pesan Cepat (Senin – Rabu)" },
    step2Desc: {
      en: "Click your desired bake to send an instant pre-filled WhatsApp message before slots fill up.",
      id: "Klik menu pilihan untuk mengirim format pesanan otomatis ke WhatsApp kami sebelum kuota batch penuh.",
    },
    step3Tag: "03",
    step3Title: {
      en: "Fresh Delivery (Fri & Sat)",
      id: "Pengiriman Segar (Jumat & Sabtu)",
    },
    step3Desc: {
      en: "Freshly baked and safely delivered chilled to your doorstep across Jabodetabek.",
      id: "Kue dipanggang segar saat hari pengiriman dan diantar dengan aman via kurir berpendingin ke seluruh Jabodetabek.",
    },
    cta: {
      en: "Consult or Join Pre-Order via WhatsApp →",
      id: "Tanya Slot Pre-Order via WhatsApp →",
    },
  },
  conciergeLogs: {
    tag: { en: "CUSTOMER REVIEWS & PRAISE", id: "KATA MEREKA" },
    title: {
      en: "Real moments from our Jabodetabek daily morning drops.",
      id: "Momen manis pengiriman harian area Jabodetabek.",
    },
  },
  journal: {
    title: {
      en: "@ATEDELIGHTS.CO — VISUAL JOURNAL",
      id: "DOKUMENTASI KAMI — @ATEDELIGHTS.CO",
    },
  },
  footer: {
    studioTitle: { en: "Ate Cake Delights", id: "Ate Cake Delights" },
    studioLocation: "Jabodetabek, Indonesia",
    quickLinksTitle: { en: "QUICK LINKS", id: "NAVIGASI CEPAT" },
    linkCollection: { en: "Explore Menu", id: "Lihat Menu" },
    linkAtelier: { en: "Our Story", id: "Cerita Kami" },
    linkConcierge: { en: "Order via WhatsApp", id: "Pesan via WhatsApp" },
    hours: {
      en: "Hours: 08:00 - 20:00 WIB",
      id: "Buka Setiap Hari: 08.00 – 20.00 WIB",
    },
    socialTitle: { en: "SOCIAL & COMMUNITY", id: "MEDIA SOSIAL" },
    copyright: "© 2026 ATE CAKE DELIGHTS · ATEDELIGHTS.CO",
  },
  drawer: {
    badge: {
      en: "ATE DELIGHTS · FRESHLY BAKED",
      id: "ATE DELIGHTS · FRESHLY BAKED",
    },
    dropTag: { en: "100% HALAL & QUALITY INGREDIENTS", id: "100% HALAL & BAHAN BERKUALITAS" },
    seriesTag: {
      en: "DELIVERY AROUND JABODETABEK",
      id: "PENGIRIMAN SELURUH JABODETABEK",
    },
    formatLabel: { en: "Select Format & Portion", id: "Pilih Ukuran & Porsi" },
    tastingLabel: { en: "Tasting Notes & Profile", id: "Karakter Rasa" },
    ingredientsLabel: {
      en: "Halal & Quality Ingredients",
      id: "Jaminan Bahan Halal & Berkualitas",
    },
    servingLabel: {
      en: "Serving & Storage Tips",
      id: "Saran Penyajian & Penyimpanan",
    },
    dispatchTag: { en: "Weekly Pre-Order Delivery", id: "Pengiriman Pre-Order Mingguan" },
    dispatchDetail: {
      en: "Batch Dispatch: Friday & Saturday",
      id: "Jadwal Kirim: Jumat & Sabtu",
    },
    confirmBtn: {
      en: "JOIN PRE-ORDER VIA WHATSAPP",
      id: "IKUT PRE-ORDER VIA WHATSAPP",
    },
    waMessage: (
      lang: Language,
      name: string,
      option: string,
      price: string,
      batchName?: string,
      deliveryWindow?: string
    ) => {
      const bName = batchName || "PO BATCH 2";
      const dWin = deliveryWindow || (lang === "en" ? "Fri & Sat" : "Jumat & Sabtu");
      if (lang === "en") {
        return encodeURIComponent(
          `Hello Ate Cake Delights (@atedelights.co),\n\nI would like to join Pre-Order ${bName}:\n• Menu: ${name}\n• Option: ${option} (${price})\n• Delivery Schedule: ${dWin}\n\nPlease confirm if slot is still available. Thank you!`
        );
      }
      return encodeURIComponent(
        `Halo Ate Cake Delights (@atedelights.co),\n\nSaya ingin ikut Pre-Order ${bName}:\n• Menu: ${name}\n• Pilihan: ${option} (${price})\n• Jadwal Pengiriman: ${dWin}\n\nApakah slot batch ini masih tersedia? Terima kasih!`
      );
    },
  },
  aboutPage: {
    tag: {
      en: "OUR STORY & PHILOSOPHY · EST. 2026",
      id: "FILOSOFI & CERITA KAMI · EST. 2026",
    },
    title: {
      en: "The Art of Baking, Born from Precision and Honest Flavor.",
      id: "Seni Meracik Manis, Lahir dari Ketelitian dan Kejujuran Rasa.",
    },
    lead: {
      en: "Inspired by classical French patisserie and rooted in modern halal artisanal baking. Every batch is freshly baked with uncompromising care for our community across Jabodetabek.",
      id: "Terinspirasi dari keanggunan patisserie klasik Prancis, berpadu dengan komitmen bahan halal berkualitas tinggi. Setiap kue dipanggang segar setiap pagi untuk memanjakan momen istimewa Anda di seluruh Jabodetabek.",
    },
    backToMenu: {
      en: "← Back to Collection",
      id: "← Kembali ke Menu Utama",
    },
    quote: {
      en: "“Pastry is not merely dessert; it is an intimate celebration of life's finest moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”",
    },
    originTitle: {
      en: "The Story Behind ATE",
      id: "Makna di Balik Nama ATE",
    },
    originText1: {
      en: "Born in 2026, Ate Cake Delights was founded on a simple yet profound devotion: bringing the architectural precision of classical French viennoiserie and Basque baking to Jakarta, crafted purely with halal, honest ingredients.",
      id: "Lahir di tahun 2026, Ate Cake Delights didirikan dengan sebuah dedikasi sederhana namun mendalam: menghadirkan keindahan arsitektural patisserie klasik Prancis dan Basque ke Jakarta, diracik murni dengan bahan-bahan halal yang jujur dan bermutu tinggi.",
    },
    originText2: {
      en: "The name 'ATE' celebrates the pure joy of eating well—the sensory moment when a crisp beeswax caramelized crust gives way to a tender, fragrant custard heart, turning quiet mornings into treasured rituals.",
      id: "Nama 'ATE' terinspirasi dari kenikmatan sejati saat menyantap hidangan manis (to eat)—sensasi ketika kulit karamel renyah berpadu dengan kelembutan custard wangi vanila di tengahnya, mengubah pagi biasa menjadi perayaan rasa yang membekas.",
    },
    pillarsTitle: {
      en: "Our Three Guiding Pillars",
      id: "Tiga Janji Utama Kami",
    },
    pillar1Title: {
      en: "100% Halal by Conviction",
      id: "100% Halal Tanpa Kompromi",
    },
    pillar1Desc: {
      en: "We strictly refrain from alcohol, rum, and non-halal gelatin. Through exhaustive flavor research, we achieve authentic caramelization and aromatic depth using pure Madagascar Bourbon vanilla beans and halal-certified cultured grass-fed butter.",
      id: "Kami berkomitmen tidak menggunakan rum, alkohol, maupun gelatin non-halal. Melalui riset rasa yang mendalam, kami menggantikannya dengan ekstrak murni biji vanila Madagaskar dan mentega pilihan untuk menghasilkan kedalaman rasa yang otentik dan aman dinikmati siapa saja.",
    },
    pillar2Title: {
      en: "Copper Molds & Natural Beeswax",
      id: "Cetakan Tembaga & Lilin Lebah Alami",
    },
    pillar2Desc: {
      en: "Our Canelés are hand-poured into genuine fluted copper molds seasoned with pure food-grade beeswax. This centuries-old Bordeaux technique creates an inimitable glassy exterior that shatters crisply while preserving a tender, honeycomb interior.",
      id: "Canelé kami dicetak secara manual menggunakan cetakan tembaga asli Bordeaux yang dilapisi lilin lebah alami (pure beeswax). Teknik tradisional ini menghasilkan lapisan luar yang garing berkaramel dengan tekstur berongga yang lembut di dalam.",
    },
    pillar3Title: {
      en: "Fresh Daily Drops across Jabodetabek",
      id: "Dipanggang Segar untuk Seluruh Jabodetabek",
    },
    pillar3Desc: {
      en: "No yesterday's leftovers. Every bake emerges fresh from the morning oven and is dispatched immediately via chilled instant couriers across Jakarta, Bogor, Depok, Tangerang, and Bekasi.",
      id: "Tidak ada kue sisa kemarin. Setiap porsi dipanggang segar di pagi hari dan langsung dikirim menggunakan kurir berpendingin ke seluruh wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi agar kesegarannya terjaga sempurna.",
    },
    ingredientsHeading: {
      en: "Artisanal Sourcing & Raw Purity",
      id: "Kurasi Bahan Baku Terbaik",
    },
    ingredientsSub: {
      en: "We believe exceptional pastry is only as honest as the purity of its ingredients.",
      id: "Kami percaya kue yang istimewa berawal dari bahan baku yang jujur dan tanpa rekayasa.",
    },
    ing1Name: "Madagascar Bourbon Vanilla",
    ing1Desc: {
      en: "Whole plump pods packed with millions of aromatic caviar seeds.",
      id: "Polong vanila utuh beraroma manis lembut dengan jutaan butiran kaviar alami.",
    },
    ing2Name: "Halal Normandy Cream Cheese",
    ing2Desc: {
      en: "Rich, unctuous dairy curd yielding our signature molten cheesecake center.",
      id: "Cream cheese premium dengan rasa gurih lembut untuk tekstur lumer yang meleleh di lidah.",
    },
    ing3Name: "AOP Grass-Fed Butter",
    ing3Desc: {
      en: "Cultured pure dairy butter providing rich fragrance and golden flakiness.",
      id: "Mentega murni dari sapi pemakan rumput dengan aroma harum yang memikat.",
    },
    ing4Name: "Natural Honeycomb Beeswax",
    ing4Desc: {
      en: "Pure local food-grade beeswax coating for the legendary canelé crunch.",
      id: "Lapisan lilin lebah alami food-grade, kunci kerenyahan karamel canelé legendaris.",
    },
    hampersTag: {
      en: "BESPOKE GIFTING & CELEBRATIONS",
      id: "HAMPERS & PESANAN SPESIAL",
    },
    hampersTitle: {
      en: "Celebrating Meaningful Moments Together",
      id: "Merayakan Momen Bermakna Bersama Kami",
    },
    hampersDesc: {
      en: "From corporate appreciation hampers and private weddings to intimate family celebrations, our atelier crafts bespoke gift boxes with custom cobalt ribbons, wax seals, and personalized greeting cards.",
      id: "Mulai dari hampers kantor, bingkisan pernikahan, hingga perayaan keluarga, kami melayani pesanan khusus dengan kotak hadiah eksklusif, pita biru kobalt, stempel segel lilin, dan kartu ucapan yang dipersonalisasi.",
    },
    hampersBtn: {
      en: "CONSULT BESPOKE ORDERS VIA WHATSAPP →",
      id: "KONSULTASI PESANAN HAMPERS VIA WHATSAPP →",
    },
    hampersWaMessage: (lang: Language) => {
      if (lang === "en") {
        return encodeURIComponent(
          "Hello Ate Cake Delights (@atedelights.co),\n\nI would like to consult about bespoke hampers / corporate gifting orders in Jabodetabek."
        );
      }
      return encodeURIComponent(
        "Halo Ate Cake Delights (@atedelights.co),\n\nSaya ingin berkonsultasi mengenai pesanan hampers khusus / bingkisan perusahaan untuk area Jabodetabek."
      );
    },
  },
};

export const localizedProducts: LocalizedProduct[] = [
  {
    id: "basque-cheesecake",
    name: "Basque Cheesecake",
    price: "IDR 75,000",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoYdwphSvFqM4SZUDOlZgZSUdsdkXrHfa959s3KMyNcxJFFWCKckRI_tdH2CHrBbdpGM8ozvCfS6ny0FR7S9S_T44O6EFymf9Pha3I2DPJ6r7Id8Twviwf9datOf2JmVmQI-rfH7pmZGMLOcCKfJik9V-HczpkCj2CftlciHErgZmwR0RtOyah_eVzvsFpht4Lq7-XPcQQ09sjg0TbO_B5Mtt8nt9fePznAZQphlsT9OcNQJB61nOW7Q",
    imageAlt:
      "High-end editorial photography of a single slice of Basque Cheesecake on a cream ceramic plate.",
    description: {
      en: "Classic caramelized exterior with rich, creamy molten center.",
      id: "Luar manis terkaramelisasi, tengahnya lumer dan creamy.",
    },
    fullDescription: {
      en: "Freshly baked daily inspired by the classic San Sebastián recipe. Made with halal premium cream cheese and fresh ingredients, achieving a signature smoky caramelized crust and a silky molten center that melts in your mouth.",
      id: "Dipanggang segar setiap hari dengan resep klasik San Sebastián. Menggunakan bahan halal berkualitas dan cream cheese premium pilihan, menghasilkan aroma karamel smoky yang menggoda dan tekstur tengah yang lembut lumer di mulut.",
    },
    tastingNotes: {
      en: [
        "Creamy Molten Center",
        "Smoky Caramelized Crust",
        "Pure Vanilla Infusion",
        "Subtle Pinch of Salt",
      ],
      id: [
        "Tengahnya Lumer Creamy",
        "Aroma Karamel Smoky",
        "Vanila Alami Lembut",
        "Sentuhan Gurih Alami",
      ],
    },
    ingredients: {
      en: [
        "Halal Premium Cream Cheese",
        "Fresh Farm Eggs",
        "Pure Dairy Heavy Cream",
        "Madagascar Bourbon Vanilla",
        "Natural Sea Salt",
        "100% Halal & No Alcohol",
      ],
      id: [
        "Cream Cheese Premium Bersertifikat Halal",
        "Telur Segar Pilihan",
        "Dairy Heavy Cream Murni",
        "Ekstrak Vanila Madagaskar",
        "Garam Laut Alami",
        "100% Halal (Tanpa Alkohol & Tanpa Gelatin Non-Halal)",
      ],
    },
    servingGuide: {
      en: "Best served chilled, or rest for 10-15 minutes at room temperature before enjoying for maximum creaminess. Keeps fresh in refrigerator for up to 4 days.",
      id: "Paling nikmat dinikmati saat dingin, atau diamkan 10–15 menit di suhu ruang agar tengahnya makin lumer. Tahan hingga 4 hari di dalam kulkas.",
    },
    options: [
      {
        name: {
          en: "Single Slice",
          id: "Per Potong (Single Slice)",
        },
        price: "IDR 75,000",
        description: {
          en: "Individually boxed in hygienic parchment packaging",
          id: "Dikemas rapi & higienis dalam kotak individual",
        },
      },
      {
        name: {
          en: "Whole Cake (16cm)",
          id: "Satu Loyang Utuh (16cm)",
        },
        price: "IDR 380,000",
        description: {
          en: "Serves 6–8 portions, presented in signature ribbon gift box",
          id: "Untuk 6–8 porsi, cocok untuk hampers dengan kotak pita mewah",
        },
      },
    ],
  },
  {
    id: "classic-canele",
    name: "Classic Canelé (Halal)",
    price: "IDR 55,000",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBc6l7OxVjUMDiViaTq0QZ3pz4uLLPSaLeYT9uutb_jaSrrxlEEx_-Hz4k6a2HVN1B-w4ZRWFd2Hr8yhI76egOU27gxWqkscSvaqvwiToKkWHvzxVu2tuJBKbglk8-DTs1p77qmGcdeVvUeqSVo94uKGcckb-N6d5wSp-NGVGU86p2dLmsqnhcTs0QSwfHZtOr8hj-D9BuH53IocAtzvQT90kTWwwR19tygyZpLZRizkH3Mmr7z53Wmpw",
    imageAlt:
      "High-end editorial photography of a single golden-brown Classic Canelé on a cream ceramic plate.",
    description: {
      en: "Crisp caramelized shell with soft, vanilla custard core (100% Halal & Non-Alcohol).",
      id: "Kulit luar renyah garing, bagian dalam lembut beraroma vanila karamel (100% Halal & Tanpa Alkohol).",
    },
    fullDescription: {
      en: "Authentic French Bordeaux canelé baked fresh in natural beeswax-coated fluted molds. Specially crafted using 100% halal ingredients—replacing traditional alcohol with intense natural Madagascar vanilla bean and rich butterscotch custard notes.",
      id: "Canelé klasik khas Bordeaux yang dipanggang segar dalam cetakan tembaga berlapis beeswax alami. Diformulasikan khusus dengan 100% bahan halal tanpa alkohol, menghasilkan kerak karamel yang renyah dengan isian custard wangi vanila legit.",
    },
    tastingNotes: {
      en: [
        "Crispy Beeswax Caramel Shell",
        "Tender Honeycomb Custard",
        "Rich Madagascar Vanilla",
        "Zero Alcohol / 100% Halal",
      ],
      id: [
        "Kulit Luar Garing Renyah",
        "Inti Custard Lembut Legit",
        "Aroma Vanila Karamel Alami",
        "Bebas Alkohol / 100% Halal",
      ],
    },
    ingredients: {
      en: [
        "Pure Bourbon Vanilla Bean",
        "Halal Grass-Fed Butter",
        "Organic Whole Milk",
        "Farm Eggs",
        "Natural Beeswax Coating",
        "Zero Alcohol",
      ],
      id: [
        "Biji Vanila Murni Madagaskar",
        "Mentega Halal Pilihan",
        "Susu Murni Segar",
        "Telur Segar",
        "Malam Lebah Alami (Beeswax)",
        "100% Tanpa Rum / Tanpa Alkohol",
      ],
    },
    servingGuide: {
      en: "Best consumed on the delivery day to savor the crunchy exterior. Reheat in oven at 180°C for 3 minutes if needed.",
      id: "Paling nikmat dikonsumsi di hari yang sama agar tetap renyah. Bisa dihangatkan kembali di oven 180°C selama 3 menit.",
    },
    options: [
      {
        name: {
          en: "Single Piece",
          id: "1 Pcs (Satuan)",
        },
        price: "IDR 55,000",
        description: {
          en: "Individual hygienic wrap",
          id: "Bungkus segel individual",
        },
      },
      {
        name: {
          en: "Box of 4",
          id: "Kotak Isi 4",
        },
        price: "IDR 210,000",
        description: {
          en: "Signature presentation box with cobalt ribbon",
          id: "Kemasan signature box berpita",
        },
      },
      {
        name: {
          en: "Box of 6",
          id: "Kotak Isi 6",
        },
        price: "IDR 300,000",
        description: {
          en: "Ideal for hampers, gifting, or family sharing",
          id: "Paling pas untuk hampers dan berbagi",
        },
      },
    ],
  },
  {
    id: "modern-canele",
    name: "Modern Canelé (Halal)",
    price: "IDR 60,000",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuABa50jnHYvYPfU2gLCaSGTaw45ScCSDhKRIgAVomvlRQmjk9h0rRJfHyxvA4KN5g8WzAWWy2BjZQW2P131SI7uj6yIiwaQ4FTzNWRQcLOTTBuLfRlEO55nKMysLvd3VPWNvGUISeknSQ5h_2TXU7cJAs5KkzwwFh5WJ34vrYYaGz3_YcYXbaq8ARQde9onwVKmEww-1WEKdlI5kIAgrBCL3f1f4VUIJoUfyFS54Y_H5jZV_woh8-SMZQ",
    imageAlt:
      "High-end editorial photography of a single Modern Canelé with purple glaze on a cream ceramic plate.",
    description: {
      en: "Signature botanical purple glaze with edible 24k gold leaf (100% Halal).",
      id: "Canelé renyah berbalut glaze ungu signature dan sentuhan emas 24k (100% Halal).",
    },
    fullDescription: {
      en: "A contemporary artisanal reinterpretation of the canelé. Features our crunchy caramelized shell crowned with botanical purple glaze and edible 24k gold leaf. Prepared with 100% halal ingredients.",
      id: "Inovasi cantik canelé kontemporer. Mempertahankan tekstur renyah karamel, dipadukan lelehan glaze botani ungu signature ATE dan taburan emas murni 24k (edible). 100% Halal dan nikmat.",
    },
    tastingNotes: {
      en: [
        "Velvety Purple Glaze",
        "Subtle Floral Aroma",
        "Crispy Caramel Shell",
        "Edible 24k Gold Accent",
      ],
      id: [
        "Glaze Ungu Lembut",
        "Aroma Bunga Alami Ringan",
        "Luar Garing Karamel",
        "Aksen Emas Murni 24k",
      ],
    },
    ingredients: {
      en: [
        "Natural Botanical Glaze",
        "Certified Edible 24k Gold Leaf",
        "Pure Bourbon Vanilla",
        "Dairy Cream",
        "100% Alcohol-Free Halal Recipe",
      ],
      id: [
        "Glaze Botani Alami",
        "Lembaran Emas Murni 24k (Edible)",
        "Vanila Madagaskar Murni",
        "Heavy Cream Segar",
        "100% Bahan Halal & Bebas Alkohol",
      ],
    },
    servingGuide: {
      en: "Enjoy chilled or at cool room temperature. Delicious alongside fresh coffee or premium tea.",
      id: "Sajikan pada suhu ruang sejuk atau dingin. Sangat pas dinikmati bersama kopi atau teh favorit.",
    },
    options: [
      {
        name: {
          en: "Single Piece",
          id: "1 Pcs (Satuan)",
        },
        price: "IDR 60,000",
        description: {
          en: "Gold-accented presentation box",
          id: "Kemasan aksen emas individual",
        },
      },
      {
        name: {
          en: "Duo Tasting (1 Classic + 1 Modern)",
          id: "Paket Duo (1 Classic + 1 Modern)",
        },
        price: "IDR 110,000",
        description: {
          en: "Perfect pair to compare both signature flavors",
          id: "Dua rasa signature untuk eksplorasi rasa",
        },
      },
      {
        name: {
          en: "Curated Box of 6",
          id: "Kotak Campur Isi 6 (3 Classic + 3 Modern)",
        },
        price: "IDR 340,000",
        description: {
          en: "3 Classic + 3 Modern in luxury presentation gift box",
          id: "3 Classic + 3 Modern dalam kotak hadiah eksklusif",
        },
      },
    ],
  },
];
