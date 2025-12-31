import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const createCheckoutSession = async (data) => {
  try {
    const response = await axios.post("http://localhost:8080/payments/create-session", data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating checkout session:", error);
    throw error;
  }
};

// ✅ Get Payment Details
export const getPayment = async (paymentIntentId) => {
  return await axios.get(`${BASE_URL}/payments/${paymentIntentId}`, {
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

// ✅ Cancel Payment
export const cancelPayment = async (paymentIntentId) => {
  return await axios.delete(`${BASE_URL}/payments/${paymentIntentId}`, {
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};
