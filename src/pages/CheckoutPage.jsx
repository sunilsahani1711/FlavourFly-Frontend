import React from "react";
import CheckoutForm from "../components/CheckoutForm";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "100px", padding: "20px" }}>
      <button
        onClick={() => navigate("/cart")}
        style={{
          marginBottom: "20px",
          background: "transparent",
          border: "1px solid #ccc",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back to Cart
      </button>
      <CheckoutForm />
    </div>
  );
};

export default CheckoutPage;