
import { useState } from "react";
import useProduct from "../../hooks/useProduct";
import ProductCard from "./ProductCard";

const ProductSection = () => {
  const { loading, error, products } = useProduct();

  const [viewAll, setViewAll] = useState(false);

  const displayedProducts = viewAll
    ? products
    : products.slice(0, 4);

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  if (error) return <div className="p-6 text-center text-red-500">Something went wrong.</div>;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">

      <h2 className="mb-6 text-2xl font-bold text-orange-500">
        Popular
      </h2>

      {displayedProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayedProducts.map((item) => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No products available.</p>
      )}

      {products.length > 4 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setViewAll(!viewAll)}
            className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-md px-6 py-2 transition"
          >
            {viewAll ? "Show Less" : "View All"}
          </button>
        </div>
      )}

    </section>
  );
};

export default ProductSection;
