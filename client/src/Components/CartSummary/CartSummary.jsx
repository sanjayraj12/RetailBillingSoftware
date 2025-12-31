import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { createCheckoutSession } from '../../Service/PaymentService.js';
import "./CartSummary.css";

const stripePromise = loadStripe("pk_test_51Sg48pRQFlCJuwKYiUl5ark0FObuB9CA9EY19tS7VbANOYElq2ExJ4TfjM4nCON6aTENGZ7a71sn6NxCGiIrq8bu00Rel2jbQy");

function CartSummary({ cartItems = [], customerName, customerNumber }) {

  // ✅ Calculate total here only
  const total = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  const [showPopup, setShowPopup] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  // Cash Payment
  const handleCashPayment = () => {
    setPaymentStatus("Cash Payment Successful");
    setShowPopup(true);
    setIsPaid(true);
    setTimeout(() => setShowPopup(false), 1500);
  };

  // Stripe UPI Payment
  const handleUPIPayment = async () => {
    try {
      const stripe = await stripePromise;

      const data = await createCheckoutSession({ amount: total * 100 });

      if (!data.sessionId) throw new Error("No sessionId returned from backend");

      const result = await stripe.redirectToCheckout({ sessionId: data.sessionId });

      if (result.error) throw new Error(result.error.message);
    } catch (error) {
      console.error(error);
      setPaymentStatus("Payment Failed: " + error.message);
      setShowPopup(true);
    }
  };

  const handlePlaceOrder = () => {
    if (!isPaid) {
      alert("Please complete payment before placing order");
      return;
    }
    setShowReceipt(true);
  };

  return (
    <div className="summary-box">
      <h3>Cart Summary</h3>
      <h4>Total: ₹{total}</h4>

      <button className="btn btn-success" onClick={handleCashPayment}>Cash</button>
      <button className="btn btn-primary mx-2" onClick={handleUPIPayment}>UPI Payment</button>
      <button className="btn btn-warning" onClick={handlePlaceOrder}>Place Order</button>

      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            <h3>{paymentStatus}</h3>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}

      {showReceipt && (
        <div className="popup">
          <div className="popup-box">
            <h3>Order Receipt</h3>
            <p><b>Name:</b> {customerName}</p>
            <p><b>Mobile:</b> {customerNumber}</p>

            <h4>Items:</h4>
            {cartItems.map((item, index) => (
              <p key={index}>
                {item.name} - ₹{item.price} x {item.quantity}
              </p>
            ))}

            <h3>Total Paid: ₹{total}</h3>
            <h4 style={{ color: "green" }}>Order Placed Successfully ✔️</h4>
            <button onClick={() => setShowReceipt(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartSummary;
