import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: theme.colors.text,
  },
  textHighlight: {
    color: theme.colors.primary,
  },
});
