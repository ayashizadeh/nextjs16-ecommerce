"use client";

import CartItem from "@/app/components/cart/CartItem";
import { useCart } from "@/app/context/CartContext";
import CartSummary from "@/app/components/cart/CartSummary";


export default function CartPage() {

  const { cartItems } = useCart();


  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );


  return (
    <main className="container mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">


        <div className="lg:col-span-2">

          {cartItems.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
            />
          ))}

        </div>


        <CartSummary
          totalPrice={totalPrice}
        />


      </div>


    </main>
  );
}