import axios from "axios";

const api = axios.create({
    baseURL: "https://attendance-management-api-qr78.onrender.com/api"
});

export default api;