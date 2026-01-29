import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { handleApiError } from "../../../services/api";
import { login } from "../services/auth.api";
import { authStyles as styles } from "../styles/auth.styles";

// 1. Import Store bạn đã tạo ở bước trước
import { useAuthStore } from "../../../store/useAuthStore";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 2. Lấy hàm login từ Store (đổi tên thành setAuth để tránh trùng với login API)
  const setAuth = useAuthStore((state) => state.login);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      const res = await login(username, password);

      // Giả sử API của bạn trả về data có cấu trúc { user: {...}, token: "..." }
      if (res.data) {
        setAuth(res.data.user, res.data.token);
      }

      Alert.alert("Thành công", "Đăng nhập thành công");
      console.log("Dữ liệu người dùng:", res.data.user);

      // Điều hướng vào trang chính
      router.replace("/(main)");
    } catch (err) {
      Alert.alert("Lỗi", handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>

      <TextInput
        style={styles.input}
        placeholder="Tài khoản"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/forgot-password")}>
        <Text style={styles.link}>Quên mật khẩu?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={styles.link}>Đăng ký ngay</Text>
      </TouchableOpacity>
    </View>
  );
}
