import { FC } from "react";
import { Pressable } from "react-native";
import { Text } from "../Text";
import { styles } from "./styles";

type ButtonVariant = "danger-outlined" | "primary-outlined" | "primary-filled";

interface IButtonProps {
  children?: React.ReactNode;
  buttonText?: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export const Button: FC<IButtonProps> = ({
  children,
  buttonText,
  onPress,
  variant = "primary-filled",
  fullWidth,
}) => {
  const variantStyles = {
    "danger-outlined": {
      button: styles.buttonDangerOutlined,
      text: styles.buttonDangerText,
    },
    "primary-outlined": {
      button: styles.buttonPrimaryOutlined,
      text: styles.buttonText,
    },
    "primary-filled": {
      button: styles.buttonPrimaryFilled,
      text: styles.buttonPrimaryText,
    },
  };

  const variantStyle = variantStyles[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        fullWidth && styles.buttonFullWidth,
        variantStyle.button,
      ]}
    >
      {children}
      {!children && <Text style={variantStyle.text}>{buttonText}</Text>}
    </Pressable>
  );
};
