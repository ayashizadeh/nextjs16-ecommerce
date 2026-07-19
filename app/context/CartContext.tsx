"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";


type CartContextType = {
  cartItems: CartItem[];

  addToCart: (product: Product) => void;

  increaseQuantity: (productId: string) => void;

  decreaseQuantity: (productId: string) => void;

  removeFromCart: (productId: string) => void;
};


const CartContext = createContext<CartContextType | undefined>(
  undefined
);


type Props = {
  children: ReactNode;
};


export function CartProvider({ children }: Props) {

  const [cartItems, setCartItems] =
    useState<CartItem[]>([]);



  function addToCart(product: Product) {

    setCartItems((prev) => {

      const existingItem = prev.find(
        (item) => item.product.id === product.id
      );


      if (existingItem) {

        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );

      }


      return [
        ...prev,
        {
          product,
          quantity: 1,
        },
      ];

    });

  }



  function increaseQuantity(productId: string) {

    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );

  }

function decreaseQuantity(productId: string) {

  setCartItems((prev) =>
    prev
      .map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0)
  );

}
function removeFromCart(productId: string) {

  setCartItems((prev) =>
    prev.filter(
      (item) =>
        item.product.id !== productId
    )
  );

}

  return (
 <CartContext.Provider
 value={{
   cartItems,
   addToCart,
   increaseQuantity,
   decreaseQuantity,
   removeFromCart,
 }}
>
      {children}
    </CartContext.Provider>
  );

}



export function useCart() {

  const context = useContext(CartContext);


  if (!context) {

    throw new Error(
      "useCart must be used inside CartProvider"
    );

  }


  return context;

}