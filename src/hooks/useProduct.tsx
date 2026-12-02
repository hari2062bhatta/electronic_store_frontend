import { useEffect, useState } from "react";
import api from "../config/api";
import type { ApiResponse, IProduct } from "../types/product.types";

const useProduct = () => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      setLoading(true);

      const response = await api.get<ApiResponse>(
        "/api/product/view"
      );
     
      setProducts(response.data.data);
      setError(false)
      setLoading(false)

    } catch (err) {
      setError(true);
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return { error, loading, products };
};

export default useProduct;