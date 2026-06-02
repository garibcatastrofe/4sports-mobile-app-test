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
    <View style={{ backgroundColor: theme.background, flex: 1 }}>
      <Stack screenOptions={{ animation: "none" }}>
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
            headerTitleStyle: { fontFamily: "BebasNeue_400Regular" },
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
          name="profile-player"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: theme.surface,
            },
            headerShadowVisible: false,
            headerTitle: "Perfil",
            headerTintColor: theme.ink,
            headerTitleStyle: { fontFamily: "BebasNeue_400Regular" },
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
            headerTitleStyle: { fontFamily: "BebasNeue_400Regular" },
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
            headerTitleStyle: { fontFamily: "BebasNeue_400Regular" },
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
