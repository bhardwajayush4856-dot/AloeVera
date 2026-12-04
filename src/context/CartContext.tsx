import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MEDIA_ASSETS, PRODUCT_CONFIG } from '../data/storeConfig';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  sizeId: string;
  sizeLabel: string;
  priceInr: number;
  quantity: number;
  image: string;
}

export interface AddToCartInput {
  productId?: string;
  name?: string;
  image?: string;
  sizeId: string;
  sizeLabel: string;
  priceInr: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalInr: number;
  isCartOpen: boolean;
  isDemoCheckout: boolean;
  openCart: () => void;
  closeCart: () => void;
  openDemoCheckout: () => void;
  closeDemoCheckout: () => void;
  addItem: (input: AddToCartInput, openDrawer?: boolean) => void;
  buyNow: (input: AddToCartInput) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'aloe_glow_demo_cart_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDemoCheckout, setIsDemoCheckout] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [items]);

  const addItem = (input: AddToCartInput, openDrawer = true) => {
    const productId = input.productId ?? PRODUCT_CONFIG.id;
    const productName = input.name ?? PRODUCT_CONFIG.name;
    const productImage = input.image ?? MEDIA_ASSETS.primaryJar.src;
    const key = `${productId}:${input.sizeId}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: Math.min(PRODUCT_CONFIG.maxQuantityPerOrder, item.quantity + input.quantity),
              }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId,
          name: productName,
          sizeId: input.sizeId,
          sizeLabel: input.sizeLabel,
          priceInr: input.priceInr,
          quantity: Math.min(PRODUCT_CONFIG.maxQuantityPerOrder, Math.max(1, input.quantity)),
          image: productImage,
        },
      ];
    });
    if (openDrawer) {
      setIsDemoCheckout(false);
      setIsCartOpen(true);
    }
  };

  const buyNow = (input: AddToCartInput) => {
    addItem(input, false);
    setIsDemoCheckout(true);
    setIsCartOpen(true);
  };

  const updateQuantity = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? {
              ...item,
              quantity: Math.min(PRODUCT_CONFIG.maxQuantityPerOrder, nextQty),
            }
          : item
      )
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () => items.reduce((acc, item) => acc + item.priceInr * item.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    totalCount,
    subtotalInr,
    isCartOpen,
    isDemoCheckout,
    openCart: () => {
      setIsDemoCheckout(false);
      setIsCartOpen(true);
    },
    closeCart: () => {
      setIsCartOpen(false);
      setIsDemoCheckout(false);
    },
    openDemoCheckout: () => {
      setIsDemoCheckout(true);
      setIsCartOpen(true);
    },
    closeDemoCheckout: () => setIsDemoCheckout(false),
    addItem,
    buyNow,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
