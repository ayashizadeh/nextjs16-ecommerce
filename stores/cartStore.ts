import { create } from "zustand";
import { persist } from "zustand/middleware";

import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";

type CartStore = {
  cartItems: CartItem[];

  addToCart: (product: Product) => void;

  increaseQuantity: (productId: string) => void;

  decreaseQuantity: (productId: string) => void;

  removeFromCart: (productId: string) => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartItems: [],

      addToCart: (product) =>
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.product.id === product.id,
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.product.id === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item,
              ),
            };
          }

          return {
            cartItems: [
              ...state.cartItems,

              {
                product,
                quantity: 1,
              },
            ],
          };
        }),

      increaseQuantity: (productId) =>
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.product.id === productId
              ? {
                  ...item,

                  quantity: item.quantity + 1,
                }
              : item,
          ),
        })),

      decreaseQuantity: (productId) =>
        set((state) => ({
          cartItems: state.cartItems
            .map((item) =>
              item.product.id === productId
                ? {
                    ...item,

                    quantity: item.quantity - 1,
                  }
                : item,
            )

            .filter((item) => item.quantity > 0),
        })),

      removeFromCart: (productId) =>
        set((state) => ({
          cartItems: state.cartItems.filter(
            (item) => item.product.id !== productId,
          ),
        })),
    }),

    {
      name: "cart-storage",
    },
  ),
);
