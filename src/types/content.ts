export interface CustomCakeContentItem {
  id: string;
  name: { en: string; id: string };
  size: string;
  desc: { en: string; id: string };
  badge: { en: string; id: string };
  imageUrl: string;
}

export interface DBPageContent {
  hero: {
    tag: { en: string; id: string };
    titleLine1: { en: string; id: string };
    titleLine2: { en: string; id: string };
    desc: { en: string; id: string };
    exploreBtn: { en: string; id: string };
    chatBtn: { en: string; id: string };
    socialProof: { en: string; id: string };
    imageUrl: string;
    images?: string[];
    imageAlt: string;
  };
  howToOrder: {
    badge: { en: string; id: string };
    quote: { en: string; id: string };
    step1Title: { en: string; id: string };
    step1Desc: { en: string; id: string };
    step2Title: { en: string; id: string };
    step2Desc: { en: string; id: string };
    step3Title: { en: string; id: string };
    step3Desc: { en: string; id: string };
    cta: { en: string; id: string };
    imageUrl: string;
    imageAlt: string;
    paymentMethods: string[];
  };
  customCake: {
    enabled: boolean;
    tag: { en: string; id: string };
    title: { en: string; id: string };
    subtitle: { en: string; id: string };
    note: { en: string; id: string };
    cta: { en: string; id: string };
    items: CustomCakeContentItem[];
  };
  about: {
    tag: { en: string; id: string };
    title: { en: string; id: string };
    lead: { en: string; id: string };
    heroImage: string;
    heroImageAlt?: string;
    ingredientsImage: string;
    hampersImage: string;
    quote: { en: string; id: string };
    originTitle: { en: string; id: string };
    originText1: { en: string; id: string };
    originText2: { en: string; id: string };
    hampersTitle: { en: string; id: string };
    hampersDesc: { en: string; id: string };
  };
  atelier: {
    badge: { en: string; id: string };
    title: { en: string; id: string };
    quote: { en: string; id: string };
    desc: { en: string; id: string };
  };
}

