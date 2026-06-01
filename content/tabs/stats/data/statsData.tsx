import { useTheme } from "@/theme/ThemeContext";
import { Target, TrendingUp, Zap } from "lucide-react-native";
import StatCard from "../types/StatCard";

const { theme } = useTheme();

export const playerStats = [
  {
    id: "1",
    name: "Carlos López",
    position: "Delantero",
    goals: 24,
    assists: 8,
    rating: 8.5,
  },
  {
    id: "2",
    name: "Juan Martínez",
    position: "Mediapunta",
    goals: 12,
    assists: 15,
    rating: 8.2,
  },
  {
    id: "3",
    name: "Miguel Rodríguez",
    position: "Portero",
    goals: 0,
    assists: 0,
    rating: 7.8,
  },
  {
    id: "4",
    name: "Diego Sánchez",
    position: "Defensa",
    goals: 3,
    assists: 2,
    rating: 7.5,
  },
];

export const teamStats = [
  {
    id: "1",
    name: "Super Team",
    wins: 18,
    draws: 4,
    losses: 2,
    points: 58,
    position: 1,
  },
  {
    id: "2",
    name: "Futball King",
    wins: 16,
    draws: 5,
    losses: 3,
    points: 53,
    position: 2,
  },
  {
    id: "3",
    name: "Los X",
    wins: 14,
    draws: 6,
    losses: 4,
    points: 48,
    position: 3,
  },
  {
    id: "4",
    name: "Eagles United",
    wins: 12,
    draws: 3,
    losses: 9,
    points: 39,
    position: 4,
  },
];

export const statCards: StatCard[] = [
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
