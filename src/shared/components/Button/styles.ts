import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    minHeight: 41,
    padding: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonFullWidth: {
    flex: 1,
  },
  buttonDangerOutlined: {
    borderWidth: 2,
    borderColor: theme.colors.error,
  },
  buttonPrimaryOutlined: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  buttonPrimaryFilled: {
    backgroundColor: theme.colors.primary,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDangerText: {
    color: theme.colors.error,
  },
  buttonPrimaryText: {
    color: theme.colors.primaryText,
  },
  buttonText: {
    color: theme.colors.primary,
  },
});
