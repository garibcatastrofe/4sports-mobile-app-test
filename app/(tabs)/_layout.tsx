/* COMPONENTS */
import { HapticTab } from "@/components/haptic-tab";
import { Tabs } from "expo-router";
import React from "react";

/* FONTS */
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

/* ICONS */
import { Bell, ChartLine, Compass, House } from "lucide-react-native";
import { Image, View } from "react-native";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";

export default function TabLayout() {
  const { theme } = useTheme();

  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    BebasNeue_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: theme.faint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarLabelVisibilityMode: "unlabeled",
          animation: "none",
          tabBarStyle: {
            backgroundColor: theme.card,
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            shadowColor: "transparent",
            borderTopColor: "transparent",
          },
          tabBarIconStyle: {
            marginTop: 4,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Inicio",
            tabBarIcon: ({ color }) => <House size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="stats"
          options={{
            title: "Estadísticas",
            tabBarIcon: ({ color }) => <ChartLine size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "Explorar",
            tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="notifications"
          options={{
            title: "Torneos",
            tabBarIcon: ({ color }) => <Bell size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="extra"
          options={{
            tabBarIcon: ({ focused }) => (
              <Image
                source={require("@/content/tabs/notifications/images/profile1.jpg")}
                className={`w-8 h-8 rounded-full border-2`}
                style={{
                  borderColor: focused ? theme.primary : "transparent",
                }}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
