"use client";

import { CartItem as CartItemType } from "@/types/cart";
import { useCartStore } from "@/stores/cartStore";


type Props = {
  item: CartItemType;
};


export default function CartItem({
  item,
}: Props) {


  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );


  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );


  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );


  return (
    <div className="border rounded-lg p-4 flex justify-between items-center">


      <div>

        <h2 className="font-bold">
          {item.product.name}
        </h2>


        <p>
          ${item.product.price}
        </p>

      </div>



      <div className="flex items-center gap-4">


        <button
          onClick={() =>
            decreaseQuantity(item.product.id)
          }
          className="px-3 py-1 border rounded"
        >
          -
        </button>


        <span>
          {item.quantity}
        </span>


        <button
          onClick={() =>
            increaseQuantity(item.product.id)
          }
          className="px-3 py-1 border rounded"
        >
          +
        </button>


        <button
          onClick={() =>
            removeFromCart(item.product.id)
          }
          className="text-red-500"
        >
          Remove
        </button>


      </div>


    </div>
  );
}