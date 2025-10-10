import axios from "axios";

const API = axios.create({ baseURL: "https://mentorlink-backend-sb6f.onrender.com" });

API.interceptors.request.use((req) => {
    if (localStorage.getItem("authData")) {
        req.headers.Authorization = `Bearer ${
            JSON.parse(localStorage.getItem("authData")).auth_token
        }`;
    }

    return req;
});

export default API;
