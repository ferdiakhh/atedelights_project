export interface ProductOption {
  name: string;
  price: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
  actionText: string;
  fullDescription?: string;
  tastingNotes?: string[];
  ingredients?: string[];
  servingGuide?: string;
  options?: ProductOption[];
}

export interface ConciergeLog {
  id: string;
  location: string | { en: string; id: string };
  customerReview: string | { en: string; id: string };
  conciergeReply: string | { en: string; id: string };
  orderDetails: string | { en: string; id: string };
  imageUrl: string;
  imageAlt: string;
  chatImageUrl?: string;
  chatImageAlt?: string;
}

export interface JournalItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
}
