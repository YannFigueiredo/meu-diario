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
      <Text style={{ color: styles.text.color }} variant="title">
        Olá,{" "}
        <Text style={{ color: styles.textHighlight.color }} variant="title">
          {userName ? `${userName}!` : "Seu nome é?"}
        </Text>
      </Text>
    </View>
  );
};
