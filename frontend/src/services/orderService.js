import API from "./api";

export const createOrder = async (orderData) => {
    const response = await API.post("/orders", orderData);
    return response.data;
};

export const getMyOrders = async () => {
    const response = await API.get("/orders/myorders");
    return response.data;
};

export const getOrderById = async (id) => {
    const response = await API.get(`/orders/${id}`);
    return response.data;
};

export const getAllOrders = async () => {
    const response = await API.get("/orders");
    return response.data;
};

export const updateOrderStatus = async (id, status) => {
    const response = await API.put(`/orders/${id}/status`, { status });
    return response.data;
};
