import { useTheme } from "@/theme/ThemeContext";

import { Medal, Target, TrendingUp, Zap } from "lucide-react-native";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* FONTS */
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";

/* COMPONENTS */
import { TextApp } from "@/content/ui/TextApp";
import { TextTitle } from "@/content/ui/TextTitle";

/* TYPES */
import PlayerCardProps from "./types/PlayerCardProps";
import RankingItemProps from "./types/RankingItemProps";

/* Datos */
import { playerStats, teamStats } from "./data/statsData";
import StatCard from "./types/StatCard";

export function StastTab() {
  const { theme } = useTheme();

  const statCards: StatCard[] = [
    {
      id: "1",
      label: "Goles Totales",
      value: "127",
      unit: "esta temporada",
      icon: <Target size={24} color={theme.primary} />,
      color: theme.primary,
    },
    {
      id: "2",
      label: "Racha Ganadora",
      value: "8",
      unit: "partidos seguidos",
      icon: <TrendingUp size={24} color={theme.secondary} />,
      color: theme.secondary,
    },
    {
      id: "3",
      label: "Rating Promedio",
      value: "8.0",
      unit: "de los jugadores",
      icon: <Zap size={24} color={theme.info} />,
      color: theme.info,
    },
  ];

  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    BebasNeue_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  const RankingCard = ({
    position,
    name,
    points,
    record,
    isLeader,
  }: RankingItemProps) => (
    <Pressable
      style={{
        backgroundColor: isLeader ? theme.primary_background : theme.card,
        borderColor: isLeader ? theme.primary : theme.line,
        borderWidth: isLeader ? 2 : 1,
      }}
      className="flex-row items-center justify-between px-4 py-4 mb-2 rounded-2xl"
    >
      <View className="flex-row items-center flex-1 gap-4">
        <View
          style={{
            backgroundColor: theme.primary,
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {position <= 3 ? (
            <Medal size={20} color={theme.primary_text} />
          ) : (
            <TextApp
              style={{
                color: theme.primary_text,
                fontFamily: "DMSans_700Bold",
                fontSize: 16,
              }}
            >
              {position}
            </TextApp>
          )}
        </View>

        <View className="flex-1">
          <TextTitle style={{ fontSize: 16, marginBottom: 2 }}>
            {name}
          </TextTitle>
          <TextApp style={{ color: theme.muted, fontSize: 12 }}>
            {record}
          </TextApp>
        </View>
      </View>

      <View className="items-end">
        <TextTitle style={{ fontSize: 18, color: theme.primary }}>
          {points}
        </TextTitle>
        <TextApp style={{ color: theme.muted, fontSize: 11 }}>pts</TextApp>
      </View>
    </Pressable>
  );

  const PlayerCard = ({ name, position, stats, rating }: PlayerCardProps) => (
    <Pressable
      style={{
        backgroundColor: theme.card,
        borderColor: theme.line,
        borderWidth: 1,
      }}
      className="p-4 mb-3 rounded-2xl"
    >
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1">
          <TextTitle style={{ fontSize: 16, marginBottom: 2 }}>
            {name}
          </TextTitle>
          <TextApp style={{ color: theme.muted, fontSize: 12 }}>
            {position}
          </TextApp>
        </View>

        <View
          style={{
            backgroundColor: theme.success_bg,
            borderRadius: 12,
            paddingHorizontal: 10,
            paddingVertical: 6,
          }}
        >
          <TextApp
            style={{
              color: theme.success,
              fontFamily: "DMSans_700Bold",
              fontSize: 12,
            }}
          >
            {rating}
          </TextApp>
        </View>
      </View>

      <View className="flex-row gap-4">
        {stats.map((stat, idx) => (
          <View key={idx} className="flex-1">
            <TextApp
              style={{
                color: theme.muted,
                fontSize: 11,
                marginBottom: 4,
              }}
            >
              {stat.label}
            </TextApp>
            <TextTitle
              style={{
                fontSize: 18,
                color: theme.primary,
              }}
            >
              {stat.value}
            </TextTitle>
          </View>
        ))}
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView
      style={{ backgroundColor: theme.background }}
      className="flex-1"
    >
      <ScrollView
        className="flex-1 py-6"
        contentContainerClassName="pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View className="px-6 mb-8">
          <TextTitle className="mb-2 text-4xl">Estadísticas</TextTitle>
          <TextApp style={{ color: theme.muted }}>
            Temporada 2025 - Tu desempeño
          </TextApp>
        </View>

        {/* STAT CARDS */}
        <View className="px-6 mb-8">
          {statCards.map((stat) => (
            <Pressable
              key={stat.id}
              style={{
                backgroundColor: theme.card,
                borderColor: theme.line,
                borderWidth: 1,
              }}
              className="flex-row items-center justify-between p-4 mb-3 rounded-2xl"
            >
              <View className="flex-row items-center flex-1 gap-4">
                <View
                  style={{
                    backgroundColor: `${stat.color}15`,
                    width: 50,
                    height: 50,
                    borderRadius: 16,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {stat.icon}
                </View>

                <View className="flex-1">
                  <TextApp
                    style={{
                      color: theme.muted,
                      fontSize: 11,
                      marginBottom: 4,
                    }}
                  >
                    {stat.label}
                  </TextApp>
                  <TextTitle style={{ fontSize: 16 }}>{stat.value}</TextTitle>
                  <TextApp
                    style={{
                      color: theme.faint,
                      fontSize: 10,
                      marginTop: 2,
                    }}
                  >
                    {stat.unit}
                  </TextApp>
                </View>
              </View>

              <TrendingUp size={20} color={theme.muted} />
            </Pressable>
          ))}
        </View>

        {/* RANKING SECTION */}
        <View className="px-6 mb-8">
          <TextTitle className="mb-4 text-2xl">Ranking de Equipos</TextTitle>
          {teamStats.map((team) => (
            <RankingCard
              key={team.id}
              position={team.position}
              name={team.name}
              points={team.points}
              record={`${team.wins}G ${team.draws}E ${team.losses}P`}
              isLeader={team.position === 1}
            />
          ))}
        </View>

        {/* TOP SCORERS SECTION */}
        <View className="px-6 mb-8">
          <TextTitle className="mb-4 text-2xl">Máximos Goleadores</TextTitle>
          {playerStats.map((player) => (
            <PlayerCard
              key={player.id}
              name={player.name}
              position={player.position}
              stats={[
                { label: "Goles", value: player.goals },
                { label: "Asistencias", value: player.assists },
              ]}
              rating={player.rating}
            />
          ))}
        </View>

        {/* SEASON SUMMARY */}
        <View
          style={{
            backgroundColor: theme.primary_background,
            borderColor: theme.primary,
            borderWidth: 2,
            marginHorizontal: 24,
            borderRadius: 20,
            padding: 20,
            marginBottom: 24,
          }}
        >
          <View className="flex-row items-center gap-3 mb-4">
            <Target size={24} color={theme.primary} />
            <TextTitle style={{ fontSize: 18, color: theme.primary }}>
              Resumen de Temporada
            </TextTitle>
          </View>

          <View className="gap-3">
            <View className="flex-row items-center justify-between">
              <TextApp style={{ color: theme.body }}>Partidos Jugados</TextApp>
              <TextTitle style={{ fontSize: 16, color: theme.primary }}>
                24
              </TextTitle>
            </View>
            <View
              style={{
                height: 1,
                backgroundColor: theme.primary,
                opacity: 0.2,
              }}
            />
            <View className="flex-row items-center justify-between">
              <TextApp style={{ color: theme.body }}>Tasa de Ganancia</TextApp>
              <TextTitle style={{ fontSize: 16, color: theme.primary }}>
                75%
              </TextTitle>
            </View>
            <View
              style={{
                height: 1,
                backgroundColor: theme.primary,
                opacity: 0.2,
              }}
            />
            <View className="flex-row items-center justify-between">
              <TextApp style={{ color: theme.body }}>Promedio de Goles</TextApp>
              <TextTitle style={{ fontSize: 16, color: theme.primary }}>
                5.3/partido
              </TextTitle>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
