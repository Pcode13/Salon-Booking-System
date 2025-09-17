import { Platform } from "react-native";

export const isFullScreenCapable = () => {
  if (Platform.OS === "android") {
    return typeof Platform.Version === "number" && Platform.Version >= 36; // Android 16 (2025)
  }

  if (Platform.OS === "ios") {
    return parseFloat(String(Platform.Version)) >= 11; // iOS 11+ = safe areas
  }

  return false;
};
