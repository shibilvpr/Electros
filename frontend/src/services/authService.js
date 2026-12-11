import API from "./api";

export const login = async (email, password) => {
    const response = await API.post("/auth/login", { email, password });
    return response.data;
};

export const sendOtp = async (name, email, password) => {
    const response = await API.post("/auth/send-otp", { name, email, password });
    return response.data;
};

export const register = async (name, email, password, otp) => {
    const response = await API.post("/auth/register", { name, email, password, otp });
    return response.data;
};

export const getProfile = async () => {
    const response = await API.get("/auth/profile");
    return response.data;
};

export const toggleWishlist = async (productId) => {
    const response = await API.post("/auth/wishlist", { productId });
    return response.data;
};

export const getAllUsers = async () => {
    const response = await API.get("/auth/users");
    return response.data;
};

export const toggleUserBlock = async (userId) => {
    const response = await API.put(`/auth/users/${userId}/block`);
    return response.data;
};

export const deleteUser = async (userId) => {
    const response = await API.delete(`/auth/users/${userId}`);
    return response.data;
};
