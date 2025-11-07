import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm";
import "./payment.css";

const stripePromise = loadStripe("pk_test_51SInNsBhZdZkF4FbvjBGrPoHTdlpo2G0SBFORxUWBvJcVE7kYJvOAYVQM1nv4ZzZUDHaaZm9NTgEcBbfDaQsK8BI008XUtmMDJ");

const Payment = () => (
  <div className="payment-container">
    <div className="payment-box">
      <h1>Complete Your Payment</h1>
      <p>Secure checkout using Stripe</p>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  </div>
);

export default Payment;
