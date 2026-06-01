import { useTheme } from "@/theme/ThemeContext";
import { Link } from "expo-router";
import { Switch, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExtraScreen() {
  const { mode, toggleTheme } = useTheme();
  return (
    <SafeAreaView className="flex-1">
      <Text>Extra</Text>
      <Link href={"/login"}>Cerrar sesión</Link>
      <Switch value={mode === "dark"} onValueChange={toggleTheme} />
    </SafeAreaView>
  );
}
