import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
 return (
  <Link href={`/products/${product.slug}`}>
<div
  className="
    group
    rounded-xl
    overflow-hidden
    border
    shadow-sm
    transition
    duration-300
    hover:-translate-y-1
    hover:shadow-xl
  "
>

   <div className="relative h-72 overflow-hidden">
  <Image
    src={product.image}
    alt={product.name}
    fill
    className="
      object-cover
      transition-transform
      duration-300
      group-hover:scale-105
    "
  />
</div>

    <div className="p-4">

      <h2 className="text-lg font-semibold">
        {product.name}
      </h2>

      <p className="text-sm text-gray-500">
        {product.description}
      </p>

      <p className="mt-2 text-xl font-bold">
        ${product.price}
      </p>

      <button className="mt-4 w-full rounded-lg bg-black px-4 py-2 text-white">
        Add To Cart
      </button>

    </div>

  </div>
  </Link>
);
}