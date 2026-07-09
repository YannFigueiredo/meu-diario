import { FC } from "react";
import { Pressable } from "react-native";
import { Text } from "../Text";
import { styles } from "./styles";

interface IButtonProps {
  children?: React.ReactNode;
  buttonText?: string;
  onPress?: () => void;
}

export const Button: FC<IButtonProps> = ({ children, buttonText, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      {children}
      {!children && <Text style={styles.buttonText}>{buttonText}</Text>}
    </Pressable>
  );
};
