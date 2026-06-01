import { TextApp } from "@/content/ui/TextApp";
import { useTheme } from "@/theme/ThemeContext";
import { router } from "expo-router";
import { Clock, PartyPopper, Trophy, UsersRound } from "lucide-react-native";
import { Image, Pressable, ScrollView, View } from "react-native";

const team = {
  id: "1",
  name: "Super Team",
  description: "Equipo de basket profesional",
  entrenador: "Alvin Casas",
  profile_entrenador: require("../index/images/trainer1.jpg"),
  proximoEntrenamiento: "1sem",
};

export function TeamTab() {
  const { theme } = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      className="flex-1"
    >
      <View
        className="relative w-full mb-24 h-44"
        style={{ backgroundColor: theme.surface }}
      >
        <Image
          className="absolute -translate-x-1/2 border-8 rounded-full left-1/2 -bottom-1/2 w-44 h-44"
          style={{ borderColor: theme.background }}
          source={require("../index/images/equipo1.jpg")}
        />
      </View>

      <TextApp className="text-3xl text-center">{team.name}</TextApp>
      <TextApp className="mb-6 text-center" style={{ color: theme.muted }}>
        {team.description}
      </TextApp>

      <View className="px-6">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          En 4Sports desde
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <PartyPopper size={24} color={theme.muted} />
          <TextApp>02/02/26</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Torneos ganados
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <Trophy size={24} color={theme.muted} />
          <TextApp>6</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Lista de jugadores
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <UsersRound size={24} color={theme.muted} />
          <TextApp>Privada</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Próx. Práctica
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <Clock size={24} color={theme.muted} />
          <TextApp>1sem</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Entrenador
        </TextApp>

        <Pressable
          className="flex-row items-center gap-2 mb-4 ml-2"
          onPress={() => router.push("/profile-organizer")}
        >
          <Image
            className="w-8 h-8 rounded-full"
            source={team.profile_entrenador}
          />
          <TextApp numberOfLines={1} ellipsizeMode="tail">
            {team.entrenador}
          </TextApp>
        </Pressable>
      </View>
    </ScrollView>
  );
}
