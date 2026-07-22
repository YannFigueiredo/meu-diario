import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    gap: 8,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 8,
  },
  textArea: {
    minHeight: theme.sizes.sm * 16,
    textAlignVertical: "top",
  },
  title: {
    textAlign: "center",
  },
});
