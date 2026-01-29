import { api } from "../../../services/api";

export const userApi = {
  // Cập nhật họ tên
  updateProfile: (name: string) => api.put("/user/update-profile", { name }),

  // Cập nhật Avatar (Sử dụng FormData cho file)
  updateAvatar: (formData: FormData) =>
    api.post("/user/update-avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  // Đổi mật khẩu
  changePassword: (oldPass: string, newPass: string) =>
    api.post("/user/change-password", { oldPass, newPass }),

  // Yêu cầu OTP cho Email/SĐT mới
  requestUpdateOTP: (type: "email" | "phone", value: string) =>
    api.post("/user/request-otp", { type, value }),

  // Xác nhận OTP để đổi Email/SĐT
  verifyUpdateOTP: (type: "email" | "phone", value: string, otp: string) =>
    api.post("/user/verify-otp", { type, value, otp }),
};
