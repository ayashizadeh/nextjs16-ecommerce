import { products } from "@/data/products";
import Image from "next/image";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return (
      <div className="p-10">
        Product not found
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>


        {/* Product Info */}
        <div className="flex flex-col gap-5">

          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="text-gray-600">
            {product.description}
          </p>

          <p className="text-2xl font-bold">
            ${product.price}
          </p>


          <p>
            Category:
            <span className="ml-2">
              {product.category}
            </span>
          </p>


          <p>
            Stock:
            <span className="ml-2">
              {product.stock}
            </span>
          </p>


          <button className="bg-black text-white py-3 rounded-lg">
            Add To Cart
          </button>

        </div>

      </div>

    </main>
  );
}