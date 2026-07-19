import ProductList from "../components/product/ProductList";


export default function ProductsPage() {
  return (
    <main className="container mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-8">
        All Products
      </h1>

      <ProductList />

    </main>
  );
}