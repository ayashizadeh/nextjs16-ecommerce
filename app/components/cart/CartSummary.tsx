"use client";

type Props = {
  totalPrice: number;
};


export default function CartSummary({
  totalPrice,
}: Props) {

  return (
    <div className="border rounded-lg p-6">

      <h2 className="text-2xl font-bold mb-4">
        Order Summary
      </h2>


      <div className="flex justify-between text-lg">

        <span>
          Total:
        </span>


        <span className="font-bold">
          ${totalPrice}
        </span>

      </div>


      <button
        className="mt-6 w-full bg-black text-white py-3 rounded-lg"
      >
        Checkout
      </button>


    </div>
  );
}