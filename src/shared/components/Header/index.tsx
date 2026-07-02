import { FC } from "react";
import { View } from "react-native";
import { styles } from "./styles";
import { Text } from "@/shared/components/Text";

interface IHeaderProps {
  userName?: string;
}

export const Header: FC<IHeaderProps> = ({ userName }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Olá,{" "}
        <Text style={styles.textHighlight}>
          {userName ? `${userName}!` : "Seu nome é?"}
        </Text>
      </Text>
    </View>
  );
};
