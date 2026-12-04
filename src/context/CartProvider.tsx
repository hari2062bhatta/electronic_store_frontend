import { createContext, useEffect, useState, type ReactNode } from "react";
import type { CartApiDeleteResponse, CartApiResponse, ICart } from "../types/product.types";
import Api from "../config/api";
import toast from "react-hot-toast";

interface CartContextTypes{
    number:number,
    carts:ICart[],
    getCarts:()=>Promise<void>
    removeCart:(id:string)=>Promise<void>
    updateQty:(id:string,type:string)=>Promise<void>
    addToCart:(id:string)=>Promise<void>
    removeAllCarts:()=>Promise<void>
    loading:boolean
}
export const cartContext = createContext<CartContextTypes | undefined >(
  undefined,
);


const CartPovider = ({ children }: { children: ReactNode }) => {
  const [carts, setCarts] = useState<ICart[]>([]);
  const [loading,setLoading]=useState(true)
  const number = 10;
  useEffect(() => {
    getCarts();
  }, []);
  const getCarts = async () => {
    try {
      setLoading(true)
      const response = await Api.get<CartApiResponse>("/api/cart/viewcart/");
      setCarts(response.data.data);
      console.log(carts)
      setLoading(false)
    } catch (err:any) {
      console.log(err.response);
    }
 
  };
   const addToCart=async(id:string)=>{
      try{
        console.log("everything okay ")
        const response=await Api.post(`/api/cart/addcart/${id}`)
        getCarts()
      }
      catch(err){
        console.log(err)
      }
      }
const removeCart=async(_id:string)=>{
    try{
      const response=await Api.delete<CartApiDeleteResponse>(`/api/cart/removecart/${_id}`)
      console.log(response)
        if(response){
            toast.success("remove cart successfully")
            getCarts()
        }
        else{
          toast.error("some error ")
          getCarts()
        }

    }
    catch(err){
        console.log(err)

    }
  }
  const updateQty=async(id:string,type:string)=>{
      try{
          const response=await Api.put(`api/cart/updatecart/${id}/${type}`)
          getCarts()
         
      }
      catch(err:any){
        if(err.response.data.message==="stockfull"){
          toast.error("stock full ")
         getCarts()
        }
      }
  }

  const removeAllCarts=async()=>{
    try{
      const response=await Api.delete("/api/cart/deleteallcarts")
      getCarts()
    }
    catch(err){
console.log(err)
    }
  }
  return (
    <cartContext.Provider value={{ number, loading,carts,getCarts,removeAllCarts,removeCart ,updateQty,addToCart}}>
      {children}
    </cartContext.Provider>
  );
};

export default CartPovider;
