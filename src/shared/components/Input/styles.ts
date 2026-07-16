import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  baseInput: {
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    padding: 12,
  },
  buttonWithValue: {
    color: theme.colors.text,
  },
  buttonWithoutValue: {
    color: theme.colors.textPlaceholder,
  },
});
