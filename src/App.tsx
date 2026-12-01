import { Routes , Route } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast"
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Home from "./pages/Home";
import Top from "./components/Top";
import Navbar from "./components/Navbar";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

const App=()=>{


  return <div>
    <Toaster/>
      <Top/>
      <div className="sticky top-0 z-50 w-full bg-white shadow-sm"  ><Navbar/></div>
    <Routes>
  
    <Route path="/" element={<Home/>}/> 
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/addProduct" element={<AddProduct/>}  />
    <Route path="/productdetails/:_id" element={<ProductDetails/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/chat" element={<Chat/>}/>
 
  </Routes>
  </div>

}

export default App;