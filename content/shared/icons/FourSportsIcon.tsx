/* ICONS */
import { FourSports } from "@/content/shared/icons/FourSports";

/* HOOKS */
import { useEffect, useState } from "react";

/* THEME */
import { useTheme } from "@/theme/ThemeContext";

export function FourSportsIcon() {
  const [mounted, setMounted] = useState(false);

  const { mode } = useTheme();

  useEffect(() => {
    const changeTheme = () => {
      setMounted(true);
    };

    changeTheme();
  }, []);

  if (!mounted) return null;

  return (
    <FourSports
      primaryColor={mode === "dark" ? "#d4f233" : "#5a8a00"}
      secondaryColor={mode === "dark" ? "#ff4b1f" : "#c93a12"}
    />
  );
}
