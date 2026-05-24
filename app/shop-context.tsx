import React, { createContext, useState, useContext, ReactNode } from 'react';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

export type CartItem = Product & { quantity: number };

type ShopContextType = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, onNotify?: (msg: string, type?: any, icon?: string) => void) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string, productName?: string, onNotify?: (msg: string, type?: any, icon?: string) => void) => void;
  cartTotal: number;
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart = (
    product: Product,
    onNotify?: (msg: string, type?: any, icon?: string) => void
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        onNotify?.(`+1 more "${product.name}" in cart`, 'success', 'cart-outline');
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      onNotify?.(`"${product.name}" added to cart`, 'success', 'cart');
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const toggleWishlist = (
    productId: string,
    productName?: string,
    onNotify?: (msg: string, type?: any, icon?: string) => void
  ) => {
    setWishlist((prev) => {
      const isIn = prev.includes(productId);
      if (isIn) {
        onNotify?.(`Removed from wishlist`, 'info', 'heart-dislike-outline');
        return prev.filter((id) => id !== productId);
      } else {
        onNotify?.(`${productName ?? 'Item'} saved to wishlist`, 'info', 'heart');
        return [...prev, productId];
      }
    });
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}
