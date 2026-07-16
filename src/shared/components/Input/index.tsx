import { FC } from "react";
import { Pressable, TextInput, TextInputProps, View } from "react-native";
import { Text } from "../Text";
import { styles } from "./styles";
import { theme } from "@/shared/theme";

interface IInputProps extends TextInputProps {
  label?: string;
  onPress?: () => void;
  disabled?: boolean;
  onChangeValue?: (text: string) => void;
  value?: string;
}

export const Input: FC<IInputProps> = ({
  label,
  onPress,
  disabled,
  onChangeValue,
  value,
  style,
  ...props
}) => {
  return (
    <View style={styles.container}>
      <Text style={{ color: theme.colors.text }}>{label}</Text>
      {onPress && (
        <Pressable onPress={onPress} style={styles.baseInput}>
          <Text
            style={value ? styles.buttonWithValue : styles.buttonWithoutValue}
          >
            {value ? value : props.placeholder}
          </Text>
        </Pressable>
      )}
      {!onPress && (
        <TextInput
          style={[styles.baseInput, style]}
          readOnly={disabled}
          maxLength={300}
          onChangeText={onChangeValue}
          value={value}
          placeholderTextColor={theme.colors.textPlaceholder}
          {...props}
        />
      )}
    </View>
  );
};
