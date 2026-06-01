import { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import { SquarePen } from "lucide-react-native";

import { useTheme } from "@/theme/ThemeContext";

export function InputImage() {
  const { theme } = useTheme();
  const [image, setImage] = useState<ImageSourcePropType>(
    require("@/content/tabs/notifications/images/profile1.jpg"),
  );

  const pickImage = async () => {
    // Pedir permisos
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Se necesitan permisos");
      return;
    }

    // Abrir galería
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    // Si el usuario no canceló
    if (!result.canceled) {
      setImage({
        uri: result.assets[0].uri,
      });
    }
  };

  return (
    <View className="absolute self-start -translate-x-1/2 left-1/2 -bottom-1/2">
      <Pressable
        onPress={pickImage}
        className="absolute bottom-0 right-0 self-start p-2 border-4 rounded-full"
        style={{
          backgroundColor: theme.primary,
          borderColor: theme.background,
          elevation: 4,
          shadowColor: "transparent",
          zIndex: 4,
        }}
      >
        <SquarePen size={16} color={theme.primary_text} />
      </Pressable>

      <View
        className="items-center self-start justify-center overflow-hidden border-8 rounded-full w-44 h-44"
        style={{ borderColor: theme.background, elevation: 0, zIndex: 0 }}
      >
        {image ? (
          <Image source={image} className="w-full h-full" />
        ) : (
          <Text>Sin imagen</Text>
        )}
      </View>
    </View>
  );
}
