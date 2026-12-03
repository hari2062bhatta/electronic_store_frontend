import { useState } from "react";
 import { FaLaptop, FaHeadphones, FaTv } from "react-icons/fa";
import { IoWatchOutline } from "react-icons/io5";
import { TbFreezeColumn } from "react-icons/tb";
import { SiNextra } from "react-icons/si";

import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";
import useProduct from "../../hooks/useProduct";

const categories = [
  // { name: "phones", icon: MdOutlineSmartphone },
  { name: "laptops", icon: FaLaptop },
  { name: "Accessories", icon: FaHeadphones },
  { name: "Mobile", icon: IoWatchOutline },
  { name: "TV", icon: FaTv },
  { name: "freeze", icon: TbFreezeColumn },
  { name: "others", icon: SiNextra },
];

const Category = () => {
  const { products } = useProduct();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory
    ? (products ?? []).filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase(),
      )
    : [];

  // clicking the active category again clears the filter
  const handleSelect = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold text-orange-500">
        Browse By Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {categories.map(({ name, icon }) => (
          <CategoryCard
            key={name}
            category={name}
            icon={icon}
            isActive={selectedCategory === name}
            func={handleSelect}
          />
        ))}
      </div>

      {selectedCategory && (
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold capitalize">
            {selectedCategory}
          </h3>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {filteredProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No products in this category.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default Category;