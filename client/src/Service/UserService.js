import axios from 'axios';

const BASE_URL = "http://localhost:8080";

// Helper to get authorization header
const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No token found. Please login first.");
    return { Authorization: `Bearer ${token}` };
};

// Add a new user
export const addUser = async (userData) => {
    try {
        const response = await axios.post(`${BASE_URL}/admin/register`, userData, {
            headers: getAuthHeader()
        });
        return response.data;
    } catch (error) {
        console.error("Error adding user:", error.response || error.message);
        throw error;
    }
};

// Delete a user by ID
export const deleteUser = async (userId) => {
    try {
        const response = await axios.delete(`${BASE_URL}/admin/users/${userId}`, {
            headers: getAuthHeader()
        });
        return response.data;
    } catch (error) {
        console.error("Error deleting user:", error.response || error.message);
        throw error;
    }
};

// Fetch all users
export const fetchUsers = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/admin/users`, {
            headers: getAuthHeader()
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error.response || error.message);
        throw error;
    }
};
