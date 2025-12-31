import axios from "axios";

const BASE_URL = "http://localhost:8080";


// Create Order
export const createOrder = async (orderData) => {
  return await axios.post(
    `${BASE_URL}/orders`,
    orderData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

// Get Order By ID
export const getOrderById = async (orderId) => {
  return await axios.get(
    `${BASE_URL}/orders/${orderId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

// Get All Orders of User
export const getUserOrders = async () => {
  return await axios.get(
    `${BASE_URL}/orders/user`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

// Cancel Order
export const cancelOrder = async (orderId) => {
  return await axios.put(
    `${BASE_URL}/orders/${orderId}/cancel`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};
