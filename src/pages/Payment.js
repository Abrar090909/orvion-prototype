import React from "react";

export default function Payment() {
  return (
    <div className="container mt-5">
      <h2>Payment Page</h2>
      <p>Enter your payment details below.</p>

      <input className="form-control mt-3" placeholder="Card Number" />
      <input className="form-control mt-3" placeholder="Expiry Date" />
      <input className="form-control mt-3" placeholder="CVV" />

      <button className="btn btn-success w-100 mt-4">Pay Now</button>
    </div>
  );
}
