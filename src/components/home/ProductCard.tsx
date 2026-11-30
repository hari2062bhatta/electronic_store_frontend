import { useNavigate } from "react-router-dom";
import type { IProduct } from "../../types/product.types";
import { useState } from "react";
import Api from "../../config/api";

interface ProductCardProps {
  product: IProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isAdded,setIsAdded]=useState(false)
    const navigate=useNavigate()
  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

    const addToCart=async(id:string)=>{
      try{
        console.log("everything okay ")
        const response=await Api.post(`/api/cart/addcart/${id}`)
        console.log(response)
      }
      catch(err){

      }
      }
  return (
    <div className="w-full max-w-xs rounded-md border bg-white p-3 shadow-sm">
      <div onClick={()=>navigate(`/productdetails/${product._id}`)} className="relative flex h-40 items-center justify-center bg-gray-50">
        {product.discount > 0 && (
          <span className="absolute left-2 top-2 rounded bg-red-500 px-2 py-1 text-xs font-medium text-white">
            {product.discount}% OFF
          </span>
        )}

        <img
          src={`http://localhost:5000/uploads/${product.product_image}`}
          alt={product.product_name}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="mt-3">
        <h2 onClick={()=>navigate(`/productdetails/${product._id}`)} className="truncate text-sm font-semibold">
          {product.product_name}
        </h2>

        <p className="mt-1 text-xs text-gray-500">{product.brand}</p>

        <div className="mt-2 flex items-center gap-2">
          <p className="font-bold text-gray-900">
            Rs. {product.discount > 0 ? discountedPrice.toFixed(0) : product.price}
          </p>

          {product.discount > 0 && (
            <p className="text-xs text-gray-400 line-through">
              Rs. {product.price}
            </p>
          )}
        </div>

        <p
          className={`mt-1 text-xs ${
            product.stock > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </p>

        <button
          disabled={product.stock <= 0}
          onClick={()=>addToCart(product._id)}
          className="mt-3 w-full rounded bg-black py-2 text-sm text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;