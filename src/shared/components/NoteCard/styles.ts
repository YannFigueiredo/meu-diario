import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
    borderRadius: 8,
    padding: 8,
    gap: 8,
    backgroundColor: theme.colors.paper,
  },
  dateText: {
    color: theme.colors.textPlaceholder,
  },
  descriptionText: {
    color: theme.colors.text,
  },
});
