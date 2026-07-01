import { useRoute } from "@react-navigation/native";
import { TRouteProps } from "../../Routes";
import { Text } from "react-native";

export const Details = () => {
  const { params } = useRoute<TRouteProps<"details">>();

  return (
    <>
      <Text>Detalhes</Text>
    </>
  );
};
