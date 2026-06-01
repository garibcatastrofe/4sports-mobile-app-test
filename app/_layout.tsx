import { ThemeProvider, useTheme } from "@/theme/ThemeContext";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, View } from "react-native";
import "react-native-reanimated";
import "../global.css";

function RootNavigator() {
  const { mode, theme } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
      }}
    >
      <Stack screenOptions={{ animation: "fade" }}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="profile-organizer"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: theme.surface,
            },
            headerShadowVisible: false,
            headerTitle: "Perfil",
            headerTintColor: theme.ink,
            headerTitleStyle: { fontFamily: "DMSans_400Regular" },
            headerLeft: () => (
              <Pressable
                onPress={() => router.back()}
                style={{ marginRight: 34 }}
              >
                <ArrowLeft size={24} color={theme.ink} />
              </Pressable>
            ),
          }}
        />
        <Stack.Screen
          name="tournament"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: theme.surface,
            },
            headerShadowVisible: false,
            headerTitle: "Torneo",
            headerTintColor: theme.ink,
            headerTitleStyle: { fontFamily: "DMSans_400Regular" },
            headerLeft: () => (
              <Pressable
                onPress={() => router.back()}
                style={{ marginRight: 34 }}
              >
                <ArrowLeft size={24} color={theme.ink} />
              </Pressable>
            ),
          }}
        />
        <Stack.Screen
          name="team"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: theme.surface,
            },
            headerShadowVisible: false,
            headerTitle: "Equipo",
            headerTintColor: theme.ink,
            headerTitleStyle: { fontFamily: "DMSans_400Regular" },
            headerLeft: () => (
              <Pressable
                onPress={() => router.back()}
                style={{ marginRight: 34 }}
              >
                <ArrowLeft size={24} color={theme.ink} />
              </Pressable>
            ),
          }}
        />
      </Stack>

      <StatusBar style={mode === "dark" ? "light" : "dark"} />
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
