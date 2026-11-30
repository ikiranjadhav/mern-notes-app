import axios from "axios";

// create Axios instance
const api=axios.create({
    baseURL:"http://localhost:5000/api",
});

// export API instance
export default api;