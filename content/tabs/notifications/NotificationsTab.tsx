/* COMPONENTS */
import { TextApp } from "@/content/ui/TextApp";
import { Image, ScrollView, View } from "react-native";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

/* FONTS */
import { TextTitle } from "@/content/ui/TextTitle";
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

const notifications: {
  foto?: any;
  username: string;
  descripcion: string;
  tiempo: string;
}[] = [
  {
    foto: require("./images/profile1.jpg"),
    username: "Julián López",
    descripcion: "Te uniste al torneo Los Grandes",
    tiempo: "2min",
  },
  {
    foto: require("./images/profile2.jpg"),
    username: "AlexPro",
    descripcion: "Se unió a tu equipo",
    tiempo: "1sem",
  },
  {
    foto: require("./images/profile3.jpg"),
    username: "Yahir",
    descripcion: "Se unió a tu equipo",
    tiempo: "3sem",
  },
];

export function NotificationsTab() {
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
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: theme.background }}
    >
      <ScrollView
        className="flex-1 py-6"
        contentContainerClassName="flex-col gap-4"
      >
        <TextTitle className="mx-6 mb-2 text-4xl">Notificaciones</TextTitle>
        <View>
          {notifications.map((n, i) => (
            <View
              key={i}
              className={`flex flex-row items-center justify-between gap-4 border-b ${i === 0 ? "px-6 pb-6" : "p-6"}`}
              style={{ borderColor: theme.line }}
            >
              <View className="flex flex-row items-center gap-4">
                <Image source={n.foto} className="w-12 h-12 rounded-full" />
                <View>
                  <TextApp>{n.username}</TextApp>
                  <TextApp>{n.descripcion}</TextApp>
                </View>
              </View>

              <TextApp className="text-sm" style={{ color: theme.faint }}>
                {n.tiempo}
              </TextApp>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
