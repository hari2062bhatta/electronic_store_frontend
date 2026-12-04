
import { useContext, useEffect, useState } from "react";
import { cartContext } from "../context/CartProvider";
import { useNavigate } from "react-router";
import Api from "../config/api";
const Cart = () => {
const navigate=useNavigate()
  
   const {removeCart,carts,updateQty,loading}=useContext(cartContext)!
   if(loading)return <h1>loading....</h1>
   console.log(carts)
 


const totalAmount=carts.reduce((total,cart)=>{return total + cart.items.reduce((sum,item)=>sum+item.qty*item.product.price,0)},0)
console.log(totalAmount)
const createOrder=async()=>{
  try{
        const response=await Api.post("/api/payment/createorder",{
          carts:carts.map((cart)=>({
            product:cart._id,
            qty:cart.items[0].qty,
            price:cart.items[0].product.price
          })), 
          totalAmount,
        })
       if(response.data.success){
          navigate("/payment",{state:{data:response.data.data,totalAmount}})
       }
  }
  catch(err:any){
console.log(err.response)
  }
}
  

  // if (loading) return <p className="p-4 text-sm">Loading cart...</p>;

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-5 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-xl font-bold">Shopping Cart</h1>

        {carts.length > 0 && carts.some((cart) => cart.items.length > 0) ? (
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 md:col-span-2">
              {carts.map((cart) =>
                cart.items.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm cursor-pointer"
                  >
                    <img
                    onClick={()=>navigate(`/productdetails/${item.product._id}`)}
                      src={`http://localhost:5000/uploads/${item.product.product_image}`}
                      alt={item.product.product_name}
                      className="h-16 w-16 shrink-0 object-contain"
                    />

                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-sm font-semibold">
                        {item.product.product_name}
                      </h2>
                      <p className="text-xs text-gray-500">
                        Rs. {item.product.price}
                      </p>
                      <button 
                      onClick={()=>removeCart(cart._id)}
                      className="mt-1 text-xs text-red-500">
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                      onClick={()=>updateQty(cart._id,"decrement")}
                      className="h-7 w-7 rounded border">-</button>
                      <span className="text-sm">{item.qty}</span>
                      <button 
                      onClick={()=>updateQty(cart._id,"increment")}

                      className="h-7 w-7 rounded border">+</button>
                    </div>

                    <p className="text-sm font-semibold whitespace-nowrap">
                      Rs. {item.product.price * item.qty}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="h-fit rounded-lg bg-white p-4 shadow-sm">
              <h2 className="mb-3 font-semibold">Order Summary</h2>

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>
                  Rs. {carts.reduce(
                    (total, cart) =>
                      total +
                      cart.items.reduce(
                        (sum, item) =>
                          sum + item.product.price * item.qty,
                        0
                      ),
                    0
                  )}
                </span>
              </div>

              <div className="my-3 border-t" />

              <button
              onClick={createOrder}
              className="w-full rounded bg-orange-500 py-2 text-sm font-semibold text-white hover:bg-orange-600">
                Proceed to Checkout
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg bg-white p-8 text-center text-sm text-gray-500">
            Your cart is empty.
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
