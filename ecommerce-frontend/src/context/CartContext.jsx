
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");

    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, selectedQuantity = 1) => {
    if (!product || selectedQuantity < 1) return;

    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      );

      const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

      const availableStock = Number(product.stock);

      const newQuantity = Math.min(
        currentQuantity + selectedQuantity,
        availableStock
      );

      if (newQuantity <= 0) return previousItems;

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, ...product, quantity: newQuantity }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          quantity: Math.min(selectedQuantity, availableStock),
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(quantity, Number(item.stock)) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
