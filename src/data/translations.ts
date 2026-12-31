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
  images?: string[];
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
  isAvailable?: boolean;
  isVisible?: boolean;
}

export const translations = {
  nav: {
    collection: { en: "COLLECTION", id: "MENU" },
    customCake: { en: "CUSTOM CAKE", id: "CUSTOM CAKE" },
    howToOrder: { en: "HOW TO ORDER", id: "CARA PESAN" },
    testimonials: { en: "REVIEWS", id: "ULASAN" },
    atelier: { en: "ATELIER", id: "CERITA KAMI" },
    hours: { en: "PO SCHEDULE", id: "JADWAL PO" },
    location: "BEKASI · JABODETABEK",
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
        href: "/#custom-cake",
        targetId: "custom-cake",
        title: { en: "Custom Cake", id: "Custom Cake" },
      },
      {
        num: "03.",
        href: "/about",
        title: { en: "The Atelier", id: "Cerita Kami" },
      },
      {
        num: "04.",
        href: "/#how-to-order",
        targetId: "how-to-order",
        title: { en: "How to Order", id: "Cara Pesan" },
      },
      {
        num: "05.",
        href: "/#testimonials",
        targetId: "testimonials",
        title: { en: "Customer Reviews", id: "Ulasan Pelanggan" },
      },
      {
        num: "06.",
        href: "/#journal",
        targetId: "journal",
        title: { en: "Visual Journal", id: "Dokumentasi Visual" },
      },
    ],
  },
  hero: {
    tag: {
      en: "WEEKLY PRE-ORDER · 100% HALAL · BEKASI",
      id: "PRE-ORDER MINGGUAN · 100% HALAL · BEKASI",
    },
    titleLine1: { en: "The Art of", id: "Seni di Setiap" },
    titleLine2: { en: "Modern Patisserie.", id: "Potongan." },
    desc: {
      en: "Handcrafted Basque cheesecakes, lemon bars, cookies pie, and halal tiramisu freshly baked in Bekasi. Delivered across Bekasi & Jabodetabek every Friday & Saturday.",
      id: "Basque cheesecake, lemon bars, cookies pie, dan tiramisu halal yang dipanggang segar dari dapur kami di Bekasi. Dikirim ke Bekasi & Jabodetabek setiap Jumat & Sabtu.",
    },
    exploreBtn: { en: "EXPLORE BATCH MENU", id: "LIHAT MENU BATCH" },
    chatBtn: { en: "Join Pre-Order →", id: "Ikut Pre-Order →" },
  },
  socialProof: {
    batchSoldOut: {
      en: "50+ Order Batch 1 Sold Out",
      id: "50+ Order Batch 1 Sold Out",
    },
    halalBekasi: {
      en: "100% Halal · Bekasi",
      id: "100% Halal · Bekasi",
    },
  },
  curated: {
    title: { en: "BATCH MENU SELECTION", id: "MENU BATCH MINGGU INI" },
    subtitle: {
      en: "Freshly baked in limited weekly batches from Bekasi. 100% Halal & crafted with honest ingredients. Click for details & order.",
      id: "Dipanggang segar dalam kuota terbatas dari dapur kami di Bekasi. 100% Halal & bahan berkualitas. Klik menu untuk detail rasa & pemesanan.",
    },
    viewDetails: { en: "VIEW DETAILS", id: "LIHAT DETAIL" },
    inquireAction: { en: "+ Join Pre-Order via WA", id: "+ Ikut PO via WhatsApp" },
  },
  customCake: {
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
        id: "cookies-cream-basque-d10",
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
        id: "special-edition-celebration-box",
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
    waMessage: (lang: Language, cakeName?: string) => {
      if (cakeName) {
        if (lang === "en") {
          return encodeURIComponent(
            `Hello Ate Cake Delights (@atedelights.bks),\n\nI would like to consult about a Custom Cake order:\n• Option: ${cakeName}\n• Delivery Area: Bekasi / Jabodetabek\n\nCould you share pricing, available dates, and customization details? Thank you!`
          );
        }
        return encodeURIComponent(
          `Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Kak, saya ingin konsultasi pesanan Custom Cake:\n• Pilihan: ${cakeName}\n• Area Pengiriman: Bekasi / Jabodetabek\n\nBoleh info detail harga, jadwal slot, dan pilihan dekorasinya? Terima kasih!`
        );
      }
      if (lang === "en") {
        return encodeURIComponent(
          "Hello Ate Cake Delights (@atedelights.bks),\n\nI would like to consult about ordering a Custom Cake for delivery in Bekasi / Jabodetabek. Could you share available options, pricing, and dates? Thank you!"
        );
      }
      return encodeURIComponent(
        "Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Kak, saya ingin konsultasi pesanan Custom Cake untuk pengiriman area Bekasi / Jabodetabek. Boleh info pilihan ukuran, harga, dan jadwal slotnya? Terima kasih!"
      );
    },
  },
  payment: {
    label: {
      en: "Accepted Payment Methods",
      id: "Metode Pembayaran Tersedia",
    },
    methods: ["BSI (Bank Syariah Indonesia)", "GoPay", "ShopeePay"],
  },
  atelier: {
    badge: { en: "WEEKLY BATCH RITUAL", id: "PANDUAN PRE-ORDER MINGGUAN" },
    quote: {
      en: "“Halal, honest, and freshly baked with love for Sobat Manis.”",
      id: "“Bahan halal berkualitas, dipanggang segar sepenuh hati untuk Sobat Manis.”",
    },
    step1Tag: "01",
    step1Title: { en: "Select Your Menu", id: "Pilih Menu Favorit" },
    step1Desc: {
      en: "Choose your favorite Slice Basque Cheesecake, Lemon Bars, Baby Cheesecake Box, Classic Tiramisu, or Cookies Pie from this week's catalog.",
      id: "Pilih varian Slice Basque Cheesecake, Lemon Bars, Baby Cheesecake Box, Classic Tiramisu Halal, atau Cookies Pie favorit Sobat Manis.",
    },
    step2Tag: "02",
    step2Title: {
      en: "PO Window (Mon – Wed)",
      id: "Jadwal PO (Senin – Rabu)",
    },
    step2Desc: {
      en: "Place your pre-order Monday to Wednesday (08:00 – 19:00 WIB) via WhatsApp and confirm payment via BSI, GoPay, or ShopeePay.",
      id: "Pesan setiap Senin – Rabu (08.00 – 19.00 WIB) lewat WhatsApp dan selesaikan pembayaran via BSI, GoPay, atau ShopeePay.",
    },
    step3Tag: "03",
    step3Title: {
      en: "Fresh Delivery (Fri & Sat)",
      id: "Pengiriman Segar (Jumat & Sabtu)",
    },
    step3Desc: {
      en: "Freshly baked in Bekasi and delivered safely via Gojek/Grab across Bekasi & Jabodetabek every Friday & Saturday.",
      id: "Dipanggang segar di Bekasi dan diantar aman via Gojek/Grab ke area Bekasi & Jabodetabek setiap Jumat & Sabtu.",
    },
    cta: {
      en: "Consult or Join Pre-Order via WhatsApp →",
      id: "Tanya Slot Pre-Order via WhatsApp →",
    },
  },
  conciergeLogs: {
    tag: { en: "SOBAT MANIS REVIEWS", id: "KATA SOBAT MANIS" },
    title: {
      en: "Sweet moments shared across Bekasi & Jabodetabek.",
      id: "Momen manis dari pesanan Sobat Manis di Bekasi & Jabodetabek.",
    },
  },
  journal: {
    title: {
      en: "@ATEDELIGHTS.BKS — VISUAL JOURNAL",
      id: "DOKUMENTASI KAMI — @ATEDELIGHTS.BKS",
    },
  },
  footer: {
    studioTitle: { en: "Ate Cake Delights", id: "Ate Cake Delights" },
    studioLocation: "Bekasi · Jabodetabek, Indonesia",
    quickLinksTitle: { en: "QUICK LINKS", id: "NAVIGASI CEPAT" },
    linkCollection: { en: "Explore Menu", id: "Lihat Menu" },
    linkAtelier: { en: "Our Story", id: "Cerita Kami" },
    linkConcierge: { en: "Order via WhatsApp", id: "Pesan via WhatsApp" },
    hours: {
      en: "PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
      id: "PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu",
    },
    socialTitle: { en: "SOCIAL & COMMUNITY", id: "MEDIA SOSIAL" },
    copyright: "© 2026 ATE CAKE DELIGHTS · @ATEDELIGHTS.BKS",
  },
  drawer: {
    badge: {
      en: "ATE DELIGHTS · FRESHLY BAKED",
      id: "ATE DELIGHTS · FRESHLY BAKED",
    },
    dropTag: {
      en: "100% HALAL & QUALITY INGREDIENTS",
      id: "100% HALAL & BAHAN BERKUALITAS",
    },
    seriesTag: {
      en: "DELIVERY BEKASI & JABODETABEK",
      id: "PENGIRIMAN BEKASI & JABODETABEK",
    },
    formatLabel: { en: "Select Flavor & Portion", id: "Pilih Varian & Porsi" },
    tastingLabel: { en: "Tasting Notes & Profile", id: "Karakter Rasa" },
    ingredientsLabel: {
      en: "Halal & Quality Ingredients",
      id: "Jaminan Bahan Halal & Berkualitas",
    },
    servingLabel: {
      en: "Serving & Storage Tips",
      id: "Saran Penyajian & Penyimpanan",
    },
    dispatchTag: {
      en: "PO: Mon–Wed (08:00–19:00 WIB)",
      id: "PO: Senin–Rabu (08.00–19.00 WIB)",
    },
    dispatchDetail: {
      en: "Delivery: Fri & Sat via Gojek/Grab",
      id: "Pengiriman: Jumat & Sabtu via Gojek/Grab",
    },
    confirmBtn: {
      en: "JOIN PRE-ORDER VIA WHATSAPP",
      id: "IKUT PRE-ORDER VIA WHATSAPP",
    },
    closedBtn: {
      en: "INQUIRE NEXT PO SCHEDULE VIA WHATSAPP",
      id: "TANYA JADWAL PO BERIKUTNYA VIA WHATSAPP",
    },
    closedNote: {
      en: "Weekly PO is currently resting this week. Message us on WhatsApp to ask about the next PO schedule or consult a Custom Cake!",
      id: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛 Chat kami via WhatsApp untuk info jadwal PO berikutnya atau konsultasi Custom Cake!",
    },
    waMessage: (
      lang: Language,
      name: string,
      option: string,
      price: string,
      batchName?: string,
      deliveryWindow?: string
    ) => {
      const bName = batchName || "PO BATCH 4";
      const dWin =
        deliveryWindow || (lang === "en" ? "Fri & Sat" : "Jumat & Sabtu");
      if (lang === "en") {
        return encodeURIComponent(
          `Hello Ate Cake Delights (@atedelights.bks),\n\nI would like to join Pre-Order ${bName}:\n• Menu: ${name}\n• Option: ${option} (${price})\n• Delivery Schedule: ${dWin} (Gojek/Grab)\n\nPlease confirm if slots are still available. Thank you!`
        );
      }
      return encodeURIComponent(
        `Halo Ate Cake Delights (@atedelights.bks),\n\nSaya ingin ikut Pre-Order ${bName}:\n• Menu: ${name}\n• Pilihan: ${option} (${price})\n• Jadwal Pengiriman: ${dWin} (Gojek/Grab)\n\nApakah slot batch ini masih tersedia? Terima kasih!`
      );
    },
    waClosedMessage: (lang: Language, name: string) => {
      if (lang === "en") {
        return encodeURIComponent(
          `Hello Ate Cake Delights (@atedelights.bks),\n\nI saw ${name} on your catalog. When will the next weekly PO batch open? I'd love to be notified when slots are ready. Thank you!`
        );
      }
      return encodeURIComponent(
        `Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Kak, saya tertarik dengan menu ${name}. Boleh info kapan PO batch berikutnya dibuka? Terima kasih!`
      );
    },
  },
  aboutPage: {
    tag: {
      en: "OUR STORY & PHILOSOPHY · BEKASI",
      id: "FILOSOFI & CERITA KAMI · BEKASI",
    },
    title: {
      en: "The Art of Sweetness, Born from Warmth and Honest Halal Ingredients.",
      id: "Seni Meracik Manis, Lahir dari Kehangatan dan Bahan Halal Jujur.",
    },
    lead: {
      en: "Crafted from our warm halal baking studio in Bekasi. Every weekly batch of Basque cheesecake, lemon bars, cookies pie, and tiramisu is baked fresh with love for Sobat Manis across Bekasi & Jabodetabek.",
      id: "Diracik dari dapur halal kami di Bekasi. Setiap batch mingguan Basque cheesecake, lemon bars, cookies pie, dan tiramisu dipanggang segar sepenuh hati untuk Sobat Manis di Bekasi & Jabodetabek.",
    },
    backToMenu: {
      en: "← Back to Collection",
      id: "← Kembali ke Menu Utama",
    },
    quote: {
      en: "“Dessert is not merely a sweet treat; it is a warm little celebration of life's sweetest moments.”",
      id: "“Kue bukan sekadar makanan penutup, melainkan perayaan kecil yang hangat atas momen-momen terbaik dalam hidup.”",
    },
    originTitle: {
      en: "The Story Behind ATE",
      id: "Makna di Balik Nama ATE",
    },
    originText1: {
      en: "Born in Bekasi, Ate Cake Delights (@atedelights.bks) started with a heartfelt commitment: creating artisanal Basque cheesecakes, layered lemon bars, gooey cookies pies, and alcohol-free tiramisu made purely with 100% halal, honest ingredients.",
      id: "Lahir di Bekasi, Ate Cake Delights (@atedelights.bks) dimulai dengan komitmen sepenuh hati: menghadirkan Basque cheesecake lumer, lemon bars berlapis segar, cookies pie lembut, dan tiramisu bebas alkohol dari 100% bahan halal yang jujur.",
    },
    originText2: {
      en: "The name 'ATE' celebrates the genuine joy of eating well—turning everyday coffee breaks and weekend gatherings into warm moments shared with Sobat Manis, starting from 50+ orders sold out in our very first batch.",
      id: "Nama 'ATE' merayakan kenikmatan sederhana saat menyantap sajian manis (to eat)—mengubah waktu santai dan kumpul akhir pekan menjadi momen hangat bersama Sobat Manis, berawal dari 50+ order Batch 1 yang langsung sold out.",
    },
    pillarsTitle: {
      en: "Our Three Guiding Pillars",
      id: "Tiga Janji Utama Kami",
    },
    pillar1Title: {
      en: "100% Halal & Alcohol-Free",
      id: "100% Halal & Bebas Alkohol",
    },
    pillar1Desc: {
      en: "Every recipe is formulated without alcohol or non-halal gelatin. From our velvety Classic Tiramisu with rich black coffee to our creamy Basque cheesecake, every bite is genuinely halal and comforting for everyone.",
      id: "Setiap resep diracik tanpa alkohol maupun gelatin non-halal. Mulai dari Classic Tiramisu beraroma kopi hitam pekat hingga Basque cheesecake lumer, setiap gigitan aman, halal, dan menenangkan untuk dinikmati siapa saja.",
    },
    pillar2Title: {
      en: "Handcrafted Weekly Small Batches",
      id: "Dipanggang Segar dalam Kuota Terbatas",
    },
    pillar2Desc: {
      en: "We open Pre-Order every Monday to Wednesday (08:00 – 19:00 WIB) so every slice of Basque cheesecake, Lemon Bars, and Cookies Pie is baked fresh in small batches for consistent creaminess and balanced sweetness.",
      id: "Kami membuka Pre-Order setiap Senin hingga Rabu (08.00 – 19.00 WIB) agar setiap potong Basque cheesecake, Lemon Bars, dan Cookies Pie dipanggang segar dalam jumlah terbatas dengan tekstur lumer dan manis yang konsisten.",
    },
    pillar3Title: {
      en: "Bekasi & Jabodetabek Weekend Delivery",
      id: "Pengiriman Bekasi & Jabodetabek (Jumat & Sabtu)",
    },
    pillar3Desc: {
      en: "No stored leftovers. Your orders are freshly prepared in Bekasi and dispatched chilled via Gojek/Grab every Friday & Saturday across Bekasi and Jabodetabek.",
      id: "Tidak ada stok lama. Pesanan Anda dipanggang segar di Bekasi dan langsung dikirim aman via Gojek/Grab setiap hari Jumat & Sabtu ke area Bekasi dan Jabodetabek.",
    },
    ingredientsHeading: {
      en: "Honest Halal Ingredients",
      id: "Kurasi Bahan Halal Terbaik",
    },
    ingredientsSub: {
      en: "We believe memorable desserts begin with honest, quality ingredients you can taste in every spoonful.",
      id: "Kami percaya kue yang berkesan selalu berawal dari bahan baku halal berkualitas yang terasa di setiap suapan.",
    },
    ing1Name: "Belgian Callebaut Chocolate",
    ing1Desc: {
      en: "Rich, silky Belgian couverture chocolate folded generously into our Cookies Pie.",
      id: "Cokelat Belgia Callebaut asli yang legit dan lumer untuk isian Cookies Pie favorit.",
    },
    ing2Name: "Halal Premium Cream Cheese",
    ing2Desc: {
      en: "Rich, velvety halal cream cheese creating our signature molten Basque cheesecake and light tiramisu.",
      id: "Cream cheese halal pilihan dengan rasa gurih lembut untuk Basque cheesecake lumer dan tiramisu ringan.",
    },
    ing3Name: "Authentic Lotus Biscoff",
    ing3Desc: {
      en: "Caramelized speculoos spread and crunchy biscuit crumble for our Biscoff Cheesecake and Cookies Pie.",
      id: "Selai dan remah biskuit karamel Lotus Biscoff otentik untuk topping Cheesecake dan isian Cookies Pie.",
    },
    ing4Name: "Fresh Citrus & Pure Cocoa",
    ing4Desc: {
      en: "Real lemon juice for bright layered Lemon Bars and pure cocoa dusting for our alcohol-free Tiramisu.",
      id: "Perasan lemon segar untuk Lemon Bars berlapis dan taburan bubuk kakao murni untuk Tiramisu halal.",
    },
    hampersTag: {
      en: "CUSTOM CAKE & GIFTING",
      id: "CUSTOM CAKE & BINGKISAN SPESIAL",
    },
    hampersTitle: {
      en: "Celebrating Meaningful Moments Together",
      id: "Merayakan Momen Bermakna Bersama Sobat Manis",
    },
    hampersDesc: {
      en: "From D12 cm Basque Strawberry Cheesecake and D10 cm Cookies & Cream Burnt Cheesecake to Special Edition Celebration Boxes, consult your custom cake anytime via WhatsApp for delivery across Bekasi & Jabodetabek.",
      id: "Mulai dari Basque Strawberry Cheesecake D12 cm, Cookies & Cream Basque Burnt Cheesecake D10 cm, hingga Special Edition Celebration Box, konsultasikan custom cake Anda kapan saja via WhatsApp untuk pengiriman Bekasi & Jabodetabek.",
    },
    hampersBtn: {
      en: "CONSULT CUSTOM CAKE VIA WHATSAPP →",
      id: "KONSULTASI CUSTOM CAKE VIA WHATSAPP →",
    },
    hampersWaMessage: (lang: Language) => {
      if (lang === "en") {
        return encodeURIComponent(
          "Hello Ate Cake Delights (@atedelights.bks),\n\nI would like to consult about custom cakes or gifting orders for delivery in Bekasi / Jabodetabek."
        );
      }
      return encodeURIComponent(
        "Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Kak, saya ingin berkonsultasi mengenai pesanan custom cake / bingkisan spesial untuk area Bekasi / Jabodetabek."
      );
    },
  },
  cart: {
    title: { en: "YOUR ORDER BAG", id: "KERANJANG PESANAN" },
    badge: { en: "MULTI-ITEM ORDER", id: "PESANAN MULTI-MENU" },
    emptyTitle: {
      en: "Your order bag is empty",
      id: "Keranjang pesanan masih kosong",
    },
    emptyDesc: {
      en: "Browse our freshly baked cheesecakes, lemon bars, tiramisu, and cookies pies to build your order.",
      id: "Pilih Basque cheesecake, lemon bars, tiramisu, atau cookies pie favorit Sobat Manis untuk mulai menyusun pesanan.",
    },
    browseBtn: { en: "EXPLORE MENU", id: "LIHAT MENU" },
    qtyLabel: { en: "Quantity", id: "Jumlah" },
    addToCart: { en: "ADD TO ORDER BAG", id: "TAMBAH KE KERANJANG" },
    addedFeedback: { en: "Added to order bag!", id: "Masuk ke keranjang!" },
    directWa: {
      en: "Or order this item directly via WhatsApp →",
      id: "Atau pesan langsung 1 menu ini via WhatsApp →",
    },
    subtotalLabel: { en: "Estimated Subtotal", id: "Estimasi Subtotal" },
    shippingNote: {
      en: "Excludes Gojek/Grab delivery fee from Bekasi (confirmed on WA).",
      id: "Belum termasuk ongkir Gojek/Grab dari Bekasi (dikonfirmasi di WA).",
    },
    deliveryDayLabel: {
      en: "Preferred Delivery Day",
      id: "Pilih Hari Pengiriman",
    },
    deliveryDays: { en: ["Friday", "Saturday"], id: ["Jumat", "Sabtu"] },
    paymentLabel: {
      en: "Preferred Payment Method",
      id: "Pilih Metode Pembayaran",
    },
    paymentOptions: ["BSI", "GoPay", "ShopeePay"],
    nameLabel: { en: "Your Name (Optional)", id: "Nama Pemesan (Opsional)" },
    namePlaceholder: { en: "e.g. Nadia", id: "misal: Nadia" },
    areaLabel: {
      en: "Delivery Area (Optional)",
      id: "Area Pengiriman (Opsional)",
    },
    areaPlaceholder: {
      en: "e.g. Galaxy Bekasi / Jakarta Timur",
      id: "misal: Galaxy Bekasi / Jakarta Timur",
    },
    noteLabel: {
      en: "Order Notes (Optional)",
      id: "Catatan Tambahan (Opsional)",
    },
    notePlaceholder: {
      en: "e.g. greeting card message, preferred time",
      id: "misal: kartu ucapan, jam kirim",
    },
    checkoutBtn: {
      en: "SEND ORDER VIA WHATSAPP",
      id: "KIRIM PESANAN VIA WHATSAPP",
    },
    checkoutClosedBtn: {
      en: "SEND DRAFT FOR NEXT BATCH VIA WA",
      id: "KIRIM DAFTAR PESANAN BATCH BERIKUTNYA",
    },
    closedNotice: {
      en: "Regular PO is resting this week — you can still send this list to Minte to book early or ask for the next batch!",
      id: "Minggu ini PO reguler sedang istirahat — kamu tetap bisa kirim daftar ini ke Minte untuk tanya jadwal batch berikutnya!",
    },
    clearBtn: { en: "Clear Bag", id: "Kosongkan" },
    viewBag: { en: "View Bag", id: "Lihat Keranjang" },
    waCheckoutMessage: (params: {
      lang: Language;
      items: Array<{
        productName: string;
        optionName: string;
        quantity: number;
        unitPrice: number;
      }>;
      subtotal: number;
      batchName?: string;
      isClosed?: boolean;
      deliveryDay?: string;
      paymentMethod?: string;
      customerName?: string;
      deliveryArea?: string;
      note?: string;
    }): string => {
      const {
        lang,
        items,
        subtotal,
        batchName,
        isClosed,
        deliveryDay,
        paymentMethod,
        customerName,
        deliveryArea,
        note,
      } = params;

      const formatAmount = (amount: number) =>
        "IDR " +
        Math.round(Number.isFinite(amount) ? amount : 0).toLocaleString(
          "en-US"
        );

      const itemLines = items.map((item, idx) => {
        const hasDistinctOption =
          item.optionName &&
          item.optionName.trim().toLowerCase() !==
            item.productName.trim().toLowerCase();
        const label = hasDistinctOption
          ? `${item.productName} (${item.optionName})`
          : item.productName;
        const lineTotal = formatAmount(item.unitPrice * item.quantity);
        return `${idx + 1}. ${label} x${item.quantity} — ${lineTotal}`;
      });

      const subtotalFormatted = formatAmount(subtotal);
      const bName = batchName?.trim() || "PO BATCH 4";
      const details: string[] = [];

      if (lang === "en") {
        if (deliveryDay?.trim()) {
          details.push(`• Preferred Delivery Day: ${deliveryDay.trim()}`);
        }
        if (paymentMethod?.trim()) {
          details.push(`• Payment Method: ${paymentMethod.trim()}`);
        }
        if (customerName?.trim()) {
          details.push(`• Name: ${customerName.trim()}`);
        }
        if (deliveryArea?.trim()) {
          details.push(`• Delivery Area: ${deliveryArea.trim()}`);
        }
        if (note?.trim()) {
          details.push(`• Notes: ${note.trim()}`);
        }

        const header = isClosed
          ? "Hello Ate Cake Delights (@atedelights.bks),\n\nI saw that regular PO is resting this week. I would like to share my draft order list for the next batch:"
          : `Hello Ate Cake Delights (@atedelights.bks),\n\nI would like to place an order for ${bName}:`;

        const footer = isClosed
          ? "Could you let me know when the next batch opens and confirm availability? Thank you!"
          : "Please confirm slot availability and total including Gojek/Grab delivery. Thank you!";

        const parts = [
          header,
          itemLines.join("\n"),
          `Estimated Subtotal: ${subtotalFormatted} (excl. Gojek/Grab delivery fee)`,
          ...(details.length > 0 ? [details.join("\n")] : []),
          footer,
        ];

        return encodeURIComponent(parts.join("\n\n"));
      }

      if (deliveryDay?.trim()) {
        details.push(`• Hari Pengiriman: ${deliveryDay.trim()}`);
      }
      if (paymentMethod?.trim()) {
        details.push(`• Metode Pembayaran: ${paymentMethod.trim()}`);
      }
      if (customerName?.trim()) {
        details.push(`• Nama Pemesan: ${customerName.trim()}`);
      }
      if (deliveryArea?.trim()) {
        details.push(`• Area Pengiriman: ${deliveryArea.trim()}`);
      }
      if (note?.trim()) {
        details.push(`• Catatan: ${note.trim()}`);
      }

      const header = isClosed
        ? "Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Minte, saya tahu PO reguler minggu ini sedang istirahat. Saya ingin kirim daftar pesanan untuk batch berikutnya:"
        : `Halo Ate Cake Delights (@atedelights.bks),\n\nHalo Minte, saya ingin memesan untuk ${bName}:`;

      const footer = isClosed
        ? "Boleh info jadwal PO batch berikutnya dan ketersediaan slotnya ya? Terima kasih!"
        : "Mohon konfirmasi ketersediaan slot dan total beserta ongkir Gojek/Grab-nya ya. Terima kasih!";

      const parts = [
        header,
        itemLines.join("\n"),
        `Estimasi Subtotal: ${subtotalFormatted} (belum termasuk ongkir Gojek/Grab)`,
        ...(details.length > 0 ? [details.join("\n")] : []),
        footer,
      ];

      return encodeURIComponent(parts.join("\n\n"));
    },
  },
};

