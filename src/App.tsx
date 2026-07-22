import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { RoutesApp } from "./Routes";
import {
  Inter_400Regular,
  Inter_400Regular_Italic,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import "react-native-get-random-values";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, err] = useFonts({
    regular: Inter_400Regular,
    regularItalic: Inter_400Regular_Italic,
    extraBold: Inter_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || err) SplashScreen.hideAsync();
  }, [loaded, err]);

  if (!loaded && err) {
    return null;
  }

  return <RoutesApp />;
}
