export default interface PlayerCardProps {
  name: string;
  position: string;
  stats: { label: string; value: number | string }[];
  rating: number;
}