export const localizedProducts: LocalizedProduct[] = [
  {
    id: "slice-cheesecake",
    name: "Slice Basque Cheesecake",
    price: "IDR 34,000",
    imageUrl: "/images/products/slice-cheesecake.jpg",
    imageAlt:
      "Slice Basque Cheesecake dengan bagian tengah lumer creamy khas Ate Cake Delights Bekasi",
    description: {
      en: "Signature burnt Basque cheesecake with caramelized crust and ultra-creamy molten center.",
      id: "Cheesecake Basque lumer dengan lapisan atas karamel khas dan tekstur tengah creamy lembut.",
    },
    fullDescription: {
      en: "Handcrafted Basque cheesecake slice baked fresh in Bekasi for our weekly pre-order batch. Available in three signature flavors: Cheesecake Original, Cheesecake Iceberg Choco, and Cheesecake Lotus Biscoff.",
      id: "Potongan Basque Cheesecake yang dipanggang segar dari dapur kami di Bekasi untuk batch pre-order mingguan. Tersedia dalam 3 varian favorit Sobat Manis: Cheesecake Original, Cheesecake Iceberg Choco, dan Cheesecake Lotus Biscoff.",
    },
    tastingNotes: {
      en: [
        "Smoky Caramelized Crust",
        "Molten Creamy Center",
        "Rich Halal Cream Cheese",
        "Natural Vanilla Notes",
      ],
      id: [
        "Lapisan Karamel Smoky",
        "Tengah Creamy Lumer",
        "Cream Cheese Halal Gurih",
        "Aroma Vanila Alami",
      ],
    },
    ingredients: {
      en: [
        "Halal Cream Cheese",
        "Pure Dairy Heavy Cream",
        "Fresh Farm Eggs",
        "Pure Vanilla Extract",
        "Gourmet Flavor Toppings",
      ],
      id: [
        "Cream Cheese Halal Pilihan",
        "Heavy Cream Murni",
        "Telur Segar",
        "Ekstrak Vanila Murni",
        "Topping Berkualitas",
      ],
    },
    servingGuide: {
      en: "Best served chilled from the refrigerator, or rest 10 minutes at room temperature for a silkier center. Keeps fresh up to 4 days refrigerated.",
      id: "Paling nikmat dinikmati saat dingin dari kulkas, atau diamkan 10 menit di suhu ruang agar makin lumer. Tahan hingga 4 hari di dalam kulkas.",
    },
    options: [
      {
        name: {
          en: "Cheesecake Original",
          id: "Cheesecake Original",
        },
        price: "IDR 34,000",
        description: {
          en: "Classic caramelized Basque cheesecake slice",
          id: "Rasa original klasik dengan tengah creamy lumer",
        },
      },
      {
        name: {
          en: "Cheesecake Iceberg Choco",
          id: "Cheesecake Iceberg Choco",
        },
        price: "IDR 40,000",
        description: {
          en: "Creamy Basque cheesecake crowned with rich iceberg chocolate",
          id: "Perpaduan keju lumer dan lapisan cokelat iceberg lembut",
        },
      },
      {
        name: {
          en: "Cheesecake Lotus Biscoff",
          id: "Cheesecake Lotus Biscoff",
        },
        price: "IDR 40,000",
        description: {
          en: "Basque cheesecake topped with authentic Lotus Biscoff spread & crumb",
          id: "Topping selai & remah biskuit karamel Lotus Biscoff otentik",
        },
      },
    ],
    isAvailable: true,
    isVisible: true,
  },
  {
    id: "lemon-bars",
    name: "Slice Lemon Bars",
    price: "IDR 45,000",
    imageUrl: "/images/products/slice-cheesecake.jpg",
    imageAlt:
      "Slice Lemon Bars berlapis Lemon Custard, Crushed Biscuit, dan Lemon Cheesecake khas Ate Cake Delights",
    description: {
      en: "Zesty three-layer delight of bright Lemon Custard, buttery Crushed Biscuit, and creamy Lemon Cheesecake.",
      id: "Perpaduan segar 3 lapis: Lemon Custard lembut, Crushed Biscuit gurih, dan Lemon Cheesecake creamy.",
    },
    fullDescription: {
      en: "A bright, refreshing treat crafted in three harmonious layers: tangy homemade Lemon Custard, crisp buttery Crushed Biscuit base, and velvety Lemon Cheesecake. Perfectly balanced sweetness with a lively citrus finish.",
      id: "Sajian manis-segar bertekstur lembut dengan 3 lapisan istimewa: Lemon Custard segar, dasar Crushed Biscuit yang gurih, dan Lemon Cheesecake yang creamy. Manisnya pas dengan sentuhan citrus yang menyegarkan.",
    },
    tastingNotes: {
      en: [
        "Bright Zesty Lemon Custard",
        "Buttery Crushed Biscuit Base",
        "Velvety Lemon Cheesecake",
        "Balanced Sweet-Tart Finish",
      ],
      id: [
        "Lemon Custard Segar",
        "Dasar Crushed Biscuit Gurih",
        "Lemon Cheesecake Creamy",
        "Manis-Asam Seimbang",
      ],
    },
    ingredients: {
      en: [
        "Fresh Lemon Juice & Zest",
        "Homemade Lemon Custard",
        "Halal Cream Cheese",
        "Buttery Crushed Biscuit",
        "Pure Dairy Cream",
      ],
      id: [
        "Perasan & Parutan Lemon Segar",
        "Lemon Custard Homemade",
        "Cream Cheese Halal Pilihan",
        "Crushed Biscuit Mentega",
        "Dairy Cream Murni",
      ],
    },
    servingGuide: {
      en: "Serve chilled straight from the refrigerator for clean layers and refreshing citrus brightness. Keeps fresh up to 3–4 days.",
      id: "Sajikan dingin langsung dari kulkas agar lapisan tetap rapi dan rasa lemonnya makin segar. Tahan 3–4 hari di dalam kulkas.",
    },
    options: [
      {
        name: {
          en: "Slice Lemon Bars",
          id: "Slice Lemon Bars",
        },
        price: "IDR 45,000",
        description: {
          en: "Layered Lemon Custard, Crushed Biscuit & Lemon Cheesecake",
          id: "Lapisan Lemon Custard, Crushed Biscuit & Lemon Cheesecake",
        },
      },
    ],
    isAvailable: true,
    isVisible: true,
  },
  {
    id: "baby-cheesecake-box",
    name: "Baby Cheesecake (Box of 4)",
    price: "IDR 60,000",
    imageUrl: "/images/products/baby-cheesecake-box.jpg",
    imageAlt:
      "Baby Cheesecake Box of 4 mini Basque cheesecake aneka topping khas Ate Cake Delights",
    description: {
      en: "Bundle box of 4 mini Basque cheesecakes in assorted toppings including plain & cookies and cream.",
      id: "1 Box isi 4 mini Basque cheesecake lembut dengan aneka topping termasuk original plain & cookies and cream.",
    },
    fullDescription: {
      en: "The ultimate sharing bundle for Sobat Manis! One curated box containing 4 mini Basque cheesecakes with assorted gourmet toppings including classic plain and cookies & cream.",
      id: "Pilihan paling pas untuk dinikmati bersama teman atau keluarga! 1 box berisi 4 pcs mini Basque cheesecake bertekstur lumer dengan aneka topping favorit termasuk original plain dan cookies & cream.",
    },
    tastingNotes: {
      en: [
        "Assorted Plain & Cookies and Cream",
        "Bite-Sized Indulgence",
        "Silky Melty Texture",
        "100% Halal Ingredients",
      ],
      id: [
        "Varian Plain & Cookies and Cream",
        "Porsi Pas Sekali Santap",
        "Tekstur Lumer Creamy",
        "100% Bahan Halal Pilihan",
      ],
    },
    ingredients: {
      en: [
        "Halal Cream Cheese",
        "Fresh Farm Eggs",
        "Pure Heavy Cream",
        "Cookies & Cream & Assorted Toppings",
      ],
      id: [
        "Cream Cheese Halal Pilihan",
        "Telur Segar",
        "Heavy Cream Murni",
        "Topping Cookies & Cream dan Aneka Pilihan",
      ],
    },
    servingGuide: {
      en: "Serve chilled. Perfect companion for afternoon tea, coffee, or casual gifting.",
      id: "Sajikan dingin. Teman terbaik untuk kopi, teh sore hari, atau bingkisan manis.",
    },
    options: [
      {
        name: {
          en: "Baby Cheesecake (Box of 4)",
          id: "Baby Cheesecake (Box of 4)",
        },
        price: "IDR 60,000",
        description: {
          en: "4 mini Basque cheesecakes in assorted toppings",
          id: "Isi 4 mini Basque cheesecake dengan aneka topping",
        },
      },
    ],
    isAvailable: true,
    isVisible: true,
  },
  {
    id: "tiramisu",
    name: "Classic Tiramisu (Halal)",
    price: "IDR 32,000",
    imageUrl: "/images/products/tiramisu.jpg",
    imageAlt:
      "Classic Tiramisu Halal Ate Cake Delights dengan ladyfinger kopi hitam dan taburan kakao murni",
    description: {
      en: "Soft & light halal cream cheese layered with rich black-coffee ladyfinger and pure cocoa—100% alcohol-free.",
      id: "Krim keju halal yang lembut & ringan berpadu ladyfinger kopi hitam pekat dan taburan kakao murni—100% bebas alkohol.",
    },
    fullDescription: {
      en: "Crafted with soft, airy halal cream cheese layers, delicate ladyfinger biscuits soaked in rich black coffee, and dusted generously with pure cocoa powder. 100% alcohol-free and freshly assembled for every batch.",
      id: "Dibuat dengan lapisan krim keju halal yang lembut dan ringan, biskuit ladyfinger beraroma kopi hitam pekat, serta taburan bubuk kakao murni. 100% bebas alkohol dan selalu diracik segar di setiap batch.",
    },
    tastingNotes: {
      en: [
        "Rich Black Coffee Ladyfinger",
        "Soft & Light Halal Cream Cheese",
        "Pure Cocoa Dusting",
        "100% Alcohol-Free",
      ],
      id: [
        "Ladyfinger Kopi Hitam Pekat",
        "Krim Keju Halal Lembut & Ringan",
        "Taburan Bubuk Kakao Murni",
        "100% Bebas Alkohol",
      ],
    },
    ingredients: {
      en: [
        "Halal Cream Cheese",
        "Rich Brewed Black Coffee",
        "Pure Dairy Cream",
        "Ladyfinger Biscuits",
        "Pure Cocoa Powder",
      ],
      id: [
        "Cream Cheese Halal",
        "Seduhan Kopi Hitam Pekat",
        "Dairy Cream Murni",
        "Biskuit Ladyfinger",
        "Bubuk Kakao Murni",
      ],
    },
    servingGuide: {
      en: "Serve chilled directly from the refrigerator. Keeps fresh for 3–4 days.",
      id: "Sajikan langsung dingin dari kulkas. Tahan 3–4 hari di dalam kulkas.",
    },
    options: [
      {
        name: {
          en: "Regular Box",
          id: "Regular Box",
        },
        price: "IDR 32,000",
        description: {
          en: "Individual classic tiramisu dessert box",
          id: "Porsi reguler dessert box tiramisu halal",
        },
      },
    ],
    isAvailable: true,
    isVisible: true,
  },
  {
    id: "cookies-pie",
    name: "Cookies Pie",
    price: "IDR 28,000",
    imageUrl: "/images/products/baby-cheesecake-box.jpg",
    imageAlt:
      "Cookies Pie renyah dan lembut dengan pilihan isian Chocolate Callebaut, Lotus Biscoff, dan Cream Cheese",
    description: {
      en: "Golden buttery cookie pie filled with your choice of Chocolate Callebaut, Lotus Biscoff, or Cream Cheese.",
      id: "Cookies pie renyah di luar dan lembut di dalam dengan pilihan isian Chocolate Callebaut, Lotus Biscoff, atau Cream Cheese.",
    },
    fullDescription: {
      en: "A warm, comforting cookie pie baked golden with crisp edges and a gooey center. Choose from three indulgent halal fillings: Belgian Chocolate Callebaut, caramelized Lotus Biscoff, or velvety Cream Cheese.",
      id: "Cookies pie panggang keemasan yang renyah di pinggir dan lembut lumer di tengah. Tersedia dalam 3 pilihan isian favorit: Chocolate Callebaut Belgia, Lotus Biscoff karamel, atau Cream Cheese gurih lembut.",
    },
    tastingNotes: {
      en: [
        "Crisp Golden Cookie Crust",
        "Soft Gooey Center",
        "Belgian Callebaut / Biscoff / Cream Cheese",
        "100% Halal Butter Bake",
      ],
      id: [
        "Kulit Cookie Renyah Keemasan",
        "Isian Lembut Lumer",
        "Pilihan Callebaut / Biscoff / Cream Cheese",
        "100% Bahan Halal Pilihan",
      ],
    },
    ingredients: {
      en: [
        "Halal Cultured Butter",
        "Premium Baking Flour",
        "Brown Sugar & Pure Vanilla",
        "Callebaut Chocolate / Lotus Biscoff / Halal Cream Cheese",
      ],
      id: [
        "Mentega Halal Pilihan",
        "Tepung Premium",
        "Gula Palem & Vanila Murni",
        "Cokelat Callebaut / Lotus Biscoff / Cream Cheese Halal",
      ],
    },
    servingGuide: {
      en: "Delicious at room temperature or gently warmed for 15–20 seconds in a microwave / 3 minutes in an oven for an extra gooey center.",
      id: "Nikmat disantap pada suhu ruang, atau hangatkan 15–20 detik di microwave / 3 menit di oven agar isian makin lumer.",
    },
    options: [
      {
        name: {
          en: "Chocolate Callebaut",
          id: "Chocolate Callebaut",
        },
        price: "IDR 28,000",
        description: {
          en: "Filled with rich Belgian Callebaut chocolate",
          id: "Isian cokelat Belgia Callebaut yang lumer legit",
        },
      },
      {
        name: {
          en: "Lotus Biscoff",
          id: "Lotus Biscoff",
        },
        price: "IDR 28,000",
        description: {
          en: "Filled with spiced caramelized Lotus Biscoff spread",
          id: "Isian selai karamel Lotus Biscoff otentik",
        },
      },
      {
        name: {
          en: "Cream Cheese",
          id: "Cream Cheese",
        },
        price: "IDR 28,000",
        description: {
          en: "Filled with smooth, lightly savory halal cream cheese",
          id: "Isian cream cheese halal lembut dan gurih pas",
        },
      },
    ],
    isAvailable: true,
    isVisible: true,
  },
];
