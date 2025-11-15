
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product } from '../components/Hero';

interface CartItem extends Product {
  quantity: number;
  pickupDate?: string;
  returnDate?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number, dates?: { pickupDate: string, returnDate: string }) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  total: number;
  pickupDate: string;
  setPickupDate: (date: string) => void;
  returnDate: string;
  setReturnDate: (date: string) => void;
  useSameDates: boolean;
  setUseSameDates: (useSame: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [useSameDates, setInternalUseSameDates] = useState(true);

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => sum + item.priceValue * item.quantity, 0);
    setTotal(newTotal);
  }, [cartItems]);

  const addToCart = (product: Product, quantity: number, dates?: { pickupDate: string, returnDate: string }) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity, ...(useSameDates ? {} : dates) }
          : item
        );
      }
      return [...prevItems, { ...product, quantity, ...(useSameDates ? {} : dates) }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    setCartItems(prevItems => 
        prevItems.map(item => 
            item.id === productId ? { ...item, quantity } : item
        )
    );
  };

  const handleSetUseSameDates = (useSame: boolean) => {
    setInternalUseSameDates(useSame);
    if (useSame) {
        // When switching to 'same dates', clear individual item dates.
        setCartItems(prev => prev.map(item => {
            const { pickupDate, returnDate, ...rest } = item;
            return rest as CartItem;
        }));
    } else {
        // When switching to 'individual dates', assign the current global dates
        // to each item as their starting individual dates.
        setCartItems(prev => prev.map(item => ({
            ...item,
            pickupDate: pickupDate,
            returnDate: returnDate,
        })));
    }
  };

  return (
    <CartContext.Provider value={{ 
        cartItems, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        total, 
        pickupDate, 
        setPickupDate, 
        returnDate, 
        setReturnDate,
        useSameDates,
        setUseSameDates: handleSetUseSameDates
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
