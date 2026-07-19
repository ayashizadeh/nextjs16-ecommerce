"use client";

import { Product } from "@/types/product";
import { useCart } from "@/app/context/CartContext"; // ← این import

type Props = {
  product: Product;
};

export default function AddToCartButton({
  product,
}: Props) {

  const { addToCart } = useCart(); // ← اینجا

  function handleClick() {
    addToCart(product);
  }

  return (
    <button
      onClick={handleClick}
      className="bg-black text-white py-3 rounded-lg w-full"
    >
      Add To Cart
    </button>
  );
}