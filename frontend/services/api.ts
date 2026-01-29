import axios from "axios";

export const api = axios.create({
  baseURL: "http://10.0.2.2:8080/api/auth",
  headers: {
    "Content-Type": "application/json",
  },
});

export const handleApiError = (error: any): string => {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  return "Không thể kết nối đến server";
};
