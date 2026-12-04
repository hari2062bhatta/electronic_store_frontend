
import { useNavigate } from "react-router";
import { FaTimesCircle, FaRedo, FaShoppingBag } from "react-icons/fa";

const Failure = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">

        <FaTimesCircle className="text-red-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Payment Failed!
        </h1>

        <p className="text-gray-500 mb-7">
          Unfortunately, your payment could not be completed.
          Don't worry, your cart items are still available.
        </p>

        <div className="bg-red-50 rounded-lg p-4 mb-7">
          <p className="text-red-600 font-medium">
            Your payment was unsuccessful.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Please try again or choose another payment method.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/cart")}
            className="w-full bg-black text-white py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-800 transition"
          >
            <FaRedo />
            Try Again
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100 transition"
          >
            <FaShoppingBag />
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
};

export default Failure;
