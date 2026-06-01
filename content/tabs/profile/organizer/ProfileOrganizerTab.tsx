import { TextApp } from "@/content/ui/TextApp";
import { useTheme } from "@/theme/ThemeContext";
import { FlatList, Image, Pressable, ScrollView, View } from "react-native";

/* FONTS */
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import {
  ClipboardList,
  LoaderPinwheel,
  MapPin,
  Trophy,
  UsersRound,
} from "lucide-react-native";

const tournaments: {
  id: string;
  nombre: string;
  descripcion: string;
  estado: "Inscribiendo" | "Proceso" | "Terminado";
  picture1: any;
  picture2: any;
  deporte: "futbol" | "tochito" | "basketball";
  sexo: "masculino" | "femenino" | "mixto";
  distancia: string;
  lugar: string;
}[] = [
  {
    id: "1",
    nombre: "Torneo Mixto II",
    descripcion: "Torneo mixto Nogales",
    estado: "Inscribiendo",
    picture1: require("./images/tournament1.png"),
    picture2: require("./images/tournament4.png"),
    deporte: "futbol",
    sexo: "mixto",
    distancia: "5km",
    lugar: "Nogales, Son",
  },
  {
    id: "2",
    nombre: "Grandes Ligas",
    descripcion: "Torneo masculino 35",
    estado: "Inscribiendo",
    picture1: require("./images/tournament2.png"),
    picture2: require("./images/tournament5.jpg"),
    deporte: "tochito",
    sexo: "masculino",
    distancia: "10km",
    lugar: "Nogales, Son",
  },
  {
    id: "3",
    nombre: "Mini Ligas",
    descripcion: "Torneo masculino 16",
    estado: "Inscribiendo",
    picture1: require("./images/tournament3.png"),
    picture2: require("./images/tournament6.webp"),
    deporte: "tochito",
    sexo: "masculino",
    distancia: "10km",
    lugar: "Nogales, Son",
  },
];

export function ProfileOrganizerTab() {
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
        <Image
          className="absolute -translate-x-1/2 border-8 rounded-full left-1/2 -bottom-1/2 w-44 h-44"
          style={{ borderColor: theme.background }}
          source={require("./images/trainer1.jpg")}
        />
      </View>

      <TextApp className="text-3xl text-center">Alvin Casas</TextApp>
      <TextApp className="mb-6 text-center" style={{ color: theme.muted }}>
        Guaymas Sonora
      </TextApp>

      <View className="px-6">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Resumen
        </TextApp>

        <View className="flex-row items-center gap-2 mb-3">
          <ClipboardList size={24} color={theme.muted} />
          <TextApp>Organizador</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <Trophy size={24} color={theme.muted} />
          <TextApp>11 Torneos creados</TextApp>
        </View>

        <View className="flex-row items-center gap-2 mb-3">
          <UsersRound size={24} color={theme.muted} />
          <TextApp>1 Equipo</TextApp>
        </View>
      </View>

      <View className="px-6">
        <TextApp
          className="mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Descripción
        </TextApp>

        <TextApp className="flex-row items-center gap-2 mb-3">
          Me dedico a enseñarle a los jovenes el camino de la disciplina y la
          responsabilidad a través del deporte, siempre asegurando que cada
          miembro del equipo se sienta con guía y con un espíritu deportivo
          imparable!
        </TextApp>
      </View>

      <View>
        <TextApp
          className="px-6 mb-4 text-lg"
          style={{ fontFamily: "DMSans_500Medium" }}
        >
          Torneos populares
        </TextApp>

        <FlatList
          data={tournaments}
          keyExtractor={(item) => item.id}
          contentContainerClassName="gap-4 mb-6 px-6"
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View
              className="relative overflow-hidden w-80 rounded-2xl"
              style={{ backgroundColor: theme.card }}
            >
              <Image
                className="w-full h-32 rounded-t-2xl text-green-"
                source={item.picture1}
                style={{ zIndex: 0 }}
              />
              <TextApp
                className="absolute z-10 p-2 rounded-full"
                style={{
                  elevation: 2,
                  top: 12,
                  right: 12,
                  backgroundColor: "#16a34a",
                  color: "#ffffff",
                }}
              >
                {item.estado}
              </TextApp>
              <View className="p-6 max-w-96">
                <View className="flex-row items-center gap-4 mb-6">
                  <Image
                    className="w-12 h-12 rounded-xl"
                    source={item.picture2}
                  />
                  <View>
                    <TextApp
                      className="text-lg font-semibold"
                      style={{
                        fontFamily: "DMSans_700Bold",
                        color: theme.primary,
                      }}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.nombre}
                    </TextApp>
                    <TextApp
                      className="text-sm"
                      style={{ color: theme.muted }}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.descripcion}
                    </TextApp>
                  </View>
                </View>

                <View className="flex-row justify-between gap-2 mb-6">
                  <View className="flex-row gap-2">
                    <LoaderPinwheel size={16} color={theme.muted} />
                    <TextApp>
                      {item.deporte === "futbol"
                        ? "Fútbol"
                        : item.deporte === "basketball"
                          ? "Básquetbol"
                          : "Tochito"}
                    </TextApp>
                  </View>

                  <TextApp
                    style={{
                      color:
                        item.sexo === "mixto"
                          ? "#16a34a"
                          : item.sexo === "femenino"
                            ? "#db2777"
                            : "#2563eb",
                    }}
                  >
                    {item.sexo === "mixto"
                      ? "Mixto"
                      : item.sexo === "femenino"
                        ? "Femenino"
                        : "Masculino"}
                  </TextApp>
                </View>

                <View className="flex-row justify-center gap-2 mb-1">
                  <MapPin size={16} color={theme.muted} />
                  <TextApp>{item.lugar}</TextApp>
                </View>
                <TextApp
                  className="mb-4 text-center"
                  style={{ color: theme.muted }}
                >
                  {item.distancia}
                </TextApp>

                <Pressable
                  className="items-center p-1 rounded-full"
                  style={{ backgroundColor: theme.card_2 }}
                  onPress={() => router.push("/tournament")}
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
      </View>
    </ScrollView>
  );
}
