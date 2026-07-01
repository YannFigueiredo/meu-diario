import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native";
import { TNavigationScreenProps } from "../../Routes";

export const Home = () => {
  const navigation = useNavigation<TNavigationScreenProps>();

  return (
    <>
      <Button
        title="Detalhes"
        onPress={() => navigation.navigate("details", { rate: 1 })}
      />
    </>
  );
};
