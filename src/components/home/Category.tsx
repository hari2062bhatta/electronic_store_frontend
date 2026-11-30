import CategoryCard from "./CategoryCard";

import { MdOutlineSmartphone } from "react-icons/md";
import { FaLaptop, FaHeadphones } from "react-icons/fa";
import { IoWatchOutline } from "react-icons/io5";
import { TbFreezeColumn } from "react-icons/tb";

import { FaTv } from "react-icons/fa";

const Category = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold text-orange-500">
        Browse By Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        <CategoryCard category="Phones" icon={MdOutlineSmartphone} />
        <CategoryCard category="Laptops" icon={FaLaptop} />
        <CategoryCard category="Headphones" icon={FaHeadphones} />
        <CategoryCard category="Smart Watches" icon={IoWatchOutline} />
        <CategoryCard category="TV" icon={FaTv} />
        <CategoryCard category="Freeze" icon={TbFreezeColumn} />
      </div>
    </section>
  );
};

export default Category;
