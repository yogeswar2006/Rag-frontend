import axios from 'axios';
import {ACCESS_TOKEN,GOOGLE_ACCESS_TOKEN} from './token';

const apiUrl= '';

const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL:apiUrl,
    withCredentials:true,
})

// Add a request interceptor
api.interceptors.request.use(function (config) {
       const token = localStorage.getItem(ACCESS_TOKEN)

    // console.log("Token:", token)

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
  }, function (error) {
    return Promise.reject(error);
  }
);




api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

     const token = localStorage.getItem(ACCESS_TOKEN);

    //If no token then  don't try refresh
    if (!token) {
      return Promise.reject(error);
    }

     if (originalRequest.url.includes("/users/api/google/refresh/token/")) {
      return Promise.reject(error);
    }

    // If token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      

      try {
        // Call backend refresh endpoint
        const res = await api.post("/users/api/google/refresh/token/");

        const newAccessToken = res.data.access;

        // Save new token
        localStorage.setItem(ACCESS_TOKEN, newAccessToken);

        // Update header
        api.defaults.headers.Authorization = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Retry original request
        return api(originalRequest);
      } catch (err) {
        console.log("Refresh failed", err);
        localStorage.removeItem(ACCESS_TOKEN);
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);


export default api
