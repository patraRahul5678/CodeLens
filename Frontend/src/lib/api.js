import { axiosInstance } from "../lib/axios.js"

export const signup = async (signupData) => {
    try {
        const res = await axiosInstance.post("/users/signup", signupData)
        if (res.data.token) localStorage.setItem("token", res.data.token);
        return res.data;
    } catch (error) {
        console.log("Error in signup:", error);
        throw error;
    }
}

export const login = async (loginData) => {
    try {
        const res = await axiosInstance.post("/users/login", loginData)
        if (res.data.token) localStorage.setItem("token", res.data.token);
        return res.data;
    } catch (error) {
        console.log("Error in login:", error);
        throw error;
    }
}

export const logout = async () => {
    try {
        await axiosInstance.post("/users/logout")
    } catch (error) {
        console.log("Error in logout:", error);
    } finally {
        localStorage.removeItem("token");
    }
}

export const getAuthUser = async () => {
    try {
        const token = localStorage.getItem("token");
        if (!token) return null;
        const response = await axiosInstance.get("/users/me");
        return response.data;
    } catch (error) {
        console.log("Error in getAuthUser:", error);
        return null;
    }
}