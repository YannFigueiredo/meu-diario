import { NavigationContainer, RouteProp } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import { Home } from "./pages/Home";
import { Details } from "./pages/Details";
import { SetUserName } from "./pages/SetUserName";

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
      <Stack.Navigator initialRouteName="home">
        <Stack.Screen name="home" component={Home} />
        <Stack.Screen name="details" component={Details} />
        <Stack.Screen name="setUserName" component={SetUserName} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export type TNavigationScreenProps =
  NativeStackNavigationProp<TScreensDefinitions>;
export type TRouteProps<T extends keyof TScreensDefinitions> =
  RouteProp<TScreensDefinitions>;
