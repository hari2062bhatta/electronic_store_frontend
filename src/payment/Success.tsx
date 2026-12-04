
import { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";
import { cartContext } from "../context/CartProvider";
import toast from "react-hot-toast"
import Api from "../config/api";

interface PaymentData {
  status: string;
  transaction_uuid: string;
  total_amount: string;
  transaction_code?: string;
}

const Success = () => {
  const { removeAllCarts } = useContext(cartContext)!;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payment, setPayment] = useState<PaymentData | null>(null);

  useEffect(() => {
    const encodedData = searchParams.get("data");

    if (!encodedData) {
      setError("Payment information not found.");
      setLoading(false);
      return;
    }

    const verifyPayment = async () => {
      try {
        const decodedData = atob(encodedData);
        const paymentData: PaymentData = JSON.parse(decodedData);

        if (paymentData.status !== "COMPLETE") {
          setError("Your payment was not completed.");
          setLoading(false);
          return;
        }

        // IMPORTANT: This endpoint must verify the payment with eSewa
        // on the backend before updating the database.
        const response = await Api.put(
          `/api/payment/updatepayment/${paymentData.transaction_uuid}`,
          paymentData
        );

        if (response.data.success) {
           toast.success("successfull payment") 
          setPayment(paymentData);
          removeAllCarts();
        } else {
          setError("Unable to confirm your payment.");
        }
      } catch (err) {
        console.error("Payment verification error:", err);
        setError("Something went wrong while verifying your payment.");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [searchParams, removeAllCarts]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-600">Verifying your payment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white shadow-md rounded-xl p-8 text-center max-w-md w-full">
          <div className="text-red-500 text-5xl mb-4">✕</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Payment Verification Failed
          </h1>
          <p className="text-gray-500 mb-6">{error}</p>

          <button
            onClick={() => navigate("/")}
            className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <FaCheckCircle className="text-green-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mb-7">
          Thank you for your purchase. Your payment has been confirmed.
        </p>

        <div className="bg-gray-50 rounded-lg p-5 text-left space-y-3 mb-7">
          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Payment Status</span>
            <span className="text-green-600 font-semibold">Completed</span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Transaction ID</span>
            <span className="text-gray-800 font-medium break-all text-right">
              {payment?.transaction_uuid}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Total Amount</span>
            <span className="text-gray-800 font-bold">
              Rs. {payment?.total_amount}
            </span>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-black text-white py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-800 transition"
        >
          <FaShoppingBag />
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Success;
