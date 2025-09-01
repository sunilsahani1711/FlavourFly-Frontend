import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckoutForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Fake delay to simulate Stripe
    setTimeout(() => {
      setLoading(false);

      if (cardNumber === "4242424242424242") {
        alert("Payment successful (fake)");
        navigate("/thank-you");
      } else {
        alert("Payment failed (fake). Use 4242 4242 4242 4242");
      }
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "400px",
        margin: "auto",
        padding: "20px",
        boxShadow: "0 0 10px #ccc",
        borderRadius: "8px",
        background: "white",
      }}
    >
      <h3 style={{ marginBottom: "20px" }}>Fake Stripe Payment</h3>

      <input
        type="text"
        placeholder="Card Number"
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          background: "#635bff",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {loading ? "Processing..." : "Pay"}
      </button>
    </form>
  );
};

export default CheckoutForm;