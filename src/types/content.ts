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
      en: "FRESHLY BAKED · HALAL & QUALITY INGREDIENTS",
      id: "FRESHLY BAKED · 100% HALAL & QUALITY INGREDIENTS",
    },
    titleLine1: { en: "The Art of", id: "Seni di Setiap" },
    titleLine2: { en: "Modern Patisserie.", id: "Potongan." },
    desc: {
      en: "Freshly baked handcrafted entremets and pastries made with 100% halal and premium quality ingredients. Delivering happiness across Jabodetabek.",
      id: "Kue pilihan segar dari oven, diracik dengan 100% bahan halal berkualitas dan ketelitian tinggi. Siap diantar ke seluruh Jabodetabek.",
    },
    exploreBtn: { en: "EXPLORE COLLECTION", id: "LIHAT MENU" },
    chatBtn: { en: "Chat with Us →", id: "Chat Pemesanan →" },
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgYrms0fo2la7sdeI0_Cp_it_u9Cz1SXJyJDZ_F63NvYBTs9KiUiIbgu9hiFr-jLxOkQLp2ZDNVbxWdFwxa8h70zJfqt3BPyeaMFgdbj1beYlIlIqMxBkcUNnhkC0Ux8LmL9lQsfUmP9aLhzuGdzjhYcDX3ZkjyEP7Pfg34M1SnnbfOasV5NeH5qgcdD-RbxnSZPo-m3VQhPjvfxibPgpfJSYCqpnl21tp-NANcbr3O-fhX7RQ9spHig",
    imageAlt:
      "High-end editorial food photography of a single blue-glazed entremet pastry on a minimal cream ceramic plate.",
  },
  howToOrder: {
    badge: { en: "ORDERING RITUAL", id: "PANDUAN PEMESANAN" },
    quote: {
      en: "“Halal, honest, and crafted with uncompromising flavor.”",
      id: "“Bahan halal berkualitas, dipanggang segar dengan sepenuh hati.”",
    },
    step1Title: { en: "Select Your Bakes", id: "Pilih Menu Favorit" },
    step1Desc: {
      en: "Browse our fresh collection of handcrafted entremets, basque cheesecake, and canelés.",
      id: "Pilih entremets, basque cheesecake, atau canelés segar favorit Anda dari katalog pilihan.",
    },
    step2Title: { en: "Quick WhatsApp Order", id: "Pesan Cepat via WhatsApp" },
    step2Desc: {
      en: "Click any item to prepare an instant, pre-filled WhatsApp message for our concierge.",
      id: "Klik menu yang diinginkan, format pesanan otomatis siap dikirimkan ke concierge WhatsApp kami.",
    },
    step3Title: { en: "Jabodetabek Delivery", id: "Diantar ke Seluruh Jabodetabek" },
    step3Desc: {
      en: "Chilled instant or sameday delivery safely brought to your doorstep across Jabodetabek.",
      id: "Pengiriman cepat via kurir instan atau sameday dengan kemasan aman berpendingin ke alamat Anda.",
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
      en: "The Art of Sweetness, Born from Precision and Honest Ingredients.",
      id: "Seni Meracik Manis, Lahir dari Ketelitian dan Kejujuran Rasa.",
    },
    lead: {
      en: "We believe the finest pastries are born from honest ingredients, meticulous patience, and an unwavering commitment to halal integrity.",
      id: "Kami percaya bahwa kue terbaik lahir dari bahan-bahan yang jujur, ketelitian tanpa kompromi, dan komitmen teguh pada kehalalan.",
    },
    heroImage: "/images/about_hero.jpg",
    heroImageAlt:
      "Artisanal French copper canelé molds seasoned with natural beeswax on a marble bakery counter with morning sunlight.",
    quote: {
      en: "“Pastry is not merely dessert, but a small celebration of life’s best moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”",
    },
    originTitle: {
      en: "From a Small Kitchen to Your Celebration Table",
      id: "Dari Dapur Kecil ke Meja Perayaan Anda",
    },
    originText1: {
      en: "ATE was born out of a profound passion for classic French patisserie, reimagined for modern Indonesian dessert connoisseurs who seek authentic taste without compromising halal principles.",
      id: "ATE lahir dari kecintaan mendalam terhadap seni patisserie klasik Prancis, yang disesuaikan secara khusus bagi penikmat manis di Indonesia yang mengutamakan rasa autentik tanpa kompromi kehalalan.",
    },
    originText2: {
      en: "Every pastry is developed with a strict 'no shortcuts' philosophy. From sourcing pure Madagascar Bourbon vanilla beans to using food-grade natural beeswax for canelé molds, we ensure every element is 100% alcohol-free, gelatin-free from non-halal sources, and prepared fresh daily.",
      id: "Setiap varian kue kami dikembangkan dengan prinsip 'no shortcuts'. Mulai dari memilih vanila Bourbon Madagaskar murni hingga pelapisan cetakan canelé menggunakan malam lebah (beeswax) alami food-grade, kami memastikan 100% bebas rum/alkohol, bebas gelatin non-halal, dan selalu dipanggang segar setiap pagi.",
    },
    hampersTitle: {
      en: "Thoughtfully Packaged for Gifting",
      id: "Dikemas Khusus untuk Berbagi Momen Manis",
    },
    hampersDesc: {
      en: "Every box is designed as a luxurious gift experience, complete with signature cobalt blue wax seal, satin ribbon, and personalized card.",
      id: "Setiap kotak dirancang sebagai pengalaman hadiah yang berkesan, lengkap dengan segel lilin biru kobalt signature, pita satin premium, dan kartu ucapan personal.",
    },
  },
  atelier: {
    badge: { en: "THE ATELIER", id: "CERITA KAMI" },
    title: { en: "Crafting Honest Sweetness", id: "Seni Meracik Manis Penuh Makna" },
    quote: {
      en: "“Pastry is not merely dessert, but a small celebration of life’s best moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”",
    },
    desc: {
      en: "Every morning in our studio, we prepare fresh batches with unhurried patience, respecting classical techniques while tailoring recipes for halal certified standards.",
      id: "Setiap pagi di studio dapur kami, kami memanggang dengan ketelitian dan kesabaran, memadukan teknik klasik dengan bahan baku halal bersertifikat.",
    },
  },
};
