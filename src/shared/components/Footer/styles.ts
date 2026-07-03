import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: theme.colors.paper,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...theme.shadows.default,
  },
});
