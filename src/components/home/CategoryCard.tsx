import type { IconType } from "react-icons";

interface CategoryCardProps {
  category: string;
  icon: IconType;
  isActive: boolean;
  func: (category: string) => void;
}

const CategoryCard = ({
  category,
  icon: Icon,
  isActive,
  func,
}: CategoryCardProps) => {
  return (
    <div
      onClick={() => func(category)}
      className={`flex flex-col items-center justify-center gap-3 border rounded-lg p-6 transition cursor-pointer
        ${
          isActive
            ? "bg-orange-500 text-white border-orange-500"
            : "border-gray-200 hover:bg-orange-500 hover:text-white hover:border-orange-500"
        }`}
    >
      <Icon size={30} />
      <p className="font-medium text-sm capitalize">{category}</p>
    </div>
  );
};

export default CategoryCard;