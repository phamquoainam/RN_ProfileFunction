import * as ImagePicker from "expo-image-picker"; // Import thư viện chọn ảnh
import React, { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import {
  Avatar,
  Button,
  Card,
  Modal,
  Portal,
  Text,
  TextInput,
} from "react-native-paper";
import { useAuthStore } from "../../../store/useAuthStore";
import { userApi } from "../../profile/services/user.api";

const ProfileScreen = () => {
  const { user, updateUser } = useAuthStore();
  const [name, setName] = useState(user?.name || "");
  const [loading, setLoading] = useState(false);
  const [visibleModal, setVisibleModal] = useState<
    "password" | "email" | "phone" | null
  >(null);
  const [otp, setOtp] = useState("");
  const [newValue, setNewValue] = useState("");

  // --- LOGIC CHỌN VÀ CẬP NHẬT ẢNH ĐẠI DIỆN ---
  const pickImage = async () => {
    // 1. Yêu cầu quyền truy cập thư viện ảnh
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Thông báo",
        "Bạn cần cấp quyền truy cập thư viện ảnh để đổi Avatar!",
      );
      return;
    }

    // 2. Mở thư viện ảnh để chọn
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, // Cho phép cắt ảnh
      aspect: [1, 1], // Tỉ lệ 1:1 cho Avatar
      quality: 0.5, // Giảm chất lượng để tối ưu dung lượng gửi lên server
    });

    // 3. Nếu người dùng không hủy chọn ảnh
    if (!result.canceled) {
      const selectedImage = result.assets[0];

      // Chuẩn bị FormData để gửi file lên API
      const formData = new FormData();
      // @ts-ignore
      formData.append("avatar", {
        uri: selectedImage.uri,
        name: "avatar.jpg",
        type: "image/jpeg",
      });

      try {
        setLoading(true);
        const response = await userApi.updateAvatar(formData);

        // Giả sử API trả về URL ảnh mới trong response.data.avatarUrl
        updateUser({ avatar: response.data.avatarUrl });
        Alert.alert("Thành công", "Đã cập nhật ảnh đại diện!");
      } catch (err) {
        Alert.alert("Lỗi", "Không thể tải ảnh lên server. Vui lòng thử lại!");
      } finally {
        setLoading(false);
      }
    }
  };

  // --- LOGIC CẬP NHẬT HỌ TÊN ---
  const handleUpdateName = async () => {
    try {
      setLoading(true);
      await userApi.updateProfile(name);
      updateUser({ name });
      Alert.alert("Thành công", "Đã cập nhật tên!");
    } catch (err) {
      Alert.alert("Lỗi", "Không thể cập nhật tên");
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIC XÁC THỰC OTP ---
  const handleVerifyOTP = async () => {
    const type = visibleModal === "email" ? "email" : "phone";
    try {
      setLoading(true);
      await userApi.verifyUpdateOTP(type, newValue, otp);
      updateUser({ [type]: newValue });
      setVisibleModal(null);
      setOtp("");
      setNewValue("");
      Alert.alert("Thành công", `Đã đổi ${type}!`);
    } catch (err) {
      Alert.alert("Lỗi", "Mã OTP không chính xác");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      {/* KHU VỰC AVATAR */}
      <View className="items-center my-6">
        <Avatar.Image
          size={120}
          source={{ uri: user?.avatar || "https://via.placeholder.com/150" }}
        />
        <Button
          mode="text"
          onPress={pickImage} // Gọi hàm chọn ảnh
          loading={loading}
          disabled={loading}
        >
          Đổi ảnh đại diện
        </Button>
      </View>

      {/* CHỈNH SỬA TÊN */}
      <Card className="p-4 bg-white rounded-xl mb-4" elevation={1}>
        <TextInput
          label="Họ và tên"
          value={name}
          onChangeText={setName}
          mode="outlined"
          className="mb-4"
        />
        <Button mode="contained" onPress={handleUpdateName} loading={loading}>
          Lưu họ tên
        </Button>
      </Card>

      {/* CÁC NÚT THAY ĐỔI BẢO MẬT */}
      <Card className="bg-white rounded-xl p-2" elevation={1}>
        <Button icon="email" onPress={() => setVisibleModal("email")}>
          Đổi Email ({user?.email})
        </Button>
        <Button icon="phone" onPress={() => setVisibleModal("phone")}>
          Đổi SĐT ({user?.phone || "Chưa có"})
        </Button>
        <Button icon="lock" onPress={() => setVisibleModal("password")}>
          Đổi mật khẩu
        </Button>
      </Card>

      {/* MODAL XỬ LÝ OTP */}
      <Portal>
        <Modal
          visible={!!visibleModal}
          onDismiss={() => setVisibleModal(null)}
          contentContainerStyle={{
            backgroundColor: "white",
            padding: 20,
            margin: 20,
            borderRadius: 15,
          }}
        >
          <Text variant="titleLarge" className="mb-4 font-bold text-center">
            {visibleModal === "password"
              ? "Đổi mật khẩu"
              : `Đổi ${visibleModal}`}
          </Text>

          <TextInput
            label={`Nhập ${visibleModal === "email" ? "Email" : "Số điện thoại"} mới`}
            value={newValue}
            onChangeText={setNewValue}
            mode="outlined"
            className="mb-2"
          />
          <Button
            onPress={() =>
              userApi.requestUpdateOTP(visibleModal as any, newValue)
            }
            className="mb-2"
          >
            Gửi mã OTP qua {visibleModal}
          </Button>

          <TextInput
            label="Mã OTP gồm 6 số"
            value={otp}
            onChangeText={setOtp}
            mode="outlined"
            className="my-2"
            keyboardType="number-pad"
          />
          <Button
            mode="contained"
            onPress={handleVerifyOTP}
            loading={loading}
            className="mt-2"
          >
            Xác nhận thay đổi
          </Button>
        </Modal>
      </Portal>
    </ScrollView>
  );
};

export default ProfileScreen;
