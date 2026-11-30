import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import api from "../config/api";
import toast from "react-hot-toast"
const AddProduct = () => {
  const [formData, setFormData] = useState({
    product_name: "",
    brand: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    discount: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement|HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setImage(e.target.files?.[0] ?? null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!image) {
      setMessage("Please select a product image.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      data.append("img", image);

      const response = await api.post(
        "/api/product/create",
        data
      );

      setMessage(response.data.message || "Product added successfully!");

      setFormData({
        product_name: "",
        brand: "",
        category: "",
        description: "",
        price: "",
        stock: "",
        discount: "",
      });

      setImage(null);

      const fileInput = document.getElementById(
        "product_image"
      ) as HTMLInputElement;

      if (fileInput) fileInput.value = "";
    } catch (error) {
      setMessage("Failed to add product. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-orange-600">
            Product Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Add New Product
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add product details and upload an image to your store.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Product Name */}
            <div>
              <label
                htmlFor="product_name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Product Name
              </label>

              <input
                id="product_name"
                name="product_name"
                type="text"
                value={formData.product_name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Brand */}
            <div>
              <label
                htmlFor="brand"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Brand
              </label>

              <input
                id="brand"
                name="brand"
                type="text"
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g. Apple, Samsung"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Category
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              >
                <option value="">Select category</option>
                <option value="Mobile">Mobile</option>
                <option value="Laptop">Laptop</option>
                <option value="Accessories">Accessories</option>
                <option value="freeze">Freeze</option>
                <option value="tv">TV</option>
                <option value="Audio">Audio</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="price"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Price (NPR)
              </label>

              <input
                id="price"
                name="price"
                type="number"
                min="0"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Stock */}
            <div>
              <label
                htmlFor="stock"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Stock Quantity
              </label>

              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Available quantity"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Discount */}
            <div>
              <label
                htmlFor="discount"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Discount (%)
              </label>

              <input
                id="discount"
                name="discount"
                type="number"
                min="0"
                max="100"
                value={formData.discount}
                onChange={handleChange}
                placeholder="0"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the product..."
                required
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Product Image */}
            <div className="md:col-span-2">
              <label
                htmlFor="product_image"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Product Image
              </label>

              <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center transition hover:border-orange-400">
                <input
                  id="product_image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                  className="block w-full cursor-pointer text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:font-medium file:text-orange-700 hover:file:bg-orange-100"
                />

                <p className="mt-3 text-xs text-gray-500">
                  PNG, JPG or WEBP. Maximum size: 5MB.
                </p>

                {image && (
                  <p className="mt-2 text-sm text-gray-600">
                    Selected: {image.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          {message && (
            <p className="mt-5 text-sm font-medium text-red-600">
              {message}
            </p>
          )}

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? "Adding Product..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;