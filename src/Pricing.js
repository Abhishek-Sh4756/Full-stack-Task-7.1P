import React from "react";
import { useNavigate } from "react-router-dom";
import "./Pricing.css";


function Pricing() {
  const navigate = useNavigate();

  return (
    <div className="pricing-container">
      <h1>Choose Your Plan</h1>
      <div className="plans">
        <div className="plan-card">
          <h2>Free Plan</h2>
          <p>Basic access to DEV@Deakin features</p>
          <ul>
            <li>Post questions and read articles</li>
            <li>Basic Support</li>
          </ul>
          <button className="btn-free">Current Plan</button>
        </div>

        <div className="plan-card premium">
          <h2>Premium Plan</h2>
          <p>Unlock exclusive customization features like messages, banners and many more..</p>
          <ul>
            <li>Custom Themes</li>
            <li>AI Integration</li>
            <li>24x7 Support</li>
          </ul>
          <button className="btn-premium" onClick={() => navigate("/payment")}>
            Buy Premium - $49
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
