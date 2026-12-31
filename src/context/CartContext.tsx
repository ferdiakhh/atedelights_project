"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CART_STORAGE_KEY = "ate_cart_v1";

export function parseIdrPrice(price: string): number {
  const digits = (price || "").replace(/\D/g, "");
  return parseInt(digits, 10) || 0;
}

export function formatIdr(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return "IDR " + Math.round(safeAmount).toLocaleString("en-US");
}

export interface CartItem {
  key: string; // `${productId}::${optionName.en}`
  productId: string;
  productName: string;
  optionName: { en: string; id: string };
  unitPrice: number;
  priceLabel: string;
  imageUrl: string;
  quantity: number;
}

export interface AddCartItemInput {
  productId: string;
  productName: string;
  optionName: { en: string; id: string };
  unitPrice: number;
  priceLabel: string;
  imageUrl: string;
  quantity?: number;
}

export interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (item: AddCartItemInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType>({
  items: [],
  isCartOpen: false,
  setIsCartOpen: () => {},
  addItem: () => {},
  updateQuantity: () => {},
  removeItem: () => {},
  clearCart: () => {},
  totalItems: 0,
  subtotal: 0,
});

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is CartItem => {
      if (!entry || typeof entry !== "object") return false;
      const e = entry as Record<string, unknown>;
      const opt = e.optionName as Record<string, unknown> | null | undefined;
      return (
        typeof e.key === "string" &&
        e.key.length > 0 &&
        typeof e.productId === "string" &&
        typeof e.productName === "string" &&
        typeof opt === "object" &&
        opt !== null &&
        typeof opt.en === "string" &&
        typeof opt.id === "string" &&
        typeof e.unitPrice === "number" &&
        Number.isFinite(e.unitPrice) &&
        typeof e.priceLabel === "string" &&
        typeof e.imageUrl === "string" &&
        typeof e.quantity === "number" &&
        Number.isFinite(e.quantity) &&
        e.quantity > 0
      );
    })
    .map((entry) => ({
      ...entry,
      quantity: Math.floor(entry.quantity),
    }));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const saved = localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          const validItems = sanitizeStoredCart(parsed);
          if (validItems.length > 0) {
            setItems((prev) => {
              if (prev.length === 0) return validItems;
              const merged = [...validItems];
              for (const item of prev) {
                const idx = merged.findIndex((m) => m.key === item.key);
                if (idx >= 0) {
                  merged[idx] = {
                    ...item,
                    quantity: merged[idx].quantity + item.quantity,
                  };
                } else {
                  merged.push(item);
                }
              }
              return merged;
            });
          }
        }
      } catch {
        // Ignore storage read/parse errors and start with empty cart
      } finally {
        if (!cancelled) {
          setHydrated(true);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors (e.g., private browsing quota)
    }
  }, [items, hydrated]);

  const addItem = useCallback((input: AddCartItemInput) => {
    const qtyToAdd =
      input.quantity !== undefined ? Math.floor(input.quantity) : 1;
    if (qtyToAdd <= 0) return;

    const key = `${input.productId}::${input.optionName.en}`;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex >= 0) {
        const updated = [...prev];
        const existing = updated[existingIndex];
        updated[existingIndex] = {
          ...existing,
          productName: input.productName,
          optionName: input.optionName,
          unitPrice: input.unitPrice,
          priceLabel: input.priceLabel,
          imageUrl: input.imageUrl,
          quantity: existing.quantity + qtyToAdd,
        };
        return updated;
      }

      return [
        ...prev,
        {
          key,
          productId: input.productId,
          productName: input.productName,
          optionName: input.optionName,
          unitPrice: input.unitPrice,
          priceLabel: input.priceLabel,
          imageUrl: input.imageUrl,
          quantity: qtyToAdd,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const normalized = Math.floor(quantity);
    if (normalized <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: normalized } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextType>(
    () => ({
      items,
      isCartOpen,
      setIsCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    }),
    [
      items,
      isCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
