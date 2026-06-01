/* COMPONENTS */
import { TextApp } from "@/content/ui/TextApp";
import { ScrollView } from "react-native";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

/* FONTS */
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

export function StatsTab() {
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
        <TextApp className="mx-6 mb-2 text-4xl">Estadísticas</TextApp>
      </ScrollView>
    </SafeAreaView>
  );
}
