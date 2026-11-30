
import type { IconType } from "react-icons";

interface CategoryCardProps {
  category: string;
  icon: IconType;
}

const CategoryCard = ({ category, icon: Icon }: CategoryCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 border border-gray-200 rounded-lg p-6 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition cursor-pointer">

      <Icon size={30} />

      <p className="font-medium text-sm">
        {category}
      </p>

    </div>
  );
};

export default CategoryCard;
