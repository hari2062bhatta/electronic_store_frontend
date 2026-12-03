import useProduct from "../hooks/useProduct";
import { useParams } from "react-router";
import type { IProduct } from "../types/product.types";

const ProductDetails = () => {
  const { loading, error, products } = useProduct();
  const { id } = useParams();
  console.log(products)

  const product: IProduct | undefined = products?.find(
    (item) => item._id === id
  );
   console.log(product)
  if (loading) {
    return <div className="p-10 text-center">Loading product...</div>;
  }

  if (error) {
    return (
      <div className="p-10 text-center text-red-500">
        Something went wrong.
      </div>
    );
  }

  if (!product) {
    return <div className="p-10 text-center">Product not available.</div>;
  }

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="grid gap-8 rounded-xl border bg-white p-5 shadow-sm md:grid-cols-2 md:gap-12 md:p-8">
        {/* Product Image */}
        <div className="relative flex min-h-72 items-center justify-center rounded-lg bg-gray-50 p-6 sm:min-h-96">
          {product.discount > 0 && (
            <span className="absolute left-4 top-4 rounded bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              {product.discount}% OFF
            </span>
          )}

          <img
            src={`http://localhost:5000/uploads/${product.product_image}`}
            alt={product.product_name}
            className="max-h-80 w-full object-contain"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-gray-500">
            {product.brand}
          </p>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {product.product_name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">
              Rs.{" "}
              {product.discount > 0
                ? discountedPrice.toFixed(0)
                : product.price}
            </span>

            {product.discount > 0 && (
              <span className="text-lg text-gray-400 line-through">
                Rs. {product.price}
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-6 text-gray-600">
            {product.description}
          </p>

          <p
            className={`mt-5 text-sm font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of stock"}
          </p>

          <button
            disabled={product.stock <= 0}
            className="mt-6 w-full rounded-md bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;