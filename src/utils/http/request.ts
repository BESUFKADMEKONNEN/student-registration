import axios from "axios";

const request = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 10000,
});
console.log("HTTP Client initialized with baseURL:", request.defaults.baseURL);
console.log("HTTP request instance:", request);
// normalize success response
request.interceptors.response.use(
  (res) => {
    const data = res?.data;

    // 🔥 handle multiple backend styles (Jeecg / custom / spring)
    if (data?.success === false) {
      return Promise.reject(data.message || "Request failed");
    }

    return data?.result ?? data?.data ?? data;
  },
  (err) => {
    console.error("HTTP Error:", err?.message || err);

    // optional: better debugging
    if (!err.response) {
      console.error("❌ Backend not reachable or CORS issue");
    }

    return Promise.reject(err);
  },
);

export default request;
