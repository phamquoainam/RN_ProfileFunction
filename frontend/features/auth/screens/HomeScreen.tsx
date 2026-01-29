import { router } from "expo-router";
import React from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { Appbar, Avatar, Button, Card, Text } from "react-native-paper";
import { useAuthStore } from "../../../store/useAuthStore";

const HomeScreen = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  // 1. Hàm điều hướng sang trang Profile
  const handleGoToProfile = () => {
    router.push("/profile"); // Đường dẫn tương ứng với app/(main)/profile.tsx
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <Appbar.Header className="bg-white shadow-sm" style={{ elevation: 1 }}>
        <Appbar.Content title="Trang chủ" titleStyle={{ fontWeight: "bold" }} />
        <Appbar.Action icon="account-cog" onPress={handleGoToProfile} />
        <Appbar.Action icon="logout" onPress={handleLogout} />
      </Appbar.Header>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 20,
          alignItems: "center",
        }}
      >
        {/* Cho phép bấm vào Avatar để sang Profile */}
        <TouchableOpacity onPress={handleGoToProfile} activeOpacity={0.7}>
          {user?.avatar ? (
            <Avatar.Image
              size={110}
              source={{ uri: user.avatar }}
              className="mb-4 border-2 border-blue-500"
            />
          ) : (
            <Avatar.Icon
              size={110}
              icon="account"
              className="mb-4 bg-blue-100"
              color="#2563eb"
            />
          )}
        </TouchableOpacity>

        <Text variant="headlineMedium" className="font-bold text-gray-800">
          Chào mừng, {user?.name || "Người dùng"}!
        </Text>

        <Text className="text-gray-500 mb-6">
          {user?.email || "Chưa cập nhật email"}
        </Text>

        {/* Card hiển thị thông tin tài khoản */}
        <Card className="w-full bg-white rounded-3xl mb-6" elevation={1}>
          <Card.Content>
            <View className="flex-row items-center py-2">
              <Avatar.Icon
                size={36}
                icon="shield-check"
                className="bg-green-100"
                color="green"
              />
              <View className="ml-4">
                <Text className="text-gray-400 text-xs uppercase font-bold">
                  Trạng thái
                </Text>
                <Text className="text-base font-medium text-green-700">
                  Đã xác thực
                </Text>
              </View>
            </View>

            <View className="h-[1px] bg-gray-100 my-2" />

            <View className="flex-row items-center py-2">
              <Avatar.Icon
                size={36}
                icon="identifier"
                className="bg-orange-100"
                color="orange"
              />
              <View className="ml-4">
                <Text className="text-gray-400 text-xs uppercase font-bold">
                  ID Người dùng
                </Text>
                <Text className="text-base font-medium">
                  #{user?.id || "N/A"}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* 3. NÚT CHUYỂN SANG PROFILE (PRIMARY ACTION) */}
        <Button
          mode="contained"
          onPress={handleGoToProfile}
          icon="account-edit"
          className="rounded-full px-6 w-full mb-4 bg-blue-600"
          labelStyle={{ fontSize: 16, paddingVertical: 4 }}
        >
          Chỉnh sửa trang cá nhân
        </Button>

        {/* Nút Đăng xuất */}
        <Button
          mode="outlined"
          onPress={handleLogout}
          icon="logout"
          textColor="#ef4444"
          className="rounded-full px-6 w-full border-red-500"
        >
          Đăng xuất ngay
        </Button>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
