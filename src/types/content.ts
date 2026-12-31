export interface DBPageContent {
  hero: {
    tag: { en: string; id: string };
    titleLine1: { en: string; id: string };
    titleLine2: { en: string; id: string };
    desc: { en: string; id: string };
    exploreBtn: { en: string; id: string };
    chatBtn: { en: string; id: string };
    imageUrl: string;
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
  };
  about: {
    tag: { en: string; id: string };
    title: { en: string; id: string };
    lead: { en: string; id: string };
    heroImage: string;
    heroImageAlt?: string;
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
    imageUrl: "/images/products/slice-cheesecake.jpg",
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
