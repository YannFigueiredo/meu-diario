import { theme } from "@/shared/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 8,
    paddingVertical: 16,
    gap: 8,
  },
  title: {
    textAlign: "center",
  },
  footerContainer: {
    gap: 8,
  },
  footerStarContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  homeEmptyTextContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  homeEmptyText: {
    color: theme.colors.textPlaceholder,
    textAlign: "center",
  },
});
