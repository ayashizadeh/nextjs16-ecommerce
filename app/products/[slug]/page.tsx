import AddToCartButton from "@/app/components/product/AddToCartButton";
import ProductCard from "@/app/components/product/ProductCard";
import { products } from "@/data/products";
import Image from "next/image";
import Link from "next/link";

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

  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  return (
    <main className="container mx-auto px-4 py-10">
<div className="flex items-center gap-2 text-sm text-gray-500 mb-6">

  <Link href="/">
    Home
  </Link>

  <span>/</span>

  <Link href="/products">
    Products
  </Link>

  <span>/</span>

  <span className="text-black">
    {product.name}
  </span>

</div>
      {/* Product Detail */}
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


         <AddToCartButton
  product={product}
/>

        </div>

      </div>


      {/* Related Products */}
      <section className="mt-16">

        <h2 className="text-2xl font-bold mb-6">
          Related Products
        </h2>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}

        </div>

      </section>


    </main>
  );
}