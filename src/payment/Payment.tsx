
import { useLocation, useNavigate } from "react-router";
import { FaLock, FaShieldAlt, FaArrowLeft } from "react-icons/fa";
// import { SiEsewa } from "react-icons/si";
import CryptoJS from "crypto-js";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state?.data;

  // Handle direct access or missing payment data
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            Payment information not found
          </h2>
          <p className="text-gray-500 mb-5">
            Please go back and create your order again.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const transaction_uuid = data._id;
  const amount = Number(data.totalAmount);
  const tax = Number(((amount * 13) / 100).toFixed(2));
  const total_amount = Number((amount + tax).toFixed(2));
  const product_code = "EPAYTEST";

  const message = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;

  // Development only: generate this signature on your backend in production.
  const hash = CryptoJS.HmacSHA256(
    message,
    "8gBm/:&EnhH.1/q"
  );

  const signature = CryptoJS.enc.Base64.stringify(hash);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-500 hover:text-black mb-5"
          >
            <FaArrowLeft />
            Back
          </button>

          <h1 className="text-3xl font-bold text-gray-900">
            Complete Your Payment
          </h1>
          <p className="text-gray-500 mt-2">
            Review your order and securely pay using eSewa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Payment Method */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Select Payment Method
              </h2>

              <div className="border-2 border-green-500 bg-green-50 rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    {/* <SiEsewa className="text-3xl text-green-600" /> */}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800">
                      eSewa
                    </h3>
                    <p className="text-sm text-gray-500">
                      Pay securely with eSewa
                    </p>
                  </div>
                </div>

                <div className="w-5 h-5 rounded-full border-4 border-green-600" />
              </div>

              <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
                <FaShieldAlt className="text-green-600 text-lg" />
                <span>
                  Your payment is processed securely through eSewa.
                </span>
              </div>

              {/* eSewa Form */}
              <form
                action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
                method="POST"
                className="mt-8"
              >
                <input type="hidden" name="amount" value={amount} />
                <input type="hidden" name="tax_amount" value={tax} />
                <input type="hidden" name="total_amount" value={total_amount} />
                <input type="hidden" name="transaction_uuid" value={transaction_uuid} />
                <input type="hidden" name="product_code" value={product_code} />
                <input type="hidden" name="product_service_charge" value="0" />
                <input type="hidden" name="product_delivery_charge" value="0" />

                <input
                  type="hidden"
                  name="success_url"
                  value="http://localhost:5173/success"
                />

                <input
                  type="hidden"
                  name="failure_url"
                  value="http://localhost:5173/failure"
                />

                <input
                  type="hidden"
                  name="signed_field_names"
                  value="total_amount,transaction_uuid,product_code"
                />

                <input type="hidden" name="signature" value={signature} />

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <FaLock />
                  Pay Rs. {total_amount.toLocaleString("en-IN")} with eSewa
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {amount.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Tax (13%)</span>
                  <span>Rs. {tax.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-800">
                      Total Amount
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      Rs. {total_amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">
                  Transaction ID
                </p>
                <p className="text-sm font-medium text-gray-800 break-all">
                  {transaction_uuid}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-gray-400 justify-center">
                <FaLock />
                Secure payment checkout
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Payment;
