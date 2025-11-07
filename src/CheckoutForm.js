import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!stripe || !elements) return;

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto border p-6 rounded-2xl shadow-lg">
      <CardElement className="p-3 border rounded-lg mb-6" />
      <button
        type="submit"
        disabled={!stripe || loading}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Processing..." : "Pay $49"}
      </button>

      {success && (
        <p className="mt-4 text-green-600 font-semibold">
          Payment successful! Welcome to Premium.
        </p>
      )}
    </form>
  );
};

export default CheckoutForm;
