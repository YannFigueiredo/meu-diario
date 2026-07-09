import { FC } from "react";
import { View } from "react-native";
import { styles } from "./styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IFooterProps {
  children?: React.ReactNode;
}

export const Footer: FC<IFooterProps> = ({ children }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 16 }]}>
      {children}
    </View>
  );
};
