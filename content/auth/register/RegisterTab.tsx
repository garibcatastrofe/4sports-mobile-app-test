/* COMPONENTS */
import { TextApp } from "@/content/ui/TextApp";
import { Pressable, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* FONTS */
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

/* ICONS */
import { FourSportsIcon } from "@/content/shared/icons/FourSportsIcon";

/* NAVIGATION */
import { router } from "expo-router";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";

export function RegisterTab() {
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
      <View className="flex-col justify-center flex-1 gap-4 px-6">
        <View className="w-full h-8">
          <FourSportsIcon />
        </View>

        <TextApp className="text-lg font-medium text-center">
          Crear una cuenta nueva
        </TextApp>

        {/* CORREO */}
        <TextApp>Correo</TextApp>
        <TextInput
          placeholder="example@something.com"
          placeholderTextColor={theme.faint}
          className="p-4 border rounded-2xl"
          style={{
            fontFamily: "DMSans_400Regular",
            backgroundColor: theme.background,
            borderColor: theme.line,
            color: theme.body,
          }}
        />

        {/* CONTRASEÑA */}
        <TextApp>Contraseña</TextApp>
        <TextInput
          placeholder="********"
          secureTextEntry
          placeholderTextColor={theme.faint}
          className="p-4 border rounded-2xl"
          style={{
            fontFamily: "DMSans_400Regular",
            backgroundColor: theme.background,
            borderColor: theme.line,
            color: theme.body,
          }}
        />

        {/* CONFIRMAR CONTRASEÑA */}
        <TextApp>Confirmar contraseña</TextApp>
        <TextInput
          placeholder="********"
          secureTextEntry
          placeholderTextColor={theme.faint}
          className="p-4 border rounded-2xl"
          style={{
            fontFamily: "DMSans_400Regular",
            backgroundColor: theme.background,
            borderColor: theme.line,
            color: theme.body,
          }}
        />

        {/* BOTÓN PARA INICIAR SESIÓN */}
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          className="flex items-center p-4 mb-4 rounded-xl"
          style={{
            backgroundColor: theme.primary,
          }}
        >
          <TextApp
            className="font-semibold"
            style={{ color: theme.primary_text, fontFamily: "DMSans_700Bold" }}
          >
            Registrar
          </TextApp>
        </Pressable>

        <View className="flex flex-row justify-center gap-2">
          <TextApp>¿Ya tienes una cuenta?</TextApp>
          <Pressable onPress={() => router.replace("/login")}>
            <TextApp className="underline" style={{ color: theme.primary }}>
              Ir a Ingresar
            </TextApp>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
