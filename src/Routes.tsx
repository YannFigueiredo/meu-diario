import { NavigationContainer, RouteProp } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import { Home } from "./pages/Home";
import { Details } from "./pages/Details";
import { SetUserName } from "./pages/SetUserName";
import { SafeAreaView } from "react-native-safe-area-context";

type TScreensDefinitions = {
  home: undefined;
  details: {
    rate?: number;
  };
  setUserName: undefined;
};

export const RoutesApp = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="home"
        screenOptions={{ headerShown: false }}
        screenLayout={({ children }) => <SafeAreaView>{children}</SafeAreaView>}
      >
        <Stack.Screen name="home" component={Home} />
        <Stack.Group
          screenOptions={{ presentation: "formSheet", sheetCornerRadius: 24 }}
        >
          <Stack.Screen
            name="details"
            component={Details}
            options={{ sheetAllowedDetents: [0.8, 0.95] }}
          />
          <Stack.Screen
            name="setUserName"
            component={SetUserName}
            options={{ sheetAllowedDetents: [0.4, 0.6] }}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export type TNavigationScreenProps =
  NativeStackNavigationProp<TScreensDefinitions>;
export type TRouteProps<T extends keyof TScreensDefinitions> =
  RouteProp<TScreensDefinitions>;
