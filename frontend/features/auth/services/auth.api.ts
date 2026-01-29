import { api } from "../../../services/api";

export const login = (username: string, password: string) =>
  api.post("/login", { username, password });

export const register = (email: string, username: string, password: string) =>
  api.post("/register", { email, username, password });

export const verifyOtp = (email: string, otp: string) =>
  api.post("/verify-otp", { email, otp });

export const forgotPassword = (email: string) =>
  api.post("/forgot-password", { email });

export const resetPassword = (
  email: string,
  otp: string,
  newPassword: string,
) => api.post("/reset-password", { email, otp, newPassword });
