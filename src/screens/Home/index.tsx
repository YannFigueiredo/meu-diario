import { useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import { TNavigationScreenProps } from "@/Routes";
import { Header } from "@/shared/components/Header";
import { Text } from "@/shared/components/Text";
import { Footer } from "@/shared/components/Footer";

export const Home = () => {
  const navigation = useNavigation<TNavigationScreenProps>();

  return (
    <>
      <Header />
      <View style={{ flex: 1 }} />
      <Footer>
        <Text>Footer</Text>
      </Footer>
    </>
  );
};
