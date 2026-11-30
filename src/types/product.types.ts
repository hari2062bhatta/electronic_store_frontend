import mongoose, { Types, type ObjectId } from "mongoose";
export interface IProduct {
  _id: string;
  product_name: string;
  product_image: string;
  stock: number;
  brand: string;
  category: string;
  description: string;
  price: number;
  discount: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data: IProduct[];
}


export interface ICartItem {
  _id: string;
  product: IProduct;
  qty: number;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
}

export interface CartApiResponse {
  success: boolean;
  data: ICart[];
}
export interface CartApiDeleteResponse{
  success:boolean,
  message:string
}