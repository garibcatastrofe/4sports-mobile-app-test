import { TextApp } from "@/content/ui/TextApp";
import { useTheme } from "@/theme/ThemeContext";
import { Image, ScrollView, Switch, View } from "react-native";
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
import { Link } from "expo-router";

export function ExtraTab() {
  const { theme, toggleTheme, mode } = useTheme();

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
      style={{ backgroundColor: theme.background }}
      className="flex-1"
    >
      <ScrollView
        className="flex-1 py-6"
        contentContainerClassName="flex-col gap-4"
      >
        <TextTitle className="mx-6 mb-2 text-4xl">Perfil</TextTitle>

        <View className="flex flex-row items-center gap-4 px-6 mb-4">
          <Image
            source={require("@/content/tabs/notifications/images/profile1.jpg")}
            className="w-12 h-12 rounded-full"
          />
          <View>
            <TextApp className="text-2xl">Julián López</TextApp>
            <TextApp style={{ color: theme.muted }}>Jugador</TextApp>
          </View>
        </View>

        <View className="gap-4 px-6">
          <Link
            href={"/profile-player"}
            style={{ fontFamily: "DMSans_400Regular", color: theme.body }}
            className="self-start text-lg"
          >
            Modificar perfil
          </Link>

          <View className="flex-row items-center justify-between gap-4">
            <TextApp className="text-lg">Modo Oscuro</TextApp>
            <Switch value={mode === "dark"} onValueChange={toggleTheme} />
          </View>

          <Link
            href={"/login"}
            style={{ fontFamily: "DMSans_400Regular", color: theme.body }}
            className="self-start text-lg"
          >
            Cerrar Sesión
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
