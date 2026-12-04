import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Home from "./pages/Home";
import Top from "./components/Top";
import Navbar from "./components/Navbar";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Admin from "./pages/Admin";
import Accountant from "./pages/Accountant";
import Manager from "./pages/Manager";
import Payment from "./payment/Payment";
import Success from "./payment/Success";
import Failure from "./payment/Failer";

const App = () => {
  return (
    <div>
      <Toaster />
      <Top />
      <div className="sticky top-0 z-50 w-full bg-white shadow-sm">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/productdetails/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/addProduct" element={<AddProduct />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/success" element={<Success/>}/>
        <Route path="/failure" element={<Failure/>}/>
        <Route
          path="/admin"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <Admin />
            </ProtectedRoutes>
          }
        ></Route>
        <Route
          path="/manager"
          element={
            <ProtectedRoutes allowedRoles={["manager","admin"]}>
              <Manager />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/account"
          element={
            <ProtectedRoutes allowedRoles={["account","admin"]}>
              <Accountant />
            </ProtectedRoutes>
          }
        ></Route>
        
      </Routes>
    </div>
  );
};

export default App;
