import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000"
});

export const predictCost = async (data) => {
    const response = await API.post("/predict", data);
    return response.data;
};

export const getFeatureImportance = async () => {
    const response = await API.get("/feature-importance");
    return response.data;
};

export default API;
