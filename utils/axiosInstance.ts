// import axios from "axios";

// // 🔹 Đặt baseURL theo API backend thật của bạn
// const axiosInstance = axios.create({
//   baseURL: "http://10.0.2.2:3000/api/v1", // 👉 Android Emulator: dùng 10.0.2.2 thay cho localhost
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // 🔹 Nếu có token (sau này login) thì có thể set vào đây
// axiosInstance.interceptors.request.use(
//   async (config) => {
//     const token = ""; // TODO: nếu có login thì lưu token vào AsyncStorage và lấy ra ở đây
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default axiosInstance;


// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: "http://10.0.2.2:8080/api/v1",
//   headers: { "Content-Type": "application/json" },
// });

// export default axiosInstance;


import axios from "axios";

// Nếu bạn dùng Android Emulator:
// const API_BASE_URL = "http://10.0.2.2:8080/api/v1";

// Nếu dùng điện thoại thật, đổi thành IP máy:
const API_BASE_URL = "http://192.168.1.219:8080/api/v1";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export default axiosInstance;
