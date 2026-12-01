
import axios from "axios";

// Create Axios instance
const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

// Export API instance
export default api;