export const defaultPageContent: DBPageContent = {
  hero: {
    tag: {
      en: "FRESHLY BAKED · 100% HALAL · BEKASI",
      id: "FRESHLY BAKED · 100% HALAL · BEKASI",
    },
    titleLine1: { en: "The Art of", id: "Seni di Setiap" },
    titleLine2: { en: "Modern Patisserie.", id: "Potongan." },
    desc: {
      en: "Handcrafted Basque cheesecakes, lemon bars, cookies pie, and halal tiramisu freshly baked in Bekasi. Delivered across Bekasi & Jabodetabek every Friday & Saturday.",
      id: "Basque cheesecake, lemon bars, cookies pie, dan tiramisu halal yang dipanggang segar dari dapur kami di Bekasi. Dikirim ke Bekasi & Jabodetabek setiap Jumat & Sabtu.",
    },
    exploreBtn: { en: "EXPLORE COLLECTION", id: "LIHAT MENU" },
    chatBtn: { en: "Chat with Us →", id: "Chat Pemesanan →" },
    socialProof: {
      en: "50+ Batch 1 Orders Sold Out",
      id: "50+ Order Batch 1 Sold Out",
    },
    imageUrl: "/images/products/slice-cheesecake.jpg",
    images: [
      "/images/products/slice-cheesecake.jpg",
      "/images/products/baby-cheesecake-box.jpg",
      "/images/products/tiramisu.jpg",
      "/images/about_hampers.jpg",
    ],
    imageAlt:
      "Signature Slice Basque Cheesecake with caramelized crust and creamy center by Ate Cake Delights Bekasi.",
  },
  howToOrder: {
    badge: {
      en: "WEEKLY PRE-ORDER RITUAL",
      id: "PANDUAN PRE-ORDER MINGGUAN",
    },
    quote: {
      en: "“Halal, honest, and freshly baked with love for Sobat Manis.”",
      id: "“Bahan halal berkualitas, dipanggang segar sepenuh hati untuk Sobat Manis.”",
    },
    step1Title: { en: "Select Your Menu", id: "Pilih Menu Favorit" },
    step1Desc: {
      en: "Browse our weekly selection of Slice Basque Cheesecake, Lemon Bars, Baby Cheesecake Box, Classic Tiramisu, and Cookies Pie.",
      id: "Pilih varian Slice Basque Cheesecake, Lemon Bars, Baby Cheesecake Box, Classic Tiramisu Halal, atau Cookies Pie favorit Anda.",
    },
    step2Title: {
      en: "PO Window (Mon – Wed)",
      id: "Jadwal PO (Senin – Rabu)",
    },
    step2Desc: {
      en: "Order Monday to Wednesday (08:00 – 19:00 WIB) via WhatsApp and complete payment via BSI, GoPay, or ShopeePay.",
      id: "Pesan setiap Senin – Rabu (08.00 – 19.00 WIB) lewat WhatsApp dan selesaikan pembayaran via BSI, GoPay, atau ShopeePay.",
    },
    step3Title: {
      en: "Delivery (Fri & Sat)",
      id: "Pengiriman (Jumat & Sabtu)",
    },
    step3Desc: {
      en: "Freshly baked in Bekasi and delivered via Gojek/Grab across Bekasi & Jabodetabek every Friday and Saturday.",
      id: "Dipanggang segar di Bekasi dan diantar aman via Gojek/Grab ke area Bekasi & Jabodetabek setiap Jumat & Sabtu.",
    },
    cta: {
      en: "Consult or Order via WhatsApp →",
      id: "Konsultasi Pesanan via WhatsApp →",
    },
    imageUrl: "/images/products/baby-cheesecake-box.jpg",
    imageAlt: "Ate Cake Delights freshly baked weekly pre-order bakes",
    paymentMethods: ["BSI (Bank Syariah Indonesia)", "GoPay", "ShopeePay"],
  },
  customCake: {
    enabled: true,
    tag: {
      en: "BESPOKE CELEBRATION CAKES",
      id: "CUSTOM CAKE & PERAYAAN SPESIAL",
    },
    title: {
      en: "Custom Cake for Your Sweetest Moments",
      id: "Custom Cake untuk Momen Terindah Sobat Manis",
    },
    subtitle: {
      en: "Celebrating a birthday, Mother's Day, or gifting someone special? Consult your custom Basque cheesecake anytime via WhatsApp—even when our weekly PO is resting.",
      id: "Merayakan ulang tahun, Hari Ibu, atau berbagi bingkisan spesial? Konsultasikan custom Basque cheesecake Anda kapan saja via WhatsApp—tetap bisa pesan walau PO mingguan sedang libur.",
    },
    note: {
      en: "Open for consultation anytime via WhatsApp · Delivery Bekasi & Jabodetabek via Gojek/Grab",
      id: "Bisa konsultasi kapan saja via WhatsApp · Kirim Bekasi & Jabodetabek via Gojek/Grab",
    },
    cta: {
      en: "Consult Custom Cake via WhatsApp →",
      id: "Konsultasi Custom Cake via WhatsApp →",
    },
    items: [
      {
        id: "basque-strawberry-d12",
        name: {
          en: "Basque Strawberry Cheesecake",
          id: "Basque Strawberry Cheesecake",
        },
        size: "D12 cm",
        desc: {
          en: "Whole 12cm creamy Basque cheesecake topped with fresh strawberries, luscious strawberry jam, satin ribbon, and signature ATE topper.",
          id: "Basque cheesecake utuh diameter 12cm dengan stroberi segar, selai stroberi lembut, pita satin manis, dan topper khas ATE.",
        },
        badge: {
          en: "BESTSELLER GIFT",
          id: "FAVORIT KADO",
        },
        imageUrl: "/images/about_hampers.jpg",
      },
      {
        id: "cookies-cream-d10",
        name: {
          en: "Cookies & Cream Basque Burnt Cheesecake",
          id: "Cookies & Cream Basque Burnt Cheesecake",
        },
        size: "D10 cm",
        desc: {
          en: "Whole 10cm caramelized Basque burnt cheesecake crowned with creamy cookies & cream, slate-blue ribbon, and signature ATE topper.",
          id: "Basque burnt cheesecake diameter 10cm dengan crown cookies & cream creamy, pita biru slate elegan, dan topper khas ATE.",
        },
        badge: {
          en: "INTIMATE CELEBRATION",
          id: "PERAYAAN INTIM",
        },
        imageUrl: "/images/products/slice-cheesecake.jpg",
      },
      {
        id: "special-edition-box",
        name: {
          en: "Special Edition Celebration Box",
          id: "Special Edition Celebration Box",
        },
        size: "Bento / Gift",
        desc: {
          en: "Lotus Biscoff Basque slice adorned with fresh strawberries—thoughtfully curated for Mother's Day, birthdays, and meaningful gifting.",
          id: "Slice Basque Lotus Biscoff spesial dengan stroberi segar—cocok untuk Hari Ibu, ulang tahun, dan kado manis.",
        },
        badge: {
          en: "LIMITED GIFT BOX",
          id: "EDISI SPESIAL",
        },
        imageUrl: "/images/products/baby-cheesecake-box.jpg",
      },
    ],
  },
  about: {
    tag: {
      en: "ATE ATELIER · PHILOSOPHY & STORY",
      id: "ATE ATELIER · FILOSOFI & CERITA",
    },
    title: {
      en: "The Art of Sweetness, Born from Warmth and Honest Halal Ingredients.",
      id: "Seni Meracik Manis, Lahir dari Kehangatan dan Bahan Halal Jujur.",
    },
    lead: {
      en: "We believe the finest desserts are born from honest halal ingredients, unhurried care, and the joy of sharing sweet moments with Sobat Manis across Bekasi & Jabodetabek.",
      id: "Kami percaya bahwa kue terbaik lahir dari bahan halal yang jujur, ketelitian sepenuh hati, dan kebahagiaan berbagi momen manis bersama Sobat Manis di Bekasi & Jabodetabek.",
    },
    heroImage: "/images/about_hero.jpg",
    heroImageAlt:
      "Warm minimalist baking studio of Ate Cake Delights in Bekasi with fresh ingredients and morning light.",
    ingredientsImage: "/images/about_ingredients.jpg",
    hampersImage: "/images/about_hampers.jpg",
    quote: {
      en: "“Dessert is not merely a sweet treat, but a warm little celebration of life’s best moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil yang hangat atas momen-momen terbaik dalam hidup.”",
    },
    originTitle: {
      en: "From Our Bekasi Kitchen to Your Celebration Table",
      id: "Dari Dapur Bekasi ke Meja Perayaan Anda",
    },
    originText1: {
      en: "Born in Bekasi, Ate Cake Delights (@atedelights.bks) started with a simple dream: crafting silky Basque cheesecakes, bright lemon bars, gooey cookies pies, and alcohol-free tiramisu with 100% halal, honest ingredients.",
      id: "Lahir di Bekasi, Ate Cake Delights (@atedelights.bks) berawal dari mimpi sederhana: menghadirkan Basque cheesecake lumer, lemon bars segar, cookies pie lembut, dan tiramisu bebas alkohol dengan 100% bahan halal yang jujur.",
    },
    originText2: {
      en: "Every weekly batch is baked fresh in small quantities—starting from 50+ orders sold out in Batch 1—using premium halal cream cheese, Belgian Callebaut chocolate, authentic Lotus Biscoff, and pure cocoa without any alcohol or non-halal shortcuts.",
      id: "Setiap batch mingguan dipanggang segar dalam kuota terbatas—dimulai dari 50+ order Batch 1 yang langsung sold out—menggunakan cream cheese halal pilihan, cokelat Belgia Callebaut, Lotus Biscoff otentik, dan bubuk kakao murni tanpa alkohol.",
    },
    hampersTitle: {
      en: "Thoughtfully Crafted for Custom Cakes & Gifting",
      id: "Diracik Khusus untuk Custom Cake & Bingkisan Manis",
    },
    hampersDesc: {
      en: "From D12 cm Basque Strawberry Cheesecake and D10 cm Cookies & Cream Burnt Cheesecake to Special Edition Celebration Boxes, every custom order arrives neatly styled with satin ribbon and signature ATE topper.",
      id: "Mulai dari Basque Strawberry Cheesecake D12 cm, Cookies & Cream Basque Burnt Cheesecake D10 cm, hingga Special Edition Celebration Box, setiap pesanan custom dikemas cantik dengan pita satin dan topper khas ATE.",
    },
  },
  atelier: {
    badge: { en: "THE ATELIER", id: "CERITA KAMI" },
    title: {
      en: "Crafting Honest Sweetness",
      id: "Seni Meracik Manis Penuh Makna",
    },
    quote: {
      en: "“Dessert is not merely a sweet treat, but a warm little celebration of life’s best moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil yang hangat atas momen-momen terbaik dalam hidup.”",
    },
    desc: {
      en: "Every week in our Bekasi kitchen, we bake fresh small batches with genuine care, combining creamy textures and honest halal ingredients for Sobat Manis.",
      id: "Setiap minggu di dapur kami di Bekasi, kami memanggang batch segar dengan ketelitian dan sepenuh hati, memadukan tekstur lembut dan bahan baku halal jujur untuk Sobat Manis.",
    },
  },
};
