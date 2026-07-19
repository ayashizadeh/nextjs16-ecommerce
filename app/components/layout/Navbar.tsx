"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {

  const { cartItems } = useCart();
const totalItems = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
  return (
    <nav className="border-b">

      <div className="container mx-auto px-4 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-bold"
        >
          MyShop
        </Link>

        <div className="flex gap-6">

          <Link href="/">
            Home
          </Link>

          <Link href="/products">
            Products
          </Link>

          <Link href="/cart">
            Cart ({totalItems})
          </Link>

        </div>

      </div>

    </nav>
  );
}