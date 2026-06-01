import { TextApp } from "@/content/ui/TextApp";
import { useTheme } from "@/theme/ThemeContext";
import { router } from "expo-router";
import {
  Calendar,
  ChartNoAxesGantt,
  Clock,
  HandCoins,
  LoaderPinwheel,
  MapPin,
  VenusAndMars,
} from "lucide-react-native";
import { FlatList, Image, Pressable, ScrollView, View } from "react-native";

const tournament = {
  id: "1",
  nombre: "Torneo Mixto II",
  descripcion: "Torneo mixto Nogales",
  estado: "Inscribiendo",
  deporte: "futbol",
  sexo: "mixto",
  distancia: "5km",
  lugar: "Nogales, Son",
};

const teams: {
  id: string;
  name: string;
  link: any;
  description: string;
}[] = [
  {
    id: "3",
    name: "Futball King",
    link: require("../index/images/equipo3.jpg"),
    description: "Equipo competitivo ligas mayores",
  },
];

export function TournamentTab() {
  const { theme } = useTheme();

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: theme.background }}
    >
      <View
        className="relative w-full mb-24 h-44"
        style={{ backgroundColor: theme.surface }}
      >
        <Image
          className="w-full h-full"
          style={{ borderColor: theme.background }}
          source={require("../profile/organizer/images/tournament1.png")}
        />
        <Image
          className="absolute -translate-x-1/2 border-8 rounded-full left-1/2 -bottom-1/2 w-44 h-44"
          style={{ borderColor: theme.background }}
          source={require("../profile/organizer/images/tournament4.png")}
        />
      </View>

      <TextApp className="text-3xl text-center">{tournament.nombre}</TextApp>
      <TextApp className="mb-6 text-center" style={{ color: theme.muted }}>
        {tournament.descripcion}
      </TextApp>

      <View className="px-6">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Información del Torneo
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <LoaderPinwheel size={24} color={theme.muted} />
          <TextApp>Fútbol</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <VenusAndMars size={24} color={"#16a34a"} />
          <TextApp style={{ color: "#16a34a" }}>Mixto</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <MapPin size={24} color={theme.muted} />
          <TextApp>{tournament.lugar}</TextApp>
        </View>
        <View className="flex-row items-center gap-2 mb-3">
          <Calendar size={24} color={theme.muted} />
          <TextApp>Fecha de inicio: 11/06/26</TextApp>
        </View>
        <View className="flex-row items-center gap-2 mb-4">
          <Clock size={24} color={theme.muted} />
          <TextApp>Horarios: 11:00 - 17:00</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Partidos
        </TextApp>
        <View className="flex-row gap-2 mb-4">
          <View
            style={{
              backgroundColor: theme.success_bg,
              borderColor: theme.success,
            }}
            className="p-2 border rounded-full"
          >
            <TextApp style={{ color: theme.success }}>Lunes</TextApp>
          </View>
          <View
            style={{
              backgroundColor: theme.success_bg,
              borderColor: theme.success,
            }}
            className="p-2 border rounded-full"
          >
            <TextApp style={{ color: theme.success }}>Miercoles</TextApp>
          </View>
          <View
            style={{
              backgroundColor: theme.success_bg,
              borderColor: theme.success,
            }}
            className="p-2 border rounded-full"
          >
            <TextApp style={{ color: theme.success }}>Viernes</TextApp>
          </View>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Rango de edad
        </TextApp>
        <View className="flex-row items-center gap-2 mb-4">
          <ChartNoAxesGantt size={24} color={theme.muted} />
          <TextApp>18 a 26</TextApp>
        </View>

        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Precio de entrada
        </TextApp>
        <View className="flex-row items-center gap-2 mb-4">
          <HandCoins size={24} color={theme.muted} />
          <TextApp>20 pesos</TextApp>
        </View>
      </View>
      <TextApp
        className="px-6 mb-4 text-lg"
        style={{ fontFamily: "DMSans_500Medium" }}
      >
        Equipos participantes
      </TextApp>
      <FlatList
        data={teams}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-4 px-6 mb-6"
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            className="h-full rounded-2xl"
            style={{ backgroundColor: theme.card }}
          >
            <Image className="w-full h-36 rounded-t-2xl" source={item.link} />
            <View className="p-8 max-w-76">
              <TextApp
                className="text-lg"
                style={{
                  fontFamily: "DMSans_700Bold",
                  color: theme.primary,
                }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {item.name}
              </TextApp>
              <TextApp
                className="mb-4 text-sm"
                style={{ color: theme.muted }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {item.description}
              </TextApp>
              <Pressable
                className="items-center p-1 rounded-full"
                style={{ backgroundColor: theme.card_2 }}
                onPress={() => router.push("/team")}
              >
                <TextApp
                  style={{ color: theme.muted, fontFamily: "DMSans_700Bold" }}
                >
                  Ver más
                </TextApp>
              </Pressable>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}
