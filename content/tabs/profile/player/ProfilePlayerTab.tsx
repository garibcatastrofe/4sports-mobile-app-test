import { TextApp } from "@/content/ui/TextApp";
import { useTheme } from "@/theme/ThemeContext";
import { Pressable, ScrollView, TextInput, View } from "react-native";

/* FONTS */
import { InputImage } from "@/content/ui/InputImage";
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import { Trophy, UserRound, UsersRound } from "lucide-react-native";

export function ProfilePlayerTab() {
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
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: theme.background }}
    >
      <View
        className="relative w-full mb-24 h-44"
        style={{ backgroundColor: theme.surface }}
      >
        <InputImage />
        {/* <View className="absolute -translate-x-1/2 rounded-full left-1/2 -bottom-1/2">
          
        </View> */}
      </View>

      <TextApp className="text-3xl text-center">Julián López</TextApp>
      <TextApp className="mb-6 text-center" style={{ color: theme.muted }}>
        Nogales Sonora
      </TextApp>

      <View className="px-6 mb-4">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Resumen
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <UserRound size={24} color={theme.muted} />
          <TextApp>Jugador</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <Trophy size={24} color={theme.muted} />
          <TextApp>Participado en 2 Torneos</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <UsersRound size={24} color={theme.muted} />
          <TextApp>3 Equipos</TextApp>
        </View>
      </View>

      <View className="gap-4 px-6">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Datos del perfil
        </TextApp>

        <TextApp>Descripción</TextApp>
        <TextInput
          placeholder="Algo sobre tí"
          placeholderTextColor={theme.faint}
          className="p-4 border rounded-2xl"
          style={{
            fontFamily: "DMSans_400Regular",
            backgroundColor: theme.background,
            borderColor: theme.line,
            color: theme.body,
          }}
          defaultValue="Me gusta mucho el deporte"
        />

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
          defaultValue="julian@gmail.com"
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

        <Pressable
          onPress={() => router.replace("/extra")}
          className="flex items-center p-4 mb-4 rounded-xl"
          style={{
            backgroundColor: theme.primary,
          }}
        >
          <TextApp
            className="font-semibold"
            style={{ color: theme.primary_text, fontFamily: "DMSans_700Bold" }}
          >
            Guardar
          </TextApp>
        </Pressable>
      </View>
    </ScrollView>
  );
}
