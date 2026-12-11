import API from "./api";

export const uploadProductImages = async (formData) => {
    // Let Axios + browser attach multipart/form-data boundary automatically
    const response = await API.post("/upload", formData);
    return response.data;
};
