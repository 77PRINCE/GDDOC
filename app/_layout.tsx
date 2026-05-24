import { Stack } from "expo-router";
import { AuthProvider } from "./auth-context";
import { ShopProvider } from "./shop-context";
import { NotificationProvider } from "./notification-context";

export default function RootLayout() {
  return (
    <AuthProvider>
      <ShopProvider>
        {/* NotificationProvider wraps everything so toasts appear above all screens */}
        <NotificationProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)/Login" />
            <Stack.Screen name="(auth)/SignUp" />
            <Stack.Screen name="main" />
          </Stack>
        </NotificationProvider>
      </ShopProvider>
    </AuthProvider>
  );
}
