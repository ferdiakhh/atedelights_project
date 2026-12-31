import { JournalItem } from "@/types";

export const journalItems: (JournalItem & { caption?: string })[] = [
  {
    id: "journal-1",
    imageUrl: "/images/products/slice-cheesecake.jpg",
    imageAlt:
      "Freshly baked Slice Basque Cheesecake with caramelized crust from Ate Cake Delights Bekasi (@atedelights.bks).",
    caption:
      "Freshly baked Basque Cheesecake for Friday & Saturday drops · @atedelights.bks",
  },
  {
    id: "journal-2",
    imageUrl: "/images/products/baby-cheesecake-box.jpg",
    imageAlt:
      "Baby Cheesecake Box of 4 assorted toppings ready for Bekasi & Jabodetabek delivery (@atedelights.bks).",
    caption:
      "Assorted Baby Cheesecake Box of 4 ready for Sobat Manis · @atedelights.bks",
  },
  {
    id: "journal-3",
    imageUrl: "/images/products/tiramisu.jpg",
    imageAlt:
      "100% Halal Classic Tiramisu dusted with pure cocoa powder by Ate Cake Delights (@atedelights.bks).",
    caption:
      "100% Halal Classic Tiramisu dusted with pure cocoa · @atedelights.bks",
  },
  {
    id: "journal-4",
    imageUrl: "/images/about_hampers.jpg",
    imageAlt:
      "Custom Basque Strawberry Cheesecake styled with satin ribbon and signature ATE topper (@atedelights.bks).",
    caption:
      "Custom celebration cakes crafted to order via WhatsApp · @atedelights.bks",
  },
];
