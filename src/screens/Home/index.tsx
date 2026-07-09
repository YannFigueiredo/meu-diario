import { useNavigation, useRoute } from "@react-navigation/native";
import { View } from "react-native";
import { TNavigationScreenProps, TRouteProps } from "@/Routes";
import { Header } from "@/shared/components/Header";
import { Text } from "@/shared/components/Text";
import { Footer } from "@/shared/components/Footer";
import { Input } from "@/shared/components/Input";
import { styles } from "./styles";
import { useEffect, useState } from "react";

export const Home = () => {
  const navigation = useNavigation<TNavigationScreenProps>();
  const { params } = useRoute<TRouteProps<"home">>();
  const [name, setName] = useState<string>();

  useEffect(() => {
    if (params?.newName) setName(params.newName);
  }, [params?.newName]);

  return (
    <>
      <Header userName={name} />
      <View style={styles.container} />
      <Footer>
        <View style={styles.footerContainer}>
          <Text style={styles.title}>Qual é o seu nome?</Text>
          <Input
            placeholder="Escreva seu nome aqui..."
            onPress={() => navigation.navigate("setUserName")}
            label="Nome"
          />
        </View>
      </Footer>
    </>
  );
};
