import { useTheme } from "@/theme/ThemeContext";
import { LoaderPinwheel, MapPin, Search } from "lucide-react-native";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
/* FONTS */
import { TextApp } from "@/content/ui/TextApp";
import { TextTitle } from "@/content/ui/TextTitle";
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";
import { router } from "expo-router";

const tournamentsNew: {
  id: string;
  nombre: string;
  descripcion: string;
  estado: "Inscribiendo" | "Proceso" | "Terminado";
  picture1: any;
  picture2: any;
  deporte: "futbol" | "tochito" | "basketball" | "Fútbol Americano";
  sexo: "masculino" | "femenino" | "mixto";
  distancia: string;
  lugar: string;
}[] = [
  {
    id: "1",
    nombre: "Fútbol Gran Torneo",
    descripcion: "Torneo de fútbol para ligas menores",
    estado: "Inscribiendo",
    picture1: require("./images/tournament1.jpg"),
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
    picture1: require("./images/tournament2.jpg"),
    picture2: require("./images/tournament5.png"),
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
    picture1: require("./images/tournament3.jpg"),
    picture2: require("./images/tournament6.png"),
    deporte: "Fútbol Americano",
    sexo: "masculino",
    distancia: "10km",
    lugar: "Nogales, Son",
  },
];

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
        <TextTitle className="mx-6 mb-2 text-4xl">Explorar</TextTitle>
        <View className="flex-row items-center gap-4 px-6 mb-4">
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

        <View>
          <TextApp
            className="px-6 mb-4 text-lg"
            style={{ fontFamily: "DMSans_500Medium" }}
          >
            Torneos populares
          </TextApp>

          <FlatList
            data={tournamentsNew}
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
                    <View className="w-40">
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
                            : item.deporte === "tochito"
                              ? "Tochito"
                              : "Fútbol Americano"}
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
                      style={{
                        color: theme.muted,
                        fontFamily: "DMSans_700Bold",
                      }}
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
    </SafeAreaView>
  );
}
