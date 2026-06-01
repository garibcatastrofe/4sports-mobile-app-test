import { useTheme } from "@/theme/ThemeContext";
import { Search } from "lucide-react-native";
import { ScrollView, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
/* FONTS */
import { TextApp } from "@/content/ui/TextApp";
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

export function ExploreTab() {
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
      style={{ backgroundColor: theme.background }}
      className="flex-1"
    >
      <ScrollView
        className="flex-1 py-6"
        contentContainerClassName="flex-col gap-4"
      >
        <TextApp className="mx-6 mb-2 text-4xl">Explorar</TextApp>
        <View className="flex-row items-center gap-4 px-6 mb-6">
          <Search size={24} color={theme.muted} />
          <TextInput
            placeholder="Buscar..."
            placeholderTextColor={theme.faint}
            className="flex-1 p-4 border rounded-2xl"
            style={{
              fontFamily: "DMSans_400Regular",
              backgroundColor: theme.background,
              borderColor: theme.line,
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
