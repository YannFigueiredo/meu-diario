import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  highlightContainer: {
    gap: 0,
  },
  starContainer: {
    padding: 8,
  },
  highlightedStar: {
    backgroundColor: theme.colors.backgroundHighlight,
  },
  firstStar: {
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
  },
  lastStar: {
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
  },
});
