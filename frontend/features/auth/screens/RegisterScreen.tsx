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
import { register, verifyOtp } from "../services/auth.api";
import { authStyles as styles } from "../styles/auth.styles";

export default function RegisterScreen() {
  const [step, setStep] = useState<number>(1);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp");
      return;
    }

    setLoading(true);
    try {
      const response = await register(email, username, password);

      if (response.data.success) {
        Alert.alert("Thông báo", response.data.message);
        setStep(2);
      } else {
        Alert.alert("Thất bại", response.data.message);
      }
    } catch (error) {
      Alert.alert("Lỗi", handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const response = await verifyOtp(email, otp);

      if (response.data.success) {
        Alert.alert("Thành công", "Tài khoản đã được kích hoạt!", [
          { text: "OK", onPress: () => router.replace("/login") },
        ]);
      } else {
        Alert.alert("Thất bại", response.data.message);
      }
    } catch (error) {
      Alert.alert("Lỗi", handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{step === 1 ? "Đăng Ký" : "Nhập mã OTP"}</Text>

      {step === 1 ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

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

          <TextInput
            style={styles.input}
            placeholder="Xác nhận mật khẩu"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>ĐĂNG KÝ</Text>
            )}
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={{ textAlign: "center", marginBottom: 20 }}>
            Mã OTP đã gửi về {email}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập 6 số OTP"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            maxLength={6}
          />

          <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>XÁC NHẬN</Text>
            )}
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity style={{ marginTop: 20 }} onPress={() => router.back()}>
        <Text style={styles.link}>Quay lại Đăng nhập</Text>
      </TouchableOpacity>
    </View>
  );
}
