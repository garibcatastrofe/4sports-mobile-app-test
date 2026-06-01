/* COMPONENTS */
import { TextApp } from "@/content/ui/TextApp";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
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
import { LoaderPinwheel, MapPin } from "lucide-react-native";

/* NAVIGATION */
import { router } from "expo-router";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";

const teams: {
  id: string;
  name: string;
  link: any;
  description: string;
  entrenador: string;
  profile_entrenador: any;
  proximoEntrenamiento: string;
}[] = [
  {
    id: "1",
    name: "Super Team",
    link: require("./images/equipo1.jpg"),
    description: "Equipo de basket profesional",
    entrenador: "Alvin Casas",
    profile_entrenador: require("./images/trainer1.jpg"),
    proximoEntrenamiento: "1sem",
  },
  {
    id: "2",
    name: "Los X",
    link: require("./images/equipo2.jpg"),
    description: "El mejor equipo de Fut Americano en Sonora",
    entrenador: "Pedro M",
    profile_entrenador: require("./images/trainer2.jpg"),
    proximoEntrenamiento: "3d",
  },
  {
    id: "3",
    name: "Futball King",
    link: require("./images/equipo3.jpg"),
    description: "Equipo competitivo ligas mayores",
    entrenador: "Pedro M",
    profile_entrenador: require("./images/trainer2.jpg"),
    proximoEntrenamiento: "1sem",
  },
];

const tournaments: {
  id: string;
  nombre: string;
  descripcion: string;
  estado: "inscribiendo" | "proceso" | "terminado";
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
    estado: "inscribiendo",
    picture1: require("../profile/organizer/images/tournament1.png"),
    picture2: require("../profile/organizer/images/tournament4.png"),
    deporte: "futbol",
    sexo: "mixto",
    distancia: "5km",
    lugar: "Nogales, Son",
  },
  {
    id: "2",
    nombre: "Grandes Ligas",
    descripcion: "Torneo masculino 35",
    estado: "inscribiendo",
    picture1: require("../profile/organizer/images/tournament2.png"),
    picture2: require("../profile/organizer/images/tournament5.jpg"),
    deporte: "tochito",
    sexo: "masculino",
    distancia: "5km",
    lugar: "Nogales, Son",
  },
];

export function IndexTab() {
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
      className="flex-col justify-center flex-1"
      style={{ backgroundColor: theme.background }}
    >
      <ScrollView
        className="flex-1 py-6"
        contentContainerClassName="flex-col gap-4"
      >
        {/* SALUDO */}
        <TextApp className="mx-6 mb-2 text-4xl">
          Hola
          <TextApp style={{ color: theme.primary }} className="font-bold">
            {" "}
            Julián
          </TextApp>
        </TextApp>

        {/* EQUIPOS */}
        <TextApp className="mx-6 text-xl">Mis equipos</TextApp>
        <FlatList
          data={teams}
          keyExtractor={(item) => item.id}
          contentContainerClassName="gap-4 px-6"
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

                <TextApp
                  className="mb-1"
                  style={{
                    fontFamily: "DMSans_500Medium",
                  }}
                >
                  Entrenador
                </TextApp>
                <Pressable
                  className="flex-row items-center gap-2 mb-4 ml-2"
                  onPress={() => router.push("/profile-organizer")}
                >
                  <Image
                    className="w-4 h-4 rounded-full"
                    source={item.profile_entrenador}
                  />
                  <TextApp numberOfLines={1} ellipsizeMode="tail">
                    {item.entrenador}
                  </TextApp>
                </Pressable>

                <TextApp
                  className="mb-1"
                  style={{
                    fontFamily: "DMSans_500Medium",
                  }}
                >
                  Próx. Práctica
                </TextApp>
                <TextApp style={{ color: theme.muted }} className="mb-4 ml-2">
                  {item.proximoEntrenamiento}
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

        <Text className="mx-6 text-xl">Mis torneos</Text>
        <FlatList
          data={tournaments}
          keyExtractor={(item) => item.id}
          contentContainerClassName="gap-4 mb-6 px-6"
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View
              className="relative w-64 overflow-hidden rounded-2xl"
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
      </ScrollView>
    </SafeAreaView>
  );
}
